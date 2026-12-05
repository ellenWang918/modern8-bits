import type { ReactNode } from 'react'
import { CarbonIcon } from '../Icon/CarbonIcon'
import './tile.css'

interface TileContent {
  label: string
  description?: string
  /** Decorative artwork shown before the label. */
  icon?: ReactNode
}

export type TileProps = TileContent & (
  | { href: string; onClick?: never; disabled?: never }
  | { onClick: () => void; href?: never; disabled?: boolean }
  | { href?: never; onClick?: never; disabled?: never }
)

export function Tile({ label, description, icon, href, onClick, disabled }: TileProps) {
  const interactive = href !== undefined || onClick !== undefined
  const content = (
    <>
      {icon != null && <span className="m8-tile__icon" aria-hidden="true">{icon}</span>}
      <span className="m8-tile__text">
        <span className="m8-tile__label">{label}</span>
        {description && <span className="m8-tile__description">{description}</span>}
      </span>
      {interactive && <span className="m8-tile__arrow"><CarbonIcon name="arrowRight" /></span>}
    </>
  )

  if (href !== undefined) return <a className="m8-tile" href={href}>{content}</a>
  if (onClick) return <button className="m8-tile" type="button" disabled={disabled} onClick={onClick}>{content}</button>
  return <div className="m8-tile">{content}</div>
}
