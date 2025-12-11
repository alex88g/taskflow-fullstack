# TaskFlow – Laboration 2 (TypeScript + Cypress)

## Översikt

TaskFlow är en to-do applikation byggd med **React + TypeScript + Vite**, komplett med:

- Komponenttester (Cypress Component Testing)
- E2E‑tester (Cypress)
- Given‑When‑Then testlogik
- ESLint + Prettier + Tailwind plugin
- Strikt TypeScript config
- Fullt fungerande UI med animationer, drag and drop och lokalt sparade uppgifter

Detta projekt är utvecklat för **Laboration 2**.

---

## Funktionalitet i Applikationen

### ✔ Skapa uppgifter

Input och formulär via `TaskForm.tsx`.

### ✔ Visa & sortera uppgifter

`TaskList.tsx` + `SortableTaskItem.tsx` använder **@dnd kit** för drag‑and‑drop.

### ✔ Filtrera uppgifter

`FilterBar.tsx` filtrerar mellan:

- Alla
- Aktiva
- Klara

### ✔ Prioritetsnivåer

Låg, Medium, Hög – påverkar UI design.

### ✔ Effekter och teman

visuella effekter:

- Meteorregn
- Parallax‑stjärnor
- Årstidseffekter (vår/sommar/höst/vinter)
- Tema-toggle (mörkt/ljust läge)
- 3D‑måne renderad med **Three.js**
- Partikelsystem för alla årstider

### ✔ LocalStorage‑persistens

Alla uppgifter sparas lokalt via `useLocalStorageState`.

### ✔ Toast‑system

Global notifiering med `ToastProvider`.

---

## Tester (Cypress)

### ✔ Component Tests

Filer i `/cypress/component`:

| Komponent            | Vad testet verifierar          |
| -------------------- | ------------------------------ |
| **TaskItem.cy.tsx**  | Toggle status logik            |
| **TaskForm.cy.tsx**  | Formulär skickar korrekt data  |
| **FilterBar.cy.tsx** | Filterknappar utlöser callback |

### ✔ E2E Tests

`/cypress/e2e/taskflow.cy.ts` innehåller:

- Given‑When‑Then scenarier:
  - Skapa uppgift
  - Filtrera uppgifter
- Verifiering av UI‑beteende
- LocalStorage rensning inför testkörning

### ✔ Given When Then - exempel

```
Given the user is on the page
When they create a task
Then the task appears in the list
```

---

## Teknikstack

- **React + TSX**
- **TypeScript**
- **Cypress 15** (E2E + Component Testing)
- **Vite 7**
- **Three.js** (3D‑måne)
- **@dnd-kit** (drag‑and‑drop)
- **ESLint + Prettier**
- **Custom CSS-effekter + Tailwind plugin**

---

## Projektstruktur

```
src/
  components/
  effects/
  hooks/
  toast/
  styles/
cypress/
  e2e/
  component/
  support/
vite.config.ts
package.json
.eslintignore
.eslintrc / eslint.config.js
.prettierrc
tsconfig.json
```

---

## Starta projektet

### Installera beroenden

```
npm install
```

### Starta utvecklingsservern

```
npm run dev
```

### Kör Cypress Component Tests

```
npx cypress open --component
```

### Kör Cypress E2E Tests

```
npx cypress open --e2e
```

---

## ✔

### **1. Mjukvarutestkomplexitet**

- Komponenttester för flera UI‑komponenter
- E2E med Given When Then
- Testar filtrering, status‑logik, formulär
- Kombinerar stubbar, mount, assertions, UI‑interaktion

### **2. Enhetligt formaterad kod**

- Prettier med tailwind-plugin
- Eslint med React, TS, hooks, refresh‑regler
- Formatteringsregler dokumenterade i `.prettierrc`

### **3. ESLint‑konfiguration finns och används**

- Komplett ESLint setup `eslint.config.js`
- Ignoreringsregler i `.eslintignore`

### **4. Projektet använder TypeScript + TSX**

- All React kod är skriven i TSX
- Cypress tester är `.ts` eller `.tsx`

### **5. Projektet innehåller komponenttester + E2E**

✔ Allt uppfyllt.

---

## Vad ska laddas upp

Exkludera:

- `node_modules`
- `.env`

Inkludera:

- All källkod
- Cypress mappar
- ESLint/Prettier/TS‑konfig
- README.md (denna fil)

---

## Slutord

Detta projekt innehåller:

- UI
- Reaktiv struktur
- Drag and drop
- Lokalt sparade state
- Full test suite
