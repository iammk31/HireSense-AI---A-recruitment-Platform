const STATUS_STYLES = {
  PUBLISHED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  DRAFT: 'bg-slate-100 text-slate-700 border-slate-200',
  ON_HOLD: 'bg-amber-50 text-amber-700 border-amber-200',
  CLOSED: 'bg-rose-50 text-rose-700 border-rose-200',
  APPLIED: 'bg-slate-100 text-slate-700 border-slate-200',
  SCREENING: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  SHORTLISTED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  INTERVIEWING: 'bg-blue-50 text-blue-700 border-blue-200',
  OFFER: 'bg-purple-50 text-purple-700 border-purple-200',
  REJECTED: 'bg-rose-50 text-rose-700 border-rose-200',
  HIRED: 'bg-teal-50 text-teal-700 border-teal-200',
  COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  EVALUATED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ASSIGNED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  IN_PROGRESS: 'bg-amber-50 text-amber-700 border-amber-200',
  SUBMITTED: 'bg-blue-50 text-blue-700 border-blue-200',
  SCHEDULED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  LIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ENDED: 'bg-slate-100 text-slate-600 border-slate-200',
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  PROCESSING: 'bg-blue-50 text-blue-700 border-blue-200',
  FAILED: 'bg-rose-50 text-rose-700 border-rose-200',
  ABANDONED: 'bg-rose-100 text-rose-800 border-rose-300 font-bold',
};

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style}`}>
      {String(status || '').replace(/_/g, ' ')}
    </span>
  );
}
