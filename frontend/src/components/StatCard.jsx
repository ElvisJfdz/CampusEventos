export default function StatCard({ label, value, note, icon, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><i className={`bi ${icon}`} /></div>
      <div><span>{label}</span><strong>{value ?? "—"}</strong><small>{note}</small></div>
    </article>
  );
}
