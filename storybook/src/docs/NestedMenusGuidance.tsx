import { useState } from 'react'
import { Select } from '../components'
import { NestedMenusDemo } from './NestedMenusDemo'
import { DocSection, GuideArticle } from './GuidePage'
import './nested-menus.css'

export function NestedMenusGuidance() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [presentation, setPresentation] = useState<'default' | 'low-fidelity'>('default')

  return (
    <GuideArticle className="m8-nested-menus-guide" title="Nested menus" headingId="nested-menus-title" pattern="weave"
      intro="Keep a submenu open while the pointer moves towards it." data-theme={theme} data-presentation={presentation}>
      <DocSection id="nested-menus-rule" title="Pointer behaviour">
        <p>When a submenu opens on hover, the pointer can cross another item on its way to the submenu.</p>
        <div className="m8-grid-callout">
          <strong>Use a safe triangle</strong>
          <p>Keep the submenu open while the pointer travels through the triangle between its exit point on the parent item and the two nearest corners of the submenu. A neighbouring row may sit inside that area.</p>
        </div>
        <p>Use the submenu’s actual position so the rule still works when the submenu opens on the other side. Once the pointer enters the submenu, keep it open while the pointer is inside. If the pointer moves outside the triangle and away from both menus, dismiss the submenu. If it reaches a sibling outside the triangle, resume normal hover behaviour.</p>
        <p className="m8-grid-caption">Implementation reference <a href="https://floating-ui.com/docs/useHover#safepolygon">Floating UI safePolygon</a></p>
      </DocSection>

      <DocSection id="nested-menus-demo" title="Interactive example">
        <p>Hover over the middle of <strong>Export</strong>, then move diagonally towards <strong>PNG</strong>. Turn off the safe triangle and try the same path again.</p>
        <div className="m8-grid-explorer">
          <div className="m8-nested-menus-modes">
            <Select label="Appearance" value={theme} onChange={event => setTheme(event.target.value === 'dark' ? 'dark' : 'light')}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </Select>
            <Select label="Presentation" value={presentation} onChange={event => setPresentation(event.target.value === 'low-fidelity' ? 'low-fidelity' : 'default')}>
              <option value="default">Default</option>
              <option value="low-fidelity">Low-fidelity</option>
            </Select>
          </div>
          <NestedMenusDemo />
        </div>
      </DocSection>

      <DocSection id="nested-menus-input" title="Keyboard and touch">
        <p>Use explicit controls to open, navigate and dismiss the submenu without hover.</p>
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
      </DocSection>
    </GuideArticle>
  )
}
