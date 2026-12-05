import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Textarea } from './Textarea'

const meta = {
  title: 'Component/Textarea',
  component: Textarea,
  args: { label: 'Project notes', hint: 'Share decisions and useful links with your team.', name: 'notes' },
  parameters: { layout: 'fullscreen', canvasPadding: 'var(--m8-space-6)' },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Project notes' })
    await expect(field).toHaveAccessibleDescription('Share decisions and useful links with your team.')
    await userEvent.type(field, 'Confirm the scope.{Enter}Send the notes.')
    await expect(field).toHaveValue('Confirm the scope.\nSend the notes.')
  },
}

export const Error: Story = { args: { error: 'Enter a reason for this change.', required: true } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Scope agreed at the kickoff.', hint: 'Notes are locked for archived projects.' } }
