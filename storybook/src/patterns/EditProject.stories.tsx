import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent, userEvent, within } from 'storybook/test'
import { Button } from '../components'
import { EditProject } from './EditProject'

const meta = {
  title: 'Pattern/Edit Project',
  component: EditProject,
  parameters: { layout: 'fullscreen', canvasPadding: 'var(--m8-space-6)' },
} satisfies Meta<typeof EditProject>

export default meta
type Story = StoryObj<typeof meta>

export const Workflow: Story = {}

function ModeReview() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [presentation, setPresentation] = useState<'default' | 'low-fidelity'>('default')
  return (
    <section aria-label="Project preview" data-theme={theme} data-presentation={presentation} style={{ background: 'var(--m8-background-canvas)', color: 'var(--m8-text-primary)', padding: 'var(--m8-space-4)' }}>
      <div className="m8-edit-project" style={{ marginBlockEnd: 'var(--m8-space-6)', display: 'flex', flexWrap: 'wrap' }}>
        <Button variant="outline" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Dark appearance</Button>
        <Button variant="outline" aria-pressed={presentation === 'low-fidelity'} onClick={() => setPresentation(presentation === 'default' ? 'low-fidelity' : 'default')}>Low-fidelity presentation</Button>
      </div>
      <EditProject />
    </section>
  )
}

export const PresentationReview: Story = {
  render: () => <ModeReview />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const name = canvas.getByRole('textbox', { name: 'Project name' })
    const type = canvas.getByRole('combobox', { name: 'Project type' })
    const notes = canvas.getByRole('textbox', { name: 'Project notes' })
    const shared = canvas.getByRole('checkbox', { name: 'Include notes in project updates' })
    const visibility = canvas.getByRole('radio', { name: 'Everyone in the workspace' })
    const trigger = canvas.getByRole('button', { name: 'More actions' })
    const save = canvas.getByRole('button', { name: 'Save changes' })
    const theme = canvas.getByRole('button', { name: 'Dark appearance' })
    const presentation = canvas.getByRole('button', { name: 'Low-fidelity presentation' })
    const region = canvas.getByRole('region', { name: 'Project preview' })

    await userEvent.click(save)
    await expect(type).toHaveAccessibleDescription('Choose a project type.')
    await expect(type).toHaveFocus()
    await userEvent.selectOptions(type, 'design')
    await userEvent.type(notes, 'Confirm scope')
    await userEvent.click(shared)
    await userEvent.click(canvas.getByRole('radio', { name: 'Project team' }))
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.click(trigger)
    await userEvent.click(canvas.getByRole('menuitem', { name: 'Rename' }))
    await expect(name).toHaveFocus()

    for (const control of [theme, presentation, theme, presentation]) {
      await userEvent.click(control)
      await expect(type).toHaveValue('design')
      await expect(notes).toHaveValue('Confirm scope')
      await expect(shared).toBeChecked()
      await expect(visibility).toBeChecked()
      await userEvent.click(trigger)
      await userEvent.click(canvas.getByRole('menuitem', { name: 'Archive' }))
      const dialog = canvas.getByRole('dialog', { name: 'Archive this project?' })
      await expect(within(dialog).getByRole('button', { name: 'Cancel' })).toHaveFocus()
      const dark = region.dataset.theme === 'dark'
      const lowFidelity = region.dataset.presentation === 'low-fidelity'
      await expect(getComputedStyle(dialog).backgroundColor).toBe(dark ? 'rgb(51, 51, 51)' : 'rgb(255, 255, 255)')
      await expect(getComputedStyle(dialog).borderTopLeftRadius).toBe(lowFidelity ? '0px' : '8px')
      await fireEvent(dialog, new Event('cancel', { cancelable: true }))
      await expect(trigger).toHaveFocus()
    }

    await userEvent.click(save)
    await expect(canvas.getByRole('status')).toHaveTextContent('Saved Website refresh.')
    await userEvent.click(trigger)
    await userEvent.click(canvas.getByRole('menuitem', { name: 'Archive' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Archive project' }))
    await expect(type).toBeDisabled()
    await expect(canvas.getByRole('status')).toHaveTextContent('Project archived.')
    await expect(trigger).toHaveFocus()
    await userEvent.click(trigger)
    await userEvent.click(canvas.getByRole('menuitem', { name: 'Restore project' }))
    await expect(type).toBeEnabled()
  },
}
