export default function Stat({ label, value, hint }) {
  return (
    <div className="panel p-5">
      <p className="text-sm text-ink/60">{label}</p>
      <p className="mt-1 font-display text-4xl font-medium">{value ?? '–'}</p>
      {hint && <p className="mt-1 text-xs text-ink/50">{hint}</p>}
    </div>
  );
}
