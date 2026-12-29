import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Globe,
  Github,
  Linkedin,
  Save,
  Award,
  GraduationCap,
  FolderGit2,
  FileText,
  Sparkles,
} from 'lucide-react';
import { candidateApi } from '../../api/candidateApi.js';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';

export function CandidateProfilePage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    location: '',
    currentTitle: '',
    totalExperienceYears: '',
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
  });

  const { data: profileRes, isLoading } = useQuery({
    queryKey: ['portal-profile'],
    queryFn: () => candidateApi.getPortalProfile(),
  });

  const { data: appsRes } = useQuery({
    queryKey: ['portal-applications'],
    queryFn: () => candidateApi.getPortalApplications(),
  });

  const { data: testsRes } = useQuery({
    queryKey: ['portal-assessments'],
    queryFn: () => aiInterviewApi.listPortalAssessments(),
  });

  const profile = profileRes?.data;

  useEffect(() => {
    if (!profile) return;
    setFormState({
      fullName: profile.fullName || '',
      phone: profile.phone || '',
      location: profile.location || '',
      currentTitle: profile.currentTitle || '',
      totalExperienceYears: profile.totalExperienceYears ?? '',
      linkedinUrl: profile.linkedinUrl || '',
      githubUrl: profile.githubUrl || '',
      portfolioUrl: profile.portfolioUrl || '',
    });
  }, [profile]);

  const updateMutation = useMutation({
    mutationFn: (payload) => candidateApi.updatePortalProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal-profile'] });
      showToast({ title: 'Profile updated successfully', type: 'success' });
    },
    onError: (err) => {
      showToast({ title: 'Failed to save profile', message: err.response?.data?.message, type: 'error' });
    },
  });

  if (isLoading) return <LoadingSkeleton rows={6} />;

  const extracted = profile?.extractedProfile || {};
  const applicationsCount = (appsRes?.data || []).length;
  const assessmentsCount = (testsRes?.data || []).length;
  const skillsCount = (extracted.technicalSkills?.length || 0) + (extracted.softSkills?.length || 0);

  const completionFields = [
    profile?.fullName,
    profile?.phone,
    profile?.location,
    profile?.currentTitle,
    profile?.originalFileName,
    profile?.linkedinUrl || profile?.githubUrl,
  ];
  const completionPct = Math.round(
    (completionFields.filter(Boolean).length / completionFields.length) * 100
  );

  const initials = (profile?.fullName || profile?.email || 'C')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-indigo-600 text-white text-xl font-bold flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold text-slate-900">{profile?.fullName || 'Candidate'}</h1>
                {profile?.parsingStatus && <StatusBadge status={profile.parsingStatus} />}
              </div>
              <p className="text-sm font-medium text-indigo-600 mt-0.5">
                {profile?.currentTitle || 'Add your current role or upload your resume'}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" /> {profile?.email}
                </span>
                {profile?.phone && (
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> {profile.phone}
                  </span>
                )}
                {profile?.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {profile.location}
                  </span>
                )}
                {profile?.totalExperienceYears != null && (
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" /> {profile.totalExperienceYears} yrs experience
                  </span>
                )}
              </div>
            </div>
          </div>

          <Link
            to={APP_ROUTES.CANDIDATE_RESUME}
            className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            <FileText className="h-4 w-4" />
            {profile?.originalFileName ? 'Manage Resume (OCR)' : 'Upload Resume'}
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-100">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-medium text-slate-500 uppercase">Profile Completeness</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{completionPct}%</p>
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${completionPct}%` }} />
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-medium text-slate-500 uppercase">Applied JDs</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{applicationsCount}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-medium text-slate-500 uppercase">Assessments</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{assessmentsCount}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] font-medium text-slate-500 uppercase">Extracted Skills</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{skillsCount}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 h-fit">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Edit Personal Details</h2>
            <p className="text-xs text-slate-500">Auto-populated from OCR or customized manually.</p>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input
                value={formState.fullName}
                onChange={(e) => setFormState((s) => ({ ...s, fullName: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
                <input
                  value={formState.phone}
                  onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                  placeholder="+1 555 0100"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Experience (Yrs)</label>
                <input
                  type="number"
                  step="0.5"
                  value={formState.totalExperienceYears}
                  onChange={(e) => setFormState((s) => ({ ...s, totalExperienceYears: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Current Title</label>
              <input
                value={formState.currentTitle}
                onChange={(e) => setFormState((s) => ({ ...s, currentTitle: e.target.value }))}
                placeholder="Full Stack Engineer"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Location</label>
              <input
                value={formState.location}
                onChange={(e) => setFormState((s) => ({ ...s, location: e.target.value }))}
                placeholder="Bengaluru / Remote"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1 flex items-center gap-1">
                <Linkedin className="h-3.5 w-3.5 text-indigo-600" /> LinkedIn URL
              </label>
              <input
                value={formState.linkedinUrl}
                onChange={(e) => setFormState((s) => ({ ...s, linkedinUrl: e.target.value }))}
                placeholder="https://linkedin.com/in/username"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1 flex items-center gap-1">
                <Github className="h-3.5 w-3.5 text-slate-800" /> GitHub URL
              </label>
              <input
                value={formState.githubUrl}
                onChange={(e) => setFormState((s) => ({ ...s, githubUrl: e.target.value }))}
                placeholder="https://github.com/username"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1 flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 text-emerald-600" /> Portfolio / Website
              </label>
              <input
                value={formState.portfolioUrl}
                onChange={(e) => setFormState((s) => ({ ...s, portfolioUrl: e.target.value }))}
                placeholder="https://yourportfolio.dev"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <button
              type="button"
              disabled={updateMutation.isPending}
              onClick={() =>
                updateMutation.mutate({
                  ...formState,
                  totalExperienceYears:
                    formState.totalExperienceYears === '' ? null : Number(formState.totalExperienceYears),
                })
              }
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {updateMutation.isPending ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <h2 className="text-base font-semibold text-slate-900">Professional Summary & Skills</h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {profile?.aiSummary ||
                'No summary extracted yet. Visit the Resume section to upload your resume and populate your profile automatically via OCR.'}
            </p>

            {extracted.technicalSkills?.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500 mb-1.5">Technical Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {extracted.technicalSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {extracted.softSkills?.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500 mb-1.5">Soft Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {extracted.softSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {extracted.experience?.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-indigo-600" /> Work Experience
              </h2>
              <div className="space-y-3">
                {extracted.experience.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-indigo-200 pl-3.5">
                    <p className="text-sm font-semibold text-slate-900">
                      {exp.role} · <span className="text-indigo-600">{exp.company}</span>
                    </p>
                    {exp.duration && <p className="text-xs text-slate-400">{exp.duration}</p>}
                    <ul className="mt-1 list-disc list-inside text-xs text-slate-600 space-y-0.5">
                      {(exp.highlights || []).map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extracted.education?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2.5">
                <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-indigo-600" /> Education
                </h2>
                {extracted.education.map((ed, idx) => (
                  <div key={idx} className="text-xs border-b border-slate-100 pb-2 last:border-0">
                    <p className="font-semibold text-slate-800">{ed.degree} {ed.field ? `in ${ed.field}` : ''}</p>
                    <p className="text-slate-500">{ed.institution} {ed.year ? `(${ed.year})` : ''}</p>
                  </div>
                ))}
              </div>
            )}

            {extracted.projects?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2.5">
                <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <FolderGit2 className="h-4 w-4 text-indigo-600" /> Projects
                </h2>
                {extracted.projects.map((proj, idx) => (
                  <div key={idx} className="text-xs border-b border-slate-100 pb-2 last:border-0">
                    <p className="font-semibold text-slate-800">{proj.name}</p>
                    <p className="text-slate-600 mt-0.5">{proj.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {extracted.certifications?.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
              <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-amber-600" /> Certifications
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {extracted.certifications.map((cert) => (
                  <span key={cert} className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-medium text-amber-800">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
