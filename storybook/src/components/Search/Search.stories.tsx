import '../../docs/component-demos.css'
import '../../docs/try-it-layout.css'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { List, ListItem } from '../List/List'
import { Search, type SearchProps } from './Search'

const projects = ['Website refresh', 'Design library', 'Research archive']

function ProjectSearch({ defaultValue = '', ...props }: SearchProps) {
  const [query, setQuery] = useState(defaultValue)
  const matching = projects.filter(project => project.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="m8-demo-stack">
      <Search {...props} value={query} onValueChange={setQuery} />
      <p className="m8-try-it-status" role="status">{matching.length === 0 ? 'No projects found.' : `${matching.length} ${matching.length === 1 ? 'project' : 'projects'}`}</p>
      {matching.length > 0 && <List variant="rows">{matching.map(project => <ListItem key={project}>{project}</ListItem>)}</List>}
    </div>
  )
}

const meta = {
  title: 'Component/Search',
  component: Search,
  args: { label: 'Search projects', placeholder: 'Enter a project name' },
} satisfies Meta<typeof Search>

export default meta
type Story = StoryObj<typeof meta>

export const SearchProjects: Story = { render: args => <ProjectSearch {...args} /> }
export const Unavailable: Story = { args: { disabled: true, hint: 'Search is unavailable while projects sync.' } }
