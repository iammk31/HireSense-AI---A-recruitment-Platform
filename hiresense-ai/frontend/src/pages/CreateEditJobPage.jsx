import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sparkles, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { useToast } from '../context/ToastContext.jsx';

const requirementSchema = z.object({
  category: z.enum(['RESPONSIBILITY', 'EXPERIENCE', 'EDUCATION', 'CERTIFICATION']),
  description: z.string().min(1, 'Requirement text is required'),
  isMandatory: z.boolean().default(true),
});

const schema = z.object({
  title: z.string().min(2, 'Job title is required'),
  department: z.string().min(2, 'Department is required'),
  description: z.string().min(20, 'Description should be at least 20 characters'),
  skillsText: z.string().min(1, 'Enter comma-separated required skills'),
  minExperienceYears: z.coerce.number().min(0).max(40),
  maxExperienceYears: z.union([z.coerce.number().min(0).max(50), z.literal('')]).optional(),
  salaryMin: z.union([z.coerce.number().nonnegative(), z.literal('')]).optional(),
  salaryMax: z.union([z.coerce.number().nonnegative(), z.literal('')]).optional(),
  salaryCurrency: z.string().default('USD'),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']),
  workMode: z.enum(['REMOTE', 'HYBRID', 'ONSITE']),
  location: z.string().min(2, 'Location is required'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ON_HOLD', 'CLOSED']),
  requirements: z.array(requirementSchema).default([]),
});

export function CreateEditJobPage() {
  const { jobId } = useParams();
  const isEdit = Boolean(jobId);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [aiLoading, setAiLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      department: 'Engineering',
      description: '',
      skillsText: 'Node.js, React, PostgreSQL',
      minExperienceYears: 2,
      maxExperienceYears: 5,
      salaryMin: '',
      salaryMax: '',
      salaryCurrency: 'USD',
      employmentType: 'FULL_TIME',
      workMode: 'HYBRID',
      location: 'Remote',
      status: 'PUBLISHED',
      requirements: [
        { category: 'RESPONSIBILITY', description: 'Design, build, and maintain scalable production services.', isMandatory: true },
      ],
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'requirements',
  });

  useEffect(() => {
    if (!isEdit) return;
    jobApi.getById(jobId).then((res) => {
      const j = res.data;
      reset({
        title: j.title,
        department: j.department,
        description: j.description,
        skillsText: (j.skills || []).map((s) => s.skillName).join(', '),
        minExperienceYears: j.minExperienceYears,
        maxExperienceYears: j.maxExperienceYears ?? '',
        salaryMin: j.salaryRange?.min ?? '',
        salaryMax: j.salaryRange?.max ?? '',
        salaryCurrency: j.salaryRange?.currency || 'USD',
        employmentType: j.employmentType,
        workMode: j.workMode,
        location: j.location,
        status: j.status,
        requirements: (j.requirements || []).map((r) => ({
          category: r.category,
          description: r.description,
          isMandatory: r.isMandatory,
        })),
      });
    });
  }, [isEdit, jobId, reset]);

  const handleGenerateAiJd = async () => {
    const vals = getValues();
    if (!vals.title || !vals.department) {
      showToast({ title: 'Enter Job Title & Department first', type: 'error' });
      return;
    }
    setAiLoading(true);
    try {
      const res = await jobApi.generateAiDescription({
        title: vals.title,
        department: vals.department,
        experienceYears: Number(vals.minExperienceYears || 3),
        employmentType: vals.employmentType,
        workMode: vals.workMode,
        location: vals.location,
        keySkills: vals.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setValue('description', res.data.description, { shouldValidate: true });
      if (res.data.suggestedSkills?.length) {
        setValue('skillsText', res.data.suggestedSkills.join(', '), { shouldValidate: true });
      }
      if (res.data.responsibilities?.length) {
        replace(
          res.data.responsibilities.map((r) => ({
            category: 'RESPONSIBILITY',
            description: r,
            isMandatory: true,
          }))
        );
      }
      showToast({ title: 'Complete JD generated with AI', type: 'success' });
    } catch (err) {
      showToast({ title: 'AI generation failed', message: err.response?.data?.message, type: 'error' });
    } finally {
      setAiLoading(false);
    }
  };

  const onSubmit = async (values) => {
    const skills = values.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((skillName) => ({ skillName, isRequired: true, weight: 1 }));

    const hasSalary = values.salaryMin !== '' || values.salaryMax !== '';
    const salaryRange = hasSalary
      ? {
          min: values.salaryMin !== '' ? Number(values.salaryMin) : undefined,
          max: values.salaryMax !== '' ? Number(values.salaryMax) : undefined,
          currency: values.salaryCurrency || 'USD',
        }
      : null;

    const payload = {
      title: values.title,
      department: values.department,
      description: values.description,
      minExperienceYears: values.minExperienceYears,
      maxExperienceYears: values.maxExperienceYears !== '' ? Number(values.maxExperienceYears) : null,
      salaryRange,
      employmentType: values.employmentType,
      workMode: values.workMode,
      location: values.location,
      status: values.status,
      skills,
      requirements: values.requirements || [],
    };

    try {
      if (isEdit) {
        await jobApi.update(jobId, payload);
        showToast({ title: 'Job updated', type: 'success' });
      } else {
        await jobApi.create(payload);
        showToast({ title: 'Job published to portal', type: 'success' });
      }
      navigate(APP_ROUTES.JOBS);
    } catch (err) {
      showToast({ title: 'Failed to save job', message: err.response?.data?.message, type: 'error' });
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <button
        type="button"
        onClick={() => navigate(APP_ROUTES.JOBS)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Jobs
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900 mb-1">{isEdit ? 'Edit Job Description' : 'Create Job Description'}</h1>
        <p className="text-sm text-slate-500 mb-6">
          Published JDs appear immediately on the Candidate Portal with full role, compensation, and requirement details.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
              <input
                {...register('title')}
                placeholder="Senior Full Stack Engineer"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
              {errors.title && <p className="text-xs text-rose-600 mt-1">{errors.title.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <input
                {...register('department')}
                placeholder="Engineering"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
              {errors.department && <p className="text-xs text-rose-600 mt-1">{errors.department.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Min Exp (Years)</label>
              <input
                type="number"
                step="0.5"
                {...register('minExperienceYears')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Max Exp (Years)</label>
              <input
                type="number"
                step="0.5"
                placeholder="Optional"
                {...register('maxExperienceYears')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Employment Type</label>
              <select
                {...register('employmentType')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              >
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Work Mode</label>
              <select
                {...register('workMode')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              >
                <option value="REMOTE">Remote</option>
                <option value="HYBRID">Hybrid</option>
                <option value="ONSITE">Onsite</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
              <input
                {...register('location')}
                placeholder="San Francisco, CA / Remote"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select
                {...register('status')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              >
                <option value="PUBLISHED">Published (Show on Portal)</option>
                <option value="DRAFT">Draft</option>
                <option value="ON_HOLD">On Hold</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Salary Currency</label>
              <select
                {...register('salaryCurrency')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Min Salary (Annual)</label>
              <input
                type="number"
                placeholder="e.g. 90000"
                {...register('salaryMin')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Max Salary (Annual)</label>
              <input
                type="number"
                placeholder="e.g. 140000"
                {...register('salaryMax')}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Required Skills (comma-separated)</label>
            <input
              {...register('skillsText')}
              placeholder="Node.js, React, PostgreSQL, Docker"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
            {errors.skillsText && <p className="text-xs text-rose-600 mt-1">{errors.skillsText.message}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700">Job Description</label>
              <button
                type="button"
                disabled={aiLoading}
                onClick={handleGenerateAiJd}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {aiLoading ? 'Generating with AI...' : 'Generate Full JD with AI'}
              </button>
            </div>
            <textarea
              rows={7}
              {...register('description')}
              placeholder="Describe role mission, team context, day-to-day responsibilities, and benefits..."
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:outline-none"
            />
            {errors.description && <p className="text-xs text-rose-600 mt-1">{errors.description.message}</p>}
          </div>

          <div className="rounded-xl border border-slate-200 p-4 space-y-3 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Role Requirements & Responsibilities</h2>
                <p className="text-xs text-slate-500">Shown in structured sections on the Candidate Portal.</p>
              </div>
              <button
                type="button"
                onClick={() => append({ category: 'RESPONSIBILITY', description: '', isMandatory: true })}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Plus className="h-3.5 w-3.5" /> Add Item
              </button>
            </div>

            {fields.map((field, idx) => (
              <div key={field.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                <select
                  {...register(`requirements.${idx}.category`)}
                  className="sm:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs"
                >
                  <option value="RESPONSIBILITY">Responsibility</option>
                  <option value="EXPERIENCE">Experience</option>
                  <option value="EDUCATION">Education</option>
                  <option value="CERTIFICATION">Certification</option>
                </select>
                <input
                  {...register(`requirements.${idx}.description`)}
                  placeholder="Requirement or responsibility detail..."
                  className="sm:col-span-7 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
                <label className="sm:col-span-1 flex items-center gap-1 text-xs text-slate-600 pt-2">
                  <input type="checkbox" {...register(`requirements.${idx}.isMandatory`)} />
                  Req
                </label>
                <button
                  type="button"
                  onClick={() => remove(idx)}
                  className="sm:col-span-1 p-2 rounded-lg text-rose-600 hover:bg-rose-50 justify-self-end"
                  title="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.JOBS)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Save & Publish Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
