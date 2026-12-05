import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '../Button/Button'
import { CarbonIcon } from '../Icon/CarbonIcon'
import './dropdown-menu.css'

export interface DropdownMenuItem {
  /** Stable key for this command. */
  id: string
  label: string
  onSelect: () => void
  /** Keeps the item discoverable while preventing activation. */
  disabled?: boolean
}

export interface DropdownMenuProps {
  /** Label for the trigger, including its accessible name in an icon-only toolbar. */
  label: string
  /** Commands applied to the same item or context. */
  items: readonly DropdownMenuItem[]
  disabled?: boolean
  /** Show an overflow icon in a compact toolbar. */
  iconOnly?: boolean
}

function positionMenu(menu: HTMLDivElement, trigger: HTMLButtonElement) {
  const viewport = menu.ownerDocument.documentElement
  const bounds = trigger.getBoundingClientRect()
  const gutter = 8
  const below = viewport.clientHeight - bounds.bottom - 2 * gutter
  const above = bounds.top - 2 * gutter

  menu.style.setProperty('--m8-dropdown-trigger-width', `${bounds.width}px`)
  menu.style.maxWidth = `${Math.max(0, viewport.clientWidth - 2 * gutter)}px`
  const openAbove = menu.scrollHeight > below && above > below
  menu.style.maxHeight = `${Math.max(0, openAbove ? above : below)}px`

  const { height, width } = menu.getBoundingClientRect()
  const isRtl = getComputedStyle(trigger).direction === 'rtl'
  const left = isRtl ? bounds.left : bounds.right - width
  menu.style.left = `${Math.max(gutter, Math.min(left, viewport.clientWidth - width - gutter))}px`
  menu.style.top = `${Math.max(gutter, openAbove ? bounds.top - height - gutter : bounds.bottom + gutter)}px`
}

export function DropdownMenu({ disabled, iconOnly = false, items, label }: DropdownMenuProps) {
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const unavailable = disabled || items.length === 0

  useEffect(() => {
    if (!expanded) return
    const trigger = triggerRef.current
    const menu = menuRef.current
    const view = menu?.ownerDocument.defaultView
    if (!trigger || !menu || !view) return
    if (unavailable) {
      if (menu.matches(':popover-open')) menu.hidePopover()
      return
    }

    function reposition() {
      if (menu?.matches(':popover-open') && trigger) positionMenu(menu, trigger)
    }
    view.addEventListener('resize', reposition)
    view.addEventListener('scroll', reposition, true)
    return () => {
      view.removeEventListener('resize', reposition)
      view.removeEventListener('scroll', reposition, true)
    }
  }, [expanded, unavailable])

  function closeMenu(returnFocus = false) {
    const menu = menuRef.current
    if (!menu?.matches(':popover-open')) return
    menu.hidePopover()
    setExpanded(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  function showMenu(trigger: HTMLButtonElement, focusLast = false) {
    const menu = menuRef.current
    if (!menu) return
    triggerRef.current = trigger
    if (!menu.matches(':popover-open')) menu.showPopover()
    setExpanded(true)
    positionMenu(menu, trigger)
    const commands = menu.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
    commands[focusLast ? commands.length - 1 : 0]?.focus()
  }

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      closeMenu(true)
      return
    }
    if (event.key === 'Tab') {
      // Let the browser move focus before removing the currently focused item.
      requestAnimationFrame(() => closeMenu())
      return
    }

    const commands = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'))
    const currentIndex = commands.findIndex(command => command === event.target)
    const lastIndex = commands.length - 1
    const nextIndex = {
      ArrowDown: currentIndex === lastIndex ? 0 : currentIndex + 1,
      ArrowUp: currentIndex <= 0 ? lastIndex : currentIndex - 1,
      Home: 0,
      End: lastIndex,
    }[event.key as 'ArrowDown' | 'ArrowUp' | 'Home' | 'End']

    if (nextIndex === undefined) return
    event.preventDefault()
    commands[nextIndex]?.focus()
  }

  return (
    <div className="m8-dropdown">
      <Button
        id={`${id}-trigger`}
        className="m8-dropdown__trigger"
        aria-label={iconOnly ? label : undefined}
        aria-haspopup="menu"
        aria-expanded={expanded}
        aria-controls={`${id}-menu`}
        disabled={unavailable}
        variant="ghost"
        size="medium"
        iconOnly={iconOnly}
        leadingIcon={iconOnly ? <CarbonIcon name="overflowMenuHorizontal" /> : undefined}
        trailingIcon={iconOnly ? undefined : <CarbonIcon name="chevronDown" />}
        onClick={event => menuRef.current?.matches(':popover-open') ? closeMenu(true) : showMenu(event.currentTarget)}
        onKeyDown={event => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
          event.preventDefault()
          showMenu(event.currentTarget, event.key === 'ArrowUp')
        }}
      >
        {label}
      </Button>
      <div
        ref={menuRef}
        id={`${id}-menu`}
        className="m8-dropdown__surface m8-dropdown__menu"
        role="menu"
        aria-labelledby={`${id}-trigger`}
        popover="auto"
        onToggle={event => setExpanded(event.newState === 'open')}
        onKeyDown={onMenuKeyDown}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== triggerRef.current) closeMenu()
        }}
      >
        {items.map(item => (
          <button
            key={item.id}
            className="m8-dropdown__item"
            type="button"
            role="menuitem"
            tabIndex={-1}
            aria-disabled={item.disabled || undefined}
            onClick={() => {
              if (item.disabled) return
              closeMenu(true)
              item.onSelect()
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
