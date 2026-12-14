const eventFields = ["titulo", "descripcion", "tipo", "fecha", "hora", "modalidad", "lugar", "ponente"];

export function validateEvent(body) {
  const data = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  const missing = eventFields.filter((field) => typeof data[field] !== "string" || !data[field].trim());
  if (missing.length) return `Completa los campos obligatorios: ${missing.join(", ")}.`;
  if (!["Conferencia", "Taller", "Seminario"].includes(data.tipo)) return "Selecciona un tipo de evento válido.";
  if (!["Presencial", "Virtual"].includes(data.modalidad)) return "Selecciona una modalidad válida.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.fecha)) return "La fecha debe tener formato AAAA-MM-DD.";
  const date = new Date(`${data.fecha}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== data.fecha) {
    return "Ingresa una fecha del calendario válida.";
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(data.hora)) return "La hora debe tener formato HH:MM.";
  const cupos = typeof data.cupos === "number" || typeof data.cupos === "string" ? Number(data.cupos) : NaN;
  if (!Number.isSafeInteger(cupos) || cupos < 1) return "Los cupos deben ser un entero mayor que cero.";
  return null;
}

export function validateParticipant(body) {
  const data = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  const fields = ["nombres", "apellidos", "correo", "rol"];
  const missing = fields.filter((field) => typeof data[field] !== "string" || !data[field].trim());
  if (missing.length) return `Completa los campos obligatorios: ${missing.join(", ")}.`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo.trim())) return "Ingresa un correo válido.";
  if (!["Estudiante", "Docente"].includes(data.rol)) return "El rol debe ser Estudiante o Docente.";
  return null;
}

export function validateInscription(body) {
  const data = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  if (typeof data.eventoId !== "string" || !data.eventoId.trim() ||
      typeof data.participanteId !== "string" || !data.participanteId.trim()) {
    return "Selecciona un evento y un participante válidos.";
  }
  return null;
}
