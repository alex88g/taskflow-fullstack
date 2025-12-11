# UML-diagram

Nedan finns två UML-diagram i **Mermaid**-format som GitHub kan rendera direkt i webben.

## Klassdiagram (domän + lager)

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

  class FilterBar {
    +filter: TaskFilter
    +onChangeFilter(f: TaskFilter): void
  }

  class TaskForm {
    +onAddTask(task): void
  }

  class TaskItem {
    +onToggleStatus(id: number): void
    +onDeleteTask(id: number): void
  }

  class TaskList {
    +tasks: Task[]
  }
```

## Sekvensdiagram – Skapa uppgift (Create Task)

```mermaid
sequenceDiagram
  autonumber
  actor User
  participant UI as React UI (TaskForm)
  participant FE as API Client (fetch)
  participant BE as Express Controller
  participant SV as Service
  participant DB as Prisma Repository

  User->>UI: Klickar "Lägg till"
  UI->>FE: createTask({title, description, priority, dueDate, status})
  FE->>BE: POST /tasks (JSON body)
  BE->>SV: validate & call create(dto)
  SV->>DB: prisma.task.create(data)
  DB-->>SV: Task
  SV-->>BE: Task
  BE-->>FE: 201 Created + Task
  FE-->>UI: Returnerar Task
  UI-->>User: Visar ny uppgift i listan + toast
```
