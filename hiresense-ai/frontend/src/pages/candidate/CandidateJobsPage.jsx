import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Briefcase, MapPin, Building2, Clock, DollarSign, Search, Upload, CheckCircle2, X } from 'lucide-react';
import { jobApi } from '../../api/jobApi.js';
import { candidateApi } from '../../api/candidateApi.js';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export function CandidateJobsPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState('');
  const [workMode, setWorkMode] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  const { data: jobsRes, isLoading } = useQuery({
    queryKey: ['portal-jobs', { search, workMode, employmentType }],
    queryFn: () =>
      jobApi.listPortal({
        search: search || undefined,
        workMode: workMode || undefined,
        employmentType: employmentType || undefined,
        limit: 50,
      }),
  });

  const { data: profileRes } = useQuery({
    queryKey: ['portal-profile'],
    queryFn: () => candidateApi.getPortalProfile(),
  });

  const { data: appsRes } = useQuery({
    queryKey: ['portal-applications'],
    queryFn: () => candidateApi.getPortalApplications(),
  });

  const applyMutation = useMutation({
    mutationFn: ({ jobId, file }) => candidateApi.applyToJob(jobId, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal-applications'] });
      queryClient.invalidateQueries({ queryKey: ['portal-jobs'] });
      queryClient.invalidateQueries({ queryKey: ['portal-profile'] });
      setResumeFile(null);
      setSelectedJob(null);
      showToast({
        title: 'Applied successfully!',
        message: 'This JD has moved to your Applied JDs section.',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Could not apply', message: err.response?.data?.message, type: 'error' });
    },
  });

  const allJobs = jobsRes?.data || [];
  const profile = profileRes?.data;
  const appliedJobIds = new Set((appsRes?.data || []).map((a) => a.jobId));
  const jobs = allJobs.filter((job) => !appliedJobIds.has(job.id));

  const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return null;
    const cur = salary.currency || 'USD';
    if (salary.min && salary.max) return `${cur} ${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}`;
    if (salary.min) return `From ${cur} ${salary.min.toLocaleString()}`;
    return `Up to ${cur} ${salary.max.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Open Job Descriptions</h1>
        <p className="text-sm text-slate-500">
          Explore published roles, inspect full JD requirements, and apply using your OCR-extracted resume.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search role, skill, department, or location..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
          />
        </div>
        <select
          value={workMode}
          onChange={(e) => setWorkMode(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">All Work Modes</option>
          <option value="REMOTE">Remote</option>
          <option value="HYBRID">Hybrid</option>
          <option value="ONSITE">Onsite</option>
        </select>
        <select
          value={employmentType}
          onChange={(e) => setEmploymentType(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">All Types</option>
          <option value="FULL_TIME">Full Time</option>
          <option value="PART_TIME">Part Time</option>
          <option value="CONTRACT">Contract</option>
          <option value="INTERNSHIP">Internship</option>
        </select>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title={allJobs.length > 0 ? 'You have applied to all available JDs' : 'No open jobs available right now'}
          description={
            allJobs.length > 0
              ? 'Check your Applied JDs section to track status and take assigned assessments.'
              : 'Check back soon or ask your recruiter to publish open JDs.'
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => {
            const isApplied = appliedJobIds.has(job.id);
            const salary = formatSalary(job.salaryRange);
            return (
              <div
                key={job.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-300 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">{job.title}</h2>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <Building2 className="h-3.5 w-3.5 text-indigo-600" />
                        {job.company?.name || 'Hiring Company'} · {job.department}
                      </p>
                    </div>
                    {isApplied && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Applied
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
                      <MapPin className="h-3 w-3" /> {job.location} ({job.workMode})
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
                      <Clock className="h-3 w-3" /> {job.minExperienceYears}
                      {job.maxExperienceYears ? `-${job.maxExperienceYears}` : '+'} yrs
                    </span>
                    {salary && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 font-medium">
                        <DollarSign className="h-3 w-3" /> {salary}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 line-clamp-3">{job.description}</p>

                  {job.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.slice(0, 6).map((s) => (
                        <span
                          key={s.id}
                          className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700"
                        >
                          {s.skillName}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs text-slate-400">
                    {job.employmentType.replace(/_/g, ' ')} · {job.applicantsCount || 0} applicants
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedJob(job);
                      setResumeFile(null);
                    }}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    {isApplied ? 'View JD Details' : 'View JD & Apply'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{selectedJob.title}</h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  {selectedJob.company?.name || 'Hiring Company'} · {selectedJob.department} · {selectedJob.location} (
                  {selectedJob.workMode})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                {selectedJob.employmentType.replace(/_/g, ' ')}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                Experience: {selectedJob.minExperienceYears}
                {selectedJob.maxExperienceYears ? ` - ${selectedJob.maxExperienceYears}` : '+'} years
              </span>
              {formatSalary(selectedJob.salaryRange) && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
                  {formatSalary(selectedJob.salaryRange)}
                </span>
              )}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">Job Description</h3>
              <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{selectedJob.description}</p>
            </div>

            {selectedJob.skills?.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">Required Skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {selectedJob.skills.map((s) => (
                    <span key={s.id} className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                      {s.skillName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedJob.requirements?.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">Requirements & Responsibilities</h3>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {selectedJob.requirements.map((req) => (
                    <li key={req.id} className="flex items-start gap-2">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 mt-0.5">
                        {req.category}
                      </span>
                      <span>{req.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-slate-200 pt-4 space-y-3">
              {appliedJobIds.has(selectedJob.id) ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-800 font-medium">
                  You have already applied for this role. Track your status in &ldquo;My Applications&rdquo;.
                </div>
              ) : (
                <>
                  {profile?.originalFileName && (
                    <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-900">
                      Saved Portal Resume ready: <strong>{profile.originalFileName}</strong> (or upload a different file below)
                    </div>
                  )}

                  <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-4 text-xs text-slate-600 cursor-pointer hover:border-indigo-400">
                    <Upload className="h-4 w-4 text-indigo-600" />
                    <span>
                      {resumeFile
                        ? `Selected: ${resumeFile.name}`
                        : 'Upload Resume (PDF, DOCX, PNG, JPG) — optional if saved on profile'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                      className="hidden"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                    />
                  </label>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(null)}
                      className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      disabled={applyMutation.isPending || (!resumeFile && !profile?.originalFileName)}
                      onClick={() => applyMutation.mutate({ jobId: selectedJob.id, file: resumeFile })}
                      className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                      {applyMutation.isPending ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
