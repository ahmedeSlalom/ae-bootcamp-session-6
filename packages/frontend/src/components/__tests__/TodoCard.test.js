import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoCard from '../TodoCard';

describe('TodoCard Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    dueDate: '2025-12-25',
    completed: 0,
    createdAt: '2025-11-01T00:00:00Z'
  };

  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render todo title and due date', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
    expect(screen.getByText(/December 25, 2025/)).toBeInTheDocument();
  });

  it('should render unchecked checkbox when todo is incomplete', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render checked checkbox when todo is complete', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockHandlers.onToggle).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should show edit button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    expect(editButton).toBeInTheDocument();
  });

  it('should show delete button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    expect(deleteButton).toBeInTheDocument();
  });

  it('should call onDelete when delete button is clicked and confirmed', () => {
    window.confirm = jest.fn(() => true);
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    fireEvent.click(deleteButton);
    
    expect(mockHandlers.onDelete).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should enter edit mode when edit button is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    fireEvent.click(editButton);
    
    expect(screen.getByDisplayValue('Test Todo')).toBeInTheDocument();
  });

  it('should apply completed class when todo is completed', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    const { container } = render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const card = container.querySelector('.todo-card');
    expect(card).toHaveClass('completed');
  });

  it('should not render due date when dueDate is null', () => {
    const todoNoDate = { ...mockTodo, dueDate: null };
    render(<TodoCard todo={todoNoDate} {...mockHandlers} isLoading={false} />);
    
    expect(screen.queryByText(/Due:/)).not.toBeInTheDocument();
  });
});

describe('Overdue behaviour', () => {
  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-05-27'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should apply todo-card--overdue class when todo is incomplete and past due', () => {
    const overdueTodo = { id: 2, title: 'Overdue Todo', dueDate: '2026-05-26', completed: 0, createdAt: '2026-01-01T00:00:00Z' };
    const { container } = render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);

    const card = container.querySelector('.todo-card');
    expect(card).toHaveClass('todo-card--overdue');
  });

  it('should not apply todo-card--overdue class when due date is today', () => {
    const dueTodayTodo = { id: 3, title: 'Due Today', dueDate: '2026-05-27', completed: 0, createdAt: '2026-01-01T00:00:00Z' };
    const { container } = render(<TodoCard todo={dueTodayTodo} {...mockHandlers} isLoading={false} />);

    const card = container.querySelector('.todo-card');
    expect(card).not.toHaveClass('todo-card--overdue');
  });

  it('should not apply todo-card--overdue class when due date is in the future', () => {
    const futureTodo = { id: 4, title: 'Future Todo', dueDate: '2026-06-01', completed: 0, createdAt: '2026-01-01T00:00:00Z' };
    const { container } = render(<TodoCard todo={futureTodo} {...mockHandlers} isLoading={false} />);

    const card = container.querySelector('.todo-card');
    expect(card).not.toHaveClass('todo-card--overdue');
  });

  it('should not apply todo-card--overdue class when todo is completed even if past due', () => {
    const completedOverdueTodo = { id: 5, title: 'Completed Overdue', dueDate: '2026-05-26', completed: 1, createdAt: '2026-01-01T00:00:00Z' };
    const { container } = render(<TodoCard todo={completedOverdueTodo} {...mockHandlers} isLoading={false} />);

    const card = container.querySelector('.todo-card');
    expect(card).not.toHaveClass('todo-card--overdue');
  });

  it('should not apply todo-card--overdue class when todo has no due date', () => {
    const noDueDateTodo = { id: 6, title: 'No Due Date', dueDate: null, completed: 0, createdAt: '2026-01-01T00:00:00Z' };
    const { container } = render(<TodoCard todo={noDueDateTodo} {...mockHandlers} isLoading={false} />);

    const card = container.querySelector('.todo-card');
    expect(card).not.toHaveClass('todo-card--overdue');
  });

  it('should render sr-only "Overdue" span when todo is overdue', () => {
    const overdueTodo = { id: 7, title: 'Overdue Todo', dueDate: '2026-05-26', completed: 0, createdAt: '2026-01-01T00:00:00Z' };
    render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);

    const srSpan = screen.getByLabelText('Overdue');
    expect(srSpan).toBeInTheDocument();
  });

  it('should apply todo-card--overdue class to due-date text when todo is overdue', () => {
    const overdueTodo = { id: 8, title: 'Overdue Todo', dueDate: '2026-05-26', completed: 0, createdAt: '2026-01-01T00:00:00Z' };
    const { container } = render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);

    const dueDateEl = container.querySelector('.todo-due-date');
    expect(dueDateEl).toHaveClass('todo-card--overdue');
  });
});
