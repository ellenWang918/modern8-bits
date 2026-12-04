import { useId, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { Button } from '../components/Button/Button'
import { CarbonIcon } from '../components/Icon/CarbonIcon'
import { Input } from '../components/Input/Input'
import '../styles/elevation.css'
import './button-groups.css'

function InlineForm() {
  const [savedName, setSavedName] = useState('Website refresh')
  const [name, setName] = useState(savedName)
  const [error, setError] = useState<string>()
  const [status, setStatus] = useState('')

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextName = name.trim()
    if (!nextName) {
      setError('Enter a project name.')
      setStatus('')
      return
    }
    setSavedName(nextName)
    setName(nextName)
    setStatus(`Saved “${nextName}”.`)
  }

  return (
    <form className="m8-button-groups__form" onSubmit={save} noValidate>
      <Input
        label="Project name"
        value={name}
        required
        error={error}
        onChange={event => {
          setName(event.target.value)
          setError(undefined)
          setStatus('')
        }}
      />
      <div className="m8-button-groups__actions m8-button-groups__actions--stack">
        <Button size="medium" type="submit">Save changes</Button>
        <Button size="medium" variant="outline" onClick={() => {
          setName(savedName)
          setError(undefined)
          setStatus('Edits discarded.')
        }}>Cancel</Button>
      </div>
      <div className="m8-button-groups__status" data-error={error ? '' : undefined} role="status">{error || status}</div>
    </form>
  )
}

function DialogFooter() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const [status, setStatus] = useState('')

  function open(event: MouseEvent<HTMLButtonElement>) {
    const modal = dialog.current
    if (!modal) return
    trigger.current = event.currentTarget
    modal.returnValue = ''
    setStatus('')
    modal.showModal()
    modal.querySelector<HTMLButtonElement>('[value="cancel"]')?.focus()
  }

  return (
    <>
      <Button size="medium" variant="outline" aria-haspopup="dialog" onClick={open}>Try delete confirmation</Button>
      <div className="m8-button-groups__status" role="status">{status}</div>
      <dialog
        ref={dialog}
        className="m8-button-groups__dialog"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={event => {
          trigger.current?.focus()
          setStatus(event.currentTarget.returnValue === 'delete' ? 'Example project deleted.' : 'Project kept.')
        }}
      >
        <h3 id={titleId}>Delete project?</h3>
        <p id={descriptionId}>This permanently deletes the example project and its files.</p>
        <form method="dialog" className="m8-button-groups__actions m8-button-groups__actions--end m8-button-groups__actions--stack">
          <Button size="medium" variant="outline" type="submit" value="cancel">Cancel</Button>
          <Button size="medium" type="submit" value="delete">Delete project</Button>
        </form>
      </dialog>
    </>
  )
}

const projects = [
  { name: 'Brand refresh', owner: 'Morgan', active: true },
  { name: 'Website refresh', owner: 'Alex', active: false },
]

function ProjectToolbar() {
  const [filtered, setFiltered] = useState(false)
  const [reversed, setReversed] = useState(false)
  const [showOwners, setShowOwners] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const more = useRef<HTMLDivElement>(null)
  const moreId = useId()
  const list = projects.filter(project => !filtered || project.active)
  if (reversed) list.reverse()

  function closeMore() {
    setExpanded(false)
    more.current?.querySelector('button')?.focus()
  }

  return (
    <>
      <div className="m8-button-groups__actions" role="group" aria-label="Project list actions">
        <Button size="medium" variant="outline" aria-pressed={filtered} onClick={() => setFiltered(!filtered)}>Filter</Button>
        <Button size="medium" variant="outline" aria-pressed={reversed} onClick={() => setReversed(!reversed)}>Sort</Button>
        <Button className="m8-button-groups__extra" size="medium" variant="ghost" aria-pressed={showOwners} onClick={() => setShowOwners(!showOwners)}>Show owners</Button>
        <div
          ref={more}
          className="m8-button-groups__more"
          onKeyDown={event => {
            if (event.key === 'Escape' && expanded) {
              event.stopPropagation()
              closeMore()
            }
          }}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
          }}
        >
          <Button
            size="medium"
            variant="ghost"
            iconOnly
            aria-label="More"
            aria-expanded={expanded}
            aria-controls={moreId}
            leadingIcon={<CarbonIcon name="overflowMenuHorizontal" />}
            onClick={() => setExpanded(!expanded)}
          />
          <div id={moreId} className="m8-button-groups__more-panel" hidden={!expanded}>
            <Button size="medium" variant="ghost" aria-pressed={showOwners} onClick={() => {
              setShowOwners(!showOwners)
              closeMore()
            }}>Show owners</Button>
          </div>
        </div>
      </div>
      <ul className="m8-button-groups__projects" aria-label="Projects">
        {list.map(project => (
          <li key={project.name}>
            <span>{project.name}</span>
            {showOwners && <span>{project.owner}</span>}
          </li>
        ))}
      </ul>
    </>
  )
}

export function ButtonGroupsExample() {
  const [width, setWidth] = useState('wide')

  return (
    <div className="m8-button-groups">
      <label className="m8-button-groups__width">
        Example width
        <select value={width} onChange={event => setWidth(event.target.value)}>
          <option value="wide">Wide</option>
          <option value="narrow">Narrow</option>
        </select>
      </label>
      <div className="m8-button-groups__stage" data-width={width}>
        <article className="m8-button-groups__example">
          <h3>Inline form</h3>
          <p>Below the fields, start with Save changes, then Cancel.</p>
          <InlineForm />
        </article>
        <article className="m8-button-groups__example">
          <h3>Dialog footer</h3>
          <p>Align the footer to the end. Put Cancel before Save changes. For an irreversible action, name the action and focus Cancel first.</p>
          <DialogFooter />
        </article>
        <article className="m8-button-groups__example">
          <h3>Toolbar</h3>
          <p>Keep two or three related actions together. When space is tight, move less-used actions into More at the end.</p>
          <ProjectToolbar />
        </article>
      </div>
    </div>
  )
}
