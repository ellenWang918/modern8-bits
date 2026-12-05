import { useId, useState, type FormEvent } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button } from '../Button/Button'
import { Input } from '../Input/Input'
import { Modal, type ModalProps } from './Modal'
import '../../docs/try-it-layout.css'

function RenameProject({ title, description, onOpenChange, open: initialOpen }: ModalProps) {
  const id = useId()
  const [open, setOpen] = useState(initialOpen)
  const [name, setName] = useState('Website refresh')
  const [message, setMessage] = useState('')

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen)
    onOpenChange(nextOpen)
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = String(new FormData(event.currentTarget).get('projectName') ?? '').trim()
    if (!value) {
      const field = event.currentTarget.elements.namedItem('projectName')
      if (field instanceof HTMLInputElement) {
        field.setCustomValidity('Enter a project name.')
        field.reportValidity()
      }
      return
    }
    setName(value)
    setMessage(`Project renamed to ${value}.`)
    changeOpen(false)
  }

  return (
    <div className="m8-try-it-dialog">
      <Button className="m8-try-it-dialog-action" variant="outline" size="medium" onClick={() => changeOpen(true)}>Rename project</Button>
      <Modal open={open} onOpenChange={changeOpen} title={title} description={description} footer={<>
        <Button className="m8-try-it-dialog-action" variant="outline" size="medium" onClick={() => changeOpen(false)}>Cancel</Button>
        <Button className="m8-try-it-dialog-action" type="submit" size="medium" form={id}>Save name</Button>
      </>}>
        {open && <form id={id} onSubmit={save}>
          <Input label="Project name" name="projectName" defaultValue={name} required
            onChange={event => event.currentTarget.setCustomValidity('')} />
        </form>}
      </Modal>
      <p className="m8-try-it-status" role="status">{message}</p>
    </div>
  )
}

const meta = {
  title: 'Component/Modal',
  component: Modal,
  args: { title: 'Rename project', description: 'Your team will see the new name in the project list.', open: false, onOpenChange: fn() },
  argTypes: { open: { control: false }, onOpenChange: { control: false } },
  render: args => <RenameProject {...args} />,
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const EditProjectName: Story = {}
