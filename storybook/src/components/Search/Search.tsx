import { useRef, type InputHTMLAttributes, type KeyboardEvent } from 'react'
import { Button } from '../Button/Button'
import { Field, type FieldProps } from '../Field/Field'
import { CarbonIcon } from '../Icon/CarbonIcon'
import './search.css'

export interface SearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange' | 'size' | 'children'>, FieldProps {
  value?: string
  defaultValue?: string
  /** Receives the query when typed or cleared. */
  onValueChange?: (query: string) => void
  clearLabel?: string
}

export function Search({
  label, hint, error, id, className, value, defaultValue, onValueChange, onKeyDown, clearLabel = 'Clear search',
  disabled, readOnly, placeholder, 'aria-describedby': describedBy, ...props
}: SearchProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function clear() {
    const input = inputRef.current
    if (!input?.value || disabled || readOnly) return
    if (value === undefined) input.value = ''
    onValueChange?.('')
    input.focus()
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing || event.key !== 'Escape' || !event.currentTarget.value || readOnly) return
    event.preventDefault()
    event.stopPropagation()
    clear()
  }

  return (
    <Field id={id} idPrefix="search" label={label} hint={hint} error={error} describedBy={describedBy}>
      {({ className: fieldClass, ...control }) => (
        <div className={[fieldClass, 'm8-search', className].filter(Boolean).join(' ')} data-disabled={disabled || undefined}>
          <CarbonIcon name="search" size={20} />
          <input {...props} {...control} ref={inputRef} type="search" className="m8-search__input"
            disabled={disabled} readOnly={readOnly} placeholder={placeholder || ' '}
            value={value} defaultValue={value === undefined ? defaultValue : undefined}
            onChange={event => onValueChange?.(event.currentTarget.value)} onKeyDown={onSearchKeyDown} />
          {!disabled && !readOnly && (
            <Button className="m8-search__clear" variant="ghost" size="medium" iconOnly
              leadingIcon={<CarbonIcon name="close" />} aria-label={clearLabel} onClick={clear} />
          )}
        </div>
      )}
    </Field>
  )
}
