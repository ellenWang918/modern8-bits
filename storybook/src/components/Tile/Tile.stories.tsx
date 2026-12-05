import '../../docs/component-demos.css'
import '../../docs/try-it-layout.css'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { CarbonIcon } from '../Icon/CarbonIcon'
import { Tile, type TileProps } from './Tile'

function ProjectBrief({ label, description, icon }: TileProps) {
  const [open, setOpen] = useState(false)
  return (
    <div className="m8-demo-stack">
      <Tile label={open ? 'Hide project brief' : label} description={description} icon={icon} onClick={() => setOpen(!open)} />
      <p className="m8-try-it-status" role="status">{open ? 'Review the navigation and publish the updated brief this week.' : ''}</p>
    </div>
  )
}

const meta = {
  title: 'Component/Tile',
  component: Tile,
  args: { label: 'Read project brief', description: 'Scope, decisions, and next steps.', icon: <CarbonIcon name="document" size={20} /> },
} satisfies Meta<typeof Tile>

export default meta
type Story = StoryObj<typeof meta>

export const OpenBrief: Story = { render: args => <ProjectBrief {...args} /> }
export const LinkTile: Story = { args: { label: 'Card documentation', description: 'See how a Card groups content and actions.', href: './iframe.html?id=component-card--overview&viewMode=docs' } }
export const Static: Story = { args: { label: 'Project brief', description: 'Last updated on Thursday.' } }
