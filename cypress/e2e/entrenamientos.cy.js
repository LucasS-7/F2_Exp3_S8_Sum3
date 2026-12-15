describe("Seguimiento de entrenamientos", () => {
  const tarjetas = '[data-cy="entrenamiento-card"]';
  const enlaceDetalle = '[data-cy="ver-detalle"]';
  const estadoPlan = '[data-cy="estado-plan"]';
  const itemsPlan = '[data-cy="plan-item"]';

  function agregarAlPlan(titulo) {
    cy.contains(tarjetas, titulo).within(() => {
      cy.get(estadoPlan).click();
      cy.get(estadoPlan).should("have.text", "En mi plan");
    });
  }

  it("muestra la lista de entrenamientos", () => {
    cy.visit("/");

    cy.get(tarjetas).should("have.length", 8);
    cy.contains(tarjetas, "HIIT EXPRESS").should("be.visible");
  });

  it("filtra los entrenamientos por categoría", () => {
    cy.visit("/");

    cy.get(tarjetas).should("have.length", 8);
    cy.get('[data-cy="filtro-categoria"]').select("Fuerza");

    cy.get(tarjetas).should("have.length", 3);
    cy.get(tarjetas).each((tarjeta) => {
      cy.wrap(tarjeta).should("contain", "Fuerza");
    });
  });

  it("abre el detalle de un entrenamiento con sus ejercicios", () => {
    cy.visit("/");

    cy.contains(enlaceDetalle, "FUERZA TREN SUPERIOR").click();

    cy.location("pathname").should("eq", "/entrenamiento/3");
    cy.get('[data-cy="detalle-titulo"]').should("have.text", "FUERZA TREN SUPERIOR");
    cy.get('[data-cy="ejercicio"]').should("have.length", 4);
    cy.contains("Calorías quemadas: 320 kcal").should("be.visible");
  });

  it("agrega un entrenamiento al plan y lo marca como hecho", () => {
    cy.visit("/");

    agregarAlPlan("CARDIO MATINAL");

    cy.get('[data-cy="nav-plan"]').should("contain", "Mi plan (1)").click();

    cy.location("pathname").should("eq", "/mi-plan");
    cy.get(itemsPlan).should("have.length", 1).and("contain", "CARDIO MATINAL");

    cy.get('[data-cy="plan-hecho"]').check();
    cy.get('[data-cy="plan-progreso"]').should("have.text", "1 de 1 entrenamientos hechos");
  });

  it("quita un entrenamiento del plan y muestra el plan vacío", () => {
    cy.visit("/");

    agregarAlPlan("CORE EN CASA");

    cy.get('[data-cy="nav-plan"]').click();
    cy.get(itemsPlan).should("have.length", 1);

    cy.get('[data-cy="plan-quitar"]').click();

    cy.get('[data-cy="plan-vacio"]').should("be.visible");
  });
});
