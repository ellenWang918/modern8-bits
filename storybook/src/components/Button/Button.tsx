import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { CarbonIcon } from '../Icon/CarbonIcon'
import './button.css'

export type ButtonVariant = 'contained' | 'outline' | 'ghost' | 'pixel'
export type ButtonSize = 'small' | 'medium' | 'large'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment for the action. */
  variant?: ButtonVariant
  /** Minimum control height and horizontal padding. */
  size?: ButtonSize
  /** Decorative icon before the label. Also accepts the icon for an icon-only action. */
  leadingIcon?: ReactNode
  /** Decorative icon after the label. */
  trailingIcon?: ReactNode
  /** Render a square control. Provide an accessible name with aria-label or aria-labelledby. */
  iconOnly?: boolean
  /** Show progress and prevent activation while an action is pending. */
  loading?: boolean
  /** Label shown while loading. Defaults to “Loading…”. */
  loadingLabel?: string
}

const legacyIcon = <CarbonIcon name="arrowRight" />

function preventActivation(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault()
  event.stopPropagation()
}

export function Button({
  children,
  className = '',
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
  iconOnly = false,
  leadingIcon,
  loading,
  loadingLabel,
  onClick,
  size = 'small',
  trailingIcon,
  type = 'button',
  variant = 'contained',
  ...props
}: ButtonProps) {
  const firstIcon = iconOnly ? leadingIcon ?? trailingIcon ?? legacyIcon : leadingIcon
  const hasLoadingContent = loading !== undefined || loadingLabel !== undefined
  const classes = ['m8-button', `m8-button--${variant}`, `m8-button--${size}`, iconOnly && 'm8-button--icon-only', className]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      {...props}
      aria-busy={loading || ariaBusy}
      aria-disabled={loading || ariaDisabled}
      className={classes}
      data-loading={loading || undefined}
      onClick={loading ? preventActivation : onClick}
      type={type}
    >
      <span className="m8-button__content m8-button__content--idle" aria-hidden={loading || undefined}>
        {firstIcon != null && <span className="m8-button__icon" aria-hidden="true">{firstIcon}</span>}
        {!iconOnly && <span className="m8-button__label">{children}</span>}
        {!iconOnly && trailingIcon != null && <span className="m8-button__icon" aria-hidden="true">{trailingIcon}</span>}
      </span>
      {hasLoadingContent && (
        <span className="m8-button__content m8-button__content--loading" aria-hidden={!loading || undefined}>
          <span className="m8-button__icon" aria-hidden="true"><span className="m8-button__spinner" /></span>
          {!iconOnly && <span className="m8-button__label">{loadingLabel ?? 'Loading…'}</span>}
        </span>
      )}
    </button>
  )
}
