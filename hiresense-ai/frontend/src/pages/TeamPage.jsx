import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { UserPlus, Trash2, Mail, ShieldCheck, KeyRound, Users } from 'lucide-react';
import { companyApi } from '../api/companyApi.js';
import { analyticsApi } from '../api/analyticsApi.js';
import { ROLES } from '../constants/roles.js';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

export function TeamPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  // Direct HR Creation Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [hrEmail, setHrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hrRole, setHrRole] = useState(ROLES.RECRUITER);

  // Invite by email toggle
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState(ROLES.RECRUITER);

  const { data: membersRes, isLoading: membersLoading } = useQuery({
    queryKey: ['company-members'],
    queryFn: () => companyApi.listMembers(),
  });
  const { data: invitesRes } = useQuery({
    queryKey: ['company-invitations'],
    queryFn: () => companyApi.listInvitations(),
  });
  const { data: adminSummaryRes } = useQuery({
    queryKey: ['admin-summary'],
    queryFn: () => analyticsApi.getAdminSummary(),
    retry: false,
  });

  const createHrMutation = useMutation({
    mutationFn: () =>
      companyApi.createMember({
        firstName,
        lastName,
        email: hrEmail,
        password,
        role: hrRole,
      }),
    onSuccess: (res) => {
      const created = res.data;
      setFirstName('');
      setLastName('');
      setHrEmail('');
      setPassword('');
      queryClient.invalidateQueries({ queryKey: ['company-members'] });
      queryClient.invalidateQueries({ queryKey: ['admin-summary'] });
      showToast({
        title: 'HR Account Created',
        message: `${created?.user?.email || hrEmail} can log in immediately with their password.`,
        type: 'success',
      });
    },
    onError: (err) =>
      showToast({
        title: 'Could not create HR account',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const inviteMutation = useMutation({
    mutationFn: () => companyApi.inviteMember({ email: inviteEmail, role: inviteRole }),
    onSuccess: (res) => {
      setInviteEmail('');
      queryClient.invalidateQueries({ queryKey: ['company-invitations'] });
      showToast({
        title: 'Invitation sent',
        message: res.data?.inviteToken ? `Invite token: ${res.data.inviteToken}` : 'Recruiter invited.',
        type: 'success',
      });
    },
    onError: (err) =>
      showToast({
        title: 'Invite failed',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const roleMutation = useMutation({
    mutationFn: ({ memberId, nextRole }) => companyApi.updateMemberRole(memberId, { role: nextRole }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-members'] });
      queryClient.invalidateQueries({ queryKey: ['admin-summary'] });
      showToast({ title: 'Member role updated', type: 'success' });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (memberId) => companyApi.removeMember(memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-members'] });
      queryClient.invalidateQueries({ queryKey: ['admin-summary'] });
      showToast({ title: 'Member removed', type: 'info' });
    },
    onError: (err) =>
      showToast({
        title: 'Could not remove member',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const revokeMutation = useMutation({
    mutationFn: (id) => companyApi.revokeInvitation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-invitations'] });
      showToast({ title: 'Invitation revoked', type: 'info' });
    },
  });

  const members = membersRes?.data || [];
  const invitations = invitesRes?.data || [];
  const hrActivityMap = new Map(
    (adminSummaryRes?.data?.hrTeam || []).map((h) => [h.userId, h])
  );

  const hrCount = members.filter(
    (m) => m.role === ROLES.RECRUITER || m.role === ROLES.INTERVIEWER
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-300" /> Admin Team Provisioning
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight">Create &amp; Manage HR Accounts</h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Create multiple HR Recruiters &amp; Interviewers directly so they can manage JDs, resume
              screening, AI assessments, and video interviews while you maintain organization-wide oversight.
            </p>
          </div>
          <div className="flex items-center gap-3 text-center text-xs">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 min-w-[90px]">
              <p className="text-xl font-extrabold">{hrCount}</p>
              <p className="text-slate-300">Active HRs</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 min-w-[90px]">
              <p className="text-xl font-extrabold">{members.length}</p>
              <p className="text-slate-300">Total Staff</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create HR Directly Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          createHrMutation.mutate();
        }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-indigo-600" /> Create New HR Account
            </h2>
            <p className="text-xs text-slate-500">
              Provision an active HR login with email and password — ready to sign in immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowInviteForm((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <Mail className="h-3.5 w-3.5" />
            {showInviteForm ? 'Hide Email Invite Form' : 'Or Send Email Invitation Link'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">First Name</label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Priya"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Last Name</label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Sharma"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email</label>
            <input
              type="email"
              required
              value={hrEmail}
              onChange={(e) => setHrEmail(e.target.value)}
              placeholder="hr2@company.com"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Initial Password
            </label>
            <div className="relative">
              <KeyRound className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 chars"
                className="w-full rounded-xl border border-slate-300 pl-8 pr-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">HR Role</label>
            <select
              value={hrRole}
              onChange={(e) => setHrRole(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:border-indigo-600 focus:outline-none"
            >
              <option value={ROLES.RECRUITER}>HR Recruiter</option>
              <option value={ROLES.INTERVIEWER}>Interviewer</option>
              <option value={ROLES.COMPANY_ADMIN}>Company Admin</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={createHrMutation.isPending}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60 shadow-sm"
          >
            <UserPlus className="h-4 w-4" />
            {createHrMutation.isPending ? 'Creating...' : 'Create HR'}
          </button>
        </div>
      </form>

      {/* Optional Email Invitation Form */}
      {showInviteForm && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            inviteMutation.mutate();
          }}
          className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 flex flex-wrap gap-3 items-end"
        >
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Invite HR by Email Link
            </label>
            <input
              type="email"
              required
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="teammate@company.com"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              <option value={ROLES.RECRUITER}>HR Recruiter</option>
              <option value={ROLES.INTERVIEWER}>Interviewer</option>
              <option value={ROLES.COMPANY_ADMIN}>Company Admin</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={inviteMutation.isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            <Mail className="h-4 w-4" />
            {inviteMutation.isPending ? 'Sending...' : 'Send Invite'}
          </button>
        </form>
      )}

      {/* Team Members Table with Productivity Metrics */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="h-4 w-4 text-indigo-600" /> Organization HR &amp; Admin Directory ({members.length})
          </h2>
        </div>
        {membersLoading ? (
          <div className="p-4">
            <LoadingSkeleton rows={3} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Member</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-4 py-3 text-center">JDs</th>
                  <th className="px-4 py-3 text-center">Tests</th>
                  <th className="px-4 py-3 text-center">AI Interviews</th>
                  <th className="px-4 py-3 text-center">Video Rooms</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((m) => {
                  const act = hrActivityMap.get(m.userId) || {};
                  return (
                    <tr key={m.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <p className="font-bold text-slate-900">
                          {m.user ? `${m.user.firstName} ${m.user.lastName}` : m.userId}
                        </p>
                        <p className="text-xs text-slate-500">{m.user?.email || '—'}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          value={m.role}
                          onChange={(e) =>
                            roleMutation.mutate({ memberId: m.id, nextRole: e.target.value })
                          }
                          className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium bg-white"
                        >
                          <option value={ROLES.COMPANY_ADMIN}>Company Admin</option>
                          <option value={ROLES.RECRUITER}>HR Recruiter</option>
                          <option value={ROLES.INTERVIEWER}>Interviewer</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-800">
                        {act.jobsCreated ?? 0}
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-800">
                        {act.assessmentsAssigned ?? 0}
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-800">
                        {act.aiInterviewsCreated ?? 0}
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-slate-800">
                        {act.videoRoomsCreated ?? 0}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={m.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => removeMutation.mutate(m.id)}
                          className="p-1.5 rounded-lg border border-slate-200 text-rose-600 hover:bg-rose-50"
                          title="Remove member"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {invitations.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 border-b border-slate-200">
            <h2 className="text-sm font-bold text-slate-900">Email Invitations</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {invitations.map((inv) => (
              <div key={inv.id} className="px-5 py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-900">{inv.email}</p>
                  <p className="text-xs text-slate-500">
                    Role: {inv.role} · Status: {inv.status}
                  </p>
                </div>
                {inv.status === 'PENDING' && (
                  <button
                    type="button"
                    onClick={() => revokeMutation.mutate(inv.id)}
                    className="text-xs font-medium text-rose-600 hover:text-rose-700"
                  >
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
