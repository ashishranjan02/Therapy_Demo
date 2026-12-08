import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import api from '../api';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import StatusBadge from '../components/StatusBadge';
import { errMsg, fmtDate } from '../constants';

export default function MyBookings() {
  // Poll so the customer sees the consultant's status updates without refreshing
  const { data, loading, error, reload } = useFetch('/bookings/my', { poll: 15000 });

  const cancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.patch(`/bookings/${id}/cancel`);
      toast.success('Booking cancelled');
      reload();
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-medium">My bookings</h1>
      {loading && <Spinner />}
      {error && <p className="text-red-700">{error}</p>}
      {data?.length === 0 && (
        <div className="panel p-10 text-center">
          <p className="mb-4 text-ink/70">You have no sessions yet.</p>
          <Link to="/" className="btn-primary">Find a therapist</Link>
        </div>
      )}
      <ul className="space-y-3">
        {data?.map((b) => (
          <li key={b._id} className="panel flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="text-lg font-medium">{b.consultant?.name}</p>
              <p className="text-sm text-leaf">{b.specialization}</p>
              <p className="mt-1 text-sm text-ink/70">{fmtDate(b.date)} at {b.timeSlot}</p>
              {b.notes && <p className="mt-1 text-sm text-ink/60">Your note: {b.notes}</p>}
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={b.status} />
              {['pending', 'confirmed'].includes(b.status) && <button className="btn-danger" onClick={() => cancel(b._id)}>Cancel</button>}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
