import { useId, type ReactNode } from 'react'
import './field.css'

export interface FieldProps {
  /** Visible label for the control. */
  label: string
  /** Short guidance shown below the control. */
  hint?: string
  /** Error message shown below the control, replacing its hint. */
  error?: string
}

interface FieldControl {
  id: string
  className: string
  'aria-describedby'?: string
  'aria-invalid'?: true
}

interface FieldFrameProps extends FieldProps {
  id?: string
  idPrefix?: string
  describedBy?: string
  className?: string
  children: (control: FieldControl) => ReactNode
}

export function Field({ children, className, describedBy, error, hint, id, idPrefix = 'field', label }: FieldFrameProps) {
  const generatedId = useId()
  const fieldId = id ?? `m8-${idPrefix}-${generatedId}`
  const message = error || hint
  const messageId = message ? `${fieldId}-message` : undefined
  const descriptionIds = [...new Set(`${describedBy ?? ''} ${messageId ?? ''}`.split(/\s+/).filter(Boolean))].join(' ') || undefined
  const classes = ['m8-field__input', error && 'm8-field__input--error', className].filter(Boolean).join(' ')

  return (
    <div className="m8-field">
      <label className="m8-field__label" htmlFor={fieldId}>{label}</label>
      {children({ id: fieldId, className: classes, 'aria-describedby': descriptionIds, 'aria-invalid': error ? true : undefined })}
      {message && <span className={`m8-field__message${error ? ' m8-field__message--error' : ''}`} id={messageId}>{message}</span>}
    </div>
  )
}
