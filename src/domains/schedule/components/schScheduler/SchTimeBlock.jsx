export default function SchTimeBlock({ time, events }) {
  return (
    <div className="time-block">
      <div className="time-label">{time}</div>
      <div className="event-blocks">
        {events.map((event, i) => (
          <div key={i} className="event" style={{ background: "#cce5ff" }}>
            {event.title}
          </div>
        ))}
      </div>
    </div>
  );
}
