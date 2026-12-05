import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../Button/Button'
import { DropdownMenu, type DropdownMenuProps } from './DropdownMenu'
import '../../docs/dropdown-menu-example.css'
import '../../docs/try-it-layout.css'

function ProjectActions({ label, disabled, iconOnly }: DropdownMenuProps) {
  const [message, setMessage] = useState('')
  return (
    <div className="m8-dropdown-example">
      <div className="m8-dropdown-example__toolbar">
        <strong>Website refresh</strong>
        <div className="m8-dropdown-example__actions">
          <Button variant="outline" size="medium" onClick={() => setMessage('Project details opened.')}>View details</Button>
          <DropdownMenu label={label} disabled={disabled} iconOnly={iconOnly} items={[
            { id: 'rename', label: 'Rename', onSelect: () => setMessage('Rename requested.') },
            { id: 'duplicate', label: 'Duplicate', onSelect: () => setMessage('Duplicate requested.') },
            { id: 'archive', label: 'Archive', onSelect: () => setMessage('Archive requested.') },
          ]} />
        </div>
      </div>
      <p className="m8-try-it-status" role="status">{message}</p>
    </div>
  )
}

const meta = {
  title: 'Component/Dropdown Menu',
  component: DropdownMenu,
  parameters: { layout: 'fullscreen', canvasPadding: 'var(--m8-layout-gutter)', canvasBackground: 'var(--m8-background-surface)' },
  args: { label: 'More actions', items: [] },
  argTypes: { items: { control: false } },
  render: args => <ProjectActions {...args} />,
} satisfies Meta<typeof DropdownMenu>

export default meta
type Story = StoryObj<typeof meta>

export const ProjectMenu: Story = {}

export const MenuInteractions: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'More actions' })
    const details = canvas.getByRole('button', { name: 'View details' })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    const menu = within(canvas.getByRole('menu', { name: 'More actions' }))
    await expect(menu.getByRole('menuitem', { name: 'Rename' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Duplicate requested.')
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}{End}{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Archive requested.')
    await expect(trigger).toHaveFocus()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.keyboard('{ArrowUp}')
    await expect(menu.getByRole('menuitem', { name: 'Archive' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}{Tab}')
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'))
    await userEvent.click(trigger)
    await userEvent.click(details)
    await expect(details).toHaveFocus()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

export const Disabled: Story = { args: { disabled: true } }
