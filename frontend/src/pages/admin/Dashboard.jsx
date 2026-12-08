import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import Stat from '../../components/Stat';
import Table from '../../components/Table';
import StatusBadge from '../../components/StatusBadge';
import { STATUSES, STATUS_LABEL, fmtDate } from '../../constants';

export default function AdminDashboard() {
  // Polls every 10s so consultant status changes show up here on their own
  const stats = useFetch('/admin/stats', { poll: 10000 });
  const bookings = useFetch('/admin/bookings', { poll: 10000 });

  if (stats.loading || bookings.loading) return <Spinner />;
  if (stats.error) return <p className="text-red-700">{stats.error}</p>;
  const s = stats.data;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-medium">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Active consultants" value={s.activeConsultants} />
        <Stat label="Active patients" value={s.activePatients} hint="With a pending, confirmed or in-progress booking" />
        <Stat label="Registered patients" value={s.registeredPatients} />
        <Stat label="Total bookings" value={s.totalBookings} />
      </div>

      <section>
        <h2 className="mb-3 text-xl font-medium">Bookings by status</h2>
        <div className="flex flex-wrap gap-3">
          {STATUSES.map((st) => (
            <div key={st} className="panel flex items-center gap-3 px-4 py-3">
              <StatusBadge status={st} />
              <span className="font-display text-2xl">{s.byStatus[st] || 0}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-medium">Latest bookings</h2>
        <Table head={['Date', 'Patient', 'Consultant', 'Status']} empty="No bookings yet.">
          {bookings.data?.slice(0, 8).map((b) => (
            <tr key={b._id}>
              <td className="td">{fmtDate(b.date)} · {b.timeSlot}</td>
              <td className="td">{b.customer?.name}</td>
              <td className="td">{b.consultant?.name}</td>
              <td className="td"><StatusBadge status={b.status} /></td>
            </tr>
          ))}
        </Table>
      </section>
    </div>
  );
}
