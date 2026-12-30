import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  SlidersHorizontal,
  Users,
  UserCircle,
  CheckCircle2,
  Save,
  RotateCcw,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react';
import { companyApi } from '../api/companyApi.js';
import {
  HR_MASTER_ITEMS,
  CANDIDATE_MASTER_ITEMS,
  DEFAULT_SIDEBAR_CONFIG,
} from '../constants/sidebarMaster.js';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';

export function AdminMasterPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const { data: res, isLoading } = useQuery({
    queryKey: ['master-sidebar-config'],
    queryFn: () => companyApi.getSidebarConfig(),
  });

  const [draft, setDraft] = useState(DEFAULT_SIDEBAR_CONFIG);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (res?.data && !hasChanges) {
      setDraft({
        hr: { ...DEFAULT_SIDEBAR_CONFIG.hr, ...(res.data.hr || {}) },
        candidate: { ...DEFAULT_SIDEBAR_CONFIG.candidate, ...(res.data.candidate || {}) },
      });
    }
  }, [res?.data, hasChanges]);

  const saveMutation = useMutation({
    mutationFn: (payload) => companyApi.updateSidebarConfig(payload),
    onSuccess: (saved) => {
      setHasChanges(false);
      queryClient.setQueryData(['master-sidebar-config'], saved);
      queryClient.invalidateQueries({ queryKey: ['master-sidebar-config'] });
      showToast({
        title: 'Master Sidebar Updated',
        message: 'HR and Candidate portal navigation visibility has been updated across the platform.',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({
        title: 'Failed to save Master configuration',
        message: err.response?.data?.message || err.message,
        type: 'error',
      });
    },
  });

  const toggleItem = (section, key) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: !prev[section]?.[key],
      },
    }));
    setHasChanges(true);
  };

  const setAllSection = (section, enabled) => {
    const items = section === 'hr' ? HR_MASTER_ITEMS : CANDIDATE_MASTER_ITEMS;
    setDraft((prev) => ({
      ...prev,
      [section]: items.reduce((acc, item) => ({ ...acc, [item.key]: enabled }), {}),
    }));
    setHasChanges(true);
  };

  const resetAllDefaults = () => {
    setDraft(DEFAULT_SIDEBAR_CONFIG);
    setHasChanges(true);
  };

  const hrEnabledCount = HR_MASTER_ITEMS.filter((i) => draft.hr[i.key] !== false).length;
  const candEnabledCount = CANDIDATE_MASTER_ITEMS.filter(
    (i) => draft.candidate[i.key] !== false
  ).length;

  const renderSectionCard = ({
    title,
    subtitle,
    sectionKey,
    items,
    enabledCount,
    icon: Icon,
    accentClass,
  }) => (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
        <div className="flex items-center gap-3">
          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${accentClass}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">{title}</h2>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-bold text-indigo-700">
            {enabledCount} / {items.length} Active
          </span>
          <button
            type="button"
            onClick={() => setAllSection(sectionKey, true)}
            className="text-xs font-semibold text-slate-600 hover:text-indigo-700 px-2 py-1 rounded-lg hover:bg-slate-100"
          >
            Show All
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-100 flex-1">
        {items.map((item) => {
          const isOn = draft[sectionKey]?.[item.key] !== false;
          return (
            <div
              key={item.key}
              className={`px-6 py-4 flex items-center justify-between gap-4 transition ${
                isOn ? 'bg-white' : 'bg-slate-50/60'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-bold ${isOn ? 'text-slate-900' : 'text-slate-400 line-through'}`}>
                    {item.label}
                  </p>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                    {item.to}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                onClick={() => toggleItem(sectionKey, item.key)}
                className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-200 ${
                  isOn ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
                title={isOn ? 'Click to hide from sidebar' : 'Click to show in sidebar'}
              >
                <span
                  className={`inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-white shadow transition-transform duration-200 ${
                    isOn ? 'translate-x-7 text-indigo-600' : 'translate-x-0 text-slate-400'
                  }`}
                >
                  {isOn ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-amber-200">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-300" /> Admin Master Control
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
              <SlidersHorizontal className="h-7 w-7 text-indigo-300" />
              Master Sidebar Configuration
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Decide dynamically which sidebar modules and pages are visible to HR Recruiters and Candidates
              across the entire platform.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={resetAllDefaults}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition"
            >
              <RotateCcw className="h-4 w-4" /> Enable All Defaults
            </button>
            <button
              type="button"
              disabled={saveMutation.isPending}
              onClick={() => saveMutation.mutate(draft)}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg transition disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saveMutation.isPending ? 'Saving Master Rules...' : 'Save Master Sidebar'}
            </button>
          </div>
        </div>
      </div>

      {hasChanges && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900 flex flex-wrap items-center justify-between gap-2">
          <span>You have unsaved Master Sidebar changes. Click &quot;Save Master Sidebar&quot; to apply.</span>
          <button
            type="button"
            disabled={saveMutation.isPending}
            onClick={() => saveMutation.mutate(draft)}
            className="rounded-xl bg-amber-600 px-3.5 py-1.5 text-white font-bold hover:bg-amber-700"
          >
            Save Now
          </button>
        </div>
      )}

      {isLoading ? (
        <LoadingSkeleton rows={6} />
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {renderSectionCard({
              title: 'HR Workspace Sidebar',
              subtitle: 'Controls what HR Recruiters & Interviewers see',
              sectionKey: 'hr',
              items: HR_MASTER_ITEMS,
              enabledCount: hrEnabledCount,
              icon: Users,
              accentClass: 'bg-indigo-600 text-white',
            })}

            {renderSectionCard({
              title: 'Candidate Portal Sidebar',
              subtitle: 'Controls what registered Candidates see',
              sectionKey: 'candidate',
              items: CANDIDATE_MASTER_ITEMS,
              enabledCount: candEnabledCount,
              icon: UserCircle,
              accentClass: 'bg-emerald-600 text-white',
            })}
          </div>

          {/* Live Sidebar Preview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Live Resulting Sidebars Preview</h3>
              <p className="text-xs text-slate-500">
                Exact navigation items rendered in HR &amp; Candidate sidebars with your current settings.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-900 p-4 text-slate-200 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 mb-2">
                  HR Workspace Preview ({hrEnabledCount} visible)
                </p>
                {HR_MASTER_ITEMS.filter((i) => draft.hr[i.key] !== false).map((i) => (
                  <div
                    key={i.key}
                    className="flex items-center gap-2 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    {i.label}
                  </div>
                ))}
                {hrEnabledCount === 0 && (
                  <p className="text-xs text-rose-300 py-2">Warning: All HR items are hidden.</p>
                )}
              </div>

              <div className="rounded-2xl bg-slate-900 p-4 text-slate-200 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-2">
                  Candidate Portal Preview ({candEnabledCount} visible)
                </p>
                {CANDIDATE_MASTER_ITEMS.filter((i) => draft.candidate[i.key] !== false).map((i) => (
                  <div
                    key={i.key}
                    className="flex items-center gap-2 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-medium"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    {i.label}
                  </div>
                ))}
                {candEnabledCount === 0 && (
                  <p className="text-xs text-rose-300 py-2">Warning: All Candidate items are hidden.</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
