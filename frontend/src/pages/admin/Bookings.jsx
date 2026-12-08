import { useState } from 'react';
import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import Table from '../../components/Table';
import StatusBadge from '../../components/StatusBadge';
import { STATUSES, STATUS_LABEL, fmtDate } from '../../constants';

export default function AdminBookings() {
  const { data, loading, error } = useFetch('/admin/bookings', { poll: 10000 });
  const [filter, setFilter] = useState('all');
  if (loading) return <Spinner />;
  if (error) return <p className="text-red-700">{error}</p>;

  const rows = filter === 'all' ? data : data.filter((b) => b.status === filter);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-medium">All bookings</h1>
        <select className="input !w-auto" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
      </div>
      <Table head={['Date', 'Time', 'Patient', 'Consultant', 'Status']} empty="No bookings match.">
        {rows.map((b) => (
          <tr key={b._id}>
            <td className="td">{fmtDate(b.date)}</td>
            <td className="td">{b.timeSlot}</td>
            <td className="td"><p>{b.customer?.name}</p><p className="text-xs text-ink/60">{b.customer?.email}</p></td>
            <td className="td">{b.consultant?.name}</td>
            <td className="td"><StatusBadge status={b.status} /></td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
