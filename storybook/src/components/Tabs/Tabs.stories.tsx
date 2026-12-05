import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './Tabs'

const meta = {
  title: 'Component/Tabs',
  component: Tabs,
  args: {
    label: 'Project views',
    items: [
      { id: 'summary', label: 'Summary', content: <p>Website refresh is in the design phase.</p> },
      { id: 'activity', label: 'Activity', content: <p>Jordan updated the project brief.</p> },
      { id: 'files', label: 'Files', content: <p>Project brief and design research.</p> },
    ],
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const ProjectViews: Story = {}
export const UnavailableTab: Story = {
  args: { items: meta.args.items.map(item => ({ ...item, disabled: item.id === 'activity' })) },
}
