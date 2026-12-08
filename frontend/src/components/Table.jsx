export default function Table({ head, children, empty }) {
  const rows = Array.isArray(children) ? children.length : children ? 1 : 0;
  return (
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[600px]">
        <thead className="border-b border-line bg-mist/60">
          <tr>{head.map((h) => <th key={h} className="th">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
      {rows === 0 && <p className="px-4 py-10 text-center text-sm text-ink/60">{empty || 'Nothing here yet.'}</p>}
    </div>
  );
}
