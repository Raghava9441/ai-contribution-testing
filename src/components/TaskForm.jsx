import { useState } from 'react'

const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
]

/**
 * Controlled form for adding a task. Validation lives here rather than in the
 * hook so the error can be shown next to the field that caused it.
 */
export function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('normal')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      setError('Give the task a name.')
      return
    }

    if (title.trim().length > 80) {
      setError('Keep it under 80 characters.')
      return
    }

    const added = onAdd(title, priority)
    if (added) {
      setTitle('')
      setPriority('normal')
      setError('')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <label className="sr-only" htmlFor="task-title">
          Task name
        </label>
        <input
          id="task-title"
          className="task-input"
          type="text"
          value={title}
          placeholder="What needs doing?"
          onChange={(event) => {
            setTitle(event.target.value)
            if (error) setError('')
          }}
        />

        <label className="sr-only" htmlFor="task-priority">
          Priority
        </label>
        <select
          id="task-priority"
          className="task-select"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          {PRIORITIES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <button type="submit" className="task-add">
          Add
        </button>
      </div>

      {error ? (
        <p className="task-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}
