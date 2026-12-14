import { useEffect, useState } from "react";
import api, { errorMessage } from "../services/api.js";
import PageHeader from "../components/PageHeader.jsx";

export default function Inscripciones() {
  const [events, setEvents] = useState([]);
  const [people, setPeople] = useState([]);
  const [items, setItems] = useState([]);
  const [eventoId, setEventoId] = useState("");
  const [participanteId, setParticipanteId] = useState("");
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const [e, p, i] = await Promise.all([
        api.get("/eventos"),
        api.get("/participantes"),
        api.get("/inscripciones", { params: filter ? { eventoId: filter } : {} })
      ]);
      setEvents(e.data); setPeople(p.data); setItems(i.data); setError("");
    } catch (err) { setError(errorMessage(err)); }
  };
  useEffect(() => { load(); }, [filter]);

  const submit = async (e) => {
    e.preventDefault(); setError(""); setMessage("");
    try {
      await api.post("/inscripciones", { eventoId, participanteId });
      setEventoId(""); setParticipanteId(""); setMessage("Inscripción realizada correctamente."); await load();
    } catch (err) { setError(errorMessage(err)); }
  };

  return (
    <>
      <PageHeader eyebrow="CONTROL DE PARTICIPACIÓN" title="Inscripciones" description="Asigna participantes a eventos y consulta las personas inscritas." />
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="two-column-layout">
        <section className="panel-card">
          <div className="panel-title"><div><div className="eyebrow">NUEVA INSCRIPCIÓN</div><h2>Inscribir participante</h2></div><div className="panel-icon"><i className="bi bi-clipboard-plus" /></div></div>
          <form onSubmit={submit} className="stack-form">
            <div className="field"><label htmlFor="evento">Evento académico *</label><select id="evento" className="form-select" value={eventoId} onChange={(e) => setEventoId(e.target.value)} required><option value="">Selecciona un evento</option>{events.map((e) => <option key={e.id} value={e.id}>{e.titulo} ({e.inscritos}/{e.cupos})</option>)}</select></div>
            <div className="field"><label htmlFor="participante">Participante *</label><select id="participante" className="form-select" value={participanteId} onChange={(e) => setParticipanteId(e.target.value)} required><option value="">Selecciona una persona</option>{people.map((p) => <option key={p.id} value={p.id}>{p.nombres} {p.apellidos} · {p.rol}</option>)}</select></div>
            <button className="btn btn-primary w-100" disabled={!events.length || !people.length}>Confirmar inscripción</button>
            {(!events.length || !people.length) && <small className="form-hint">Registra primero un evento y un participante.</small>}
          </form>
        </section>
        <section className="panel-card">
          <div className="panel-title"><div><div className="eyebrow">REGISTROS</div><h2>Inscripciones realizadas</h2></div><span className="soft-count">{items.length}</span></div>
          <div className="field filter-inscriptions"><label htmlFor="filter">Filtrar por evento</label><select id="filter" className="form-select" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">Todos los eventos</option>{events.map((e) => <option key={e.id} value={e.id}>{e.titulo}</option>)}</select></div>
          <div className="inscription-list">{items.map((item) => <div className="inscription-row" key={item.id}><div className="inscription-avatar"><i className="bi bi-person-check" /></div><div className="inscription-info"><strong>{item.participante}</strong><span>{item.evento}</span><small>{item.correo}</small></div><i className="bi bi-check-circle-fill check-status" /></div>)}{!items.length && <div className="empty-inline">No hay inscripciones para este filtro.</div>}</div>
        </section>
      </div>
    </>
  );
}
