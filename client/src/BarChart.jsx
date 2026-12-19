// Simple bar chart made with plain HTML/CSS (no chart library needed)
export default function BarChart({ title, items, children }) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <section className="card">
      <div className="card-head">
        <h2>{title}</h2>
        {children}
      </div>
      <ul className="bars">
        {items.map((i) => (
          <li key={i.label}>
            <span className="bar-label" title={i.label}>{i.label}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${(i.value / max) * 100}%` }} />
            </span>
            <span className="bar-value">{i.value.toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
