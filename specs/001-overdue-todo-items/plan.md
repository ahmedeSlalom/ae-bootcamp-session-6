# Implementation Plan: Support for Overdue Todo Items

**Branch**: `001-overdue-todos` | **Date**: 2026-05-27 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-overdue-todo-items/spec.md`

## Summary

Users need a clear, visual way to identify which incomplete todos have passed their due date. The solution adds a derived `isOverdue` computation to `TodoCard` (pure frontend, no backend or data-model changes) and applies a red left-border accent + red due-date text using the existing `--danger-color` design token. An accessible annotation (`aria-label="Overdue"`) is added for screen readers, satisfying WCAG 2.1 SC 1.4.1.

## Technical Context

**Language/Version**: JavaScript (ES2020+) — React 18, Node.js ≥ 16

**Primary Dependencies**: React, React DOM, @testing-library/react, Jest 27

**Storage**: N/A — overdue status is derived at render time; no persistence changes required

**Testing**: Jest + React Testing Library (frontend), Jest (backend — unchanged)

**Target Platform**: Browser (web, served via Create React App dev server)

**Project Type**: Web application — npm workspaces monorepo (`packages/frontend` + `packages/backend`)

**Performance Goals**: N/A — single synchronous CSS class assignment per card render; no measurable impact

**Constraints**: Must use `--danger-color` CSS variable (no ad-hoc hex values); must work correctly in both light and dark modes; overdue indicator must be perceivable without color vision (WCAG 2.1 SC 1.4.1); no hover or interaction required to see the indicator

**Scale/Scope**: Single-user app; visual change is scoped entirely to `TodoCard.js` and `App.css`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. Clean Code & SOLID | `isOverdue` helper must be a single-responsibility pure function; naming in `camelCase`; no circular deps | ✅ PASS — isolated helper, no new modules |
| II. TDD (≥ 80 % coverage) | Tests for overdue computation, CSS class application, ARIA annotation must be written; existing coverage must not regress | ✅ PASS — new tests extend existing `TodoCard.test.js` |
| III. YAGNI | No features beyond FR-001–FR-009; no sorting, filtering, or preference toggles | ✅ PASS — spec explicitly scopes to visual styling only |
| IV. UI Design System | Must use `--danger-color` token; light and dark modes verified; no ad-hoc hex | ✅ PASS — `--danger-color` already defined in `theme.css` for both modes |
| V. Monorepo Architecture | Changes confined to `packages/frontend`; no cross-package imports; backend untouched | ✅ PASS — feature is frontend-only |

**Post-Design Re-check**: All gates remain PASS after Phase 1. No violations. Complexity Tracking section omitted.

## Project Structure

### Documentation (this feature)

```text
specs/001-overdue-todo-items/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

*No `contracts/` directory — this feature adds no new API endpoints or external interfaces.*

### Source Code (repository root)

```text
packages/frontend/
├── src/
│   ├── components/
│   │   ├── TodoCard.js              ← MODIFY: add isOverdue helper, overdue class, aria-label
│   │   └── __tests__/
│   │       └── TodoCard.test.js     ← MODIFY: add overdue behaviour tests
│   └── App.css                      ← MODIFY: add .todo-card--overdue CSS rules
└── package.json                     (unchanged)

packages/backend/                    (unchanged — no backend changes required)
```

**Structure Decision**: Web application layout (Option 2 baseline). Backend is untouched. All changes are confined to `packages/frontend/src`.
