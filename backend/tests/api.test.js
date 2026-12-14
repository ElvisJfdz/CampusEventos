import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";
import { createStore } from "../src/store.js";
import { initialData } from "../src/seed.js";

const app = (seed = initialData) => createApp({ store: createStore(seed) });
const eventPayload = {
  titulo: "Jornada de prueba",
  descripcion: "Actividad académica para verificar el registro.",
  tipo: "Taller",
  fecha: "2027-03-10",
  hora: "09:30",
  modalidad: "Presencial",
  lugar: "Laboratorio 1",
  cupos: 25,
  ponente: "Docente de prueba"
};
const participantPayload = {
  nombres: "Elena",
  apellidos: "Mendoza",
  correo: "elena.mendoza@example.edu",
  rol: "Estudiante"
};

test("GET /api/health informa que la API está disponible", async () => {
  const response = await request(app()).get("/api/health");
  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
});

test("GET /api/eventos lista eventos y calcula inscripciones", async () => {
  const response = await request(app()).get("/api/eventos");
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 4);
  assert.equal(response.body[0].inscritos, 2);
});

test("GET /api/eventos admite búsqueda por texto y filtro por tipo", async () => {
  const api = app();
  const search = await request(api).get("/api/eventos?search=REACT");
  const filter = await request(api).get("/api/eventos?tipo=Seminario");
  assert.equal(search.status, 200);
  assert.equal(search.body.length, 1);
  assert.equal(filter.status, 200);
  assert.equal(filter.body[0].tipo, "Seminario");
});

test("GET /api/eventos/:id consulta un evento y devuelve 404 si no existe", async () => {
  const api = app();
  assert.equal((await request(api).get("/api/eventos/evt-001")).status, 200);
  assert.equal((await request(api).get("/api/eventos/no-existe")).status, 404);
});

test("POST /api/eventos registra un evento válido", async () => {
  const api = app();
  const response = await request(api).post("/api/eventos").send(eventPayload);
  assert.equal(response.status, 201);
  assert.equal(response.body.titulo, eventPayload.titulo);
  assert.ok(response.body.id);
  assert.equal((await request(api).get(`/api/eventos/${response.body.id}`)).status, 200);
});

test("POST /api/eventos rechaza datos incompletos, tipos incorrectos y fechas imposibles", async () => {
  const api = app();
  const missing = await request(api).post("/api/eventos").send({ titulo: "Sin datos" });
  const wrongType = await request(api).post("/api/eventos").send({ ...eventPayload, tipo: "Concierto" });
  const wrongDate = await request(api).post("/api/eventos").send({ ...eventPayload, fecha: "2027-02-30" });
  const wrongValueType = await request(api).post("/api/eventos").send({ ...eventPayload, titulo: 25 });
  assert.equal(missing.status, 400);
  assert.equal(wrongType.status, 400);
  assert.equal(wrongDate.status, 400);
  assert.equal(wrongValueType.status, 400);
});

test("PUT /api/eventos/:id actualiza un evento existente", async () => {
  const api = app();
  const response = await request(api).put("/api/eventos/evt-001").send({
    ...eventPayload,
    titulo: "Congreso actualizado",
    cupos: 200
  });
  assert.equal(response.status, 200);
  assert.equal(response.body.titulo, "Congreso actualizado");
  assert.equal(response.body.inscritos, 2);
});

test("PUT /api/eventos/:id impide reducir cupos debajo de las inscripciones", async () => {
  const response = await request(app()).put("/api/eventos/evt-001").send({ ...eventPayload, cupos: 1 });
  assert.equal(response.status, 409);
});

test("DELETE /api/eventos/:id elimina el evento y sus inscripciones", async () => {
  const api = app();
  const response = await request(api).delete("/api/eventos/evt-001");
  assert.equal(response.status, 204);
  assert.equal((await request(api).get("/api/eventos/evt-001")).status, 404);
  assert.equal((await request(api).get("/api/inscripciones?eventoId=evt-001")).body.length, 0);
});

test("POST /api/participantes registra y normaliza el correo", async () => {
  const api = app();
  const response = await request(api).post("/api/participantes").send({ ...participantPayload, correo: "ELENA.MENDOZA@EXAMPLE.EDU" });
  assert.equal(response.status, 201);
  assert.equal(response.body.correo, "elena.mendoza@example.edu");
  assert.equal((await request(api).get("/api/participantes")).body.length, 4);
});

test("POST /api/participantes rechaza correo duplicado e información inválida", async () => {
  const api = app();
  const duplicate = await request(api).post("/api/participantes").send({ ...participantPayload, correo: "LUCIA.MENDOZA@CORREO.EDU" });
  const invalid = await request(api).post("/api/participantes").send({ ...participantPayload, nombres: 10 });
  assert.equal(duplicate.status, 409);
  assert.equal(invalid.status, 400);
});

test("POST /api/inscripciones registra una inscripción y actualiza el conteo", async () => {
  const api = app();
  const response = await request(api).post("/api/inscripciones").send({ eventoId: "evt-001", participanteId: "par-002" });
  assert.equal(response.status, 201);
  assert.equal((await request(api).get("/api/eventos/evt-001")).body.inscritos, 3);
  assert.equal((await request(api).get("/api/inscripciones?eventoId=evt-001")).body.length, 3);
});

test("POST /api/inscripciones rechaza duplicados y cupos agotados", async () => {
  const api = app();
  const duplicate = await request(api).post("/api/inscripciones").send({ eventoId: "evt-001", participanteId: "par-001" });
  const seed = structuredClone(initialData);
  seed.events[0].cupos = 2;
  const full = await request(app(seed)).post("/api/inscripciones").send({ eventoId: "evt-001", participanteId: "par-002" });
  assert.equal(duplicate.status, 409);
  assert.equal(full.status, 409);
});

test("GET /api/eventos/:id/participantes consulta inscritos", async () => {
  const api = app();
  const response = await request(api).get("/api/eventos/evt-001/participantes");
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 2);
  assert.equal(response.body[0].id, "par-001");
});

test("GET /api/estadisticas devuelve indicadores coherentes", async () => {
  const response = await request(app()).get("/api/estadisticas");
  assert.equal(response.status, 200);
  assert.equal(response.body.totalEventos, 4);
  assert.equal(response.body.totalParticipantes, 3);
  assert.equal(response.body.totalInscripciones, 3);
});

test("las rutas inexistentes devuelven 404 y el JSON mal formado devuelve 400", async () => {
  const api = app();
  const missing = await request(api).get("/ruta-no-existente");
  const malformed = await request(api).post("/api/eventos").set("Content-Type", "application/json").send("{");
  assert.equal(missing.status, 404);
  assert.equal(malformed.status, 400);
});
