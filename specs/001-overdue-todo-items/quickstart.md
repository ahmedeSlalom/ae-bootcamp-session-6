# Quickstart: Overdue Todo Items Feature

**Branch**: `001-overdue-todos`
**Feature**: Visual identification of overdue todo items

---

## Prerequisites

- Node.js ≥ 16 and npm ≥ 7 installed
- Repo cloned: `git clone <repo-url>`

---

## Setup

```bash
# From the repository root — installs all workspace packages
npm install
```

---

## Running the Application

```bash
# Start frontend (port 3000) + backend (port 5000) concurrently
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Verifying the Feature Manually

1. Add a todo with a due date **in the past** (e.g., `2024-01-01`) and leave it incomplete.
2. Add a todo with a due date **in the future** and leave it incomplete.
3. Add a todo with a due date in the past but **mark it as complete**.

**Expected outcomes**:
- Todo #1 → red left border accent + red due-date text (overdue indicator visible).
- Todo #2 → normal appearance (no overdue indicator).
- Todo #3 → strikethrough / completed styling, no overdue indicator.

---

## Running Tests

```bash
# Run all tests across all packages
npm test

# Frontend tests only
cd packages/frontend && npm test

# Frontend tests with coverage report
cd packages/frontend && npm test -- --coverage
```

Coverage threshold: **≥ 80 %** across statements, branches, functions, and lines.

---

## Files to Modify (implementation guide)

### 1. `packages/frontend/src/components/TodoCard.js`

Add at the **top of the file** (before the component, after imports):

```javascript
const TODAY = new Date().toISOString().split('T')[0];

function isOverdue(todo) {
  return !todo.completed && !!todo.dueDate && todo.dueDate < TODAY;
}
```

Inside the **view-mode `return`** statement:

```jsx
// Change the card wrapper:
<div
  className={`todo-card ${todo.completed ? 'completed' : ''} ${isOverdue(todo) ? 'todo-card--overdue' : ''}`}
>
  {isOverdue(todo) && (
    <span className="sr-only" aria-label="Overdue" />
  )}
  {/* …rest of card… */}
</div>
```

### 2. `packages/frontend/src/App.css`

Add after the existing `.todo-card` rules:

```css
/* Overdue Todo Card */
.todo-card--overdue {
  border-left: 4px solid var(--danger-color);
}

.todo-card--overdue .todo-due-date {
  color: var(--danger-color);
  font-weight: 600;
}

/* Screen-reader only utility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

### 3. `packages/frontend/src/components/__tests__/TodoCard.test.js`

Add the following test cases (mock `Date` to control "today"):

```javascript
describe('Overdue behaviour', () => {
  beforeEach(() => {
    // Fix "today" to 2026-05-27
    jest.useFakeTimers().setSystemTime(new Date('2026-05-27'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should apply overdue class when todo is incomplete with a past due date', () => { /* … */ });
  it('should NOT apply overdue class when due date is today', () => { /* … */ });
  it('should NOT apply overdue class when due date is in the future', () => { /* … */ });
  it('should NOT apply overdue class when todo is completed, even with a past due date', () => { /* … */ });
  it('should NOT apply overdue class when todo has no due date', () => { /* … */ });
  it('should render sr-only "Overdue" annotation when todo is overdue', () => { /* … */ });
  it('should apply danger color class to due date text when overdue', () => { /* … */ });
});
```

---

## Design Tokens Used

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--danger-color` | `#c62828` | `#ef5350` | Left border accent + due date text color |

No new tokens are introduced. All overdue styling references the existing `--danger-color` variable from `packages/frontend/src/styles/theme.css`.

---

## Acceptance Checklist

- [ ] Overdue item (incomplete, past due date) shows red left border + red due date text
- [ ] Non-overdue item shows no overdue indicator
- [ ] Completed item with past due date shows no overdue indicator
- [ ] Item with no due date shows no overdue indicator
- [ ] Item due today shows no overdue indicator
- [ ] `aria-label="Overdue"` present in DOM for overdue items (inspect with browser DevTools)
- [ ] Styling looks correct in both light and dark modes (toggle theme)
- [ ] Jest tests pass with ≥ 80 % coverage
- [ ] ESLint passes with zero errors
