import { Children, isValidElement, type ComponentPropsWithoutRef, type MouseEvent, type ReactElement, type ReactNode } from 'react'
import { guideHeroMask, type GuidePattern } from './component-hero-patterns'
import '../foundations/grid.css'
import './guide-page.css'

interface GuidePageProps extends Omit<ComponentPropsWithoutRef<'main'>, 'title'> {
  title: ReactNode
  intro: ReactNode
  pattern: GuidePattern
  headingId?: string
}

export function GuidePage({ title, intro, pattern, headingId, className, children, ...props }: GuidePageProps) {
  return (
    <main {...props} className={['m8-grid-guide m8-doc-guide sb-unstyled', className].filter(Boolean).join(' ')}>
      <header className="m8-grid-header">
        <div className="m8-grid-header__content">
          <div className="m8-doc-guide__heading">
            <h1 id={headingId} tabIndex={-1}>{title}</h1>
            <p>{intro}</p>
          </div>
          <span className="m8-doc-guide__pattern" style={{ maskImage: guideHeroMask(pattern) }} aria-hidden="true" />
        </div>
      </header>
      {children}
    </main>
  )
}

export function GuideBody({ navigation, children }: { navigation: ReactNode; children: ReactNode }) {
  return (
    <div className="m8-grid-body">
      {navigation}
      <div className="m8-grid-content">{children}</div>
    </div>
  )
}

export function GuideNavigation({ label, children, actions }: { label: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <nav className="m8-grid-toc" aria-label={label}>
      <h2>On this page</h2>
      <div className="m8-grid-toc__links">{children}</div>
      {actions}
    </nav>
  )
}

export function GuideAnchor({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return <a className={className} href={`#${id}`} onClick={focusGuideSection}>{children}</a>
}

function focusGuideSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const id = event.currentTarget.hash.slice(1)
  const section = event.currentTarget.ownerDocument.getElementById(id)
  if (!section) return
  event.preventDefault()
  section.scrollIntoView({ block: 'start', behavior: 'instant' })
  const heading = section.matches('h2') ? section : section.querySelector<HTMLElement>('h2[tabindex]')
  heading?.focus({ preventScroll: true })
}

export function GuideBackToTop() {
  return (
    <button type="button" className="m8-grid-back-top" aria-label="Back to top" title="Back to top" onClick={event => {
      const heading = event.currentTarget.closest('.m8-doc-guide')?.querySelector<HTMLElement>('h1')
      heading?.closest('header')?.scrollIntoView({ block: 'start', behavior: 'instant' })
      heading?.focus({ preventScroll: true })
    }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  )
}

interface DocSectionProps {
  id: string
  title: string
  children: ReactNode
  action?: ReactNode
}

export function DocSection({ id, title, children, action }: DocSectionProps) {
  return (
    <section className="m8-grid-section" aria-labelledby={id}>
      <div className={action ? 'm8-grid-section__heading m8-doc-section__heading--with-action' : 'm8-grid-section__heading'}>
        <h2 id={id} tabIndex={-1}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function GuideArticle({ title, children, ...props }: GuidePageProps & { title: string }) {
  const sections = Children.toArray(children).filter(
    (child): child is ReactElement<DocSectionProps> => isValidElement<DocSectionProps>(child) && child.type === DocSection,
  )
  return (
    <GuidePage title={title} {...props}>
      <GuideBody navigation={
        <GuideNavigation label={`${title} sections`}>
          {sections.map(({ props: section }) => <GuideAnchor key={section.id} id={section.id}>{section.title}</GuideAnchor>)}
        </GuideNavigation>
      }>
        {children}
      </GuideBody>
    </GuidePage>
  )
}
