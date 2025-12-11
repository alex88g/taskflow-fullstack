# TDD – Individuell insats

Denna fil beskriver mitt TDD-upplägg (test först) för en komponent, hur jag verifierar beteende och hur jag visar bevis i commit-historiken.

## Vald komponent

**FilterBar** (`src/components/FilterBar.tsx`)

## Test först (Cypress Component Testing)

Jag skrev testet innan implementationen:

`cypress/component/FilterBar.cy.tsx`

```tsx
import { FilterBar } from "../../src/components/FilterBar";

describe("FilterBar", () => {
  it("triggers filter change", () => {
    const change = cy.stub().as("change");
    cy.mount(<FilterBar filter="all" onChangeFilter={change} />);
    cy.contains("Aktiva").click();
    cy.get("@change").should("have.been.calledWith", "active");
  });
});
```

Jag körde testet (rött), implementerade minsta möjliga kod i `FilterBar.tsx` och körde testet igen (grönt).

## Commit-bevis (Given-When-Then i Git)

Jag använde följande commit-ordning:

1. **RED** – Lägg endast till testfilen:  
   `feat(test): add FilterBar component test (fails RED)`
2. **GREEN** – Implementera kod som får testet att passera:  
   `feat(ui): implement FilterBar to satisfy test (GREEN)`
3. **REFACTOR** – Städa kod utan att ändra beteendet:  
   `refactor(ui): minor a11y tweaks in FilterBar (REFACTOR)`

## Köra testen lokalt

```bash
# komponenttest
npx cypress open --component
# eller headless
npx cypress run --component
```

## E2E-koppling

Jag verifierar även flödet i E2E: skapa uppgift, filtrera aktiva/klara.

`cypress/e2e/TaskForm.cy.ts`

```ts
describe("TaskFlow E2E", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.clearLocalStorage();
  });

  it("Given the user is on the page, when they create a task, then the task appears in the list", () => {
    cy.findByPlaceholderText("Vad behöver du göra?").type("Köpa mjölk");
    cy.contains("Lägg till").click();
    cy.get(".task-title").should("contain", "Köpa mjölk");
  });

  it("Can filter tasks by status", () => {
    cy.findByPlaceholderText("Vad behöver du göra?").type("A");
    cy.contains("Lägg till").click();
    cy.contains("Markera klar").click();
    cy.contains("Aktiva").click();
    cy.contains("Inga uppgifter.").should("exist");
    cy.contains("Klara").click();
    cy.get(".task-title").should("contain", "A");
  });
});
```

## Koppling

- **Testskrivning före kod**: commit-historik visar RED→GREEN→REFACTOR.
- **Komponenttest + E2E**: både `FilterBar.cy.tsx` och E2E-scenarier.
- **TypeScript**: all testad kod är i TS/TSX.
- **Rapport**: denna fil bifogas som dokumentation av den individuella TDD-insatsen.
