import type { InputHTMLAttributes } from 'react'
import { Field, type FieldProps } from '../Field/Field'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldProps {}

export function Input({
  className = '',
  disabled = false,
  error,
  hint,
  id,
  label,
  type = 'text',
  'aria-describedby': describedBy,
  ...props
}: InputProps) {
  return (
    <Field id={id} idPrefix="input" label={label} hint={hint} error={error} describedBy={describedBy} className={className}>
      {control => <input {...props} {...control} disabled={disabled} type={type} />}
    </Field>
  )
}
