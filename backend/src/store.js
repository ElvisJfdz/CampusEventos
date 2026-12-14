import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { initialData } from "./seed.js";

const copy = (value) => JSON.parse(JSON.stringify(value));

export function createStore(seed = initialData, persist = () => {}) {
  const data = copy(seed);
  const withCount = (event) => ({
    ...event,
    inscritos: data.inscriptions.filter((item) => item.eventId === event.id).length
  });

  return {
    listEvents({ search = "", tipo = "" } = {}) {
      const q = search.trim().toLowerCase();
      return data.events
        .filter((e) => !tipo || e.tipo === tipo)
        .filter((e) => !q || `${e.titulo} ${e.descripcion} ${e.ponente}`.toLowerCase().includes(q))
        .map(withCount);
    },
    getEvent(id) {
      const event = data.events.find((e) => e.id === id);
      return event ? withCount(event) : null;
    },
    createEvent(payload) {
      const event = { id: randomUUID(), ...payload };
      data.events.push(event);
      persist(data);
      return withCount(event);
    },
    updateEvent(id, payload) {
      const index = data.events.findIndex((e) => e.id === id);
      if (index < 0) return null;
      data.events[index] = { ...data.events[index], ...payload, id };
      persist(data);
      return withCount(data.events[index]);
    },
    deleteEvent(id) {
      const index = data.events.findIndex((e) => e.id === id);
      if (index < 0) return false;
      data.events.splice(index, 1);
      data.inscriptions = data.inscriptions.filter((i) => i.eventId !== id);
      persist(data);
      return true;
    },
    listParticipants() {
      return copy(data.participants).sort((a, b) => a.apellidos.localeCompare(b.apellidos));
    },
    getParticipant(id) {
      return data.participants.find((p) => p.id === id) || null;
    },
    findParticipantByEmail(email) {
      return data.participants.find((p) => p.correo.toLowerCase() === email.toLowerCase()) || null;
    },
    createParticipant(payload) {
      const participant = { id: randomUUID(), ...payload };
      data.participants.push(participant);
      persist(data);
      return participant;
    },
    listInscriptions(eventId = "") {
      return data.inscriptions.filter((i) => !eventId || i.eventId === eventId).map((i) => {
        const event = data.events.find((e) => e.id === i.eventId);
        const person = data.participants.find((p) => p.id === i.participantId);
        return {
          ...i,
          evento: event?.titulo || "Evento eliminado",
          participante: person ? `${person.nombres} ${person.apellidos}` : "Participante no disponible",
          correo: person?.correo || ""
        };
      });
    },
    hasInscription(eventId, participantId) {
      return data.inscriptions.some((i) => i.eventId === eventId && i.participantId === participantId);
    },
    createInscription(eventId, participantId) {
      const item = { id: randomUUID(), eventId, participantId, fecha: new Date().toISOString() };
      data.inscriptions.push(item);
      persist(data);
      return item;
    },
    participantsForEvent(eventId) {
      return data.inscriptions.filter((i) => i.eventId === eventId)
        .map((i) => data.participants.find((p) => p.id === i.participantId)).filter(Boolean);
    },
    stats() {
      const today = new Date().toISOString().slice(0, 10);
      return {
        totalEventos: data.events.length,
        totalParticipantes: data.participants.length,
        totalInscripciones: data.inscriptions.length,
        proximosEventos: data.events.filter((e) => e.fecha >= today).length
      };
    }
  };
}

export function createJsonStore(filePath) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const target = filePath || path.join(here, "../data/db.json");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  let data = initialData;
  if (fs.existsSync(target)) {
    try { data = JSON.parse(fs.readFileSync(target, "utf8")); }
    catch { data = initialData; }
  } else {
    fs.writeFileSync(target, JSON.stringify(initialData, null, 2));
  }
  return createStore(data, (next) => fs.writeFileSync(target, JSON.stringify(next, null, 2)));
}
