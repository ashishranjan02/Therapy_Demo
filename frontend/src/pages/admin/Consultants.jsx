import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import Table from '../../components/Table';
import ActiveToggle from '../../components/ActiveToggle';

export default function AdminConsultants() {
  const { data, loading, error, reload } = useFetch('/admin/consultants', { poll: 10000 });
  if (loading) return <Spinner />;
  if (error) return <p className="text-red-700">{error}</p>;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-medium">Consultants</h1>
      <Table head={['Name', 'Specialization', 'Contact', 'Patients', 'Bookings', 'Account', '']}>
        {data.map((c) => (
          <tr key={c.id}>
            <td className="td font-medium">{c.name}</td>
            <td className="td">{c.specialization}</td>
            <td className="td"><p>{c.email}</p><p className="text-xs text-ink/60">{c.phone}</p></td>
            <td className="td">{c.patients}</td>
            <td className="td">{c.bookings}</td>
            <td className="td">
              <span className={`text-xs font-medium ${c.isActive ? 'text-emerald-700' : 'text-stone-500'}`}>{c.isActive ? 'Active' : 'Inactive'}</span>
            </td>
            <td className="td"><ActiveToggle user={c} onChanged={reload} /></td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
