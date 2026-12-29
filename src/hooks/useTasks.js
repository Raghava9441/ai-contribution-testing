import { useCallback, useEffect, useMemo, useReducer } from 'react'

const STORAGE_KEY = 'ai-contribution-testing.tasks'

/**
 * Tasks are kept in a reducer rather than a pile of useState calls so that every
 * mutation goes through one place. That matters for persistence: a single effect
 * can mirror the whole list to localStorage without each caller remembering to.
 */
const initialState = {
  items: [],
  filter: 'all',
}

function reducer(state, action) {
  switch (action.type) {
    case 'hydrate':
      return { ...state, items: action.items }

    case 'add':
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: crypto.randomUUID(),
            title: action.title,
            priority: action.priority,
            done: false,
            createdAt: Date.now(),
          },
        ],
      }

    case 'toggle':
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, done: !item.done } : item,
        ),
      }

    case 'remove':
      return { ...state, items: state.items.filter((item) => item.id !== action.id) }

    case 'clearCompleted':
      return { ...state, items: state.items.filter((item) => !item.done) }

    case 'setFilter':
      return { ...state, filter: action.filter }

    default:
      return state
  }
}

/** Reads the persisted list, tolerating a corrupted or absent entry. */
function readStoredTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    // A malformed entry should cost the user their history, not the whole page.
    return []
  }
}

export function useTasks() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: 'hydrate', items: readStoredTasks() })
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // Quota exceeded or storage disabled -- the in-memory list still works.
    }
  }, [state.items])

  const addTask = useCallback((title, priority) => {
    const trimmed = title.trim()
    if (!trimmed) return false
    dispatch({ type: 'add', title: trimmed, priority })
    return true
  }, [])

  const toggleTask = useCallback((id) => dispatch({ type: 'toggle', id }), [])
  const removeTask = useCallback((id) => dispatch({ type: 'remove', id }), [])
  const clearCompleted = useCallback(() => dispatch({ type: 'clearCompleted' }), [])
  const setFilter = useCallback((filter) => dispatch({ type: 'setFilter', filter }), [])

  const visibleTasks = useMemo(() => {
    if (state.filter === 'active') return state.items.filter((item) => !item.done)
    if (state.filter === 'done') return state.items.filter((item) => item.done)
    return state.items
  }, [state.items, state.filter])

  const stats = useMemo(() => {
    const total = state.items.length
    const done = state.items.filter((item) => item.done).length
    return { total, done, remaining: total - done }
  }, [state.items])

  return {
    tasks: visibleTasks,
    filter: state.filter,
    stats,
    addTask,
    toggleTask,
    removeTask,
    clearCompleted,
    setFilter,
  }
}
