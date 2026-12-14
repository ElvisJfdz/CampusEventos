import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Eventos from "./pages/Eventos.jsx";
import Participantes from "./pages/Participantes.jsx";
import Inscripciones from "./pages/Inscripciones.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Topbar />
        <div className="content-wrap">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/participantes" element={<Participantes />} />
            <Route path="/inscripciones" element={<Inscripciones />} />
            <Route path="*" element={<div className="empty-state"><h2>Página no encontrada</h2><p>Selecciona una sección del menú.</p></div>} />
          </Routes>
        </div>
        <footer className="footer">CampusEventos · Proyecto académico de Ingeniería Web</footer>
      </main>
    </div>
  );
}
