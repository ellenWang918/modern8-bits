import type { ReactNode } from 'react'
import './list.css'

export interface ListProps {
  children: ReactNode
  variant?: 'bulleted' | 'numbered' | 'rows'
  className?: string
}

export interface ListItemProps {
  children: ReactNode
  description?: ReactNode
  /** Optional artwork before the label. */
  leading?: ReactNode
  /** Optional metadata or a single labelled action. */
  trailing?: ReactNode
}

export function List({ children, variant = 'bulleted', className }: ListProps) {
  const Element = variant === 'numbered' ? 'ol' : 'ul'
  return <Element className={['m8-list', className].filter(Boolean).join(' ')} data-variant={variant} role="list">{children}</Element>
}

export function ListItem({ children, description, leading, trailing }: ListItemProps) {
  return (
    <li className="m8-list__item">
      <div className="m8-list__row">
        {leading != null && <span className="m8-list__leading">{leading}</span>}
        <div className="m8-list__content">
          <div>{children}</div>
          {description != null && <div className="m8-list__description">{description}</div>}
        </div>
        {trailing != null && <span className="m8-list__trailing">{trailing}</span>}
      </div>
    </li>
  )
}
