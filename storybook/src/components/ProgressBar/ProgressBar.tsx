import { useId } from 'react'
import './progress-bar.css'

export interface ProgressBarProps {
  /** Describes the operation in progress. */
  label: string
  /** Percentage from 0 to 100. Omit it when progress is unknown. */
  value?: number
  /** Visible message when the percentage is unknown. */
  pendingText?: string
}

export function ProgressBar({ label, value, pendingText = 'In progress' }: ProgressBarProps) {
  const id = useId()
  const percent = value === undefined || !Number.isFinite(value) ? undefined : Math.min(100, Math.max(0, value))

  return (
    <div className="m8-progress">
      <div className="m8-progress__header">
        <span id={id} className="m8-progress__label">{label}</span>
        <span className="m8-progress__value" id={`${id}-status`} aria-hidden="true">{percent === undefined ? pendingText : `${percent}%`}</span>
      </div>
      <div className="m8-progress__track" role="progressbar" aria-labelledby={id} aria-valuenow={percent}
        aria-describedby={percent === undefined ? `${id}-status` : undefined} data-pending={percent === undefined || undefined}>
        <span className="m8-progress__fill" style={percent === undefined ? undefined : { inlineSize: `${percent}%` }} />
      </div>
    </div>
  )
}
