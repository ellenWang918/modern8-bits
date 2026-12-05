import { useLayoutEffect, useRef } from 'react'
import { componentParts, type ComponentPart } from './component-parts.data'
import './component-parts.css'

function makeMarkerUpdater(preview: HTMLDivElement, part: ComponentPart, marker: HTMLElement) {
  const target = preview.querySelector(part.selector)
  if (!target) return null

  return {
    target,
    update(stage: DOMRect) {
      const bounds = target.getBoundingClientRect()
      const side = part.side ?? 'left'
      const midpoint = side === 'top' || side === 'bottom'
      const x = midpoint ? bounds.left + bounds.width / 2 : side === 'left' ? bounds.left : bounds.right
      const y = side === 'top'
        ? bounds.top
        : side === 'bottom' ? bounds.bottom
          : side === 'bottom-right' ? bounds.bottom - 4 : bounds.top + bounds.height / 2
      marker.style.left = `${x - stage.left}px`
      marker.style.top = `${y - stage.top}px`
      marker.dataset.ready = ''
    },
  }
}

export function ComponentParts({ name }: { name: keyof typeof componentParts }) {
  const previewRef = useRef<HTMLDivElement>(null)
  const { specimen, parts, compact } = componentParts[name]

  useLayoutEffect(() => {
    const preview = previewRef.current
    if (!preview) return

    const markerElements = preview.querySelectorAll<HTMLElement>('.m8-part-pin')
    const markers = parts.map((part, index) => makeMarkerUpdater(preview, part, markerElements[index]))
      .filter(marker => marker !== null)

    function positionMarkers() {
      if (!preview) return
      const stage = preview.getBoundingClientRect()
      for (const marker of markers) marker.update(stage)
    }

    positionMarkers()
    const resize = new ResizeObserver(positionMarkers)
    resize.observe(preview)
    for (const { target } of markers) resize.observe(target)
    return () => resize.disconnect()
  }, [parts])

  return (
    <figure className="m8-parts" aria-label={`${name} anatomy`}>
      <div className="m8-parts__layout">
        <div className="m8-parts__preview" ref={previewRef} inert aria-hidden="true">
          <div className="m8-parts__specimen" data-compact={compact || undefined}>{specimen}</div>
          {parts.map((part, index) => (
            <span className="m8-part-pin" data-side={part.side ?? 'left'} key={part.name}>{index + 1}</span>
          ))}
        </div>
        <ol className="m8-parts__legend">
          {parts.map((part, index) => (
            <li key={part.name}>
              <span className="m8-part-number" aria-hidden="true">{index + 1}</span>
              <div><strong>{part.name}</strong><p>{part.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}
