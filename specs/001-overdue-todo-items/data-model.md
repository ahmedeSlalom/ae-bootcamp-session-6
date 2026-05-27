# Data Model: Support for Overdue Todo Items

**Phase**: 1 — Design
**Date**: 2026-05-27
**Feature**: `001-overdue-todo-items`

---

## Entity: TodoItem

The `TodoItem` entity is unchanged by this feature. Overdue status is a **derived property** computed at render time; it is never persisted to the backend.

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `number` | Yes | Unique identifier (auto-assigned by backend) |
| `title` | `string` | Yes | Todo text; 1–255 characters |
| `dueDate` | `string \| null` | No | ISO date string `YYYY-MM-DD`; `null` when no due date is set |
| `completed` | `0 \| 1` | Yes | Completion flag; `0` = incomplete, `1` = complete |
| `createdAt` | `string` | Yes | ISO 8601 timestamp (backend-assigned) |

### Validation Rules (existing, unchanged)

- `title` must not be empty (trimmed).
- `title` must not exceed 255 characters.
- `dueDate`, when present, must be a valid ISO date string (`YYYY-MM-DD`).

---

## Derived Property: `isOverdue`

This property is **not stored** — it is computed at view time inside `TodoCard.js`.

### Definition

A `TodoItem` is overdue when **all** of the following hold simultaneously:

| Condition | Evaluated as |
|-----------|-------------|
| `todo.completed === 0` or `false` | Item is **not** complete |
| `todo.dueDate !== null` | Item **has** a due date |
| `todo.dueDate < TODAY` | Due date is **strictly before** today (string comparison of `YYYY-MM-DD` values) |

Where `TODAY = new Date().toISOString().split('T')[0]` — a single `YYYY-MM-DD` string representing the current date, computed once when the module loads.

### Truth Table

| `completed` | `dueDate` | `dueDate < TODAY` | `isOverdue` |
|-------------|-----------|-------------------|-------------|
| `1` | any | any | **false** — completion takes precedence |
| `0` | `null` | N/A | **false** — no due date |
| `0` | today | false (equal) | **false** — due today is not overdue |
| `0` | future date | false | **false** |
| `0` | past date | true | **true** ✅ |

### Implementation Sketch

```javascript
// Computed once per module load — consistent across all cards in the same render
const TODAY = new Date().toISOString().split('T')[0];

function isOverdue(todo) {
  return !todo.completed && !!todo.dueDate && todo.dueDate < TODAY;
}
```

---

## Affected Components

| File | Change |
|------|--------|
| `packages/frontend/src/components/TodoCard.js` | Add `isOverdue` helper; apply `todo-card--overdue` CSS class + `<span aria-label="Overdue">` when overdue |
| `packages/frontend/src/App.css` | Add `.todo-card--overdue` and `.todo-card--overdue .todo-due-date` CSS rules using `--danger-color` |
| `packages/frontend/src/components/__tests__/TodoCard.test.js` | Add tests for all overdue/non-overdue combinations |

## No-Change Confirmation

| Concern | Status |
|---------|--------|
| Backend API (`packages/backend`) | Unchanged — no new endpoints, no schema changes |
| Frontend service (`todoService.js`) | Unchanged — no new fields sent or received |
| Data persistence | Unchanged — `isOverdue` is never written to storage |
| Backend `todoService.js` | Unchanged |
