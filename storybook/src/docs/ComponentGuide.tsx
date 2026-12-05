import { Children, isValidElement, useEffect, useMemo, useState, type ReactElement, type ReactNode } from 'react'
import { Tabs } from '../components/Tabs/Tabs'
import { componentGuideData, type GuideTitle } from './component-guide.data'
import { GuideChoices, GuideTable } from './GuideContent'
import '../foundations/grid.css'
import './component-guide.css'

const tabLabels = {
  overview: 'Overview',
  specs: 'Specs & Guidelines',
  development: 'Development',
} as const

type GuideTab = keyof typeof tabLabels

const standardSections = {
  usage: { title: 'When to use it', tab: 'overview' },
  example: { title: 'Playground', tab: 'overview' },
  specifications: { title: 'Specifications', tab: 'specs' },
  parts: { title: 'Parts', tab: 'specs' },
  guidelines: { title: 'Content and layout', tab: 'specs' },
  states: { title: 'States and behaviour', tab: 'specs' },
  implementation: { title: 'For developers', tab: 'development' },
  'ai-usage': { title: 'For AI agents', tab: 'development' },
} satisfies Record<string, { title: string; tab: GuideTab }>

type GuideSectionProps = { children: ReactNode } & (
  | { id: keyof typeof standardSections }
  | { id: string; title: string; tab: GuideTab }
)

function sectionInfo(props: GuideSectionProps) {
  const info = 'title' in props ? props : standardSections[props.id]
  return { id: props.id, title: info.title, tab: info.tab }
}

interface ComponentGuideProps {
  title: GuideTitle
  intro: string
  headingId?: string
  children: ReactNode
}

export function ComponentGuide({ title, intro, headingId = 'component-overview', children }: ComponentGuideProps) {
  const data = componentGuideData[title]
  const sections = useMemo(() => {
    const written = Children.toArray(children).filter(
      (child): child is ReactElement<GuideSectionProps> => isValidElement<GuideSectionProps>(child) && child.type === GuideSection,
    )
    return [
      <GuideSection id="usage" key="usage">
        <GuideChoices name={title} />
      </GuideSection>,
      <GuideSection id="specifications" key="specifications">
        <GuideTable labelledBy="specifications" headings={['Property', 'Value']} rows={data.specs} />
      </GuideSection>,
      ...written,
      <GuideSection id="ai-usage" key="ai-usage">
        {data.ai.map(instruction => <p key={instruction}>{instruction}</p>)}
        <p><a href="./?path=/docs/get-started-ai-usage-guidelines--docs" target="_top">Read the AI usage guidelines</a> for setup, theme selection, and review.</p>
      </GuideSection>,
    ].map(element => ({ ...sectionInfo(element.props), element }))
  }, [children, data, title])

  const anchors = useMemo(() => new Map(sections.map(section => [section.id, section.tab])), [sections])
  const [navigation, setNavigation] = useState<{ tab: GuideTab; anchor?: string }>({ tab: 'overview' })

  useEffect(() => {
    const manager = getManagerWindow()

    function followHash(hash: string) {
      const anchor = hash.slice(1)
      if (!anchor) return
      if (anchor === headingId) {
        setNavigation(previous => ({ ...previous, anchor }))
        return
      }
      const tab = anchors.get(anchor) ?? parseGuideTab(anchor)
      if (tab) setNavigation({ tab, anchor })
    }

    function onLocalHash() { followHash(window.location.hash) }
    function onManagerHash() { followHash(manager?.location.hash ?? '') }

    followHash(window.location.hash || manager?.location.hash || '')
    window.addEventListener('hashchange', onLocalHash)
    manager?.addEventListener('hashchange', onManagerHash)
    return () => {
      window.removeEventListener('hashchange', onLocalHash)
      manager?.removeEventListener('hashchange', onManagerHash)
    }
  }, [anchors, headingId])

  useEffect(() => {
    const anchor = navigation.anchor
    if (!anchor) return
    const request = requestAnimationFrame(() => {
      const target = document.getElementById(anchor) ?? document.getElementById('component-guide-tabs')
      target?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(request)
  }, [navigation])

  const items = (Object.keys(tabLabels) as GuideTab[]).map(tab => {
    const visibleSections = sections.filter(section => section.tab === tab)
    return {
      id: tab,
      label: tabLabels[tab],
      content: (
        <div className="m8-grid-body">
          <nav className="m8-grid-toc" aria-label={`${title} ${tabLabels[tab]} sections`}>
            <h2>On this page</h2>
            <div className="m8-grid-toc__links">
              {visibleSections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
            </div>
            <a className="m8-grid-back-top" href={`#${headingId}`} aria-label="Back to top"><span aria-hidden="true">↑</span></a>
          </nav>
          <div className="m8-grid-content">{visibleSections.map(section => section.element)}</div>
        </div>
      ),
    }
  })

  return (
    <main className="m8-grid-guide m8-component-guide sb-unstyled">
      <header className="m8-grid-header">
        <div className="m8-grid-header__content">
          <h1 id={headingId} tabIndex={-1}>{title}</h1>
          <p>{intro}</p>
        </div>
      </header>
      <div className="m8-guide-tabs" id="component-guide-tabs">
        <Tabs label={`${title} documentation`} items={items} value={navigation.tab}
          onValueChange={value => {
            const tab = parseGuideTab(value)
            if (tab) setNavigation({ tab })
          }} />
      </div>
    </main>
  )
}

function parseGuideTab(value: string): GuideTab | undefined {
  return Object.hasOwn(tabLabels, value) ? value as GuideTab : undefined
}

function getManagerWindow() {
  if (window.parent === window) return
  try {
    const path = new URLSearchParams(window.parent.location.search).get('path')
    if (path?.startsWith('/docs/component-')) return window.parent
  } catch {
    // Embedded docs can still use their own anchors without access to the parent window.
  }
}

export function GuideSection(props: GuideSectionProps) {
  const { id, title } = sectionInfo(props)
  return (
    <section className="m8-grid-section" aria-labelledby={id}>
      <div className="m8-grid-section__heading">
        <h2 id={id} tabIndex={-1}>{title}</h2>
      </div>
      {props.children}
    </section>
  )
}

export function GuideExample({ children }: { children: ReactNode }) {
  return <div className="m8-guide-example">{children}</div>
}

