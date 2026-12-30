const SWATCHES = [
  { token: '--surface', label: 'Surface' },
  { token: '--surface-muted', label: 'Muted' },
  { token: '--ink', label: 'Ink' },
  { token: '--ink-muted', label: 'Ink muted' },
  { token: '--accent', label: 'Accent' },
]

/**
 * Renders the active theme's tokens as swatches.
 *
 * Each swatch reads its colour from the variable rather than a literal, so the
 * preview cannot drift from the theme it claims to show -- change a token in
 * the stylesheet and this follows. A hardcoded copy here would be a second
 * source of truth that silently goes stale.
 */
export function PalettePreview({ theme }) {
  return (
    <figure className="palette">
      <figcaption className="palette-caption">
        Active tokens — <strong>{theme}</strong>
      </figcaption>

      <ul className="palette-swatches">
        {SWATCHES.map((swatch) => (
          <li key={swatch.token} className="palette-swatch">
            <span
              className="palette-chip"
              style={{ background: `var(${swatch.token})` }}
              role="presentation"
            />
            <span className="palette-label">{swatch.label}</span>
            <code className="palette-token">{swatch.token}</code>
          </li>
        ))}
      </ul>
    </figure>
  )
}
