import { useCallback, useEffect, useState } from 'react'

/**
 * State mirrored to localStorage.
 *
 * Every access is guarded. Storage throws rather than returning null in two
 * cases that are easy to hit and hard to reproduce: Safari's private mode,
 * where setItem raises QuotaExceededError on the first write, and any browser
 * with site data blocked, where even reading throws SecurityError. Neither is
 * worth taking the page down for, so a failure degrades to in-memory state.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage unavailable or full -- keep the in-memory value.
    }
  }, [key, value])

  /**
   * Keeps duplicate tabs in step. The storage event fires only in OTHER tabs,
   * so this cannot loop back into the tab that made the change.
   */
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== key || event.newValue === null) return
      try {
        setValue(JSON.parse(event.newValue))
      } catch {
        // Another tab wrote something we cannot read; keep what we have.
      }
    }

    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key])

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Nothing to clean up if storage is unavailable.
    }
    setValue(initialValue)
  }, [key, initialValue])

  return [value, setValue, reset]
}
