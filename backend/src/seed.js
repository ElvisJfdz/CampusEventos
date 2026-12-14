export const initialData = {
  events: [
    { id: "evt-001", titulo: "Congreso de Innovación y Tecnología", descripcion: "Encuentro sobre transformación digital e innovación.", tipo: "Conferencia", fecha: "2027-01-15", hora: "09:00", modalidad: "Presencial", lugar: "Auditorio principal", cupos: 180, ponente: "Dra. Valeria Torres" },
    { id: "evt-002", titulo: "Taller de Desarrollo con React", descripcion: "Sesión práctica para construir interfaces con componentes reutilizables.", tipo: "Taller", fecha: "2027-01-22", hora: "15:00", modalidad: "Presencial", lugar: "Laboratorio de cómputo 2", cupos: 35, ponente: "Ing. Marco Salazar" },
    { id: "evt-003", titulo: "Seminario de Investigación Aplicada", descripcion: "Herramientas para formular proyectos y comunicar resultados.", tipo: "Seminario", fecha: "2027-02-05", hora: "10:30", modalidad: "Virtual", lugar: "Aula virtual institucional", cupos: 120, ponente: "Mg. Andrea Rojas" },
    { id: "evt-004", titulo: "Jornada de Emprendimiento Universitario", descripcion: "Experiencias para convertir ideas en proyectos sostenibles.", tipo: "Conferencia", fecha: "2027-02-18", hora: "11:00", modalidad: "Virtual", lugar: "Plataforma institucional", cupos: 100, ponente: "Lic. Diego Paredes" }
  ],
  participants: [
    { id: "par-001", nombres: "Lucía", apellidos: "Mendoza", correo: "lucia.mendoza@correo.edu", rol: "Estudiante" },
    { id: "par-002", nombres: "Carlos", apellidos: "Quispe", correo: "carlos.quispe@correo.edu", rol: "Estudiante" },
    { id: "par-003", nombres: "Andrea", apellidos: "Rojas", correo: "andrea.rojas@correo.edu", rol: "Docente" }
  ],
  inscriptions: [
    { id: "ins-001", eventId: "evt-001", participantId: "par-001", fecha: "2026-12-01T10:00:00.000Z" },
    { id: "ins-002", eventId: "evt-001", participantId: "par-003", fecha: "2026-12-02T11:00:00.000Z" },
    { id: "ins-003", eventId: "evt-002", participantId: "par-002", fecha: "2026-12-03T12:00:00.000Z" }
  ]
};
