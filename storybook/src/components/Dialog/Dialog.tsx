import { useId, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import './dialog.css'

export interface DialogProps {
  /** Whether the modal is open. */
  open: boolean
  /** Request a change when the browser dismisses the modal. */
  onOpenChange: (open: boolean) => void
  /** Visible heading and accessible name. */
  title: string
  /** Short description announced with the title. */
  description?: string
  children?: ReactNode
  /** Actions shown after the content, in keyboard order. */
  footer?: ReactNode
  /** Optional focus target inside the dialog, such as Cancel for a destructive action. */
  initialFocusRef?: RefObject<HTMLElement | null>
}

export function Dialog({ children, description, footer, initialFocusRef, onOpenChange, open, title }: DialogProps) {
  const id = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      const target = initialFocusRef?.current
      if (target && dialog.contains(target)) target.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [initialFocusRef, open])

  return (
    <dialog
      ref={dialogRef}
      className="m8-dialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={event => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClose={event => {
        if (open && !event.currentTarget.open) onOpenChange(false)
      }}
    >
      <div className="m8-dialog__content">
        <header>
          <h2 id={`${id}-title`}>{title}</h2>
          {description && <p id={`${id}-description`}>{description}</p>}
        </header>
        {children}
        {footer && <footer className="m8-dialog__footer">{footer}</footer>}
      </div>
    </dialog>
  )
}
