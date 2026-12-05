import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from './Radio'
import '../../docs/try-it-layout.css'
const meta = { title: 'Component/Radio', component: Radio, args: { label: 'Food', name: 'category', value: 'food' } } satisfies Meta<typeof Radio>
export default meta
type Story = StoryObj<typeof meta>
export const Unselected: Story = {}
export const Selected: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
export const Error: Story = { args: { error: 'Choose a category.' } }
export const ProjectVisibility: Story = {
  render: ({ disabled }) => (
    <fieldset className="m8-try-it-choices">
      <legend>Visibility</legend>
      <Radio label="Project team" name="visibility" value="team" defaultChecked />
      <Radio label="Everyone in the workspace" name="visibility" value="workspace" disabled={disabled} />
    </fieldset>
  ),
}
