describe("Gestión de eventos y participantes", () => {
  let createdEventTitle;

  it("muestra la lista de eventos", () => {
    cy.visit("/eventos");
    cy.contains("Eventos académicos").should("be.visible");
    cy.get('[data-testid="event-card"]').should("have.length.at.least", 1);
  });

  it("registra un evento desde la interfaz", () => {
    createdEventTitle = `Evento de prueba ${Date.now()}`;
    cy.visit("/eventos");
    cy.contains("button", "Nuevo evento").click();
    cy.get("#titulo").type(createdEventTitle);
    cy.get("#descripcion").type("Registro realizado durante una prueba funcional.");
    cy.get("#tipo").select("Taller");
    cy.get("#modalidad").select("Virtual");
    cy.get("#fecha").type("2027-04-20");
    cy.get("#hora").type("10:00");
    cy.get("#lugar").type("Aula virtual");
    cy.get("#cupos").clear().type("45");
    cy.get("#ponente").type("Docente de prueba");
    cy.contains("button", "Guardar evento").click();
    cy.contains(createdEventTitle).should("be.visible");
  });

  it("busca eventos por texto", () => {
    cy.visit("/eventos");
    cy.get('input[aria-label="Buscar eventos"]').type("React");
    cy.contains("Taller de Desarrollo con React").should("be.visible");
    cy.get('[data-testid="event-card"]').should("have.length", 1);
  });

  it("actualiza y elimina el evento creado durante la prueba", () => {
    const updatedTitle = `Evento actualizado ${Date.now()}`;
    cy.visit("/eventos");
    cy.contains('[data-testid="event-card"]', createdEventTitle)
      .find('button[aria-label="Editar evento"]').click();
    cy.get("#titulo").clear().type(updatedTitle);
    cy.contains("button", "Guardar evento").click();
    cy.contains('[data-testid="event-card"]', updatedTitle).should("be.visible");
    cy.on("window:confirm", () => true);
    cy.contains('[data-testid="event-card"]', updatedTitle)
      .find('button[aria-label="Eliminar evento"]').click();
    cy.contains(updatedTitle).should("not.exist");
  });

  it("registra un participante y lo inscribe en un evento", () => {
    const suffix = Date.now();
    const participantName = `Participante QA ${suffix}`;
    const fullName = `${participantName} Automatizado`;
    const email = `participante.${suffix}@example.edu`;

    cy.visit("/participantes");
    cy.get("#nombres").type(participantName);
    cy.get("#apellidos").type("Automatizado");
    cy.get("#correo").type(email);
    cy.get("#rol").select("Estudiante");
    cy.contains("button", "Guardar participante").click();
    cy.contains(fullName).should("be.visible");

    cy.visit("/inscripciones");
    cy.get("#evento").select("evt-001");
    cy.get("#participante").find("option").contains(fullName).then(($option) => {
      cy.get("#participante").select($option.val());
    });
    cy.contains("button", "Confirmar inscripción").click();
    cy.contains(".inscription-list", fullName).should("be.visible");
  });
});
