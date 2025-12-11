// /cypress/support/component.ts
import "@cypress/code-coverage/support";
import "@testing-library/cypress/add-commands";
import { mount } from "cypress/react";
import "./commands";

Cypress.Commands.add("mount", mount);

declare global {
  namespace Cypress {
    interface Chainable {
      mount: typeof mount;
    }
  }
}
