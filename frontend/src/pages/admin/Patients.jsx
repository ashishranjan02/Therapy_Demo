import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import Table from '../../components/Table';
import StatusBadge from '../../components/StatusBadge';
import ActiveToggle from '../../components/ActiveToggle';
import { fmtDate } from '../../constants';

export default function AdminPatients() {
  const { data, loading, error, reload } = useFetch('/admin/patients', { poll: 10000 });
  if (loading) return <Spinner />;
  if (error) return <p className="text-red-700">{error}</p>;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-medium">Patients</h1>
      <Table head={['Name', 'Contact', 'Consultant', 'Latest status', 'Bookings', '']} empty="No patients yet.">
        {data.map((p) => (
          <tr key={p.id}>
            <td className="td font-medium">{p.name}{!p.isActive && <span className="ml-2 text-xs text-stone-500">(inactive)</span>}</td>
            <td className="td"><p>{p.email}</p><p className="text-xs text-ink/60">{p.phone}</p></td>
            <td className="td">{p.consultant || '–'}{p.lastDate && <p className="text-xs text-ink/60">{fmtDate(p.lastDate)}</p>}</td>
            <td className="td"><StatusBadge status={p.status} /></td>
            <td className="td">{p.bookings}</td>
            <td className="td"><ActiveToggle user={p} onChanged={reload} /></td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
