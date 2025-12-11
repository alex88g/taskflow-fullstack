// /cypress/component/TaskItem.cy.tsx

import { TaskItem } from "../../src/components/TaskItem";
import type { Priority, Task, TaskStatus } from "../../src/types";
import "../support/component";

describe("TaskItem", () => {
  const task: Task = {
    id: 1,
    title: "Test",
    description: "",
    priority: "medium" as Priority,
    status: "active" as TaskStatus,
    createdAt: new Date().toISOString(),
  };

  it("toggles status", () => {
    const toggle = cy.stub().as("toggle");

    cy.mount(
      <TaskItem
        task={task}
        onToggleStatus={toggle}
        onDeleteTask={() => { }}
      />
    );

    cy.contains("Markera klar").click();
    cy.get("@toggle").should("have.been.calledWith", 1);
  });
});
