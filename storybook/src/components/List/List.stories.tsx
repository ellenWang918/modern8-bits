import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../Badge/Badge'
import { CarbonIcon } from '../Icon/CarbonIcon'
import { List, ListItem } from './List'

const meta = {
  title: 'Component/List',
  component: List,
  args: {
    variant: 'rows',
    children: <>
      <ListItem leading={<CarbonIcon name="document" />} description="Scope and milestones" trailing={<Badge>Draft</Badge>}>Project brief</ListItem>
      <ListItem leading={<CarbonIcon name="document" />} description="Notes from conversations with project members" trailing={<Badge variant="strong">Ready</Badge>}>Research notes</ListItem>
      <ListItem leading={<CarbonIcon name="document" />} description="Review decisions and owners" trailing={<Badge>In review</Badge>}>Decision log</ListItem>
    </>,
  },
} satisfies Meta<typeof List>

export default meta
type Story = StoryObj<typeof meta>

export const ProjectFiles: Story = {}
export const NumberedSteps: Story = { args: {
  variant: 'numbered',
  children: <><ListItem>Review the brief.</ListItem><ListItem>Confirm the project scope.</ListItem><ListItem>Share next steps.</ListItem></>,
} }
export const BulletedChecklist: Story = { args: {
  variant: 'bulleted',
  children: <><ListItem>Project brief</ListItem><ListItem>Design assets</ListItem><ListItem>Research notes</ListItem></>,
} }
