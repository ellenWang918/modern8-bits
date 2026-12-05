import { useEffect, useState, type FormEvent } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test'
import { Card } from '../Card/Card'
import { Input } from '../Input/Input'
import { CarbonIcon } from '../Icon/CarbonIcon'
import { Button, type ButtonProps } from './Button'
import { ButtonGroupsExample } from '../../docs/ButtonGroupsExample'
import '../../docs/button-overview.css'
import '../../docs/try-it-layout.css'

const meta = {
  title: 'Component/Button',
  component: Button,
  args: { children: 'Button label', variant: 'contained', size: 'small' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['contained', 'outline', 'ghost', 'pixel'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
    iconOnly: { control: false },
    type: { control: false },
  },
  parameters: {
    docs: { description: { component: 'Use button emphasis to show which action matters most. Keep pixel geometry as a restrained accent.' } },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

function ProjectDetailsExample({ variant, size }: Pick<ButtonProps, 'variant' | 'size'>) {
  const [savedName, setSavedName] = useState('Website refresh')
  const [name, setName] = useState(savedName)
  const [attempted, setAttempted] = useState(false)
  const [pendingName, setPendingName] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const loading = pendingName !== null
  const error = attempted && !name.trim() ? 'Enter a project name.' : undefined

  useEffect(() => {
    if (pendingName === null) return
    const timer = window.setTimeout(() => {
      setSavedName(pendingName)
      setName(pendingName)
      setPendingName(null)
      setStatus(`Saved “${pendingName}”.`)
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [pendingName])

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    setAttempted(true)
    const projectName = name.trim()
    if (!projectName) {
      setStatus('')
      return
    }
    setPendingName(projectName)
    setStatus('Saving project details.')
  }

  function cancel() {
    setName(savedName)
    setAttempted(false)
    setStatus('Edits discarded.')
  }

  return (
    <Card title="Project details" style={{ inlineSize: '100%', maxInlineSize: '32rem' }}>
      <form className="m8-try-it-form" onSubmit={save}>
        <Input label="Project name" value={name} onChange={event => setName(event.target.value)} error={error} readOnly={loading} />
        <div className="m8-try-it-form__actions">
          <Button type="submit" variant={variant} size={size} loading={loading} loadingLabel="Saving…">Save changes</Button>
          <Button variant="outline" size={size} onClick={cancel} disabled={loading}>Cancel</Button>
          <Button variant="ghost" size={size} onClick={() => setStatus(`Preview · ${name.trim() || 'Untitled project'}`)} disabled={loading}>Preview</Button>
        </div>
        <div className="m8-try-it-status" role="status">{status}</div>
      </form>
    </Card>
  )
}

export const ActionHierarchy: Story = {
  args: { size: 'medium' },
  render: ({ variant, size }) => <ProjectDetailsExample variant={variant} size={size} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Project name' })
    const save = canvas.getByRole('button', { name: 'Save changes' })
    await userEvent.clear(input)
    await userEvent.click(save)
    await expect(input).toHaveAttribute('aria-invalid', 'true')

    await userEvent.type(input, 'Button review')
    await userEvent.tab()
    await expect(save).toHaveFocus()
    await expect(getComputedStyle(save).outlineOffset).toBe('-3px')
    const idleWidth = save.getBoundingClientRect().width
    await userEvent.keyboard('{Enter}')
    const pending = await canvas.findByRole('button', { name: 'Saving…' })
    await expect(pending).toHaveFocus()
    await expect(pending).toHaveAttribute('aria-busy', 'true')
    await expect(pending).toHaveAttribute('aria-disabled', 'true')
    await expect(pending.getBoundingClientRect().width).toBe(idleWidth)
    await expect(fireEvent.click(pending)).toBe(false)
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Saved “Button review”.'), { timeout: 2500 })
    await expect(save).toHaveFocus()
  },
}

export const ButtonGroups: Story = {
  parameters: { canvasPadding: '0' },
  render: () => <ButtonGroupsExample />,
}

export const Contained: Story = { args: { children: 'Save changes', variant: 'contained', size: 'medium' } }
export const Outline: Story = { args: { children: 'Cancel', variant: 'outline', size: 'medium' } }
export const Ghost: Story = { args: { children: 'Preview', variant: 'ghost', size: 'medium' } }
export const Pixel: Story = { args: { children: 'Start a project', variant: 'pixel', size: 'medium' } }

const sizeExamples = [
  { size: 'small', name: 'Small', height: 32, use: 'Dense rows and toolbars.' },
  { size: 'medium', name: 'Medium', height: 40, use: 'Everyday actions.' },
  { size: 'large', name: 'Large', height: 48, use: 'Touch-first layouts.' },
] as const

export const Sizes: Story = {
  args: { children: 'Continue' },
  parameters: { canvasPadding: '0' },
  render: (args) => (
    <ul className="m8-button-size-specimens" aria-label="Button sizes">
      {sizeExamples.map(({ size, name, height, use }) => (
        <li key={size} className="m8-button-size-specimen">
          <div className="m8-button-specimen__copy">
            <h3>{name} <span>{height} px</span></h3>
            <p>{use}</p>
          </div>
          <div className="m8-button-specimen__sample"><Button {...args} size={size} /></div>
        </li>
      ))}
    </ul>
  ),
}

export const WithIcons: Story = {
  parameters: { canvasPadding: '0' },
  render: () => (
    <div>
      <div className="m8-button-icon-specimen">
        <div className="m8-button-specimen__copy">
          <h3>Before the label</h3>
          <p>Use a familiar symbol to help identify the action.</p>
        </div>
        <div className="m8-button-specimen__sample">
          <Button size="medium" variant="outline" leadingIcon={<CarbonIcon name="add" />}>Add item</Button>
        </div>
      </div>
      <div className="m8-button-icon-specimen">
        <div className="m8-button-specimen__copy">
          <h3>After the label</h3>
          <p>Use a directional cue where it helps show what comes next.</p>
        </div>
        <div className="m8-button-specimen__sample">
          <Button size="medium" trailingIcon={<CarbonIcon name="arrowRight" />}>Continue</Button>
        </div>
      </div>
    </div>
  ),
}

export const IconOnly: Story = {
  parameters: { canvasPadding: '0' },
  render: () => (
    <div className="m8-button-icon-specimen m8-button-icon-specimen--only">
      <div className="m8-button-specimen__copy">
        <h3>Icon only</h3>
        <p>Use a familiar symbol for a compact action and give it an accessible name, such as Close.</p>
      </div>
      <div className="m8-button-specimen__sample">
        <Button iconOnly aria-label="Add item" leadingIcon={<CarbonIcon name="add" />} size="small" />
        <Button iconOnly aria-label="Download file" leadingIcon={<CarbonIcon name="download" />} size="medium" variant="outline" />
        <Button iconOnly aria-label="Close" leadingIcon={<CarbonIcon name="close" />} size="large" variant="ghost" />
      </div>
    </div>
  ),
}

export const Loading: Story = { args: { children: 'Save changes', size: 'medium', loading: true, loadingLabel: 'Saving…' } }
export const Disable: Story = { args: { children: 'Unavailable', variant: 'contained', size: 'medium', disabled: true } }
