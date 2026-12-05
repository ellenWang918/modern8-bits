import type { SelectHTMLAttributes } from 'react'
import { Field, type FieldProps } from '../Field/Field'
import { CarbonIcon } from '../Icon/CarbonIcon'
import './select.css'

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'multiple' | 'size'>, FieldProps {}

export function Select({ children, className, error, hint, id, label, 'aria-describedby': describedBy, ...props }: SelectProps) {
  const classes = ['m8-select__control', className].filter(Boolean).join(' ')

  return (
    <Field id={id} label={label} hint={hint} error={error} describedBy={describedBy} className={classes}>
      {control => (
        <div className="m8-select">
          <select {...props} {...control} aria-invalid={control['aria-invalid'] ?? props['aria-invalid']}>{children}</select>
          <span className="m8-select__icon" aria-hidden="true"><CarbonIcon name="chevronDown" /></span>
        </div>
      )}
    </Field>
  )
}
