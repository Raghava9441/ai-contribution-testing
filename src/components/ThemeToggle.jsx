import { THEMES, useTheme } from '../hooks/useTheme'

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

  return (
    <div className="theme-toggle">
      <div
        className="theme-options"
        role="radiogroup"
        aria-label="Colour theme"
      >
        {THEMES.map((option) => {
          const selected = preference === option
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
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
    </div>
  )
}
