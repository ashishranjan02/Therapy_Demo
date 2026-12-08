import { STATUS_LABEL } from '../constants';

const styles = {
  pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  confirmed: 'bg-sky-50 text-sky-800 ring-sky-200',
  'in-progress': 'bg-violet-50 text-violet-800 ring-violet-200',
  completed: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  cancelled: 'bg-stone-100 text-stone-600 ring-stone-300',
};

export default function StatusBadge({ status }) {
  if (!status) return <span className="text-sm text-ink/40">No bookings</span>;
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
