import { useState } from 'react';
import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import StatusBadge from '../../components/StatusBadge';
import StatusSelect from '../../components/StatusSelect';
import { fmtDate, initials } from '../../constants';

export default function ConsultantPatients() {
  const { data, loading, error, reload } = useFetch('/consultant/patients', { poll: 15000 });
  const [selectedId, setSelectedId] = useState(null);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data.length) return <p className="panel p-10 text-center text-ink/70">No patients have booked with you yet.</p>;

  const selected = data.find((p) => p.id === selectedId) || data[0];

  return (
    <div>
      <h1 className="mb-6 text-3xl font-medium">Patients</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <ul className="panel divide-y divide-line self-start overflow-hidden">
          {data.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => setSelectedId(p.id)}
                aria-current={p.id === selected.id}
                className={`flex w-full items-center gap-3 p-4 text-left ${p.id === selected.id ? 'bg-leaf-soft' : 'hover:bg-mist'}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-display text-leaf-dark ring-1 ring-line">{initials(p.name)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{p.name}</span>
                  <span className="mt-0.5 block"><StatusBadge status={p.status} /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <section className="lg:col-span-2">
          <div className="panel p-6">
            <h2 className="text-2xl font-medium">{selected.name}</h2>
            <p className="text-sm text-ink/70">{selected.email}{selected.phone ? ` · ${selected.phone}` : ''}</p>
            <p className="mt-3 flex items-center gap-2 text-sm">Current status: <StatusBadge status={selected.status} /></p>
          </div>

          <h3 className="mb-3 mt-6 text-lg font-medium">Sessions</h3>
          <ul className="space-y-3">
            {selected.bookings.map((b) => (
              <li key={b._id} className="panel flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium">{fmtDate(b.date)} at {b.timeSlot}</p>
                  <p className="text-sm text-ink/60">{b.notes || 'No note from the patient'}</p>
                </div>
                <StatusSelect booking={b} onChanged={reload} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
