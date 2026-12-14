import express from "express";
import cors from "cors";
import { createJsonStore } from "./store.js";
import { validateEvent, validateParticipant, validateInscription } from "./validation.js";

export function createApp({ store = createJsonStore() } = {}) {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => res.json({ status: "ok", servicio: "campuseventos-api" }));
  app.get("/api/estadisticas", (_req, res) => res.json(store.stats()));

  app.get("/api/eventos", (req, res) => {
    const search = typeof req.query.search === "string" ? req.query.search : "";
    const tipo = typeof req.query.tipo === "string" ? req.query.tipo : "";
    res.json(store.listEvents({ search, tipo }));
  });

  app.get("/api/eventos/:id", (req, res) => {
    const event = store.getEvent(req.params.id);
    if (!event) return res.status(404).json({ message: "Evento no encontrado." });
    return res.json(event);
  });

  app.post("/api/eventos", (req, res) => {
    const error = validateEvent(req.body || {});
    if (error) return res.status(400).json({ message: error });
    const event = store.createEvent({
      titulo: req.body.titulo.trim(),
      descripcion: req.body.descripcion.trim(),
      tipo: req.body.tipo,
      fecha: req.body.fecha,
      hora: req.body.hora,
      modalidad: req.body.modalidad,
      lugar: req.body.lugar.trim(),
      cupos: Number(req.body.cupos),
      ponente: req.body.ponente.trim()
    });
    return res.status(201).json(event);
  });

  app.put("/api/eventos/:id", (req, res) => {
    const error = validateEvent(req.body || {});
    if (error) return res.status(400).json({ message: error });
    const current = store.getEvent(req.params.id);
    if (!current) return res.status(404).json({ message: "Evento no encontrado." });
    if (Number(req.body.cupos) < current.inscritos) {
      return res.status(409).json({ message: "Los cupos no pueden ser menores que las inscripciones existentes." });
    }
    const event = store.updateEvent(req.params.id, {
      titulo: req.body.titulo.trim(),
      descripcion: req.body.descripcion.trim(),
      tipo: req.body.tipo,
      fecha: req.body.fecha,
      hora: req.body.hora,
      modalidad: req.body.modalidad,
      lugar: req.body.lugar.trim(),
      cupos: Number(req.body.cupos),
      ponente: req.body.ponente.trim()
    });
    return res.json(event);
  });

  app.delete("/api/eventos/:id", (req, res) => {
    if (!store.deleteEvent(req.params.id)) return res.status(404).json({ message: "Evento no encontrado." });
    return res.status(204).send();
  });

  app.get("/api/participantes", (_req, res) => res.json(store.listParticipants()));

  app.post("/api/participantes", (req, res) => {
    const error = validateParticipant(req.body || {});
    if (error) return res.status(400).json({ message: error });
    if (store.findParticipantByEmail(req.body.correo.trim())) {
      return res.status(409).json({ message: "Ya existe un participante con ese correo." });
    }
    const participant = store.createParticipant({
      nombres: req.body.nombres.trim(),
      apellidos: req.body.apellidos.trim(),
      correo: req.body.correo.trim().toLowerCase(),
      rol: req.body.rol
    });
    return res.status(201).json(participant);
  });

  app.get("/api/inscripciones", (req, res) => {
    const eventId = typeof req.query.eventoId === "string" ? req.query.eventoId : "";
    return res.json(store.listInscriptions(eventId));
  });

  app.post("/api/inscripciones", (req, res) => {
    const validationError = validateInscription(req.body);
    if (validationError) return res.status(400).json({ message: validationError });
    const { eventoId, participanteId } = req.body;
    const event = store.getEvent(eventoId);
    if (!event) return res.status(404).json({ message: "El evento seleccionado no existe." });
    if (!store.getParticipant(participanteId)) return res.status(404).json({ message: "El participante seleccionado no existe." });
    if (store.hasInscription(eventoId, participanteId)) return res.status(409).json({ message: "El participante ya está inscrito en este evento." });
    if (event.inscritos >= event.cupos) return res.status(409).json({ message: "El evento alcanzó su capacidad máxima." });
    return res.status(201).json(store.createInscription(eventoId, participanteId));
  });

  app.get("/api/eventos/:id/participantes", (req, res) => {
    if (!store.getEvent(req.params.id)) return res.status(404).json({ message: "Evento no encontrado." });
    return res.json(store.participantsForEvent(req.params.id));
  });

  app.use((_req, res) => res.status(404).json({ message: "Ruta no encontrada." }));
  app.use((error, _req, res, _next) => {
    const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500 ? error.status : 500;
    if (status >= 500) console.error(error);
    const message = status === 400 ? "El cuerpo de la solicitud no contiene JSON válido." :
      status === 413 ? "El contenido enviado supera el tamaño permitido." : "Error interno del servidor.";
    res.status(status).json({ message });
  });
  return app;
}
