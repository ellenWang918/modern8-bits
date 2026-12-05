import { DocsContext, useOf, type Of, type DocsContextProps } from '@storybook/addon-docs/blocks'
import { useContext, useEffect, useId, useState, type ReactNode } from 'react'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { Button } from '../components/Button/Button'
import { Checkbox } from '../components/Checkbox/Checkbox'
import { CarbonIcon } from '../components/Icon/CarbonIcon'
import { Input } from '../components/Input/Input'
import { Select } from '../components/Select/Select'
import type { GuideTitle } from './component-guide.data'
import { playgroundControls, type PlaygroundControl } from './playground-controls'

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

type ControlValue = string | number | boolean
type Settings = Record<string, ControlValue>

const themes = {
  light: { label: 'Light', appearance: 'light', presentation: 'default' },
  dark: { label: 'Dark', appearance: 'dark', presentation: 'default' },
  'low-fi-light': { label: 'Low-fi light', appearance: 'light', presentation: 'low-fidelity' },
  'low-fi-dark': { label: 'Low-fi dark', appearance: 'dark', presentation: 'low-fidelity' },
} as const

type Theme = keyof typeof themes
type SelectControl = Extract<PlaygroundControl, { type: 'select' }>

function readTheme(globals: { theme?: unknown; presentation?: unknown }): Theme {
  if (globals.presentation === 'low-fidelity') return globals.theme === 'dark' ? 'low-fi-dark' : 'low-fi-light'
  return globals.theme === 'dark' ? 'dark' : 'light'
}

function getVariant(controls: readonly PlaygroundControl[]): SelectControl | undefined {
  const primary = controls.find(control => control.type === 'select' || control.name === 'iconOnly' || control.name === 'disabled')
  if (!primary) return
  if (primary.type === 'select') return { ...primary, label: 'Variant' }

  return {
    name: primary.name,
    label: 'Variant',
    type: 'select',
    options: primary.name === 'iconOnly' ? [['Text trigger', false], ['Icon only', true]] : [['Default', false], ['Disabled', true]],
  }
}

export function GuidePlayground({ name, of, examples, frameHeight }: GuidePlaygroundProps) {
  const docs = useContext(DocsContext)
  const optionsId = useId()
  const [optionsOpen, setOptionsOpen] = useState(false)
  const [exampleIndex, setExampleIndex] = useState(0)
  const [edits, setEdits] = useState<Settings>({})
  const [themeOverride, setThemeOverride] = useState<Theme>()
  const [resetCount, setResetCount] = useState(0)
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
  const controls = playgroundControls[name] ?? []
  const variant = examples ? undefined : getVariant(controls)

  function setControl(name: string, value: ControlValue) {
    setEdits(previous => ({ ...previous, [name]: value }))
  }

  function reset() {
    setExampleIndex(0)
    setEdits({})
    setThemeOverride(undefined)
    setResetCount(count => count + 1)
  }

  return (
    <div className="m8-guide-example m8-playground">
      <div role="group" aria-label="Playground controls">
        <div className="m8-playground__toolbar">
          <div className="m8-playground__selectors">
            <Select label="Theme" value={selectedTheme} onChange={event => {
              const value = event.currentTarget.value
              if (Object.hasOwn(themes, value)) setThemeOverride(value as Theme)
            }}>
              {Object.entries(themes).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
            </Select>
            {examples && (
              <Select label="Variant" value={exampleIndex} onChange={event => {
                setExampleIndex(Number(event.currentTarget.value))
                setEdits({})
              }}>
                <option value={0}>Default</option>
                {examples.map(({ label }, index) => <option key={label} value={index + 1}>{label}</option>)}
              </Select>
            )}
            {variant && <PlaygroundField control={variant} value={values[variant.name]}
              onChange={value => setControl(variant.name, value)} />}
          </div>
          <Button className="m8-playground__options-trigger" variant="ghost" size="medium" iconOnly
            leadingIcon={<CarbonIcon name="overflowMenuHorizontal" />} aria-label="Playground options"
            title="Playground options" aria-expanded={optionsOpen} aria-controls={optionsId} onClick={() => setOptionsOpen(!optionsOpen)} />
        </div>
        <div className="m8-playground__settings" id={optionsId} hidden={!optionsOpen}>
          {controls.some(control => control.name !== variant?.name) && (
            <div className="m8-playground__controls">
              {controls.filter(control => control.name !== variant?.name).map(control => (
                <PlaygroundField key={control.name} control={control} value={values[control.name]}
                  onChange={value => setControl(control.name, value)} />
              ))}
            </div>
          )}
          <Button className="m8-playground__reset" variant="ghost" size="medium" aria-label="Reset playground" onClick={reset}>Reset</Button>
        </div>
      </div>

      <div role="group" aria-label="Live preview">
        {frameHeight ? (
          <iframe key={resetCount} title={story.name} src={framedSource(story.id, theme, fidelity, edits)} style={{ height: frameHeight }} />
        ) : (
          <div className="m8-story-canvas" data-theme={theme} data-presentation={fidelity}>
            <PlaygroundStory key={`${story.id}-${resetCount}`} render={story.originalStoryFn} args={values}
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

function PlaygroundField({ control, value, onChange }: {
  control: PlaygroundControl
  value: unknown
  onChange(value: ControlValue): void
}) {
  if (control.type === 'boolean') {
    return <Checkbox label={control.label} checked={value === true} onChange={event => onChange(event.currentTarget.checked)} />
  }
  if (control.type === 'text') {
    return <Input label={control.label} value={typeof value === 'string' ? value : ''} onChange={event => onChange(event.currentTarget.value)} />
  }
  const current = value ?? control.initial ?? control.options[0][1]
  return (
    <Select label={control.label} value={String(current)} onChange={event => {
      const option = control.options.find(([, value]) => String(value) === event.currentTarget.value)
      if (option) onChange(option[1])
    }}>
      {control.options.map(([label, option]) => <option key={label} value={String(option)}>{label}</option>)}
    </Select>
  )
}

function framedSource(id: string, appearance: 'light' | 'dark', presentation: 'default' | 'low-fidelity', edits: Settings) {
  const query = new URLSearchParams({ id, viewMode: 'story', globals: `theme:${appearance};presentation:${presentation}` })
  const flags = Object.entries(edits).filter(([, value]) => typeof value === 'boolean')
  if (flags.length) query.set('args', flags.map(([name, value]) => `${name}:!${value}`).join(';'))
  return `./iframe.html?${query}`
}
