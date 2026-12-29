import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Sparkles,
  ArrowLeft,
  Plus,
  Trash2,
  Briefcase,
  DollarSign,
  FileText,
  ListChecks,
  MapPin,
  Clock,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { useToast } from '../context/ToastContext.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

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
    watch,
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
        {
          category: 'RESPONSIBILITY',
          description: 'Design, build, and maintain scalable production services.',
          isMandatory: true,
        },
      ],
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'requirements',
  });

  const liveValues = watch();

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
        keySkills: vals.skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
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

  const parsedSkills = (liveValues.skillsText || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const previewSalary = (() => {
    const min = liveValues.salaryMin;
    const max = liveValues.salaryMax;
    const cur = liveValues.salaryCurrency || 'USD';
    if (min === '' && max === '') return null;
    if (min !== '' && max !== '') return `${cur} ${Number(min).toLocaleString()} - ${Number(max).toLocaleString()}`;
    if (min !== '') return `From ${cur} ${Number(min).toLocaleString()}`;
    return `Up to ${cur} ${Number(max).toLocaleString()}`;
  })();

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-5 sm:p-7 text-white shadow-lg">
        <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.JOBS)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-100 hover:bg-white/20 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Jobs
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isEdit ? 'Edit Job Description' : 'Create Job Description'}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/85 max-w-2xl">
              Published JDs go live on the Candidate Portal immediately with full compensation, skills, and requirements.
            </p>
          </div>

          <button
            type="button"
            disabled={aiLoading}
            onClick={handleGenerateAiJd}
            className="inline-flex items-center gap-2 rounded-2xl bg-white text-indigo-950 hover:bg-indigo-50 px-4 py-2.5 text-xs sm:text-sm font-bold shadow-md disabled:opacity-60 transition"
          >
            <Sparkles className="h-4 w-4 text-indigo-600" />
            {aiLoading ? 'Generating with AI...' : 'Auto-Fill JD with AI'}
          </button>
        </div>
      </div>

      {/* Responsive 2-Column Studio Grid */}
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          {/* Section 1: Role Basics */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Briefcase className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Role Basics</h2>
                <p className="text-xs text-slate-500">Title, department, work setup, and publishing status.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Job Title
                </label>
                <input
                  {...register('title')}
                  placeholder="Senior Full Stack Engineer"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
                />
                {errors.title && <p className="text-xs text-rose-600 mt-1">{errors.title.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Department
                </label>
                <input
                  {...register('department')}
                  placeholder="Engineering"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
                />
                {errors.department && <p className="text-xs text-rose-600 mt-1">{errors.department.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Location
                </label>
                <input
                  {...register('location')}
                  placeholder="San Francisco, CA / Remote"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
                />
                {errors.location && <p className="text-xs text-rose-600 mt-1">{errors.location.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Employment Type
                </label>
                <select
                  {...register('employmentType')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                >
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="CONTRACT">Contract</option>
                  <option value="INTERNSHIP">Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Work Mode
                </label>
                <select
                  {...register('workMode')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                >
                  <option value="REMOTE">Remote</option>
                  <option value="HYBRID">Hybrid</option>
                  <option value="ONSITE">Onsite</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Visibility Status
              </label>
              <select
                {...register('status')}
                className="w-full sm:w-72 rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
              >
                <option value="PUBLISHED">Published (Visible on Candidate Portal)</option>
                <option value="DRAFT">Draft (Hidden from Candidates)</option>
                <option value="ON_HOLD">On Hold</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
          </section>

          {/* Section 2: Experience & Compensation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <DollarSign className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Experience & Compensation</h2>
                <p className="text-xs text-slate-500">Define seniority range and optional annual salary band.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Min Exp (Yrs)
                </label>
                <input
                  type="number"
                  step="0.5"
                  {...register('minExperienceYears')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Max Exp (Yrs)
                </label>
                <input
                  type="number"
                  step="0.5"
                  placeholder="Optional"
                  {...register('maxExperienceYears')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Currency
                </label>
                <select
                  {...register('salaryCurrency')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                >
                  <option value="USD">USD ($)</option>
                  <option value="INR">INR (₹)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Min Salary
                </label>
                <input
                  type="number"
                  placeholder="90000"
                  {...register('salaryMin')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Max Salary
                </label>
                <input
                  type="number"
                  placeholder="140000"
                  {...register('salaryMax')}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section 3: Skills & Description */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Skills & Role Description</h2>
                  <p className="text-xs text-slate-500">Used for semantic AI resume matching and test generation.</p>
                </div>
              </div>
              <button
                type="button"
                disabled={aiLoading}
                onClick={handleGenerateAiJd}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {aiLoading ? 'Generating...' : 'Generate with AI'}
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Required Skills (comma-separated)
              </label>
              <input
                {...register('skillsText')}
                placeholder="Node.js, React, PostgreSQL, Docker"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
              />
              {errors.skillsText && <p className="text-xs text-rose-600 mt-1">{errors.skillsText.message}</p>}
              {parsedSkills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {parsedSkills.map((skill, i) => (
                    <span
                      key={`${skill}-${i}`}
                      className="rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Full Job Description
              </label>
              <textarea
                rows={8}
                {...register('description')}
                placeholder="Describe role mission, team context, day-to-day responsibilities, and benefits..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm leading-relaxed focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
              />
              {errors.description && <p className="text-xs text-rose-600 mt-1">{errors.description.message}</p>}
            </div>
          </section>

          {/* Section 4: Structured Requirements */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <ListChecks className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">Requirements & Responsibilities</h2>
                  <p className="text-xs text-slate-500">Shown as structured bullet points on the Candidate Portal.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => append({ category: 'RESPONSIBILITY', description: '', isMandatory: true })}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Plus className="h-3.5 w-3.5" /> Add Item
              </button>
            </div>

            <div className="space-y-2.5">
              {fields.map((field, idx) => (
                <div
                  key={field.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center rounded-xl bg-slate-50 border border-slate-200/80 p-2.5"
                >
                  <select
                    {...register(`requirements.${idx}.category`)}
                    className="md:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium"
                  >
                    <option value="RESPONSIBILITY">Responsibility</option>
                    <option value="EXPERIENCE">Experience</option>
                    <option value="EDUCATION">Education</option>
                    <option value="CERTIFICATION">Certification</option>
                  </select>
                  <input
                    {...register(`requirements.${idx}.description`)}
                    placeholder="Requirement or responsibility detail..."
                    className="md:col-span-7 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-2">
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <input type="checkbox" {...register(`requirements.${idx}.isMandatory`)} />
                      Required
                    </label>
                    <button
                      type="button"
                      onClick={() => remove(idx)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      title="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile / Tablet Bottom Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 xl:hidden">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.JOBS)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60"
            >
              {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Save & Publish Job'}
            </button>
          </div>
        </div>

        {/* Right Sticky Live Preview + Publish Panel */}
        <aside className="xl:col-span-4 xl:sticky xl:top-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                <Eye className="h-3.5 w-3.5" /> Candidate Portal Preview
              </span>
              <StatusBadge status={liveValues.status || 'PUBLISHED'} />
            </div>

            <div className="space-y-3">
              <div>
                <span className="inline-block rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                  {liveValues.department || 'Department'}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {liveValues.title || 'Untitled Job Position'}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5 text-xs">
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                  <MapPin className="h-3 w-3" /> {liveValues.location || 'Location'} ({liveValues.workMode})
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                  <Clock className="h-3 w-3" /> {liveValues.minExperienceYears || 0}
                  {liveValues.maxExperienceYears ? `-${liveValues.maxExperienceYears}` : '+'} yrs
                </span>
                {previewSalary && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-700 font-semibold">
                    {previewSalary}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {liveValues.description || 'Your job description summary will appear here for candidates...'}
              </p>

              {parsedSkills.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {parsedSkills.slice(0, 6).map((s, i) => (
                    <span
                      key={`prev-${s}-${i}`}
                      className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs text-slate-600 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{(liveValues.requirements || []).length} structured requirement(s) included</span>
              </div>
            </div>

            <div className="hidden xl:flex flex-col gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60 transition"
              >
                {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Save & Publish Job'}
              </button>
              <button
                type="button"
                onClick={() => navigate(APP_ROUTES.JOBS)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
