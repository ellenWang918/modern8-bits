import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { CarbonIcon, Checkbox } from '../components'
import '../components/DropdownMenu/dropdown-menu.css'

type Point = { x: number; y: number }
type Triangle = [origin: Point, top: Point, bottom: Point]
type OpenMode = 'hover' | 'press' | null

function inTriangle(point: Point, [origin, top, bottom]: Triangle) {
  const width = top.x - origin.x
  if (width === 0) return false

  const progress = (point.x - origin.x) / width
  const upper = origin.y + (top.y - origin.y) * progress
  const lower = origin.y + (bottom.y - origin.y) * progress
  return progress >= 0 && progress <= 1 && point.y >= upper && point.y <= lower
}

const formats = ['PDF', 'SVG', 'PNG']

export function NestedMenusDemo() {
  const submenuId = useId()
  const stage = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const submenu = useRef<HTMLDivElement>(null)
  const origin = useRef<Point | null>(null)
  const [mode, setMode] = useState<OpenMode>(null)
  const [safeTriangle, setSafeTriangle] = useState(true)
  const [showGuide, setShowGuide] = useState(true)
  const [guide, setGuide] = useState<Triangle | null>(null)
  const [result, setResult] = useState('')

  function close() {
    origin.current = null
    setGuide(null)
    setMode(null)
  }

  useEffect(() => {
    if (!mode) return

    function dismissOutside(event: globalThis.PointerEvent) {
      if (event.target instanceof Node && !stage.current?.contains(event.target)) close()
    }

    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [mode])

  function closeHover() {
    if (mode === 'hover' && !submenu.current?.contains(document.activeElement)) close()
  }

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || mode === 'press' || !(event.target instanceof Node)) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    const overTrigger = trigger.current?.contains(event.target)
    if (overTrigger) {
      origin.current = point
      setMode('hover')
    }

    if (submenu.current?.contains(event.target)) {
      origin.current = null
      setGuide(null)
      return
    }

    if (origin.current && submenu.current && safeTriangle) {
      const panel = submenu.current.getBoundingClientRect()
      const edge = origin.current.x + bounds.left < panel.left ? panel.left : panel.right
      const x = edge - bounds.left
      const triangle: Triangle = [origin.current, { x, y: panel.top - bounds.top }, { x, y: panel.bottom - bounds.top }]
      if (overTrigger || inTriangle(point, triangle)) {
        if (showGuide) setGuide(triangle)
        return
      }
    }

    if (!overTrigger) closeHover()
  }

  function activate(message: string, fromSubmenu = false) {
    if (fromSubmenu) trigger.current?.focus()
    close()
    setResult(message)
  }

  return (
    <>
      <div className="m8-nested-menus-options" role="group" aria-label="Safe triangle settings">
        <Checkbox label="Use safe triangle" checked={safeTriangle} onChange={event => setSafeTriangle(event.target.checked)} />
        <Checkbox label="Show triangle guide" checked={showGuide} onChange={event => setShowGuide(event.target.checked)} />
      </div>

      <div className="m8-nested-menus-frame">
        <div
          ref={stage}
          className="m8-nested-menus-stage"
          data-mode={mode ?? undefined}
          onPointerMove={trackPointer}
          onPointerLeave={closeHover}
          onBlur={event => {
            if (mode && !event.currentTarget.contains(event.relatedTarget)) close()
          }}
          onKeyDown={event => {
            if (event.key !== 'Escape' || !mode) return
            event.preventDefault()
            event.stopPropagation()
            trigger.current?.focus()
            close()
          }}
        >
          <div role="group" aria-label="File actions" className="m8-nested-menus-panel m8-dropdown__surface">
            <button
              ref={trigger}
              type="button"
              className="m8-dropdown__item"
              aria-expanded={Boolean(mode)}
              aria-controls={submenuId}
              onClick={() => {
                if (mode === 'press') close()
                else {
                  setGuide(null)
                  setMode('press')
                }
              }}
            >
              Export <span className="m8-nested-menus-chevron"><CarbonIcon name="chevronDown" /></span>
            </button>
            <div ref={submenu} id={submenuId} role="group" aria-label="Export formats" className="m8-nested-menus-panel m8-nested-menus-submenu m8-dropdown__surface" data-open={Boolean(mode)}>
              {formats.map(format => <button key={format} type="button" className="m8-dropdown__item" onClick={() => activate(`${format} selected.`, true)}>{format}</button>)}
            </div>
            <button type="button" className="m8-dropdown__item" onClick={() => activate('Duplicate selected.')}>Duplicate</button>
            <button type="button" className="m8-dropdown__item" onClick={() => activate('Rename selected.')}>Rename</button>
            <button type="button" className="m8-dropdown__item" onClick={() => activate('Archive selected.')}>Archive</button>
          </div>
          {safeTriangle && showGuide && mode === 'hover' && guide && (
            <div aria-hidden="true" className="m8-nested-menus-triangle" style={{ clipPath: `polygon(${guide.map(({ x, y }) => `${x}px ${y}px`).join(', ')})` }} />
          )}
        </div>
      </div>

      <p className="m8-grid-caption m8-nested-menus-result" role="status">{result}</p>
    </>
  )
}
