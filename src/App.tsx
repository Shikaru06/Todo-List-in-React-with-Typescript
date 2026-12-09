import { useState, useEffect } from 'react'
import type { Todo } from './types'
import AddTodoForm from './components/AddTodoForm'
import TodoList from './components/TodoList'

const initialTodos: Todo[] = [
  { id: 1, text: 'Learn TypeScript', done: true },
]

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : initialTodos
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const pending = todos.filter((t) => !t.done).length

  useEffect(() => {
    document.title = `${pending} pending tasks`
  }, [pending])

  const addTodo = (text: string) => {
    setTodos([...todos, { id: Date.now(), text, done: false }])
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const deleteCompleted = () => {
    setTodos(todos.filter((t) => !t.done))
  }

  return (
    <div className="todo-app">
      <header className="todo-app__header">
        <h1>
          My tasks <span className="badge">{pending}</span>
        </h1>
        <button
          type="button"
          className="btn btn--danger"
          onClick={deleteCompleted}
        >
          Delete all Tasks Completed
        </button>
      </header>

      <AddTodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}
