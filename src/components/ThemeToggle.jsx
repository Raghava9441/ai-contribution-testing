import { useRef } from 'react'
import { THEMES, useTheme } from '../hooks/useTheme'
import { PalettePreview } from './PalettePreview'

const LABELS = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
}

const GLYPHS = {
  system: '◐',
  light: '☀',
  dark: '☾',
}

export function ThemeToggle() {
  const { preference, resolved, setPreference, isSystem } = useTheme()
  const buttonsRef = useRef([])

  /**
   * Arrow-key navigation, which a radiogroup has to implement itself.
   *
   * Native radio inputs get this from the browser; a group of buttons with
   * role="radio" does not, so without this the role is a promise to assistive
   * technology that the widget does not keep. Paired with the roving tabindex
   * below, Tab moves past the whole group and arrows move within it, which is
   * what the WAI-ARIA radiogroup pattern specifies.
   */
  const handleKeyDown = (event) => {
    const offset = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!offset) return

    event.preventDefault()
    const current = THEMES.indexOf(preference)
    const next = (current + offset + THEMES.length) % THEMES.length

    setPreference(THEMES[next])
    buttonsRef.current[next]?.focus()
  }

  return (
    <div className="theme-toggle">
      <div
        className="theme-options"
        role="radiogroup"
        aria-label="Colour theme"
        onKeyDown={handleKeyDown}
      >
        {THEMES.map((option, index) => {
          const selected = preference === option
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              // Roving tabindex: only the selected option is a tab stop, so Tab
              // leaves the group rather than walking through every option.
              tabIndex={selected ? 0 : -1}
              ref={(node) => {
                buttonsRef.current[index] = node
              }}
              className={`theme-option ${selected ? 'is-selected' : ''}`}
              onClick={() => setPreference(option)}
            >
              <span aria-hidden="true" className="theme-glyph">
                {GLYPHS[option]}
              </span>
              {LABELS[option]}
            </button>
          )
        })}
      </div>

      <p className="theme-hint">
        {isSystem
          ? `Following your system setting — currently ${resolved}.`
          : `Pinned to ${resolved}, ignoring your system setting.`}
      </p>

      <PalettePreview theme={resolved} />
    </div>
  )
}
