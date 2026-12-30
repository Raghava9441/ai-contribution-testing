import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const STORAGE_KEY = 'ai-contribution-testing.theme'

export const THEMES = ['system', 'light', 'dark']

const QUERY = '(prefers-color-scheme: dark)'

function systemPrefersDark() {
  return typeof window.matchMedia === 'function' && window.matchMedia(QUERY).matches
}

/**
 * Theme preference with three states, not two.
 *
 * "system" is a distinct choice rather than the absence of one: a user who has
 * never picked follows their OS, and that has to keep working when the OS flips
 * at sunset. Collapsing it to a light/dark boolean at save time loses that, and
 * the preference silently stops tracking.
 */
export function useTheme() {
  const [preference, setPreference] = useLocalStorage(STORAGE_KEY, 'system')
  const [systemDark, setSystemDark] = useState(systemPrefersDark)

  // Only meaningful while the preference is "system", but the listener is kept
  // mounted regardless: attaching it conditionally means a stale reading at the
  // moment someone switches back to "system".
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined

    const media = window.matchMedia(QUERY)
    const onChange = (event) => setSystemDark(event.matches)

    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const resolved = useMemo(() => {
    if (preference === 'system') return systemDark ? 'dark' : 'light'
    return preference
  }, [preference, systemDark])

  // The attribute, not a class: it cannot collide with styling classes, and CSS
  // reads it with [data-theme="dark"].
  useEffect(() => {
    document.documentElement.dataset.theme = resolved
    document.documentElement.style.colorScheme = resolved
  }, [resolved])

  const cycle = useCallback(() => {
    setPreference((current) => {
      const index = THEMES.indexOf(current)
      return THEMES[(index + 1) % THEMES.length]
    })
  }, [setPreference])

  return { preference, resolved, setPreference, cycle, isSystem: preference === 'system' }
}
