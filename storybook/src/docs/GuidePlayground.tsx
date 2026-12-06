import { DocsContext, useOf, type Of, type DocsContextProps } from '@storybook/addon-docs/blocks'
import { useContext, useEffect, useState, type ReactNode } from 'react'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { Select } from '../components/Select/Select'
import type { GuideTitle } from './component-guide.data'
import { playgroundVariants, type PlaygroundValue } from './playground-controls'

interface PlaygroundExample {
  of: Of
  label: string
}

interface GuidePlaygroundProps {
  name: GuideTitle
  of: Of
  examples?: readonly PlaygroundExample[]
  frameHeight?: string
}

type Settings = Record<string, PlaygroundValue>

const themes = {
  light: { label: 'Light', appearance: 'light', presentation: 'default' },
  dark: { label: 'Dark', appearance: 'dark', presentation: 'default' },
  'low-fi-light': { label: 'Low-fi light', appearance: 'light', presentation: 'low-fidelity' },
  'low-fi-dark': { label: 'Low-fi dark', appearance: 'dark', presentation: 'low-fidelity' },
} as const

type Theme = keyof typeof themes

function readTheme(globals: { theme?: unknown; presentation?: unknown }): Theme {
  if (globals.presentation === 'low-fidelity') return globals.theme === 'dark' ? 'low-fi-dark' : 'low-fi-light'
  return globals.theme === 'dark' ? 'dark' : 'light'
}

export function GuidePlayground({ name, of, examples, frameHeight }: GuidePlaygroundProps) {
  const docs = useContext(DocsContext)
  const [exampleIndex, setExampleIndex] = useState(0)
  const [edits, setEdits] = useState<Settings>({})
  const [themeOverride, setThemeOverride] = useState<Theme>()
  const example = examples?.[exampleIndex - 1]
  const { story } = useOf(example?.of ?? of, ['story'])
  const context = docs.getStoryContext(story)
  const [defaultTheme, setDefaultTheme] = useState(() => readTheme(context.globals))

  useEffect(() => {
    function syncPreviewModes() {
      setDefaultTheme(readTheme(docs.getStoryContext(story).globals))
    }

    docs.channel.on(GLOBALS_UPDATED, syncPreviewModes)
    syncPreviewModes()
    return () => docs.channel.off(GLOBALS_UPDATED, syncPreviewModes)
  }, [docs, story])

  const selectedTheme = themeOverride ?? defaultTheme
  const { appearance: theme, presentation: fidelity } = themes[selectedTheme]
  const values = { ...story.initialArgs, ...edits }
  const variant = examples ? undefined : playgroundVariants[name]

  return (
    <div className="m8-guide-example m8-playground">
      <div className="m8-playground__selectors" role="group" aria-label="Playground controls">
        <Select label="Theme" value={selectedTheme} onChange={event => {
          const value = event.currentTarget.value
          if (Object.hasOwn(themes, value)) setThemeOverride(value as Theme)
        }}>
          {Object.entries(themes).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        {examples && (
          <Select label="Variant" value={exampleIndex} onChange={event => setExampleIndex(Number(event.currentTarget.value))}>
            <option value={0}>Default</option>
            {examples.map(({ label }, index) => <option key={label} value={index + 1}>{label}</option>)}
          </Select>
        )}
        {variant && (
          <Select label="Variant" value={String(values[variant.name] ?? variant.initial ?? variant.options[0][1])}
            onChange={event => {
              const option = variant.options.find(([, value]) => String(value) === event.currentTarget.value)
              if (option) setEdits(previous => ({ ...previous, [variant.name]: option[1] }))
            }}>
            {variant.options.map(([label, value]) => <option key={label} value={String(value)}>{label}</option>)}
          </Select>
        )}
      </div>

      <div role="group" aria-label="Live preview">
        {frameHeight ? (
          <iframe title={story.name} src={framedSource(story.id, theme, fidelity, edits)} style={{ height: frameHeight }} />
        ) : (
          <div className="m8-story-canvas" data-theme={theme} data-presentation={fidelity}>
            <PlaygroundStory key={story.id} render={story.originalStoryFn} args={values}
              context={{ ...context, globals: { ...context.globals, theme, presentation: fidelity } }} />
          </div>
        )}
      </div>
    </div>
  )
}

type StoryRender = ReturnType<DocsContextProps['storyById']>['originalStoryFn']

function PlaygroundStory({ render, args, context }: {
  render: StoryRender
  args: Record<string, unknown>
  context: ReturnType<DocsContextProps['getStoryContext']>
}) {
  // Render the authored example without playing its test or sharing its args with the manager.
  return render(args, { ...context, args } as Parameters<StoryRender>[1]) as ReactNode
}

function framedSource(id: string, appearance: 'light' | 'dark', presentation: 'default' | 'low-fidelity', edits: Settings) {
  const query = new URLSearchParams({ id, viewMode: 'story', globals: `theme:${appearance};presentation:${presentation}` })
  const flags = Object.entries(edits).filter(([, value]) => typeof value === 'boolean')
  if (flags.length) query.set('args', flags.map(([name, value]) => `${name}:!${value}`).join(';'))
  return `./iframe.html?${query}`
}
