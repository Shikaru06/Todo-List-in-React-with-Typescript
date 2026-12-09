import { useState } from 'react'

interface AddTodoFormProps {
  onAdd: (text: string) => void
}

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('')

  return (
    <form
      className="add-form"
      onSubmit={(e) => {
        e.preventDefault()
        const clean = text.trim()
        if (!clean) return
        onAdd(clean)
        setText('')
      }}
    >
      <input
        type="text"
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New task..."
      />
      <button type="submit" className="btn btn--primary">
        Add
      </button>
    </form>
  )
}
