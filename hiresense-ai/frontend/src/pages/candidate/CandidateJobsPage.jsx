import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Briefcase,
  MapPin,
  Building2,
  Clock,
  DollarSign,
  Search,
  Upload,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  FileText,
  X,
} from 'lucide-react';
import { jobApi } from '../../api/jobApi.js';
import { candidateApi } from '../../api/candidateApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

const WORK_MODE_STYLES = {
  REMOTE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  HYBRID: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  ONSITE: 'bg-amber-50 text-amber-700 border-amber-200',
};

const AVATAR_TONES = [
  'bg-indigo-600 text-white',
  'bg-emerald-600 text-white',
  'bg-violet-600 text-white',
  'bg-sky-600 text-white',
  'bg-rose-600 text-white',
];

function formatRelativeDate(dateStr) {
  if (!dateStr) return 'Recently posted';
  const days = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000));
  if (days === 0) return 'Posted today';
  if (days === 1) return 'Posted 1d ago';
  if (days < 30) return `Posted ${days}d ago`;
  return `Posted ${new Date(dateStr).toLocaleDateString()}`;
}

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
  const remoteCount = jobs.filter((j) => j.workMode === 'REMOTE').length;

  const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return null;
    const cur = salary.currency || 'USD';
    if (salary.min && salary.max) return `${cur} ${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}`;
    if (salary.min) return `From ${cur} ${salary.min.toLocaleString()}`;
    return `Up to ${cur} ${salary.max.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner + Search Controls */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-20 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> AI-Matched Career Opportunities
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Explore Open Job Descriptions
            </h1>
            <p className="text-sm text-indigo-100/85">
              Discover curated roles tailored to your skills. Apply in one click with your OCR-parsed resume.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 backdrop-blur text-center min-w-[96px]">
              <p className="text-lg font-extrabold leading-none">{jobs.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Open JDs</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 backdrop-blur text-center min-w-[96px]">
              <p className="text-lg font-extrabold leading-none">{remoteCount}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Remote</p>
            </div>
            <Link
              to={APP_ROUTES.CANDIDATE_RESUME}
              className={`rounded-2xl border px-4 py-2.5 backdrop-blur text-xs font-semibold flex items-center gap-2 transition ${
                profile?.originalFileName
                  ? 'bg-emerald-500/20 border-emerald-300/30 text-emerald-100 hover:bg-emerald-500/30'
                  : 'bg-amber-400/20 border-amber-300/30 text-amber-100 hover:bg-amber-400/30'
              }`}
            >
              <FileText className="h-4 w-4" />
              {profile?.originalFileName ? 'Resume Ready' : 'Upload Resume'}
            </Link>
          </div>
        </div>

        {/* Integrated Filter Bar */}
        <div className="relative mt-6 rounded-2xl bg-white p-2.5 shadow-md text-slate-900 flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search role title, skill, department, or location..."
              className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            {[
              { id: '', label: 'All' },
              { id: 'REMOTE', label: 'Remote' },
              { id: 'HYBRID', label: 'Hybrid' },
              { id: 'ONSITE', label: 'Onsite' },
            ].map((mode) => (
              <button
                key={mode.id || 'ALL'}
                type="button"
                onClick={() => setWorkMode(mode.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  workMode === mode.id
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <select
            value={employmentType}
            onChange={(e) => setEmploymentType(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Job Types</option>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
            <option value="INTERNSHIP">Internship</option>
          </select>

          {(search || workMode || employmentType) && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setWorkMode('');
                setEmploymentType('');
              }}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Job Grid */}
      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title={allJobs.length > 0 ? 'You have applied to all available JDs' : 'No open jobs match your filters'}
          description={
            allJobs.length > 0
              ? 'Check your Applied JDs section to track status and take assigned assessments.'
              : 'Try adjusting your search keywords or filters, or check back soon.'
          }
          action={
            allJobs.length > 0 ? (
              <Link
                to={APP_ROUTES.CANDIDATE_APPLICATIONS}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                View Applied JDs <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {jobs.map((job, idx) => {
            const salary = formatSalary(job.salaryRange);
            const companyName = job.company?.name || 'Hiring Company';
            const companyInitial = companyName.charAt(0).toUpperCase();
            const avatarTone = AVATAR_TONES[idx % AVATAR_TONES.length];
            const workModeBadge = WORK_MODE_STYLES[job.workMode] || 'bg-slate-100 text-slate-700 border-slate-200';
            const extraSkills = Math.max(0, (job.skills?.length || 0) - 5);

            return (
              <div
                key={job.id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-lg hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`h-11 w-11 rounded-xl ${avatarTone} flex items-center justify-center font-bold text-base shrink-0 shadow-sm`}
                      >
                        {companyInitial}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate">
                          {job.title}
                        </h2>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="font-medium text-slate-700 truncate">{companyName}</span>
                          <span>·</span>
                          <span className="truncate">{job.department}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${workModeBadge}`}
                    >
                      {job.workMode}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                      <Clock className="h-3.5 w-3.5 text-slate-500" /> {job.minExperienceYears}
                      {job.maxExperienceYears ? `-${job.maxExperienceYears}` : '+'} yrs
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                      {job.employmentType.replace(/_/g, ' ')}
                    </span>
                    {salary && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-700 font-semibold">
                        <DollarSign className="h-3.5 w-3.5" /> {salary}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{job.description}</p>

                  {job.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.slice(0, 5).map((s) => (
                        <span
                          key={s.id}
                          className="rounded-lg bg-indigo-50/80 border border-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700"
                        >
                          {s.skillName}
                        </span>
                      ))}
                      {extraSkills > 0 && (
                        <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          +{extraSkills} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {job.applicantsCount || 0} applicants
                    </span>
                    <span>·</span>
                    <span>{formatRelativeDate(job.publishedAt || job.createdAt)}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedJob(job);
                      setResumeFile(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
                  >
                    View & Apply <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Enhanced JD Detail & Apply Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="bg-gradient-to-r from-slate-900 to-indigo-900 p-6 text-white rounded-t-3xl flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-100">
                  {selectedJob.company?.name || 'Hiring Company'} · {selectedJob.department}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">{selectedJob.title}</h2>
                <p className="text-xs text-indigo-100/85">
                  {selectedJob.location} · {selectedJob.workMode} · {selectedJob.employmentType.replace(/_/g, ' ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-semibold text-slate-700">
                  Experience: {selectedJob.minExperienceYears}
                  {selectedJob.maxExperienceYears ? ` - ${selectedJob.maxExperienceYears}` : '+'} years
                </span>
                {formatSalary(selectedJob.salaryRange) && (
                  <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 font-semibold text-emerald-700">
                    Salary: {formatSalary(selectedJob.salaryRange)}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">About the Role</h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{selectedJob.description}</p>
              </div>

              {selectedJob.skills?.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2">Required Skills</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJob.skills.map((s) => (
                      <span
                        key={s.id}
                        className="rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700"
                      >
                        {s.skillName}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedJob.requirements?.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2">Requirements & Responsibilities</h3>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {selectedJob.requirements.map((req) => (
                      <li key={req.id} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-2.5">
                        <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <span className="inline-block rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 mr-1.5">
                            {req.category}
                          </span>
                          <span>{req.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-slate-200 pt-4 space-y-3">
                {profile?.originalFileName && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-center justify-between gap-2">
                    <span>
                      Saved Resume ready for 1-click apply: <strong>{profile.originalFileName}</strong>
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  </div>
                )}

                <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-4 text-xs text-slate-600 cursor-pointer hover:border-indigo-400 transition">
                  <Upload className="h-4 w-4 text-indigo-600" />
                  <span>
                    {resumeFile
                      ? `Selected: ${resumeFile.name}`
                      : 'Upload a Resume (PDF, DOCX, PNG, JPG) — optional if saved on profile'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                    className="hidden"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  />
                </label>

                <div className="flex justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={applyMutation.isPending || (!resumeFile && !profile?.originalFileName)}
                    onClick={() => applyMutation.mutate({ jobId: selectedJob.id, file: resumeFile })}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {applyMutation.isPending ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
