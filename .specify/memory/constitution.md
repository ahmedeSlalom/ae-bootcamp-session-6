<!--
Sync Impact Report
==================
Version change: (new) → 1.0.0
Modified principles: N/A (initial creation)
Added sections: Core Principles, Technology Stack, Development Workflow, Governance
Removed sections: N/A (initial creation)
Templates requiring updates:
  ✅ .specify/templates/plan-template.md — Constitution Check gates align with principles
  ✅ .specify/templates/spec-template.md — No amendments required; structure already compatible
  ✅ .specify/templates/tasks-template.md — No amendments required; structure already compatible
Follow-up TODOs: None
-->

# AE Bootcamp Todo App Constitution

## Core Principles

### I. Clean Code & SOLID Design (NON-NEGOTIABLE)

All code MUST follow the project's coding guidelines:

- **Naming**: `camelCase` for variables/functions, `PascalCase` for components/classes,
  `UPPER_SNAKE_CASE` for constants. Names MUST be descriptive; single-letter names are
  forbidden except in loops or destructuring.
- **Formatting**: 2-space indentation, LF line endings, lines under 100 characters,
  no trailing whitespace.
- **Single Responsibility**: Each module, component, or function MUST have one well-defined
  reason to change. A `TodoCard` component renders a todo; it does not fetch or mutate it.
- **DRY**: Shared logic MUST be extracted into utilities or reusable components.
  Duplicate code blocks are rejected at review.
- **KISS / YAGNI**: Simple solutions are preferred. Premature optimisation and speculative
  features are forbidden.
- **SOLID**: Open/Closed, Liskov Substitution, Interface Segregation, and Dependency
  Inversion principles MUST be respected. Props lists MUST be minimal and focused.
- **Import order**: external libraries → internal modules → styles, separated by blank lines.
  Circular dependencies are forbidden.
- **Error handling**: try/catch MUST be used around all fallible async operations.
  User-facing errors MUST provide clear, actionable messages.

*Rationale*: Consistent style reduces cognitive load, accelerates reviews, and prevents
the class of bugs that arise from tangled responsibilities.

### II. Test-Driven Development (NON-NEGOTIABLE)

- Tests MUST be written as part of the development process, not after.
- **Minimum coverage**: 80 % across all packages (frontend and backend), measured via
  Jest coverage reports.
- **Test types required**:
  - Unit tests for all components, route handlers, utility functions, and business logic.
  - Integration tests for component interactions and API communication.
  - End-to-end tests are out of scope for initial development.
- Tests MUST be independent: no shared mutable state between tests; each test sets up its
  own data and cleans up after itself.
- External dependencies (API calls, timers) MUST be mocked.
- Test files MUST reside in `__tests__/` directories co-located with source files and
  named `{filename}.test.js`.
- Test names MUST describe behaviour, not implementation. Brittle tests that break on
  minor refactoring are not acceptable.

*Rationale*: High coverage with well-isolated tests is the primary safety net in a
monorepo where frontend and backend evolve concurrently.

### III. Functional Simplicity (YAGNI-enforced)

- The application scope is a **single-user todo app** supporting: Create, Read,
  Update (title + due date), Delete with confirmation, and toggle completion.
- Features explicitly out of scope MUST NOT be implemented: user auth, multi-user
  support, filtering, search, undo/redo, bulk operations, categories, priorities,
  recurring todos, reminders, or mobile-specific optimisation.
- All todo mutations MUST be persisted to the Express backend immediately.
- New features MUST satisfy at least one explicit acceptance scenario in the spec
  before implementation begins.

*Rationale*: Scope creep in tutorial projects obscures learning objectives and
introduces untested code paths.

### IV. UI Design System Compliance

- All UI components MUST conform to the project's design system (see `docs/ui-guidelines.md`):
  - **Spacing**: 8 px grid — xs 8 px, sm 16 px, md 24 px, lg 32 px, xl 48 px.
  - **Color**: Use defined light/dark palette variables; no ad-hoc hex values outside
    of `theme.css`.
  - **Typography**: System font stack at defined sizes (heading 28 px, body 16 px,
    caption 12 px, button 14 px).
  - **Border radius**: 4 px for inputs/buttons, 8 px for cards.
- Both light mode and dark mode MUST be supported.
- Interactive states (hover, focus, disabled) MUST be implemented for all controls.
- The confirmation dialog MUST be shown before any destructive delete action.
- Max content width: 600 px on larger screens.

*Rationale*: A consistent design system reduces visual inconsistency and ensures
accessibility expectations (focus states, contrast) are met.

### V. Monorepo Architecture Integrity

- The repository MUST maintain the `packages/frontend` / `packages/backend` npm
  workspaces structure.
- Frontend MUST be a React application; backend MUST be an Express.js REST API.
- Cross-package communication MUST go through the REST API; direct imports between
  `packages/frontend` and `packages/backend` are forbidden.
- Root-level `npm run start` MUST start both packages in development mode.
- Root-level `npm test` MUST execute the test suites for all packages.
- Node.js ≥ v16 and npm ≥ v7 are the minimum runtime requirements.

*Rationale*: Workspace boundaries enforce the client/server separation that is central
to the bootcamp's learning objectives and prevents accidental coupling.

## Technology Stack

- **Frontend**: React, React DOM, CSS (no external CSS frameworks), Jest + Testing Library
- **Backend**: Node.js ≥ 16, Express.js, Jest
- **Tooling**: npm workspaces (monorepo), ESLint (no console statements in production,
  no unused variables, consistent arrow functions)
- **No database schema changes** beyond basic todo storage are permitted without an
  explicit spec amendment.

## Development Workflow

- All features MUST start with a spec (`/speckit.specify`) before any code is written.
- Plans MUST pass the Constitution Check gate before Phase 0 research proceeds.
- ESLint MUST pass (zero errors) before opening a pull request. Warnings MUST be
  reviewed and justified.
- Coverage reports MUST show ≥ 80 % before a feature branch is merged.
- Commit messages MUST be descriptive and reference the relevant feature or fix.
- Destructive git operations (`--force`, `reset --hard`, dropping tables) require
  explicit confirmation.

## Governance

This constitution supersedes all other practices documented in the repository. Where a
conflict exists between this document and another guide, the constitution prevails and
the conflicting guide MUST be updated.

**Amendment procedure**:

1. Propose change in a pull request with a rationale comment.
2. Update `CONSTITUTION_VERSION` following semantic versioning:
   - MAJOR — backward-incompatible removal or redefinition of a principle.
   - MINOR — new principle or materially expanded guidance added.
   - PATCH — clarifications, wording, or typo fixes.
3. Update `LAST_AMENDED_DATE` to today's date (ISO 8601).
4. Run the consistency propagation checklist (templates, README) before merging.

All plan and spec reviews MUST verify compliance with the principles in this document.
Complexity that cannot be justified against an explicit acceptance scenario MUST be
removed.

**Version**: 1.0.0 | **Ratified**: 2026-05-27 | **Last Amended**: 2026-05-27
