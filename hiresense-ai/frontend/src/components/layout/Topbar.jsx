import { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from '../../api/notificationApi.js';
import { useAuth } from '../../context/AuthContext.jsx';

export function Topbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationApi.list({ limit: 8 }),
    enabled: Boolean(user?.companyId),
    refetchInterval: 30000,
  });

  const markAllMutation = useMutation({
    mutationFn: () => notificationApi.markAllRead(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const items = data?.data?.items || [];
  const unreadCount = data?.data?.unreadCount || 0;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
          {user?.role === 'CANDIDATE' ? 'Candidate Portal' : 'Workspace'}
        </p>
        <p className="text-sm font-semibold text-slate-800">
          {user?.firstName} {user?.lastName} · <span className="text-indigo-600">{user?.role?.replace(/_/g, ' ')}</span>
        </p>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-xl z-40 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Notifications</span>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() => markAllMutation.mutate()}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
              {items.length === 0 ? (
                <p className="p-4 text-xs text-slate-500 text-center">No notifications yet.</p>
              ) : (
                items.map((n) => (
                  <div key={n.id} className={`p-3 text-xs ${n.isRead ? 'bg-white' : 'bg-indigo-50/40'}`}>
                    <p className="font-semibold text-slate-800">{n.title}</p>
                    <p className="text-slate-600 mt-0.5">{n.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
