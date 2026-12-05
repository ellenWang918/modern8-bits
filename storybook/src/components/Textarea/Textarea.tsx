import type { TextareaHTMLAttributes } from 'react'
import { Field, type FieldProps } from '../Field/Field'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldProps {}

export function Textarea({ className, error, hint, id, label, rows = 4, 'aria-describedby': describedBy, ...props }: TextareaProps) {
  const classes = ['m8-field__input--textarea', className].filter(Boolean).join(' ')

  return (
    <Field id={id} label={label} hint={hint} error={error} describedBy={describedBy} className={classes}>
      {control => <textarea {...props} {...control} aria-invalid={control['aria-invalid'] ?? props['aria-invalid']} rows={rows} />}
    </Field>
  )
}
