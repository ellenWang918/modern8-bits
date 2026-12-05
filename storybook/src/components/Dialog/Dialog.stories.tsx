import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent, fn, userEvent, within } from 'storybook/test'
import { Button } from '../Button/Button'
import { Dialog, type DialogProps } from './Dialog'
import '../../docs/try-it-layout.css'

function Confirmation({ title, description, open: initialOpen, onOpenChange }: DialogProps) {
  const [open, setOpen] = useState(initialOpen)
  const [archived, setArchived] = useState(false)

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen)
    onOpenChange(nextOpen)
  }

  return (
    <div className="m8-try-it-dialog">
      <Button className="m8-try-it-dialog-action" variant="outline" size="medium" onClick={() => changeOpen(true)}>Archive project</Button>
      <Dialog
        open={open}
        onOpenChange={changeOpen}
        title={title}
        description={description}
        footer={<>
          <Button className="m8-try-it-dialog-action" size="medium" variant="outline" onClick={() => changeOpen(false)}>Cancel</Button>
          <Button className="m8-try-it-dialog-action" size="medium" onClick={() => { setArchived(true); changeOpen(false) }}>Archive project</Button>
        </>}
      />
      <p className="m8-try-it-status" role="status">{archived ? 'Project archived.' : ''}</p>
    </div>
  )
}

const meta = {
  title: 'Component/Dialog',
  component: Dialog,
  args: { open: false, onOpenChange: fn(), title: 'Archive this project?', description: 'It will leave the active list. Your team can still find it in the archive.' },
  argTypes: { open: { control: false }, onOpenChange: { control: false } },
  render: args => <Confirmation {...args} />,
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const ConfirmArchive: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Archive project' })
    await userEvent.click(trigger)
    const modal = canvas.getByRole('dialog', { name: 'Archive this project?' })
    const dialog = within(modal)
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    // The browser sends cancel on Escape. Synthetic key events cannot invoke that default.
    await fireEvent(modal, new Event('cancel', { cancelable: true }))
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()
    await userEvent.click(trigger)
    await userEvent.click(dialog.getByRole('button', { name: 'Archive project' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Project archived.')
    await expect(trigger).toHaveFocus()
  },
}
