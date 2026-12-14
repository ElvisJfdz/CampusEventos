import { useEffect, useState } from "react";
import api, { errorMessage } from "../services/api.js";
import PageHeader from "../components/PageHeader.jsx";
import EventCard from "../components/EventCard.jsx";
import EventForm from "../components/EventForm.jsx";

export default function Eventos() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [tipo, setTipo] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const response = await api.get("/eventos", { params: { search, tipo } });
      setEvents(response.data);
      setError("");
    } catch (err) { setError(errorMessage(err)); }
  };
  useEffect(() => { load(); }, [search, tipo]);

  const save = async (payload) => {
    setSaving(true);
    try {
      if (editing) await api.put(`/eventos/${editing.id}`, payload);
      else await api.post("/eventos", payload);
      setShowForm(false);
      setEditing(null);
      setMessage(editing ? "Evento actualizado correctamente." : "Evento registrado correctamente.");
      await load();
    } catch (err) { throw new Error(errorMessage(err)); }
    finally { setSaving(false); }
  };

  const remove = async (event) => {
    if (!window.confirm(`¿Eliminar el evento "${event.titulo}"? También se eliminarán sus inscripciones.`)) return;
    try { await api.delete(`/eventos/${event.id}`); setMessage("Evento eliminado correctamente."); await load(); }
    catch (err) { setError(errorMessage(err)); }
  };

  return (
    <>
      <PageHeader eyebrow="ADMINISTRACIÓN" title="Eventos académicos"
        description="Registra, consulta, busca, actualiza y elimina conferencias, talleres y seminarios."
        action={<button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}><i className="bi bi-plus-lg me-2" />Nuevo evento</button>} />
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="filter-bar">
        <div className="search-box"><i className="bi bi-search" /><input aria-label="Buscar eventos" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nombre, descripción o ponente..." /></div>
        <select aria-label="Filtrar por tipo" className="form-select filter-select" value={tipo} onChange={(e) => setTipo(e.target.value)}><option value="">Todos los tipos</option><option>Conferencia</option><option>Taller</option><option>Seminario</option></select>
        <span className="result-count">{events.length} eventos</span>
      </div>
      {showForm && <div className="modal-backdrop-custom"><div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="event-title">
        <div className="modal-panel-header"><div><div className="eyebrow">FORMULARIO</div><h2 id="event-title">{editing ? "Actualizar evento" : "Registrar evento"}</h2></div><button className="icon-button" aria-label="Cerrar" onClick={() => setShowForm(false)}><i className="bi bi-x-lg" /></button></div>
        <EventForm initialEvent={editing} onSave={save} onCancel={() => setShowForm(false)} saving={saving} />
      </div></div>}
      <div className="event-grid event-grid-manage">{events.map((event) => <EventCard key={event.id} event={event} onEdit={(item) => { setEditing(item); setShowForm(true); }} onDelete={remove} />)}</div>
      {!events.length && !error && <div className="empty-state"><h3>No se encontraron eventos</h3><p>Modifica los filtros o registra una nueva actividad.</p></div>}
    </>
  );
}
