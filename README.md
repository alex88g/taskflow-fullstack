# TaskFlow — Fullstack TypeScript (React + Express + Prisma + PostgreSQL)

En uppgiftsapp med **React + TypeScript + Vite** i frontend och **Express + Prisma + PostgreSQL** i backend.  
Projektet innehåller **Cypress komponenttester och E2E-tester**, TDD-exempel, ESLint/Prettier, och kodtäckning + CI.

## Innehåll

- [Teknikstack](#teknikstack)
- [Katalogstruktur](#katalogstruktur)
- [Kom igång](#kom-igång)
  - [Förkrav](#förkrav)
  - [Miljövariabler](#miljövariabler)
  - [Installation](#installation)
  - [Databas & Prisma](#databas--prisma)
  - [Köra projektet](#köra-projektet)
- [API-specifikation](#api-specifikation)
- [Databasschema (Prisma)](#databasschema-prisma)
- [Testning](#testning)
  - [Komponenttester](#komponenttester)
  - [E2E-tester](#e2e-tester)
  - [Kodtäckning](#kodtäckning-vg)
- [CI/CD med GitHub Actions](#cicd-med-github-actions)
- [TDD](#tdd-kurskrav)
- [UML-diagram (kurskrav)](#uml-diagram-kurskrav)
- [Kodstil: ESLint & Prettier](#kodstil-eslint--prettier)
- [Tillgänglighet & UX](#tillgänglighet--ux)
- [Felsökning](#felsökning)
- [Skärmdumpar](#screenshots)
- [Licens](#licens)

---

## Teknikstack

**Frontend**

- React + TypeScript + Vite
- Drag & Drop (DND Kit)v
- Ljust/mörkt tema + säsonger
- Animationer (stjärnor, snö, meteorer, parallax m.m.)
- Toast-system
- Filter, sortering, sökning
- Mobilanpassad layout
- Cypress Component + E2E tester

**Backend**

- Express (TypeScript)
- Prisma ORM + PostgreSQL
- Zod-validering
- CRUD + filter
- CORS-aktiverat API

**Databas**

- PostgreSQL

---

## Katalogstruktur

```text
backend/
  prisma/
  src/
    controllers/
    routes/
    schemas/
    services/
    utils/
  package.json

frontend/
  cypress/
  docs/
  src/
    api/
    components/
    effects/
    hooks/
    pictures/
    styles/
    toast/
    utils/
  package.json

```

---

## Kom igång

- Node.js LTS (≥ 18)
- npm
- PostgreSQL 14+

### Miljövariabler

**Backend** (`backend/.env`):

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskflow?schema=public"
PORT=5174
NODE_ENV=development
```

**Frontend** (`.env` i repo-roten):

```env
VITE_API_URL=http://localhost:5174
```

> Frontend läser `import.meta.env.VITE_API_URL`.  
> Skapa även `src/vite-env.d.ts` med:
>
> ```ts
> /// <reference types="vite/client" />
> ```

### Installation

Frontend:

```bash
npm install
```

Backend:

```bash
cd backend
npm install
```

### Databas & Prisma

**Initiera databasen** (i `backend/`):

```bash
npx prisma migrate dev --name init
npx prisma generate
```

**Inspektera data med Prisma Studio**:

```bash
npx prisma studio
# öppnar http://localhost:5555
```

### Köra projektet

**Starta backend** (i `backend/`):

```bash
npm run dev
# Health: http://localhost:5174/health -> {"ok":true}
```

**Starta frontend** (i repo-roten):

```bash
npm run dev
# http://localhost:5173
```

---

## API-specifikation

Bas-URL: `http://localhost:5174`

### `GET /health`

- 200 `{ ok: true }`

### `GET /tasks?filter=all|active|completed`

- Returnerar en lista av `Task`.

### `POST /tasks`

Body (JSON):

```json
{
  "title": "Köpa mjölk",
  "description": "valfritt",
  "priority": "low|medium|high",
  "dueDate": "2025-12-10",
  "status": "active|completed"
}
```

- 201 → skapad `Task`.

### `PATCH /tasks/:id`

Body (delmängd):

```json
{ "title": "...", "status": "completed" }
```

- 200 → uppdaterad `Task`.

### `DELETE /tasks/:id`

- 204 (no content).

---

## Databasschema (Prisma)

`backend/prisma/schema.prisma` (utdrag):

```prisma
model Task {
  id          Int        @id @default(autoincrement())
  title       String
  description String     @default("")
  priority    Priority   @default(medium)
  status      TaskStatus @default(active)
  dueDate     DateTime?
  createdAt   DateTime   @default(now())
  completedAt DateTime?
}

enum TaskStatus {
  active
  completed
}

enum Priority {
  low
  medium
  high
}
```

---

## Testning

### Komponenttester

Öppna Cypress Component Testing:

```bash
npx cypress open --component
```

Exempel (redan inkluderat):

- `cypress/component/TaskForm.cy.tsx`
- `cypress/component/TaskItem.cy.tsx`
- `cypress/component/FilterBar.cy.tsx`

### E2E-tester

Öppna Cypress E2E:

```bash
npx cypress open --e2e
```

Exempel (redan inkluderat):

- `cypress/e2e/TaskForm.cy.ts`  
  – Skapa uppgift  
  – Filtrera uppgifter (Aktiva/Klara)

> **Tips**: I CI kan backend vara svår att starta — använd `cy.intercept()` för att mocka `/tasks`-anrop vid behov.

### Kodtäckning

**frontendroten**:

```bash
npm i -D @cypress/code-coverage babel-plugin-istanbul
```

Lagt till i `cypress/support/e2e.ts` och `cypress/support/component.ts`:

```ts
import "@cypress/code-coverage/support";
```

Skapa `.babelrc`:

```json
{
  "plugins": ["istanbul"]
}
```

Kör E2E headless med täckning:

```bash
npx cypress run
```

Rapport hamnar i `coverage/`. Ladda upp i CI (se workflow längre ner).

---

## CI/CD med GitHub Actions

Skapa `.github/workflows/ci.yml`:

```yaml

name: CI

on:
  push:
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:14
        ports:
          - "5432:5432"
        env:
          POSTGRES_USER: postgres
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: taskflow
        options: >-
          --health-cmd="pg_isready -U postgres"
          --health-interval=10s
          --health-timeout=5s
          --health-retries=5

    env:
      DATABASE_URL: postgresql://postgres:postgres@localhost:5432/taskflow?schema=public
      PORT: 5174
      VITE_API_URL: http://localhost:5174
      VITE_COVERAGE: "true"
      NODE_ENV: test

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install frontend deps
        working-directory: frontend
        run: npm ci

      - name: Install backend deps
        working-directory: backend
        run: npm ci

      - name: Prisma migrate + generate
        working-directory: backend
        run: |
          npx prisma migrate deploy
          npx prisma generate

      - name: Build backend
        working-directory: backend
        run: npm run build

      - name: Start backend
        working-directory: backend
        run: node dist/server.js --host 0.0.0.0 &

      - name: Build frontend
        working-directory: frontend
        run: npm run build

      - name: Start frontend preview
        working-directory: frontend
        run: npm run preview -- --host 0.0.0.0 --port 5173 &

      - name: Wait for servers
        run: |
          npx wait-on http://localhost:5174/health --timeout 120000
          npx wait-on http://localhost:5173 --timeout 120000

      - name: Run Cypress E2E tests
        working-directory: frontend
        run: npm run cypress:run

      - name: Run Cypress Component Tests
        working-directory: frontend
        run: npm run cypress:run:ct

      - name: Merge Coverage
        if: always()
        run: npx nyc merge frontend/.nyc_output coverage/merged.json

      - name: Generate Coverage Report
        if: always()
        working-directory: frontend
        run: npx nyc report --reporter=lcov --reporter=text-summary

      - name: Upload Coverage (lcov.info)
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: coverage-report
          path: frontend/coverage/lcov.info

      - name: Upload Cypress Artifacts
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: cypress-artifacts
          path: |
            frontend/cypress/screenshots
            frontend/cypress/videos


```

> Om backend är krånglig i CI: mocka med `cy.intercept()` i E2E.

---

## TDD

Varje person ska TDD:a minst en komponent. Exempel:

**Komponent:** `FilterBar.tsx`  
**Test först:** `cypress/component/FilterBar.cy.tsx`

```tsx
describe("FilterBar", () => {
  it("triggers filter change", () => {
    const change = cy.stub().as("change");
    cy.mount(<FilterBar filter="all" onChangeFilter={change} />);
    cy.contains("Aktiva").click();
    cy.get("@change").should("have.been.calledWith", "active");
  });
});
```

**Därefter implementation** i `FilterBar.tsx`.  
Git-historik visar att testet committats före implementation.

---

## UML-diagram

Enkelt klass- och lagerdiagram, finns `docs/uml.md`:

```mermaid
classDiagram
  class Task {
    +Int id
    +String title
    +String description
    +Priority priority
    +TaskStatus status
    +DateTime createdAt
    +DateTime? dueDate
    +DateTime? completedAt
  }

  class TaskController {
    +list(filter)
    +create(dto)
    +update(id, patch)
    +remove(id)
  }

  class TaskService {
    +list(filter)
    +create(dto)
    +update(id, patch)
    +remove(id)
  }

  class TaskRepository {
    +findMany(filter)
    +create(data)
    +update(id, data)
    +delete(id)
  }

  TaskController --> TaskService
  TaskService --> TaskRepository
  TaskRepository --> Task
```

---

## Kodstil: ESLint & Prettier

- ESLint-konfiguration i projektet (TS/React-regler).
- Prettier med ev. Tailwind-plugin.
- Kör:

```bash
npm run lint
npm run format
```

> Automatgenererade Cypress-filer får ha ESLint-avvikelser.

---

## Tillgänglighet & UX

- Tangentvänlig DnD via `@dnd-kit` attributes.
- `aria-pressed`, `aria-expanded`, `role="group"` m.m. i kontroller.
- Tema/årstid lagras i `localStorage` och dispatchar custom events (`theme-change`, `season-updated`).

---

## Felsökning

**Prisma 7 “url is no longer supported”**  
→ Använd `prisma.config.ts` och `@prisma/adapter-pg`.  
Generera om:

```bash
cd backend
npm i @prisma/adapter-pg@latest pg@latest
npx prisma generate
```

**TypeScript klagar på `PrismaClient` saknas**  
→ Mismatch mellan versioner. Säkerställ:

```bash
npm ls @prisma/client prisma @prisma/adapter-pg pg
```

Alla ska vara `7.x` (för Prisma-paketen).

**CORS**  
Se till att `cors()` är aktiverat i `backend/src/app.ts`.

**Vite env**  
Skapa `src/vite-env.d.ts` och `.env` med `VITE_API_URL`.

**psql i PowerShell**  
Kör SQL inuti psql-klienten:

```bash
psql "postgresql://postgres:postgres@localhost:5432/taskflow"
\dt
SELECT * FROM "Task";
\q
```

eller direkt:

```bash
psql "postgresql://postgres:postgres@localhost:5432/taskflow" -c "SELECT * FROM \"Task\";"
```

---

<h2 id="screenshots">Skärmdumpar</h2>
<h3 id="cypress-e2e">Cypress – E2E-spec vyer</h3>
<p><em>End-to-end tester körs mot den riktiga appen i webbläsaren och kan mocka nätverksanrop via <code>cy.intercept()</code>.</em></p>

<p><strong>Köra E2E tester</strong></p>
<ol>
  <li>Starta och kör testerna automatiskt (startar Vite med coverage-flagga och kör Cypress headless):<br>
    <code>npm run test:e2e</code>
  </li>
  <li>Interaktiv runner (öppna Cypress och välj spec):<br>
    <code>npx cypress open --e2e</code>
  </li>
  <li>Coverage-rapport (skapas efter körning):<br>
    öppna <code>coverage/lcov-report/index.html</code> eller kör <code>npm run coverage:open</code> om du har lagt till det scriptet.
  </li>
</ol>

<p><em>Notis:</em> <code>baseUrl</code> = <code>http://localhost:5173</code> (se <code>cypress/cypress.config.ts</code>), och specen <code>cypress/e2e/taskflow.cy.ts</code> använder <code>cy.intercept()</code> för att stubba <code>/tasks</code>-anrop i CI vid behov.</p>

<p>
  <img src="./frontend/docs/img/e2e-specs-list.png"
       alt="Cypress E2E: lista över E2E-specar i projektet"
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/e2e-run-summary.png"
       alt="Cypress E2E: testrapport visar alla tester gröna och passerade"
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/e2e-test-1.png"
       alt="Cypress E2E: stegvy som visar interaktion – skapa uppgift"
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/e2e-test-2.png"
       alt="Cypress E2E: stegvy som visar filtrering mellan Aktiva och Klara"
       width="900">
</p>

<h3 id="cypress-ct">Cypress – Component Testing (översikt)</h3>
<p><em>Komponenttester körs i Cypress Component Testing för att validera interaktion och rendering av enskilda React-komponenter.</em></p>

<p><strong>Köra Component Testing</strong></p>
<ol>
  <li>Starta CT-runnern:<br>
    <code>npx cypress open --component</code>
  </li>
  <li>Välj en spec under <code>cypress/component</code> (t.ex. <code>FilterBar.cy.tsx</code>).</li>
  <li>Alternativt headless körning i CI/terminal:<br>
    <code>npm run test:ct</code>
  </li>
</ol>
<p><em>Tips:</em> Stöd för mount finns i <code>cypress/support/component.ts</code> och Vite används som bundler.</p>

<p>
  <img src="./frontend/docs/img/cypress-component-specs.png"
       alt="Cypress Component Testing: översikt över alla komponent-specar i projektet"
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/filterbar-test.png"
       alt="Kört test för FilterBar-komponenten: verifierar filterknapp och callback"
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/taskform-test.png"
       alt="Kört test för TaskForm-komponenten: verifierar att onAddTask triggas korrekt"
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/taskitem-test.png"
       alt="Kört test för TaskItem-komponenten: verifierar toggle av status"
       width="900">
</p>

<h3 id="prisma-studio">Prisma Studio – Task-tabell</h3>
<p><em>Inspektion av databasen i Prisma Studio (PostgreSQL). Visar kolumnerna: id, title, description, priority, status, dueDate, createdAt, completedAt.</em></p>

<p><strong>Öppna Prisma Studio</strong></p>
<ol>
  <li>Gå till backend-mappen:<br>
    <code>cd backend</code>
  </li>
  <li>Säkerställ att <code>.env</code> innehåller en giltig <code>DATABASE_URL</code>.</li>
  <li>(Första gången/efter schemaändring) kör migrering och generering:<br>
    <code>npx prisma migrate dev</code><br>
    <code>npx prisma generate</code>
  </li>
  <li>Starta Prisma Studio:<br>
    <code>npx prisma studio</code>
  </li>
  <li>Öppna <code>http://localhost:5555</code> i webbläsaren.</li>
</ol>
<p><em>Tips:</em> Om port 5555 är upptagen, använd <code>--port</code>: <code>npx prisma studio --port 5556</code>. Kör du mot molndatabas (t.ex. Render), uppdatera bara <code>DATABASE_URL</code> i <code>backend/.env</code>.</p>

<p>
  <img src="./frontend/docs/img/prisma-studio-1.png"
       alt="Prisma Studio: Task-tabell, sida 1 – visar poster med kolumner id, title, priority, status m.m."
       width="900">
</p>
<p>
  <img src="./frontend/docs/img/prisma-studio-2.png"
       alt="Prisma Studio: Task-tabell, sida 2 – fler rader och kolumner inklusive dueDate och completedAt"
       width="900">
</p>

<h3 id="coverage">Kodtäckning (Cypress + Istanbul)</h3>
<p><em>Genererad via @cypress/code-coverage och vite-plugin-istanbul. Siffrorna avser frontend (CT + E2E).</em></p>

<p>
  <img src="./frontend/docs/img/coverage.png"
       alt="Kodtäckning: Statements ~64%, Branches ~49%, Functions ~65%, Lines ~68% – Istanbul HTML-rapport"
       width="900">
</p>

<p>Öppna full rapport: <code>coverage/lcov-report/index.html</code></p>

---

## Testning & Kodtäckning

### 1. Kör E2E-tester (headless)
```bash
npm run cypress:run
```
### 2. Kör Component Testing (headless)
```bash
npm run cypress:run:ct
```

### 3. Slå ihop all coverage (E2E + CT)
```bash
npm run coverage:all
```

### 4. Öppna coverage-rapporten
```bash
npm run coverage:open
```

### 5. Mergad coverage
```bash
npx nyc merge .nyc_output coverage/merged.json
```

### 6. Rapport
```bash
npx nyc report --reporter=lcov --reporter=text-summary
```

## Licens

ITHS - JSU24 Alexander Gallorini.

---
