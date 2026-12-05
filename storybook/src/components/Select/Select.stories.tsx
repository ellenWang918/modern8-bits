import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Select } from './Select'

const meta = {
  title: 'Component/Select',
  component: Select,
  args: { label: 'Project type', hint: 'Choose the option that best describes this project.', name: 'type', defaultValue: '', required: true },
  render: args => (
    <Select {...args}>
      <option value="" disabled>Choose a project type</option>
      <option value="research">Research</option>
      <option value="design">Design</option>
      <option value="delivery">Delivery</option>
    </Select>
  ),
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole<HTMLSelectElement>('combobox', { name: 'Project type' })
    await expect(field.checkValidity()).toBe(false)
    await expect(field).toHaveAccessibleDescription('Choose the option that best describes this project.')
    await userEvent.tab()
    await expect(field).toHaveFocus()
    await expect(getComputedStyle(field).outlineOffset).toBe('-2px')
    await userEvent.selectOptions(field, 'design')
    await expect(field).toHaveValue('design')
    await expect(field.checkValidity()).toBe(true)
  },
}

export const Error: Story = { args: { error: 'Choose a project type.' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'research', hint: 'Project type is locked after approval.' } }
