# Research: Support for Overdue Todo Items

**Phase**: 0 — Unknowns resolution
**Date**: 2026-05-27
**Feature**: `001-overdue-todo-items`

---

## R-001: Date Comparison Strategy for "Overdue" Logic

**Decision**: Compare ISO date strings directly (`todo.dueDate < todayString`) where `todayString` is `new Date().toISOString().split('T')[0]` (yields `"YYYY-MM-DD"`).

**Rationale**:
- `dueDate` is stored as a `YYYY-MM-DD` ISO date string (confirmed from existing `TodoCard.js` and backend).
- Lexicographic comparison of ISO `YYYY-MM-DD` strings is equivalent to chronological comparison — no `Date` object construction or timezone conversion needed.
- Using string comparison avoids timezone-offset bugs that arise when constructing `new Date("2026-05-01")` in non-UTC environments (JS parses date-only strings as UTC midnight, which can produce off-by-one errors in local time).
- Computing `todayString` once per render (not per item) is efficient and consistent for the entire list view.

**Alternatives considered**:
- `new Date(todo.dueDate) < new Date()` — rejected because `new Date()` includes the current time, and `new Date(dateString)` parses as UTC midnight, leading to false positives in timezones behind UTC (e.g., a due date of "today" would appear overdue before midnight UTC).
- Storing `isOverdue` in the backend and returning it via the API — rejected per spec assumption: "Overdue status is a derived, computed property evaluated at view time — it is not persisted."

---

## R-002: CSS Pattern for Overdue Card Styling

**Decision**: Use the CSS modifier class `todo-card--overdue` (BEM convention) applied to the existing `.todo-card` wrapper `div`. Define two rules in `App.css`:
1. `.todo-card--overdue` → `border-left: 4px solid var(--danger-color)` (left accent border).
2. `.todo-card--overdue .todo-due-date` → `color: var(--danger-color)` (red due-date text).

**Rationale**:
- The existing `.todo-card` has `border: 1px solid var(--border-color)` and `border-radius: var(--radius-md)`. Overriding with `border-left` requires removing the uniform border and replacing with individual side borders or adjusting specificity — the simplest approach is to add `border-left: 4px solid var(--danger-color)` as an override on the modifier class (higher specificity wins).
- `--danger-color` is already defined in `theme.css` for both light (`#c62828`) and dark (`#ef5350`) modes — no new color tokens needed. This fully satisfies Constitution Principle IV.
- BEM modifier naming (`todo-card--overdue`) is consistent with the existing codebase pattern (e.g., `todo-card-edit` for the edit state).

**Alternatives considered**:
- Inline `style` prop in React — rejected because it bypasses the CSS design system, cannot be overridden by theme selectors, and the constitution forbids ad-hoc hex values outside `theme.css`.
- A separate `OverdueBadge` component — rejected per YAGNI; a CSS class modifier on the existing card is simpler and sufficient.
- CSS custom property `--overdue-color` — unnecessary; `--danger-color` already conveys the semantic intent.

---

## R-003: Accessible Annotation for Overdue State (WCAG 2.1 SC 1.4.1)

**Decision**: Add a visually hidden `<span>` with `aria-label="Overdue"` inside the card, rendered only when `isOverdue` is true. Use a CSS utility class `sr-only` (screen-reader only) to hide it visually while keeping it accessible.

**Rationale**:
- WCAG 2.1 SC 1.4.1 requires that information conveyed by color also be available through another means (e.g., text, pattern, shape).
- A visually hidden `<span aria-label="Overdue" role="status">` inserted into the DOM when `isOverdue` is true ensures screen readers announce the overdue state without cluttering the visual layout.
- The `sr-only` CSS utility (position absolute, 1px × 1px, overflow hidden, clip) is a well-established pattern used across React/accessibility communities.
- The spec explicitly allows `aria-label` or equivalent: "must include an `aria-label` or equivalent accessible annotation (e.g., `aria-label='Overdue'`)."

**Alternatives considered**:
- `aria-label` on the `.todo-card` div itself — rejected because it would override or conflict with the checkbox's and buttons' accessible names read as part of the card context. A dedicated element is cleaner.
- An emoji icon (e.g., ⚠️) — considered as a complementary indicator but not required by spec; adding it would be scope creep (YAGNI). The `sr-only` span alone satisfies the requirement.
- `role="alert"` — rejected because the overdue state is not a live alert that should interrupt the user; it is a static label.

---

## R-004: Placement of `isOverdue` Logic

**Decision**: Implement `isOverdue` as a module-level pure helper function directly in `TodoCard.js`, not in a separate utility file.

```javascript
const TODAY = new Date().toISOString().split('T')[0];

function isOverdue(todo) {
  return !todo.completed && !!todo.dueDate && todo.dueDate < TODAY;
}
```

**Rationale**:
- The spec states overdue status applies only to the display of `TodoCard`. No other component currently needs this logic.
- Adding a dedicated utility file for a single two-component predicate violates YAGNI and Constitution Principle III (KISS).
- `TODAY` is computed once at module load — consistent across all cards rendered in the same session.
- If future features (e.g., overdue sorting, overdue count badges) need this logic, extraction to a utility is a straightforward refactor at that time.

**Alternatives considered**:
- `src/utils/overdueUtils.js` — rejected as premature abstraction; only one call site exists.
- Computing in `TodoList` and passing as a prop — rejected because `TodoCard` already owns all display concerns for a single todo item (Single Responsibility Principle).

---

## Summary: All Unknowns Resolved

| Item | Resolution |
|------|-----------|
| Date comparison algorithm | ISO string lexicographic comparison using `today = new Date().toISOString().split('T')[0]` |
| CSS styling approach | `.todo-card--overdue` modifier class; `border-left: 4px solid var(--danger-color)` + `.todo-due-date` color override |
| Accessibility annotation | Visually hidden `<span aria-label="Overdue">` with `sr-only` CSS class |
| Code placement | Module-level `isOverdue()` helper in `TodoCard.js`; `TODAY` constant computed once |
| Backend changes | None — purely frontend |
| Data model changes | None — overdue is derived, not stored |
