import { useId, type InputHTMLAttributes } from 'react'
import './toggle.css'

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children' | 'readOnly'> {
  /** Visible, stable name for the setting. */
  label: string
  description?: string
}

export function Toggle({ label, description, className, disabled, id, 'aria-describedby': describedBy, ...props }: ToggleProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = description ? `${inputId}-description` : undefined
  const descriptions = [describedBy, descriptionId].filter(Boolean).join(' ') || undefined

  return (
    <div className={['m8-toggle', className].filter(Boolean).join(' ')} data-disabled={disabled || undefined}>
      <input
        {...props}
        id={inputId}
        type="checkbox"
        role="switch"
        className="m8-toggle__input"
        aria-describedby={descriptions}
        disabled={disabled}
      />
      <label className="m8-toggle__label" htmlFor={inputId}>
        <span className="m8-toggle__name">{label}</span>
        <span className="m8-toggle__control" aria-hidden="true">
          <span className="m8-toggle__state m8-toggle__state--off">Off</span>
          <span className="m8-toggle__state m8-toggle__state--on">On</span>
          <span className="m8-toggle__track"><span className="m8-toggle__thumb" /></span>
        </span>
      </label>
      {description && <p className="m8-toggle__description" id={descriptionId}>{description}</p>}
    </div>
  )
}
