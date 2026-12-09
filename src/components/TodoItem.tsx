import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={`todo-item ${todo.done ? 'todo-item--done' : ''}`}>
      <input
        type="checkbox"
        className="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-item__text">{todo.text}</span>
      <button
        type="button"
        className="btn btn--danger"
        onClick={() => onDelete(todo.id)}
      >
        Delete
      </button>
    </li>
  )
}
