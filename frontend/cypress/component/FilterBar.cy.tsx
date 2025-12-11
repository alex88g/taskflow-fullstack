// /cypress/component/FilterBar.cy.tsx

import { FilterBar } from "../../src/components/FilterBar";

describe("FilterBar", () => {
  it("triggers filter change", () => {
    const change = cy.stub().as("change");

    cy.mount(<FilterBar filter="all" onChangeFilter={change} />);

    cy.contains("Aktiva").click();
    cy.get("@change").should("have.been.calledWith", "active");
  });
});
