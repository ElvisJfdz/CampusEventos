export default function Topbar() {
  const today = new Intl.DateTimeFormat("es-PE", { dateStyle: "full" }).format(new Date());
  return (
    <header className="topbar">
      <div><div className="topbar-eyebrow">PLATAFORMA DE GESTIÓN</div><div className="topbar-date">{today}</div></div>
      <div className="user-area"><div className="user-avatar">AD</div><div className="user-copy"><strong>Administrador</strong><span>Coordinación académica</span></div></div>
    </header>
  );
}
