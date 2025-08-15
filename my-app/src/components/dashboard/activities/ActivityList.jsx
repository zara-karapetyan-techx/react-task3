import "./ActivityList.css";

export default function ActivityList({ items }) {
  return (
    <div className="activity-list">
      {items.map((a) => (
        <div key={a.id} className={`activity-item ${a.status}`}>
          <div className="dot" />
          <div className="content">
            <div className="label">{a.label}</div>
            <div className="time">{a.time}</div>
          </div>
          <div className="right-icon">{a.icon}</div>
        </div>
      ))}
    </div>
  );
}
