import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Video,
  Plus,
  Copy,
  Send,
  Mail,
  Users,
  Film,
  Sparkles,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Download,
  UserPlus,
} from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { candidateApi } from '../api/candidateApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { tokenStorage } from '../api/axiosClient.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';

export function VideoInterviewsPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState('');
  const [jobId, setJobId] = useState('');
  const [candidateId, setCandidateId] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [maxParticipants, setMaxParticipants] = useState(10);
  const [emailInput, setEmailInput] = useState('');
  const [allowedEmails, setAllowedEmails] = useState(() => (user?.email ? [user.email.toLowerCase()] : []));
  const [activeRoomId, setActiveRoomId] = useState('');

  // Invite form state for selected room
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('INTERVIEWER');
  const [customMessage, setCustomMessage] = useState('');
  const [newAllowedEmail, setNewAllowedEmail] = useState('');

  const { data: jobsRes } = useQuery({ queryKey: ['jobs', { limit: 100 }], queryFn: () => jobApi.list({ limit: 100 }) });
  const { data: candidatesRes } = useQuery({
    queryKey: ['candidates', { limit: 100 }],
    queryFn: () => candidateApi.list({ limit: 100 }),
  });
  const { data: roomsRes, isLoading } = useQuery({
    queryKey: ['video-rooms'],
    queryFn: () => aiInterviewApi.listVideoRooms(),
    refetchInterval: 15000,
  });

  const jobs = jobsRes?.data || [];
  const candidates = candidatesRes?.data || [];
  const rooms = roomsRes?.data || [];
  const activeRoom = rooms.find((r) => r.id === activeRoomId) || rooms[0] || null;

  const totalRecordings = rooms.reduce((sum, r) => sum + (r.recordings?.length || 0), 0);
  const liveCount = rooms.filter((r) => r.status === 'LIVE').length;
  const accessToken = tokenStorage.getAccessToken();

  const addEmailChip = (raw) => {
    const cleaned = String(raw || '').toLowerCase().trim();
    if (!cleaned || !cleaned.includes('@')) return;
    if (allowedEmails.includes(cleaned)) return;
    if (allowedEmails.length >= 10) {
      showToast({ title: 'Maximum 10 emails can be registered per room', type: 'error' });
      return;
    }
    setAllowedEmails((prev) => [...prev, cleaned]);
    setEmailInput('');
  };

  const handleCandidateSelect = (cid) => {
    setCandidateId(cid);
    const cand = candidates.find((c) => c.id === cid);
    if (cand?.email && !allowedEmails.includes(cand.email.toLowerCase()) && allowedEmails.length < 10) {
      setAllowedEmails((prev) => [...prev, cand.email.toLowerCase()]);
    }
  };

  const createMutation = useMutation({
    mutationFn: () =>
      aiInterviewApi.createVideoRoom({
        title: title.trim() || 'Live Technical Panel Interview',
        jobId: jobId || null,
        candidateId: candidateId || null,
        scheduledAt: scheduledAt ? new Date(scheduledAt).toISOString() : null,
        maxParticipants: Number(maxParticipants),
        allowedEmails,
      }),
    onSuccess: (res) => {
      setTitle('');
      setActiveRoomId(res.data.id);
      queryClient.invalidateQueries({ queryKey: ['video-rooms'] });
      showToast({
        title: 'Video interview link created',
        message: 'You can now copy or email the platform link to participants.',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Failed to create room', message: err.response?.data?.message, type: 'error' });
    },
  });

  const updateEmailsMutation = useMutation({
    mutationFn: ({ roomId, emails }) => aiInterviewApi.updateVideoRoomEmails(roomId, emails),
    onSuccess: () => {
      setNewAllowedEmail('');
      queryClient.invalidateQueries({ queryKey: ['video-rooms'] });
      showToast({ title: 'Registered emails updated', type: 'success' });
    },
    onError: (err) => {
      showToast({ title: 'Failed to update emails', message: err.response?.data?.message, type: 'error' });
    },
  });

  const sendInviteMutation = useMutation({
    mutationFn: ({ roomId, payload }) => aiInterviewApi.sendVideoRoomInvites(roomId, payload),
    onSuccess: (res) => {
      setInviteEmail('');
      setCustomMessage('');
      queryClient.invalidateQueries({ queryKey: ['video-rooms'] });
      const sentCount = (res.data?.invites || []).filter((i) => i.status === 'SENT').length;
      const total = (res.data?.invites || []).length;
      showToast({
        title: sentCount === total ? 'Interview link emailed!' : 'Invite processed',
        message: `${sentCount}/${total} email(s) sent via SMTP.`,
        type: sentCount > 0 ? 'success' : 'info',
      });
    },
    onError: (err) => {
      showToast({ title: 'Failed to send invite', message: err.response?.data?.message, type: 'error' });
    },
  });

  const copyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      showToast({ title: 'Platform interview link copied!', type: 'success' });
    } catch {
      showToast({ title: 'Copy link manually', message: url, type: 'info' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Multi-Party WebRTC · Max 10 Participants · Recorded
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Live Video Interviews & Recordings</h1>
            <p className="text-sm text-indigo-100/85">
              Create email-locked platform interview links (up to 10 people), send invites to candidates, interviewers & panelists, and replay recorded video + voice sessions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[88px]">
              <p className="text-lg font-extrabold leading-none">{rooms.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Rooms</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-300/30 px-4 py-2.5 text-center min-w-[88px]">
              <p className="text-lg font-extrabold leading-none text-emerald-200">{liveCount}</p>
              <p className="text-[11px] text-emerald-100 mt-1">Live</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[88px]">
              <p className="text-lg font-extrabold leading-none">{totalRecordings}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Recordings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Interview Link Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">1. Create Platform Video Interview Link</h2>
            <p className="text-xs text-slate-500">
              Only email addresses registered here can join the room (maximum 10 participants).
            </p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            {allowedEmails.length} / 10 Emails Registered
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Interview Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Full Stack Panel Round 1"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Job (Optional)</label>
            <select
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
            >
              <option value="">Any / General</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Candidate (Optional)</label>
            <select
              value={candidateId}
              onChange={(e) => handleCandidateSelect(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
            >
              <option value="">Select Candidate...</option>
              {candidates.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName} ({c.email})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Scheduled Date & Time</label>
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Max Participants (2–10)</label>
            <input
              type="number"
              min={2}
              max={10}
              value={maxParticipants}
              onChange={(e) => setMaxParticipants(Math.min(10, Math.max(2, Number(e.target.value || 10))))}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
            />
          </div>
          <div className="md:col-span-2 flex gap-2">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addEmailChip(emailInput);
                }
              }}
              placeholder="Register email (Candidate / Interviewer / Other) & press Add"
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => addEmailChip(emailInput)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <UserPlus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3">
          <div className="flex flex-wrap gap-1.5">
            {allowedEmails.length === 0 ? (
              <span className="text-xs text-slate-400">No emails registered yet. Add at least one email above.</span>
            ) : (
              allowedEmails.map((em) => (
                <span
                  key={em}
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-medium text-indigo-800"
                >
                  {em}
                  <button
                    type="button"
                    onClick={() => setAllowedEmails((prev) => prev.filter((x) => x !== em))}
                    className="text-indigo-500 hover:text-rose-600"
                    title="Remove email"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              ))
            )}
          </div>

          <button
            type="button"
            disabled={allowedEmails.length === 0 || createMutation.isPending}
            onClick={() => createMutation.mutate()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            {createMutation.isPending ? 'Creating Link...' : 'Create Interview Link'}
          </button>
        </div>
      </div>

      {/* Rooms List + Details / Email Invite / Recordings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3 h-fit">
          <h2 className="text-sm font-bold text-slate-900">Interview Rooms ({rooms.length})</h2>
          {isLoading ? (
            <LoadingSkeleton rows={3} />
          ) : rooms.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No video interview links created yet.</p>
          ) : (
            <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveRoomId(room.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition ${
                    activeRoom?.id === room.id
                      ? 'border-indigo-500 bg-indigo-50/70 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 truncate">{room.title}</p>
                    <StatusBadge status={room.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-1 truncate">
                    {room.job?.title || 'General Interview'} · {(room.allowedEmails || []).length} emails
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Max {room.maxParticipants} people</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-indigo-600">
                      <Film className="h-3 w-3" /> {(room.recordings || []).length} recordings
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-8 space-y-5">
          {!activeRoom ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
              <Video className="h-10 w-10 mx-auto text-slate-300 mb-2" />
              <p className="text-sm font-medium text-slate-700">Create or select a video interview room</p>
              <p className="text-xs text-slate-400 mt-1">
                Manage registered participant emails, send invites, join calls, and replay recordings.
              </p>
            </div>
          ) : (
            <>
              {/* Active Room Link & Join Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-bold text-slate-900">{activeRoom.title}</h2>
                      <StatusBadge status={activeRoom.status} />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Capacity: Max {activeRoom.maxParticipants} participants · Scheduled:{' '}
                      {activeRoom.scheduledAt ? new Date(activeRoom.scheduledAt).toLocaleString() : 'Flexible'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyLink(activeRoom.joinUrl)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Copy className="h-3.5 w-3.5" /> Copy Platform Link
                    </button>
                    <Link
                      to={`/interview-room/${activeRoom.roomCode}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 shadow-sm"
                    >
                      <Video className="h-3.5 w-3.5" /> Join Video Call <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-900 text-slate-100 px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="truncate">{activeRoom.joinUrl}</span>
                  <span className="text-[10px] text-indigo-300 shrink-0">Code: {activeRoom.roomCode}</span>
                </div>

                {/* Registered Allowed Emails */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-indigo-600" /> Registered Emails Allowed to Join (
                      {(activeRoom.allowedEmails || []).length}/10)
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(activeRoom.allowedEmails || []).map((em) => (
                      <span
                        key={em}
                        className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-medium text-indigo-800"
                      >
                        {em}
                        {(activeRoom.allowedEmails || []).length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateEmailsMutation.mutate({
                                roomId: activeRoom.id,
                                emails: activeRoom.allowedEmails.filter((x) => x !== em),
                              })
                            }
                            className="text-indigo-400 hover:text-rose-600"
                            title="Remove access"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <input
                      type="email"
                      value={newAllowedEmail}
                      onChange={(e) => setNewAllowedEmail(e.target.value)}
                      placeholder="Add another email to allow (candidate, interviewer, or other)..."
                      className="flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={!newAllowedEmail.includes('@') || updateEmailsMutation.isPending}
                      onClick={() =>
                        updateEmailsMutation.mutate({
                          roomId: activeRoom.id,
                          emails: [...(activeRoom.allowedEmails || []), newAllowedEmail.toLowerCase().trim()],
                        })
                      }
                      className="rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                    >
                      Register Email
                    </button>
                  </div>
                </div>
              </div>

              {/* Send Link via Email Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-indigo-600" /> Send Interview Link via Email
                    </h3>
                    <p className="text-xs text-slate-500">
                      Send the link to Candidate, Interviewer, HR, or any other email ID directly from the HR portal.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={sendInviteMutation.isPending}
                    onClick={() =>
                      sendInviteMutation.mutate({
                        roomId: activeRoom.id,
                        payload: { sendToAll: true, customMessage: customMessage || undefined },
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {sendInviteMutation.isPending ? 'Sending...' : 'Email All Registered'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="sm:col-span-3 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold"
                  >
                    <option value="CANDIDATE">Candidate</option>
                    <option value="INTERVIEWER">Interviewer</option>
                    <option value="HR">HR / Recruiter</option>
                    <option value="OTHER">Other Panelist</option>
                  </select>
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="Enter recipient email address..."
                    className="sm:col-span-6 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={!inviteEmail.includes('@') || sendInviteMutation.isPending}
                    onClick={() =>
                      sendInviteMutation.mutate({
                        roomId: activeRoom.id,
                        payload: {
                          recipients: [{ email: inviteEmail.trim(), role: inviteRole }],
                          customMessage: customMessage || undefined,
                        },
                      })
                    }
                    className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" /> Send Link
                  </button>
                </div>

                <input
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Optional note to include in email (e.g. Please join 5 mins early with camera & mic enabled)..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs focus:bg-white focus:border-indigo-500 focus:outline-none"
                />

                {(activeRoom.invites || []).length > 0 && (
                  <div className="border-t border-slate-100 pt-3 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase text-slate-400">Email Delivery Log</p>
                    <div className="space-y-1 max-h-36 overflow-y-auto">
                      {activeRoom.invites.map((inv) => (
                        <div
                          key={inv.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs"
                        >
                          <span className="text-slate-700">
                            <strong>{inv.recipientEmail}</strong> · <span className="text-slate-500">{inv.recipientRole}</span>
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              inv.status === 'SENT' ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {inv.status === 'SENT' ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <AlertCircle className="h-3.5 w-3.5" />
                            )}
                            {inv.status}
                            {inv.errorMessage ? ` (${inv.errorMessage})` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Recorded Video & Voice Interviews */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Film className="h-4 w-4 text-indigo-600" /> Recorded Video & Voice Interviews (
                    {(activeRoom.recordings || []).length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    All video & audio recordings captured during this interview call are saved here for HR review.
                  </p>
                </div>

                {(activeRoom.recordings || []).length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center rounded-xl bg-slate-50 border border-dashed border-slate-200">
                    No recordings uploaded yet. Join the video room and start recording to capture video + voice.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {activeRoom.recordings.map((rec) => {
                      const streamUrl = aiInterviewApi.getRecordingStreamUrl(
                        activeRoom.id,
                        rec.id,
                        accessToken
                      );
                      return (
                        <div key={rec.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div>
                              <p className="font-bold text-slate-900">{rec.fileName}</p>
                              <p className="text-slate-500">
                                Recorded by {rec.recordedByEmail || 'Participant'} ·{' '}
                                {new Date(rec.createdAt).toLocaleString()} ·{' '}
                                {Math.round((rec.fileSizeBytes || 0) / 1024)} KB
                                {rec.durationSeconds ? ` · ${rec.durationSeconds}s` : ''}
                              </p>
                            </div>
                            <a
                              href={streamUrl}
                              download={rec.fileName}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-100"
                            >
                              <Download className="h-3.5 w-3.5" /> Download
                            </a>
                          </div>
                          <video
                            controls
                            preload="metadata"
                            src={streamUrl}
                            className="w-full max-h-80 rounded-xl bg-black"
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
