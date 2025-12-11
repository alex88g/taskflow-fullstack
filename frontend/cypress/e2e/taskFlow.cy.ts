// cypress/e2e/taskFlow.cy.ts

describe("TaskFlow E2E", () => {
  const getTaskItemByTitle = (title: string) => {
    return cy
      .contains('[data-cy="task-title"]', title, { timeout: 20000 })
      .closest(".task-item");
  };

  beforeEach(() => {
    cy.intercept("GET", "/tasks*").as("getTasks");
    cy.intercept("POST", "/tasks").as("createTask");
    cy.intercept("PATCH", "/tasks/*").as("patchTask");

    cy.visit("/");
    cy.clearLocalStorage();

    cy.wait("@getTasks");
    cy.get("#root").should("exist").and("not.be.empty");
  });

  it("can filter tasks by status", () => {
    const title = `E2E filter ${Date.now()}`;

    cy.findByPlaceholderText("Vad behöver du göra?").type(title);
    cy.contains("Lägg till").click();

    cy.wait("@createTask");
    cy.wait("@getTasks");

    cy.contains('[data-cy="task-title"]', title).should("exist");
    getTaskItemByTitle(title).as("task");

    cy.get("@task")
      .find('[data-cy="toggle-status"]')
      .click();

    cy.wait("@patchTask");
    cy.wait("@getTasks");

    cy.contains("Aktiva").click();
    cy.wait("@getTasks");

    cy.contains('[data-cy="task-title"]', title).should("not.exist");

    cy.contains("Klara").click();
    cy.wait("@getTasks");

    cy.contains('[data-cy="task-title"]', title)
      .should("exist")
      .and("contain.text", title);
  });
});
