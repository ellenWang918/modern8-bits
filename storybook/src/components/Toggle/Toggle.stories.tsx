import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toggle } from './Toggle'

const meta = {
  title: 'Component/Toggle',
  component: Toggle,
  args: { label: 'Email notifications', description: 'Send an email when a project you follow changes.' },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const NotificationSetting: Story = {}
export const Enabled: Story = { args: { defaultChecked: true } }
export const Unavailable: Story = { args: { disabled: true, description: 'Your workspace administrator manages this setting.' } }
