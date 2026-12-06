import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const summary = canvas.getByRole('tab', { name: 'Summary', selected: true })
    const activity = canvas.getByRole('tab', { name: 'Activity' })
    const files = canvas.getByRole('tab', { name: 'Files' })

    await expect(activity).toBeDisabled()
    await userEvent.click(summary)
    await userEvent.keyboard('{ArrowRight}')
    await expect(files).toHaveFocus()
    await expect(canvas.getByRole('tab', { selected: true })).toBe(files)
    await expect(canvas.getByRole('tabpanel', { name: 'Files' })).toBeVisible()
    await expect(canvas.queryByRole('tabpanel', { name: 'Summary' })).not.toBeInTheDocument()

    await userEvent.keyboard('{ArrowRight}')
    await expect(summary).toHaveFocus()
    await expect(canvas.getByRole('tab', { selected: true })).toBe(summary)

    await userEvent.keyboard('{ArrowLeft}')
    await expect(files).toHaveFocus()
    await expect(canvas.getByRole('tab', { selected: true })).toBe(files)

    await userEvent.keyboard('{ArrowLeft}')
    await expect(summary).toHaveFocus()
    await expect(canvas.getByRole('tab', { selected: true })).toBe(summary)
    await expect(canvas.getByRole('tabpanel', { name: 'Summary' })).toBeVisible()
    await expect(canvas.queryByRole('tabpanel', { name: 'Files' })).not.toBeInTheDocument()
  },
}
