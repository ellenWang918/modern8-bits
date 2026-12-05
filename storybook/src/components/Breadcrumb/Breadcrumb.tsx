import './breadcrumb.css'

export interface BreadcrumbItem {
  label: string
  href: string
}

export interface BreadcrumbProps {
  /** Ancestors from the top level to the immediate parent. */
  items: readonly BreadcrumbItem[]
  current: string
  label?: string
}

export function Breadcrumb({ items, current, label = 'Breadcrumb' }: BreadcrumbProps) {
  return (
    <nav className="m8-breadcrumb" aria-label={label}>
      <ol className="m8-breadcrumb__list" role="list">
        {items.map(item => (
          <li key={item.href} className="m8-breadcrumb__item">
            <a className="m8-breadcrumb__link" href={item.href}>{item.label}</a>
          </li>
        ))}
        <li className="m8-breadcrumb__item">
          <span className="m8-breadcrumb__current" aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  )
}
