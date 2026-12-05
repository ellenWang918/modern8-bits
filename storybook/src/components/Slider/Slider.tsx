import { useId } from 'react'
import './slider.css'

export interface SliderProps {
  label: string
  /** Current value on the configured range and step. */
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number | 'any'
  disabled?: boolean
  name?: string
  /** Adds units or verbal labels to the reading. */
  formatValue?: (value: number) => string
}

export function Slider({
  label, value, onValueChange, min = 0, max = 100, step = 1, disabled, name, formatValue,
}: SliderProps) {
  const id = useId()
  const shownValue = formatValue?.(value) ?? String(value)

  return (
    <div className="m8-slider" data-disabled={disabled || undefined}>
      <div className="m8-slider__header">
        <label className="m8-slider__label" htmlFor={id}>{label}</label>
        <span className="m8-slider__value" aria-hidden="true">{shownValue}</span>
      </div>
      <input id={id} name={name} className="m8-slider__input" type="range"
        min={min} max={max} step={step} value={value} disabled={disabled}
        aria-valuetext={formatValue ? shownValue : undefined}
        onChange={event => onValueChange(event.currentTarget.valueAsNumber)} />
      <div className="m8-slider__limits" aria-hidden="true">
        <span>{formatValue?.(min) ?? min}</span>
        <span>{formatValue?.(max) ?? max}</span>
      </div>
    </div>
  )
}
