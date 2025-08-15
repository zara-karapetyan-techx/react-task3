import "./InfoCard.css";

export default function InfoCard({ title, icon, iconClass, lines }) {
  return (
    <div className="card">
      <div className="card-head">
        <h4>{title}</h4>
        <span className={`icons ${iconClass || ""}`}>{icon}</span>
      </div>
      <ul className="card-lines">
        {lines.map((row, i) => (
          <li key={i}>
            <div className="k">{row.k}</div>
            <div className="v">
              {row.icon && <span className="line-icon">{row.icon}</span>}
              {row.v}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
