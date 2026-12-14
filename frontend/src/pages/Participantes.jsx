import { useEffect, useState } from "react";
import api, { errorMessage } from "../services/api.js";
import PageHeader from "../components/PageHeader.jsx";

const blank = { nombres: "", apellidos: "", correo: "", rol: "Estudiante" };

export default function Participantes() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try { const result = await api.get("/participantes"); setPeople(result.data); setError(""); }
    catch (err) { setError(errorMessage(err)); }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setError(""); setMessage("");
    try {
      await api.post("/participantes", form);
      setForm(blank); setMessage("Participante registrado correctamente."); await load();
    } catch (err) { setError(errorMessage(err)); }
    finally { setSaving(false); }
  };

  return (
    <>
      <PageHeader eyebrow="COMUNIDAD UNIVERSITARIA" title="Participantes" description="Registra estudiantes y docentes que podrán inscribirse en las actividades." />
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="two-column-layout">
        <section className="panel-card">
          <div className="panel-title"><div><div className="eyebrow">NUEVO REGISTRO</div><h2>Registrar participante</h2></div><div className="panel-icon"><i className="bi bi-person-plus" /></div></div>
          <form onSubmit={submit} className="stack-form">
            <div className="field"><label htmlFor="nombres">Nombres *</label><input id="nombres" className="form-control" value={form.nombres} onChange={(e) => setForm({ ...form, nombres: e.target.value })} required /></div>
            <div className="field"><label htmlFor="apellidos">Apellidos *</label><input id="apellidos" className="form-control" value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} required /></div>
            <div className="field"><label htmlFor="correo">Correo electrónico *</label><input id="correo" type="email" className="form-control" value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} placeholder="nombre@correo.edu" required /></div>
            <div className="field"><label htmlFor="rol">Tipo de participante *</label><select id="rol" className="form-select" value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}><option>Estudiante</option><option>Docente</option></select></div>
            <button className="btn btn-primary w-100" disabled={saving}>{saving ? "Guardando..." : "Guardar participante"}</button>
          </form>
        </section>
        <section className="panel-card">
          <div className="panel-title"><div><div className="eyebrow">DIRECTORIO</div><h2>Participantes registrados</h2></div><span className="soft-count">{people.length}</span></div>
          <div className="table-responsive"><table className="table align-middle data-table">
            <thead><tr><th>Participante</th><th>Correo</th><th>Rol</th></tr></thead>
            <tbody>{people.map((p) => <tr key={p.id}><td><strong>{p.nombres} {p.apellidos}</strong></td><td>{p.correo}</td><td><span className={`role-pill ${p.rol === "Docente" ? "teacher" : ""}`}>{p.rol}</span></td></tr>)}</tbody>
          </table></div>
          {!people.length && <div className="empty-inline">Todavía no hay participantes registrados.</div>}
        </section>
      </div>
    </>
  );
}
