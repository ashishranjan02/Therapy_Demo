import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import Stat from '../../components/Stat';
import Table from '../../components/Table';
import StatusSelect from '../../components/StatusSelect';
import { fmtDate, todayStr } from '../../constants';

export default function ConsultantDashboard() {
  const { data, loading, error, reload } = useFetch('/consultant/bookings', { poll: 15000 });
  if (loading) return <Spinner />;
  if (error) return <p className="text-red-700">{error}</p>;

  const today = todayStr();
  const open = (b) => !['completed', 'cancelled'].includes(b.status);
  const upcoming = data.filter((b) => b.date >= today && open(b)).sort((a, b) => (a.date + a.timeSlot).localeCompare(b.date + b.timeSlot));

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-medium">Your schedule</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Sessions today" value={data.filter((b) => b.date === today && b.status !== 'cancelled').length} />
        <Stat label="Waiting for confirmation" value={data.filter((b) => b.status === 'pending').length} />
        <Stat label="Patients" value={new Set(data.map((b) => b.customer?._id)).size} />
      </div>

      <section>
        <h2 className="mb-3 text-xl font-medium">Upcoming sessions</h2>
        <Table head={['Date', 'Time', 'Patient', 'Their note', 'Status']} empty="No upcoming sessions.">
          {upcoming.map((b) => (
            <tr key={b._id}>
              <td className="td">{fmtDate(b.date)}</td>
              <td className="td">{b.timeSlot}</td>
              <td className="td"><p className="font-medium">{b.customer?.name}</p><p className="text-xs text-ink/60">{b.customer?.email}</p></td>
              <td className="td max-w-xs text-ink/70">{b.notes || '–'}</td>
              <td className="td"><StatusSelect booking={b} onChanged={reload} /></td>
            </tr>
          ))}
        </Table>
      </section>
    </div>
  );
}
