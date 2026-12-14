import { NavLink } from "react-router-dom";

const items = [
  ["/", "bi-grid-1x2-fill", "Panel principal"],
  ["/eventos", "bi-calendar-event", "Eventos"],
  ["/participantes", "bi-people", "Participantes"],
  ["/inscripciones", "bi-clipboard-check", "Inscripciones"]
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><i className="bi bi-mortarboard-fill" /></div>
        <div><strong>CampusEventos</strong><small>Gestión universitaria</small></div>
      </div>
      <div className="nav-caption">MENÚ PRINCIPAL</div>
      <nav className="side-nav">
        {items.map(([to, icon, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}>
            <i className={`bi ${icon}`} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><i className="bi bi-info-circle" /><strong>Área académica</strong><span>Administración de actividades universitarias.</span></div>
        <div className="sidebar-version">Proyecto académico · Ingeniería Web</div>
      </div>
    </aside>
  );
}
