import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import { errMsg, initials, todayStr } from '../constants';

export default function Book() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: consultant, loading, error } = useFetch(`/consultants/${id}`);
  const [date, setDate] = useState(todayStr());
  const [booked, setBooked] = useState([]);
  const [slot, setSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);

  const loadAvailability = () =>
    api.get(`/consultants/${id}/availability`, { params: { date } }).then((r) => setBooked(r.data.booked)).catch(() => setBooked([]));

  useEffect(() => {
    setSlot('');
    loadAvailability();
  }, [id, date]);

  const submit = async (e) => {
    e.preventDefault();
    if (!slot) return toast.error('Choose a time slot');
    setBusy(true);
    try {
      await api.post('/bookings', { consultantId: id, date, timeSlot: slot, notes });
      toast.success('Session booked');
      navigate('/my-bookings');
    } catch (err) {
      toast.error(errMsg(err));
      loadAvailability(); // slot may have just been taken
      setSlot('');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Spinner />;
  if (error) return <p className="mx-auto max-w-xl p-8 text-red-700">{error}</p>;

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Link to="/" className="text-sm text-leaf">Back to therapists</Link>
      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-leaf-soft font-display text-xl text-leaf-dark">{initials(consultant.name)}</span>
        <div>
          <h1 className="text-3xl font-medium">Book with {consultant.name}</h1>
          <p className="text-sm text-leaf">{consultant.specialization}</p>
        </div>
      </div>

      <form onSubmit={submit} className="panel mt-8 space-y-6 p-6">
        <div>
          <label className="label" htmlFor="date">Date</label>
          <input id="date" type="date" min={todayStr()} className="input max-w-xs" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>

        <div>
          <p className="label">Time</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {consultant.slots.map((s) => {
              const taken = booked.includes(s);
              const selected = slot === s;
              return (
                <button
                  type="button"
                  key={s}
                  disabled={taken}
                  aria-pressed={selected}
                  onClick={() => setSlot(s)}
                  className={`rounded-md border px-3 py-2 text-sm ${selected ? 'border-leaf bg-leaf text-white' : 'border-line bg-white hover:bg-leaf-soft'} ${taken ? 'cursor-not-allowed bg-mist text-ink/30 line-through hover:bg-mist' : ''}`}
                >
                  {s}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-ink/60">Crossed-out times are already booked.</p>
        </div>

        <div>
          <label className="label" htmlFor="notes">What would you like to talk about? (optional)</label>
          <textarea id="notes" rows="3" maxLength={500} className="input" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>

        <button className="btn-primary" disabled={busy}>{busy ? 'Booking…' : 'Confirm booking'}</button>
      </form>
    </main>
  );
}
