import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Upload, FileText, Sparkles, RefreshCw, Download, UserCircle } from 'lucide-react';
import { candidateApi } from '../../api/candidateApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { useToast } from '../../context/ToastContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';

export function CandidateResumePage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [file, setFile] = useState(null);

  const { data: profileRes, isLoading, refetch } = useQuery({
    queryKey: ['portal-profile'],
    queryFn: () => candidateApi.getPortalProfile(),
    refetchInterval: (query) => {
      const status = query.state.data?.data?.parsingStatus;
      return status === 'PROCESSING' ? 2500 : false;
    },
  });

  const profile = profileRes?.data;

  const uploadMutation = useMutation({
    mutationFn: (selectedFile) => candidateApi.uploadPortalResume(selectedFile),
    onSuccess: () => {
      setFile(null);
      queryClient.invalidateQueries({ queryKey: ['portal-profile'] });
      showToast({
        title: 'Resume uploaded for OCR extraction',
        message: 'All details are being extracted and synced to your Profile.',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Upload failed', message: err.response?.data?.message, type: 'error' });
    },
  });

  const handleDownload = async () => {
    try {
      const res = await candidateApi.downloadPortalResume();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = profile?.originalFileName || 'resume.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      showToast({ title: 'Could not download resume', type: 'error' });
    }
  };

  if (isLoading) return <LoadingSkeleton rows={6} />;

  const extracted = profile?.extractedProfile || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Resume & OCR Extraction</h1>
          <p className="text-sm text-slate-500">
            Upload your resume (PDF, DOCX, or scanned image). OCR automatically extracts all details and updates your Profile.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {profile?.parsingStatus && <StatusBadge status={profile.parsingStatus} />}
          <Link
            to={APP_ROUTES.CANDIDATE_PROFILE}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <UserCircle className="h-4 w-4 text-indigo-600" /> View Profile
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">Upload Resume Document</h2>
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

        <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 cursor-pointer hover:border-indigo-400 transition">
          <Upload className="h-8 w-8 text-indigo-600 mb-2" />
          <p className="text-sm font-semibold text-slate-800">
            {file ? file.name : profile?.originalFileName ? `Replace Resume (${profile.originalFileName})` : 'Choose Resume File'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Supports PDF (digital & scanned), DOCX, DOC, PNG, JPG, WEBP
          </p>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {profile?.originalFileName ? (
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                <FileText className="h-4 w-4 text-indigo-600" />
                {profile.originalFileName}
              </span>
              {profile.fileSizeBytes && (
                <span>({Math.round(profile.fileSizeBytes / 1024)} KB)</span>
              )}
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" /> Download
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-400">No resume uploaded yet.</span>
          )}

          {file && (
            <button
              type="button"
              disabled={uploadMutation.isPending}
              onClick={() => uploadMutation.mutate(file)}
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {uploadMutation.isPending ? 'Uploading & Running OCR...' : 'Upload & Extract via OCR'}
            </button>
          )}
        </div>
      </div>

      {profile?.extractedProfile && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">OCR Parsed Summary & Fields</h2>
            <Link to={APP_ROUTES.CANDIDATE_PROFILE} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              Edit in Profile →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="text-slate-400">Extracted Name</p>
              <p className="font-semibold text-slate-900 mt-0.5">{extracted.fullName || profile.fullName || '—'}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="text-slate-400">Detected Role</p>
              <p className="font-semibold text-slate-900 mt-0.5">{extracted.currentTitle || profile.currentTitle || '—'}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="text-slate-400">Skills Found</p>
              <p className="font-semibold text-slate-900 mt-0.5">
                {(extracted.technicalSkills?.length || 0) + (extracted.softSkills?.length || 0)} skills
              </p>
            </div>
          </div>
          {profile.aiSummary && <p className="text-sm text-slate-700 leading-relaxed">{profile.aiSummary}</p>}
        </div>
      )}
    </div>
  );
}
