import { useEffect, useState } from "react";

const empty = {
  titulo: "", descripcion: "", tipo: "Conferencia", fecha: "", hora: "09:00",
  modalidad: "Presencial", lugar: "", cupos: 30, ponente: ""
};

export default function EventForm({ initialEvent, onSave, onCancel, saving }) {
  const [form, setForm] = useState(initialEvent ? { ...initialEvent } : empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(initialEvent ? { ...initialEvent } : empty);
    setError("");
  }, [initialEvent]);

  const change = (e) => setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.descripcion.trim() || !form.fecha || !form.lugar.trim() || !form.ponente.trim()) {
      setError("Completa todos los campos obligatorios.");
      return;
    }
    setError("");
    try { await onSave({ ...form, cupos: Number(form.cupos) }); }
    catch (err) { setError(err.message); }
  };

  return (
    <form className="form-grid" onSubmit={submit} data-testid="event-form">
      {error && <div className="alert alert-danger full">{error}</div>}
      <div className="field full"><label htmlFor="titulo">Nombre del evento *</label><input id="titulo" name="titulo" className="form-control" value={form.titulo} onChange={change} required /></div>
      <div className="field full"><label htmlFor="descripcion">Descripción *</label><textarea id="descripcion" name="descripcion" className="form-control" rows="3" value={form.descripcion} onChange={change} required /></div>
      <div className="field"><label htmlFor="tipo">Tipo *</label><select id="tipo" name="tipo" className="form-select" value={form.tipo} onChange={change}><option>Conferencia</option><option>Taller</option><option>Seminario</option></select></div>
      <div className="field"><label htmlFor="modalidad">Modalidad *</label><select id="modalidad" name="modalidad" className="form-select" value={form.modalidad} onChange={change}><option>Presencial</option><option>Virtual</option></select></div>
      <div className="field"><label htmlFor="fecha">Fecha *</label><input id="fecha" name="fecha" type="date" className="form-control" value={form.fecha} onChange={change} required /></div>
      <div className="field"><label htmlFor="hora">Hora *</label><input id="hora" name="hora" type="time" className="form-control" value={form.hora} onChange={change} required /></div>
      <div className="field"><label htmlFor="lugar">Lugar / plataforma *</label><input id="lugar" name="lugar" className="form-control" value={form.lugar} onChange={change} required /></div>
      <div className="field"><label htmlFor="cupos">Cupos *</label><input id="cupos" name="cupos" type="number" min="1" className="form-control" value={form.cupos} onChange={change} required /></div>
      <div className="field full"><label htmlFor="ponente">Ponente / responsable *</label><input id="ponente" name="ponente" className="form-control" value={form.ponente} onChange={change} required /></div>
      <div className="form-actions full"><button type="button" className="btn btn-light" onClick={onCancel}>Cancelar</button><button className="btn btn-primary" disabled={saving}>{saving ? "Guardando..." : "Guardar evento"}</button></div>
    </form>
  );
}
