export const implementationExamples = {
  Badge: `import { Badge } from './components'

export function ProjectStatus({ isActive }: { isActive: boolean }) {
  return (
    <Badge variant={isActive ? 'strong' : 'neutral'}>
      {isActive ? 'Active' : 'Draft'}
    </Badge>
  )
}`,

  Button: `import { Button } from './components'

export function SaveButton({ isSaving }: { isSaving: boolean }) {
  return (
    <Button
      type="submit"
      size="medium"
      loading={isSaving}
      loadingLabel="Saving…"
    >
      Save changes
    </Button>
  )
}`,

  Card: `import { Badge, Card } from './components'

export function ProjectSummary() {
  return (
    <Card title="Website refresh" footer={<Badge>Draft</Badge>}>
      Review the navigation before the next team meeting.
    </Card>
  )
}`,

  Checkbox: `import { Checkbox } from './components'

export function UpdatePreferences() {
  return (
    <fieldset>
      <legend>What to include in project updates</legend>
      <Checkbox
        label="Project notes"
        name="updates"
        value="notes"
        defaultChecked
      />
      <Checkbox label="Milestones" name="updates" value="milestones" />
    </fieldset>
  )
}`,

  Dialog: `import { useState } from 'react'
import { Button, Dialog } from './components'

export function ArchiveConfirmation({ onArchive }: { onArchive: () => void }) {
  const [open, setOpen] = useState(false)

  function confirmArchive() {
    onArchive()
    setOpen(false)
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Archive project</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Archive this project?"
        description="Your team can still find it in the archive."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmArchive}>Archive project</Button>
          </>
        }
      />
    </>
  )
}`,

  DropdownMenu: `import { DropdownMenu } from './components'

interface ProjectActionsProps {
  onRename: () => void
  onArchive: () => void
}

export function ProjectActions({ onRename, onArchive }: ProjectActionsProps) {
  return (
    <DropdownMenu
      label="More actions"
      items={[
        { id: 'rename', label: 'Rename', onSelect: onRename },
        { id: 'archive', label: 'Archive', onSelect: onArchive },
      ]}
    />
  )
}`,

  Input: `import { Input } from './components'

export function ProjectName() {
  return (
    <Input
      label="Project name"
      name="projectName"
      hint="Choose a name your team can recognise."
      required
    />
  )
}`,

  Radio: `import { Radio } from './components'

export function ProjectVisibility() {
  return (
    <fieldset>
      <legend>Visibility</legend>
      <Radio
        label="Project team"
        name="visibility"
        value="team"
        defaultChecked
      />
      <Radio
        label="Everyone in the workspace"
        name="visibility"
        value="workspace"
      />
    </fieldset>
  )
}`,

  Select: `import { Select } from './components'

export function ProjectType() {
  return (
    <Select label="Project type" name="type" defaultValue="" required>
      <option value="" disabled>Choose a project type</option>
      <option value="research">Research</option>
      <option value="design">Design</option>
      <option value="delivery">Delivery</option>
    </Select>
  )
}`,

  Textarea: `import { Textarea } from './components'

export function ProjectNotes() {
  return (
    <Textarea
      label="Project notes"
      name="notes"
      rows={4}
      hint="Share decisions and useful links with your team."
    />
  )
}`,

  Toggle: `import { Toggle } from './components'

export function EmailNotifications() {
  return (
    <Toggle
      label="Email notifications"
      description="Send email when projects change."
      name="emailNotifications"
      defaultChecked
    />
  )
}`,

  Tabs: `import { Tabs } from './components'

export function ProjectViews() {
  return (
    <Tabs
      label="Project views"
      defaultValue="summary"
      items={[
        { id: 'summary', label: 'Summary', content: <p>In design.</p> },
        { id: 'activity', label: 'Activity', content: <p>Brief updated.</p> },
      ]}
    />
  )
}`,

  Breadcrumb: `import { Breadcrumb } from './components'

export function ProjectPath() {
  return (
    <Breadcrumb
      items={[
        { label: 'Workspace', href: '/workspace' },
        { label: 'Projects', href: '/workspace/projects' },
      ]}
      current="Website refresh"
    />
  )
}`,

  List: `import { Badge, List, ListItem } from './components'

export function ProjectFiles() {
  return (
    <List variant="rows">
      <ListItem description="Scope and milestones" trailing={<Badge>Draft</Badge>}>
        Project brief
      </ListItem>
      <ListItem description="Notes from project interviews">
        Research notes
      </ListItem>
    </List>
  )
}`,

  Modal: `import { useState } from 'react'
import { Button, Modal } from './components'

export function ProjectBrief() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Read project brief</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Project brief"
        footer={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        <p>Review the navigation and publish the updated brief this week.</p>
      </Modal>
    </>
  )
}`,

  ProgressBar: `import { ProgressBar } from './components'

export function ProjectUpload({ percent }: { percent?: number }) {
  return <ProgressBar label="Uploading project brief" value={percent} />
}`,

  Search: `import { useState } from 'react'
import { Search } from './components'

interface Project {
  id: string
  name: string
}

export function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState('')
  const matches = projects.filter(project =>
    project.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <>
      <Search label="Search projects" value={query} onValueChange={setQuery} />
      <p role="status">
        {matches.length === 0 ? 'No projects found.' : \`\${matches.length} results\`}
      </p>
      <ul>{matches.map(project => <li key={project.id}>{project.name}</li>)}</ul>
    </>
  )
}`,

  Slider: `import { useState } from 'react'
import { Slider } from './components'

export function PlaybackVolume() {
  const [volume, setVolume] = useState(35)

  return (
    <Slider
      label="Playback volume"
      value={volume}
      onValueChange={setVolume}
      step={5}
      formatValue={value => \`\${value}%\`}
    />
  )
}`,

  Tile: `import { CarbonIcon, Tile } from './components'

export function BriefLink() {
  return (
    <Tile
      href="/projects/website-refresh/brief"
      label="Read project brief"
      description="Scope, decisions, and next steps."
      icon={<CarbonIcon name="document" />}
    />
  )
}`,

  Skeleton: `import { Skeleton } from './components'

export function ProjectSummary({ summary }: { summary?: string }) {
  const isLoading = summary === undefined

  return (
    <>
      <p role="status">{isLoading ? 'Loading project summary.' : 'Project summary loaded.'}</p>
      <div aria-busy={isLoading}>
        {isLoading ? <Skeleton width="80%" /> : <p>{summary}</p>}
      </div>
    </>
  )
}`,
}
