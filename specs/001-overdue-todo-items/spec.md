# Feature Specification: Support for Overdue Todo Items

**Feature Branch**: `001-overdue-todo-items`

**Created**: 2026-05-27

**Status**: Draft

**Input**: User description: "Support for Overdue Todo Items — Users need a clear, visual way to identify which todos have not been completed by their due date."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visual Identification of Overdue Items (Priority: P1)

A user opens their todo list and immediately sees which incomplete tasks are past their due date. Without manually comparing each task's due date against today, the user can tell at a glance which items need urgent attention. The overdue items are visually distinct from normal incomplete items.

**Why this priority**: This is the core value of the feature. Without it, no other story delivers useful output. Users currently have no way to distinguish overdue items from upcoming ones without manually inspecting dates.

**Independent Test**: Can be fully tested by creating a todo with a past due date, leaving it incomplete, and confirming it appears visually different from a todo due in the future. Delivers the primary user value independently.

**Acceptance Scenarios**:

1. **Given** a todo with a due date in the past and status incomplete, **When** the user views the todo list, **Then** that todo is displayed with a clear visual indicator marking it as overdue.
2. **Given** a todo with a due date in the future and status incomplete, **When** the user views the todo list, **Then** that todo does NOT display any overdue indicator.
3. **Given** multiple todos — some overdue, some not — **When** the user views the todo list, **Then** only the overdue incomplete todos are visually distinguished.

---

### Edge Cases

- What happens when a todo's due date is today? (Due today is NOT overdue — only dates strictly before today are overdue.)
- What happens when there are many overdue items in the list? (All overdue incomplete items should be visually indicated without degrading the list readability.)
- What happens when a completed todo has a past due date? (It must NOT be shown as overdue — completion takes precedence.)

## Clarifications

### Session 2026-05-27

- Q: What should the visual indicator for overdue todo items look like? → A: Red left border accent + red-colored due date text
- Q: Should overdue items be re-sorted to the top of the list? → A: No — keep current position, visual indicator only
- Q: Is the due date already displayed on the todo card? → A: Yes — already displayed, only styling changes needed
- Q: Must the overdue indicator be accessible beyond color alone? → A: Yes — must include ARIA label or icon alongside red styling

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST visually distinguish overdue todo items from non-overdue items in the todo list display using a red left border accent on the card and red-colored due date text.
- **FR-002**: System MUST classify a todo item as overdue when ALL of the following are true: (a) the item has a due date, (b) that due date is strictly before today's date, and (c) the item is not marked as complete.
- **FR-003**: System MUST NOT classify a todo as overdue if it is marked as complete, regardless of its due date.
- **FR-004**: System MUST NOT classify a todo as overdue if it has no due date.
- **FR-005**: System MUST NOT classify a todo as overdue if its due date is today's date.
- **FR-006**: The overdue visual indicator MUST be visible without any additional user interaction (e.g., no hover required).
- **FR-007**: The overdue status MUST be evaluated based on the current date at the time the list is viewed.
- **FR-008**: System MUST NOT reorder or re-sort todo items based on overdue status — list order is preserved; only visual styling changes.
- **FR-009**: The overdue indicator MUST NOT rely on color alone; overdue todo cards MUST include an `aria-label` or equivalent accessible annotation (e.g., `aria-label="Overdue"`) so screen readers convey the overdue state.
### Key Entities

- **Todo Item**: Represents a task with a title, optional due date, and completion status. The overdue state is derived: a todo is overdue when it is incomplete, has a due date, and that due date is strictly before the current date. Overdue status is not stored — it is computed at display time.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can identify all overdue items in the list with a single glance — no additional interactions (clicks, hovers, navigation) are required.
- **SC-002**: Overdue classification is accurate for 100% of todos at the time the list is viewed — no false positives (items wrongly marked overdue) and no false negatives (overdue items not flagged).
- **SC-003**: Todos without a due date never display an overdue indicator under any circumstances.
- **SC-004**: The overdue indicator is perceivable without color vision — a screen reader or assistive technology must be able to identify overdue items via accessible markup (e.g., `aria-label`).

## Assumptions

- "Overdue" means the due date is strictly before today's date. A todo due today is not considered overdue.
- Overdue status is a derived, computed property evaluated at view time — it is not persisted or stored as a separate field.
- The existing todo data model already supports optional due dates; no changes to the data shape are required beyond the display layer.
- The due date is already rendered as visible text on the todo card; this feature only changes its styling (color) when the item is overdue. No new UI elements for due date display are required.
- The visual indicator for overdue items consists of a red left border accent on the todo card and red-colored due date text. This must use the existing design system's danger/error color token and work correctly in both light and dark modes.
- The overdue indicator must not rely on color alone; an `aria-label` or equivalent accessible annotation must accompany the visual styling to satisfy WCAG 2.1 SC 1.4.1.
- There is no user preference or setting to disable overdue highlighting — it is always on for qualifying items.
- The feature applies to all incomplete todos with a past due date; no opt-in or opt-out mechanism is required.
- The application is single-user; there are no per-user timezone considerations.
