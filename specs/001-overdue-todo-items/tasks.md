---
description: "Task list for Support for Overdue Todo Items"
---

# Tasks: Support for Overdue Todo Items

**Input**: Design documents from `/specs/001-overdue-todo-items/`

**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, quickstart.md ✅

**Scope**: Pure frontend feature — changes confined to `packages/frontend/src`. No backend, no API, no data-model persistence changes.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1])
- Exact file paths are included in every task description

---

## Phase 1: Setup (Verify Baseline)

**Purpose**: Confirm the existing test suite and development environment are healthy before any modifications.

- [ ] T001 Confirm baseline test suite passes with `cd packages/frontend && npm test -- --watchAll=false` and record current coverage baseline

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: No shared infrastructure changes are required for this feature — it is entirely contained within `packages/frontend/src`. Backend, API routes, and data persistence are all unchanged.

*No foundational tasks — skip to User Story 1.*

**Checkpoint**: Foundation confirmed — User Story 1 implementation can begin immediately after Phase 1.

---

## Phase 3: User Story 1 — Visual Identification of Overdue Items (Priority: P1) 🎯 MVP

**Goal**: Users can instantly identify incomplete todos past their due date via a red left-border accent on the card and red-colored due-date text, accompanied by an accessible `aria-label="Overdue"` annotation readable by screen readers.

**Independent Test**: Add a todo with a past due date (incomplete) → confirm red left border + red due-date text appear. Add a future-due incomplete todo and a completed past-due todo → confirm neither shows the overdue indicator. All verified via `packages/frontend/src/components/__tests__/TodoCard.test.js` and manual walkthrough in `specs/001-overdue-todo-items/quickstart.md`.

### Tests for User Story 1 ⚠️ Write FIRST — tests MUST FAIL before any implementation

- [ ] T002 [US1] Add `describe('Overdue behaviour')` block with `jest.useFakeTimers()` setup covering all 7 acceptance scenarios (incomplete past-due = overdue class applied; due today = no overdue class; future due = no overdue class; completed past-due = no overdue class; no due date = no overdue class; sr-only "Overdue" span rendered when overdue; due-date text receives `todo-card--overdue` danger-color class) in `packages/frontend/src/components/__tests__/TodoCard.test.js`

### Implementation for User Story 1

- [ ] T003 [US1] Add `TODAY` constant (`new Date().toISOString().split('T')[0]`) and `isOverdue(todo)` pure helper function at module level (before the component) in `packages/frontend/src/components/TodoCard.js`
- [ ] T004 [US1] Apply `todo-card--overdue` conditional CSS class to the card wrapper `<div>` using template literal: `` `todo-card ${todo.completed ? 'completed' : ''} ${isOverdue(todo) ? 'todo-card--overdue' : ''}` `` in `packages/frontend/src/components/TodoCard.js` (depends on T003)
- [ ] T005 [US1] Render `<span className="sr-only" aria-label="Overdue" />` inside the card wrapper immediately after the opening `<div>`, conditionally when `isOverdue(todo)` is true, in `packages/frontend/src/components/TodoCard.js` (depends on T003, T004)
- [ ] T006 [P] [US1] Add three CSS rule blocks to `packages/frontend/src/App.css` after the existing `.todo-card` rules: (1) `.todo-card--overdue { border-left: 4px solid var(--danger-color); }`, (2) `.todo-card--overdue .todo-due-date { color: var(--danger-color); font-weight: 600; }`, (3) `.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }`

**Checkpoint**: Run `cd packages/frontend && npm test -- --watchAll=false`. All 7 overdue tests in T002 must now pass and existing tests must not regress.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Final coverage validation and manual end-to-end verification.

- [ ] T007 [P] Run full frontend test suite with coverage and confirm ≥ 80% across statements, branches, functions, and lines: `cd packages/frontend && npm test -- --coverage --watchAll=false`
- [ ] T008 [P] Manually verify the feature against all three quickstart scenarios (past-due incomplete = overdue indicator, future-due incomplete = no indicator, completed past-due = no indicator) following `specs/001-overdue-todo-items/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: N/A — no tasks
- **User Story 1 (Phase 3)**: Depends on Phase 1 completion; T002 tests must fail before T003–T006 implementation begins
- **Polish (Phase 4)**: Depends on all Phase 3 tasks complete (T002–T006)

### User Story Dependencies

- **User Story 1 (P1)**: The only story — this is the complete MVP

### Within User Story 1

| Task | Depends on | Can run in parallel with |
|------|-----------|--------------------------|
| T002 (tests) | T001 | — |
| T003 (`isOverdue` helper) | T002 must fail | T006 (different file) |
| T004 (apply CSS class) | T003 | T006 (different file) |
| T005 (sr-only span) | T003, T004 | T006 (different file) |
| T006 (CSS rules) | T002 must fail | T003, T004, T005 |
| T007 (coverage) | T002–T006 | T008 |
| T008 (manual verify) | T002–T006 | T007 |

### Parallel Opportunities

- **T006 can run in parallel with T003–T005**: CSS is in `App.css`; JS logic is in `TodoCard.js` — completely separate files with no conflicts.
- **T007 and T008** can run in parallel (coverage report and manual browser test are independent).

---

## Parallel Execution Example: User Story 1

```
[Start]
  │
  └─ T001 (verify baseline tests pass)
       │
       └─ T002 (write failing overdue tests in TodoCard.test.js)
            │
            ├─ T003 (add isOverdue helper to TodoCard.js)      ─── T006 [P] (add CSS rules to App.css)
            │    │
            │    └─ T004 (apply todo-card--overdue class in TodoCard.js)
            │         │
            │         └─ T005 (add sr-only span in TodoCard.js)
            │                │
            └────────────────┘
                             │
                        [All T002–T006 complete]
                             │
                    ┌────────┴────────┐
                    T007 (coverage)   T008 (manual verify)
```

---

## Implementation Strategy

### MVP Scope

User Story 1 (P1) is the complete feature — there is only one story. Delivering US1 completes the entire feature.

### TDD Delivery Order

1. **T001**: Confirm baseline — `npm test` is green and coverage is recorded
2. **T002**: Write all 7 overdue tests — confirm they **FAIL** (red phase)
3. **T003**: Add `TODAY` constant + `isOverdue()` helper — run tests, logic-only tests turn green
4. **T004**: Apply `todo-card--overdue` CSS class — CSS-class tests turn green
5. **T005**: Add `sr-only` span — accessibility annotation tests turn green
6. **T006**: Add CSS rules to `App.css` — visual styling is now live (run parallel with T003–T005)
7. **T007**: Confirm coverage ≥ 80% — no regressions
8. **T008**: Manual browser check against quickstart scenarios

### No Infrastructure Required

- No new npm packages to install
- No backend modifications
- No database schema changes
- No environment variable changes
- No new files to create — only three existing files are modified:
  1. `packages/frontend/src/components/TodoCard.js`
  2. `packages/frontend/src/App.css`
  3. `packages/frontend/src/components/__tests__/TodoCard.test.js`
