// /cypress/component/TaskForm.cy.tsx
import { TaskForm } from "../../src/components/TaskForm";
import "../support/component";

describe("TaskForm component", () => {
  it("calls onAddTask with correct data", () => {
    const onAddTask = cy.stub().as("add");

    cy.mount(<TaskForm onAddTask={onAddTask} />);

    cy.get("input").first().type("Studera");
    cy.contains("Lägg till").click();

    cy.get("@add").should("have.been.calledOnce");
  });
});
