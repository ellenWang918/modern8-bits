import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import './tabs.css'

export interface TabItem {
  /** Unique, stable key within this tab list. */
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

export interface TabsProps {
  /** Names this group of tabs. */
  label: string
  items: readonly TabItem[]
  /** Selected item when the parent owns the selection. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}

export function Tabs({ label, items, value, defaultValue, onValueChange }: TabsProps) {
  const id = useId()
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const [selection, setSelection] = useState(defaultValue)
  const enabledItems = items.filter(item => !item.disabled)
  const active = enabledItems.find(item => item.id === (value ?? selection))?.id ?? enabledItems[0]?.id

  function select(id: string) {
    if (id === active) return
    if (value === undefined) setSelection(id)
    onValueChange?.(id)
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, item: TabItem) {
    const index = enabledItems.indexOf(item)
    const lastIndex = enabledItems.length - 1
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    let nextIndex: number
    switch (event.key) {
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = lastIndex
        break
      case 'ArrowLeft':
      case 'ArrowRight': {
        const forward = (event.key === 'ArrowRight') !== rtl
        nextIndex = (index + (forward ? 1 : lastIndex)) % enabledItems.length
        break
      }
      default:
        return
    }
    event.preventDefault()
    const next = enabledItems[nextIndex]
    buttons.current.get(next.id)?.focus()
    select(next.id)
  }

  return (
    <div className="m8-tabs">
      <div className="m8-tabs__list" role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={button => {
              if (button) buttons.current.set(item.id, button)
              else buttons.current.delete(item.id)
            }}
            className="m8-tabs__tab"
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={item.id === active ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(item.id)}
            onKeyDown={event => move(event, item)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div key={item.id} className="m8-tabs__panel" role="tabpanel" tabIndex={0}
          id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={item.id !== active}>
          {item.content}
        </div>
      ))}
    </div>
  )
}
