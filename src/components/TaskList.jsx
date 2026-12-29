const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
]

function TaskRow({ task, onToggle, onRemove }) {
  return (
    <li className={`task-row ${task.done ? 'is-done' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
      </label>

      <span className={`task-badge priority-${task.priority}`}>{task.priority}</span>

      <button
        type="button"
        className="task-remove"
        onClick={() => onRemove(task.id)}
        aria-label={`Remove ${task.title}`}
      >
        ×
      </button>
    </li>
  )
}

export function TaskList({
  tasks,
  filter,
  stats,
  onToggle,
  onRemove,
  onFilterChange,
  onClearCompleted,
}) {
  return (
    <div className="task-list">
      <div className="task-toolbar">
        <div className="task-filters" role="group" aria-label="Filter tasks">
          {FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`task-filter ${filter === option.value ? 'is-active' : ''}`}
              onClick={() => onFilterChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="task-clear"
          onClick={onClearCompleted}
          disabled={stats.done === 0}
        >
          Clear done
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="task-empty">
          {stats.total === 0 ? 'No tasks yet.' : 'Nothing matches this filter.'}
        </p>
      ) : (
        <ul className="task-items">
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={onToggle}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}

      <p className="task-stats">
        {stats.remaining} remaining of {stats.total}
      </p>
    </div>
  )
}
