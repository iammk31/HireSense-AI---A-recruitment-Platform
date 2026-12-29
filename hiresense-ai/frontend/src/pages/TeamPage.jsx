import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { UserPlus, Trash2 } from 'lucide-react';
import { companyApi } from '../api/companyApi.js';
import { ROLES } from '../constants/roles.js';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

export function TeamPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(ROLES.RECRUITER);

  const { data: membersRes, isLoading: membersLoading } = useQuery({
    queryKey: ['company-members'],
    queryFn: () => companyApi.listMembers(),
  });
  const { data: invitesRes } = useQuery({
    queryKey: ['company-invitations'],
    queryFn: () => companyApi.listInvitations(),
  });

  const inviteMutation = useMutation({
    mutationFn: () => companyApi.inviteMember({ email, role }),
    onSuccess: (res) => {
      setEmail('');
      queryClient.invalidateQueries({ queryKey: ['company-invitations'] });
      showToast({
        title: 'Invitation sent',
        message: res.data?.inviteToken ? `Dev token: ${res.data.inviteToken}` : 'Recruiter invited.',
        type: 'success',
      });
    },
    onError: (err) => showToast({ title: 'Invite failed', message: err.response?.data?.message, type: 'error' }),
  });

  const roleMutation = useMutation({
    mutationFn: ({ memberId, nextRole }) => companyApi.updateMemberRole(memberId, { role: nextRole }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-members'] });
      showToast({ title: 'Member role updated', type: 'success' });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (memberId) => companyApi.removeMember(memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-members'] });
      showToast({ title: 'Member removed', type: 'info' });
    },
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Team Management</h1>
        <p className="text-sm text-slate-500">Invite recruiters and interviewers, and assign role-based permissions.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          inviteMutation.mutate();
        }}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-wrap gap-3 items-end"
      >
        <div className="flex-1 min-w-[220px]">
          <label className="block text-sm font-medium text-slate-700 mb-1">Invite by Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="teammate@company.com"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          >
            <option value={ROLES.RECRUITER}>Recruiter</option>
            <option value={ROLES.INTERVIEWER}>Interviewer</option>
            <option value={ROLES.COMPANY_ADMIN}>Company Admin</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={inviteMutation.isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          <UserPlus className="h-4 w-4" />
          {inviteMutation.isPending ? 'Inviting...' : 'Send Invite'}
        </button>
      </form>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900">Team Members ({members.length})</h2>
        </div>
        {membersLoading ? (
          <div className="p-4"><LoadingSkeleton rows={3} /></div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Member</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900">
                      {m.user ? `${m.user.firstName} ${m.user.lastName}` : m.userId}
                    </p>
                    <p className="text-xs text-slate-500">{m.user?.email || '—'}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <select
                      value={m.role}
                      onChange={(e) => roleMutation.mutate({ memberId: m.id, nextRole: e.target.value })}
                      className="rounded border border-slate-300 px-2 py-1 text-xs"
                    >
                      <option value={ROLES.COMPANY_ADMIN}>Company Admin</option>
                      <option value={ROLES.RECRUITER}>Recruiter</option>
                      <option value={ROLES.INTERVIEWER}>Interviewer</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5"><StatusBadge status={m.status} /></td>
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
              ))}
            </tbody>
          </table>
        )}
      </div>

      {invitations.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-slate-900">Invitations</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {invitations.map((inv) => (
              <div key={inv.id} className="px-5 py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-slate-900">{inv.email}</p>
                  <p className="text-xs text-slate-500">Role: {inv.role} · Status: {inv.status}</p>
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
