import test from "node:test";
import assert from "node:assert/strict";
import { validateEvent, validateParticipant, validateInscription } from "../src/validation.js";

const validEvent = {
  titulo: "Jornada de innovación",
  descripcion: "Actividad académica de demostración.",
  tipo: "Conferencia",
  fecha: "2027-03-10",
  hora: "09:30",
  modalidad: "Presencial",
  lugar: "Auditorio principal",
  cupos: 40,
  ponente: "Docente responsable"
};

const validParticipant = {
  nombres: "Elena",
  apellidos: "Mendoza",
  correo: "elena.mendoza@example.edu",
  rol: "Estudiante"
};

test("acepta un evento completo con fecha, hora y cupos válidos", () => {
  assert.equal(validateEvent(validEvent), null);
});

test("rechaza campos de evento ausentes o que no son texto", () => {
  assert.match(validateEvent({ ...validEvent, titulo: 22 }), /campos obligatorios/);
  assert.match(validateEvent(null), /campos obligatorios/);
});

test("rechaza tipos y modalidades no contemplados", () => {
  assert.match(validateEvent({ ...validEvent, tipo: "Concierto" }), /tipo de evento válido/);
  assert.match(validateEvent({ ...validEvent, modalidad: "Mixta" }), /modalidad válida/);
});

test("rechaza fechas inexistentes del calendario", () => {
  assert.match(validateEvent({ ...validEvent, fecha: "2027-02-30" }), /fecha del calendario válida/);
});

test("rechaza formatos de fecha y hora incorrectos", () => {
  assert.match(validateEvent({ ...validEvent, fecha: "10-03-2027" }), /formato AAAA-MM-DD/);
  assert.match(validateEvent({ ...validEvent, hora: "27:90" }), /formato HH:MM/);
});

test("rechaza cupos decimales, negativos, cero y valores no numéricos", () => {
  for (const cupos of [0, -1, 1.5, "abc", null, {}, ""]) {
    assert.match(validateEvent({ ...validEvent, cupos }), /entero mayor que cero/);
  }
});

test("acepta participantes con datos y correo válidos", () => {
  assert.equal(validateParticipant(validParticipant), null);
});

test("rechaza participante con campos no textuales, correo incorrecto o rol no permitido", () => {
  assert.match(validateParticipant({ ...validParticipant, nombres: 7 }), /campos obligatorios/);
  assert.match(validateParticipant({ ...validParticipant, correo: "correo-invalido" }), /correo válido/);
  assert.match(validateParticipant({ ...validParticipant, rol: "Invitado" }), /rol debe ser/);
});

test("acepta inscripción con identificadores no vacíos", () => {
  assert.equal(validateInscription({ eventoId: "evt-001", participanteId: "par-001" }), null);
});

test("rechaza inscripción sin identificadores string válidos", () => {
  assert.match(validateInscription({ eventoId: 1, participanteId: "par-001" }), /Selecciona un evento/);
  assert.match(validateInscription({ eventoId: "evt-001", participanteId: " " }), /Selecciona un evento/);
});
