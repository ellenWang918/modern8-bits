import { useState, type MouseEvent } from 'react'
import { NestedMenusDemo } from './NestedMenusDemo'
import '../foundations/grid.css'
import './nested-menus.css'

const sections = [
  ['nested-menus-rule', 'Pointer behaviour'],
  ['nested-menus-demo', 'Interactive example'],
  ['nested-menus-input', 'Keyboard and touch'],
] as const

function goToHeading(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) {
  const guide = event.currentTarget.closest('.m8-nested-menus-guide')
  const heading = guide?.querySelector<HTMLElement>(`#${id}-title`)
  if (!heading) return

  event.preventDefault()
  heading.closest('section, header')?.scrollIntoView({ block: 'start', behavior: 'instant' })
  heading.focus({ preventScroll: true })
}

export function NestedMenusGuidance() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [presentation, setPresentation] = useState<'default' | 'low-fidelity'>('default')

  return (
    <main className="m8-grid-guide m8-nested-menus-guide sb-unstyled" data-theme={theme} data-presentation={presentation}>
      <header className="m8-grid-header">
        <div className="m8-grid-header__content">
          <h1 id="nested-menus-title" tabIndex={-1}>Nested menus</h1>
          <p>Keep a submenu open while the pointer moves towards it.</p>
        </div>
      </header>

      <div className="m8-grid-body">
        <nav className="m8-grid-toc" aria-label="Nested menus sections">
          <h2>On this page</h2>
          <div className="m8-grid-toc__links">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={event => goToHeading(event, id)}>{label}</a>
            ))}
          </div>
          <button type="button" className="m8-grid-back-top" aria-label="Back to top" onClick={event => goToHeading(event, 'nested-menus')}>
            <span aria-hidden="true">↑</span>
          </button>
        </nav>

        <div className="m8-grid-content">
          <section id="nested-menus-rule" className="m8-grid-section" aria-labelledby="nested-menus-rule-title">
            <div className="m8-grid-section__heading">
              <h2 id="nested-menus-rule-title" tabIndex={-1}>Pointer behaviour</h2>
              <p>When a submenu opens on hover, the pointer can cross another item on its way to the submenu.</p>
            </div>
            <div className="m8-grid-callout">
              <strong>Use a safe triangle</strong>
              <p>Keep the submenu open while the pointer travels through the triangle between its exit point on the parent item and the two nearest corners of the submenu. A neighbouring row may sit inside that area.</p>
            </div>
            <p>Use the submenu’s actual position so the rule still works when the submenu opens on the other side. Once the pointer enters the submenu, keep it open while the pointer is inside. If the pointer moves outside the triangle and away from both menus, dismiss the submenu. If it reaches a sibling outside the triangle, resume normal hover behaviour.</p>
            <p className="m8-grid-caption">Implementation reference <a href="https://floating-ui.com/docs/useHover#safepolygon">Floating UI safePolygon</a></p>
          </section>

          <section id="nested-menus-demo" className="m8-grid-section" aria-labelledby="nested-menus-demo-title">
            <div className="m8-grid-section__heading">
              <h2 id="nested-menus-demo-title" tabIndex={-1}>Interactive example</h2>
              <p>Hover over the middle of <strong>Export</strong>, then move diagonally towards <strong>PNG</strong>. Turn off the safe triangle and try the same path again.</p>
            </div>
            <div className="m8-grid-explorer">
              <div className="m8-grid-controls m8-nested-menus-modes">
                <label>Appearance
                  <select value={theme} onChange={event => setTheme(event.target.value === 'dark' ? 'dark' : 'light')}>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </select>
                </label>
                <label>Presentation
                  <select value={presentation} onChange={event => setPresentation(event.target.value === 'low-fidelity' ? 'low-fidelity' : 'default')}>
                    <option value="default">Default</option>
                    <option value="low-fidelity">Low-fidelity</option>
                  </select>
                </label>
              </div>
              <NestedMenusDemo />
            </div>
          </section>

          <section id="nested-menus-input" className="m8-grid-section" aria-labelledby="nested-menus-input-title">
            <div className="m8-grid-section__heading">
              <h2 id="nested-menus-input-title" tabIndex={-1}>Keyboard and touch</h2>
              <p>Use explicit controls to open, navigate and dismiss the submenu without hover.</p>
            </div>
            <div className="m8-grid-two-up">
              <article>
                <h3>Keyboard</h3>
                <p>In this example, open Export with Enter or Space, use Tab to reach the formats, and press Escape to close and return focus to Export. For an ARIA menu widget, follow the <a href="https://www.w3.org/WAI/ARIA/apg/patterns/menubar/">W3C menu keyboard pattern</a>.</p>
              </article>
              <article>
                <h3>Touch</h3>
                <p>Tap Export to expand the formats. Tap a format to choose it, tap Export again to collapse it, or tap outside to dismiss it.</p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
