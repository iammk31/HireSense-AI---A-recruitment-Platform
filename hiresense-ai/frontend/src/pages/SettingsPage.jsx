import { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { companyApi } from '../api/companyApi.js';
import { authApi } from '../api/authApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export function SettingsPage() {
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const { data: companyRes } = useQuery({
    queryKey: ['company-current'],
    queryFn: () => companyApi.getCurrent(),
  });
  const { data: settingsRes } = useQuery({
    queryKey: ['company-settings'],
    queryFn: () => companyApi.getSettings(),
  });

  const [companyForm, setCompanyForm] = useState({ name: '', industry: '', website: '', description: '' });
  const [accountForm, setAccountForm] = useState({ firstName: '', lastName: '' });
  const [prefsForm, setPrefsForm] = useState({
    aiAutoScreenEnabled: true,
    emailNotificationsEnabled: true,
    inAppNotificationsEnabled: true,
    minShortlistScoreHint: 70,
  });

  useEffect(() => {
    if (companyRes?.data) {
      setCompanyForm({
        name: companyRes.data.name || '',
        industry: companyRes.data.industry || '',
        website: companyRes.data.website || '',
        description: companyRes.data.description || '',
      });
    }
  }, [companyRes]);

  useEffect(() => {
    if (user) {
      setAccountForm({ firstName: user.firstName || '', lastName: user.lastName || '' });
    }
  }, [user]);

  useEffect(() => {
    if (settingsRes?.data) {
      setPrefsForm({
        aiAutoScreenEnabled: Boolean(settingsRes.data.aiAutoScreenEnabled),
        emailNotificationsEnabled: Boolean(settingsRes.data.emailNotificationsEnabled),
        inAppNotificationsEnabled: Boolean(settingsRes.data.inAppNotificationsEnabled),
        minShortlistScoreHint: settingsRes.data.minShortlistScoreHint ?? 70,
      });
    }
  }, [settingsRes]);

  const saveCompany = useMutation({
    mutationFn: () => companyApi.updateCurrent(companyForm),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-current'] });
      showToast({ title: 'Company profile updated', type: 'success' });
    },
  });

  const saveAccount = useMutation({
    mutationFn: () => authApi.updateMe(accountForm),
    onSuccess: async () => {
      await refreshUser();
      showToast({ title: 'Account profile updated', type: 'success' });
    },
  });

  const savePrefs = useMutation({
    mutationFn: () => companyApi.updateSettings(prefsForm),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-settings'] });
      showToast({ title: 'Preferences saved', type: 'success' });
    },
  });

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Manage company profile, account details, and AI/notification preferences.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveCompany.mutate();
        }}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <h2 className="text-base font-semibold text-slate-900">Company Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            value={companyForm.name}
            onChange={(e) => setCompanyForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Company Name"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
          <input
            value={companyForm.industry}
            onChange={(e) => setCompanyForm((p) => ({ ...p, industry: e.target.value }))}
            placeholder="Industry"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <input
          value={companyForm.website}
          onChange={(e) => setCompanyForm((p) => ({ ...p, website: e.target.value }))}
          placeholder="https://company.com"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
        />
        <textarea
          rows={3}
          value={companyForm.description}
          onChange={(e) => setCompanyForm((p) => ({ ...p, description: e.target.value }))}
          placeholder="Company description"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={saveCompany.isPending}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Save Company Profile
        </button>
      </form>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveAccount.mutate();
        }}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <h2 className="text-base font-semibold text-slate-900">Account Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            value={accountForm.firstName}
            onChange={(e) => setAccountForm((p) => ({ ...p, firstName: e.target.value }))}
            placeholder="First Name"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
          <input
            value={accountForm.lastName}
            onChange={(e) => setAccountForm((p) => ({ ...p, lastName: e.target.value }))}
            placeholder="Last Name"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={saveAccount.isPending}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Update Account
        </button>
      </form>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          savePrefs.mutate();
        }}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <h2 className="text-base font-semibold text-slate-900">Notification & AI Preferences</h2>
        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={prefsForm.aiAutoScreenEnabled}
            onChange={(e) => setPrefsForm((p) => ({ ...p, aiAutoScreenEnabled: e.target.checked }))}
          />
          Automatically trigger AI screening when resumes are uploaded
        </label>
        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={prefsForm.inAppNotificationsEnabled}
            onChange={(e) => setPrefsForm((p) => ({ ...p, inAppNotificationsEnabled: e.target.checked }))}
          />
          Enable real-time in-app Socket.IO notifications
        </label>
        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={prefsForm.emailNotificationsEnabled}
            onChange={(e) => setPrefsForm((p) => ({ ...p, emailNotificationsEnabled: e.target.checked }))}
          />
          Enable email notifications for team invites & summaries
        </label>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Advisory Shortlist Threshold Hint ({prefsForm.minShortlistScoreHint}%)
          </label>
          <input
            type="range"
            min={30}
            max={95}
            value={prefsForm.minShortlistScoreHint}
            onChange={(e) => setPrefsForm((p) => ({ ...p, minShortlistScoreHint: Number(e.target.value) }))}
            className="w-full"
          />
        </div>
        <button
          type="submit"
          disabled={savePrefs.isPending}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Save Preferences
        </button>
      </form>
    </div>
  );
}
