export function formatDate(value) {
  if (!value) return "Fecha por definir";
  return new Intl.DateTimeFormat("es-PE", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "UTC"
  }).format(new Date(`${value}T00:00:00Z`));
}

export default function EventCard({ event, onEdit, onDelete, compact = false }) {
  return (
    <article className={`event-card ${compact ? "compact" : ""}`} data-testid="event-card">
      <div className="event-card-top">
        <span className={`event-type ${event.tipo.toLowerCase()}`}>{event.tipo}</span>
        <span className="event-date"><i className="bi bi-calendar3" /> {formatDate(event.fecha)}</span>
      </div>
      <h3>{event.titulo}</h3>
      <p className="event-description">{event.descripcion}</p>
      <div className="event-meta">
        <span><i className="bi bi-clock" /> {event.hora}</span>
        <span><i className="bi bi-geo-alt" /> {event.modalidad === "Virtual" ? "Virtual" : event.lugar}</span>
      </div>
      <div className="event-card-footer">
        <span><strong>{event.inscritos ?? 0}</strong> / {event.cupos} inscritos</span>
        {(onEdit || onDelete) && <div className="event-actions">
          {onEdit && <button className="icon-button" aria-label="Editar evento" onClick={() => onEdit(event)}><i className="bi bi-pencil" /></button>}
          {onDelete && <button className="icon-button danger" aria-label="Eliminar evento" onClick={() => onDelete(event)}><i className="bi bi-trash3" /></button>}
        </div>}
      </div>
    </article>
  );
}
