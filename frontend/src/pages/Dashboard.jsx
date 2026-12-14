import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../services/api.js";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import EventCard from "../components/EventCard.jsx";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/estadisticas"), api.get("/eventos")])
      .then(([s, e]) => { setStats(s.data); setEvents(e.data.slice(0, 3)); })
      .catch((err) => setError(errorMessage(err)));
  }, []);

  return (
    <>
      <PageHeader eyebrow="RESUMEN GENERAL" title="Panel principal"
        description="Consulta la actividad académica y administra los próximos eventos."
        action={<Link to="/eventos" className="btn btn-primary"><i className="bi bi-plus-lg me-2" />Nuevo evento</Link>} />
      {error && <div className="alert alert-warning">{error}. Verifica que el backend esté iniciado.</div>}
      <div className="stats-grid">
        <StatCard label="Eventos registrados" value={stats?.totalEventos} note="Actividades en la plataforma" icon="bi-calendar2-event" tone="blue" />
        <StatCard label="Participantes" value={stats?.totalParticipantes} note="Estudiantes y docentes" icon="bi-people" tone="purple" />
        <StatCard label="Inscripciones" value={stats?.totalInscripciones} note="Registros realizados" icon="bi-clipboard-check" tone="green" />
        <StatCard label="Próximos eventos" value={stats?.proximosEventos} note="Pendientes de realización" icon="bi-calendar2-week" tone="orange" />
      </div>
      <section className="section-block">
        <div className="section-heading"><div><div className="eyebrow">AGENDA ACADÉMICA</div><h2>Eventos destacados</h2></div><Link className="text-link" to="/eventos">Ver todos <i className="bi bi-arrow-right" /></Link></div>
        <div className="event-grid">{events.map((event) => <EventCard key={event.id} event={event} compact />)}</div>
        {!events.length && !error && <div className="empty-state"><h3>No hay eventos registrados</h3><p>Registra una actividad para comenzar.</p></div>}
      </section>
      <section className="welcome-strip"><div className="welcome-symbol"><i className="bi bi-lightbulb" /></div><div><strong>Organiza actividades para la comunidad universitaria.</strong><span>Registra conferencias, talleres y seminarios desde un solo lugar.</span></div><Link to="/inscripciones" className="btn btn-outline-primary">Gestionar inscripciones</Link></section>
    </>
  );
}
