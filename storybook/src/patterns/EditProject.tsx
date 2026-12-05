import { useId, useRef, useState, type FormEvent } from 'react'
import { Badge, Button, Card, Checkbox, Dialog, DropdownMenu, Input, Radio, Select, Textarea } from '../components'
import './edit-project.css'

const initialProject = {
  name: 'Website refresh',
  type: '',
  notes: '',
  visibility: 'team',
  shareNotes: false,
}

export function EditProject() {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [project, setProject] = useState(initialProject)
  const [saved, setSaved] = useState(initialProject)
  const [attempted, setAttempted] = useState(false)
  const [confirmArchive, setConfirmArchive] = useState(false)
  const [archived, setArchived] = useState(false)
  const [message, setMessage] = useState('')
  const nameError = attempted && !project.name.trim() ? 'Enter a project name.' : undefined
  const typeError = attempted && !project.type ? 'Choose a project type.' : undefined

  function field(name: string) {
    return formRef.current?.elements.namedItem(name)
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
    const control = !project.name.trim() ? field('projectName') : !project.type ? field('projectType') : null
    if (control instanceof HTMLElement) {
      setMessage('')
      control.focus()
      return
    }

    const cleaned = { ...project, name: project.name.trim() }
    setSaved(cleaned)
    setProject(cleaned)
    setAttempted(false)
    setMessage(`Saved ${cleaned.name}.`)
  }

  function reset() {
    setProject(saved)
    setAttempted(false)
    setMessage('Unsaved changes cleared.')
  }

  return (
    <div className="m8-edit-project">
      <Card title={saved.name} footer={<Badge variant={archived ? 'neutral' : 'strong'}>{archived ? 'Archived' : 'Active'}</Badge>}>
        <p>Manage how your team finds and shares this project.</p>
        <DropdownMenu label="More actions" items={archived
          ? [{ id: 'restore', label: 'Restore project', onSelect: () => { setArchived(false); setMessage('Project restored.') } }]
          : [
            { id: 'rename', label: 'Rename', onSelect: () => {
              const name = field('projectName')
              if (name instanceof HTMLInputElement) {
                name.focus()
                name.select()
              }
            } },
            { id: 'reset', label: 'Reset changes', onSelect: reset },
            { id: 'archive', label: 'Archive', onSelect: () => setConfirmArchive(true) },
          ]} />
      </Card>
      <form ref={formRef} aria-label="Edit project" noValidate onSubmit={save}>
        <fieldset disabled={archived}>
          <legend>Project details</legend>
          <div className="m8-edit-project__fields">
            <Input label="Project name" name="projectName" required error={nameError} value={project.name} onChange={event => setProject({ ...project, name: event.target.value })} />
            <Select label="Project type" name="projectType" required error={typeError} value={project.type} onChange={event => setProject({ ...project, type: event.target.value })}>
              <option value="" disabled>Choose a project type</option>
              <option value="research">Research</option>
              <option value="design">Design</option>
              <option value="delivery">Delivery</option>
            </Select>
            <Textarea label="Project notes" name="projectNotes" hint="Add any context your team will need." value={project.notes} onChange={event => setProject({ ...project, notes: event.target.value })} />
            <fieldset>
              <legend>Visibility</legend>
              <Radio label="Project team" name={`${id}-visibility`} value="team" checked={project.visibility === 'team'} onChange={event => setProject({ ...project, visibility: event.target.value })} />
              <Radio label="Everyone in the workspace" name={`${id}-visibility`} value="workspace" checked={project.visibility === 'workspace'} onChange={event => setProject({ ...project, visibility: event.target.value })} />
            </fieldset>
            <Checkbox label="Include notes in project updates" name="shareNotes" checked={project.shareNotes} onChange={event => setProject({ ...project, shareNotes: event.target.checked })} />
            <div className="m8-edit-project__actions">
              <Button type="submit" size="large">Save changes</Button>
              <Button variant="outline" size="large" onClick={reset}>Reset changes</Button>
            </div>
          </div>
        </fieldset>
      </form>
      <p role="status">{message}</p>
      <Dialog
        open={confirmArchive}
        onOpenChange={setConfirmArchive}
        title="Archive this project?"
        description="Editing will be paused until you restore the project."
        footer={<>
          <Button variant="outline" size="large" onClick={() => setConfirmArchive(false)}>Cancel</Button>
          <Button size="large" onClick={() => {
            setConfirmArchive(false)
            setArchived(true)
            setMessage('Project archived.')
          }}>Archive project</Button>
        </>}
      />
    </div>
  )
}
