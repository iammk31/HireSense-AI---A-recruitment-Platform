import { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Upload, FileText, Sparkles, Save, RefreshCw } from 'lucide-react';
import { candidateApi } from '../../api/candidateApi.js';
import { useToast } from '../../context/ToastContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';

export function CandidateResumePage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [file, setFile] = useState(null);
  const [showRawText, setShowRawText] = useState(false);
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

  const { data: profileRes, isLoading, refetch } = useQuery({
    queryKey: ['portal-profile'],
    queryFn: () => candidateApi.getPortalProfile(),
    refetchInterval: (query) => {
      const status = query.state.data?.data?.parsingStatus;
      return status === 'PROCESSING' ? 2500 : false;
    },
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

  const uploadMutation = useMutation({
    mutationFn: (selectedFile) => candidateApi.uploadPortalResume(selectedFile),
    onSuccess: () => {
      setFile(null);
      queryClient.invalidateQueries({ queryKey: ['portal-profile'] });
      showToast({
        title: 'Resume uploaded for OCR extraction',
        message: 'Extracting all details automatically...',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Upload failed', message: err.response?.data?.message, type: 'error' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload) => candidateApi.updatePortalProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal-profile'] });
      showToast({ title: 'Profile details saved', type: 'success' });
    },
    onError: (err) => {
      showToast({ title: 'Save failed', message: err.response?.data?.message, type: 'error' });
    },
  });

  if (isLoading) return <LoadingSkeleton rows={6} />;

  const extracted = profile?.extractedProfile || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Resume & OCR Extraction</h1>
          <p className="text-sm text-slate-500">
            Upload PDF, DOCX, or scanned resume images (PNG/JPG/WEBP). All skills, experience, education & projects are extracted automatically via OCR.
          </p>
        </div>
        {profile?.parsingStatus && <StatusBadge status={profile.parsingStatus} />}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">Upload Resume for OCR Parsing</h2>
            {profile?.extractionMethod && (
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                Method: {profile.extractionMethod}
              </span>
            )}
          </div>
          {profile?.parsingStatus === 'PROCESSING' && (
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600"
            >
              <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Refresh OCR Status
            </button>
          )}
        </div>

        <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 cursor-pointer hover:border-indigo-400">
          <Upload className="h-7 w-7 text-indigo-600 mb-2" />
          <p className="text-sm font-semibold text-slate-800">
            {file ? file.name : profile?.originalFileName ? `Current: ${profile.originalFileName} (Click to replace)` : 'Choose Resume File'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Supports PDF (digital & scanned), DOCX, DOC, PNG, JPG, WEBP</p>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>

        {file && (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={uploadMutation.isPending}
              onClick={() => uploadMutation.mutate(file)}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {uploadMutation.isPending ? 'Uploading & Running OCR...' : 'Extract Details via OCR'}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Contact & Profile Details</h2>
          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input
                value={formState.fullName}
                onChange={(e) => setFormState((s) => ({ ...s, fullName: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
              <input
                value={profile?.email || ''}
                disabled
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
                <input
                  value={formState.phone}
                  onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Experience (Yrs)</label>
                <input
                  type="number"
                  step="0.5"
                  value={formState.totalExperienceYears}
                  onChange={(e) => setFormState((s) => ({ ...s, totalExperienceYears: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Current Title</label>
              <input
                value={formState.currentTitle}
                onChange={(e) => setFormState((s) => ({ ...s, currentTitle: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Location</label>
              <input
                value={formState.location}
                onChange={(e) => setFormState((s) => ({ ...s, location: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">LinkedIn URL</label>
              <input
                value={formState.linkedinUrl}
                onChange={(e) => setFormState((s) => ({ ...s, linkedinUrl: e.target.value }))}
                placeholder="https://linkedin.com/in/..."
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">GitHub URL</label>
              <input
                value={formState.githubUrl}
                onChange={(e) => setFormState((s) => ({ ...s, githubUrl: e.target.value }))}
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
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
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Save className="h-3.5 w-3.5" /> Save Profile
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <h2 className="text-base font-semibold text-slate-900">AI & OCR Extracted Summary</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {profile?.aiSummary || 'Upload your resume above to automatically extract your skills, experience, education, and projects.'}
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
              <h2 className="text-base font-semibold text-slate-900">Extracted Work Experience</h2>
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
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                <h2 className="text-sm font-semibold text-slate-900">Education</h2>
                {extracted.education.map((ed, idx) => (
                  <div key={idx} className="text-xs border-b border-slate-100 pb-2 last:border-0">
                    <p className="font-semibold text-slate-800">{ed.degree} {ed.field ? `in ${ed.field}` : ''}</p>
                    <p className="text-slate-500">{ed.institution} {ed.year ? `(${ed.year})` : ''}</p>
                  </div>
                ))}
              </div>
            )}

            {extracted.projects?.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                <h2 className="text-sm font-semibold text-slate-900">Projects</h2>
                {extracted.projects.map((proj, idx) => (
                  <div key={idx} className="text-xs border-b border-slate-100 pb-2 last:border-0">
                    <p className="font-semibold text-slate-800">{proj.name}</p>
                    <p className="text-slate-600 mt-0.5">{proj.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {profile?.rawOcrText && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-500" />
                  <h2 className="text-sm font-semibold text-slate-900">Raw OCR Extracted Text</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRawText((v) => !v)}
                  className="text-xs font-semibold text-indigo-600"
                >
                  {showRawText ? 'Hide' : 'Show Raw Text'}
                </button>
              </div>
              {showRawText && (
                <pre className="mt-3 max-h-64 overflow-y-auto rounded-xl bg-slate-900 text-slate-100 p-4 text-xs whitespace-pre-wrap">
                  {profile.rawOcrText}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
