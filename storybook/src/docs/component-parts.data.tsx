import type { ReactNode } from 'react'
import { Badge, Breadcrumb, Button, Card, CarbonIcon, Checkbox, Input, List, ListItem, ProgressBar, Radio, Search, Select, Skeleton, Slider, Tabs, Textarea, Tile, Toggle } from '../components'
import '../components/Dialog/dialog.css'
import '../components/DropdownMenu/dropdown-menu.css'

export interface ComponentPart {
  name: string
  description: string
  selector: string
  side?: 'left' | 'right' | 'top' | 'bottom' | 'bottom-right'
}

interface PartsExample {
  specimen: ReactNode
  parts: ComponentPart[]
  compact?: boolean
}

export const componentParts: Record<
  | 'Button' | 'Input' | 'Textarea' | 'Select' | 'Checkbox' | 'Radio' | 'Badge' | 'Card' | 'Dropdown Menu' | 'Dialog'
  | 'Toggle' | 'Tabs' | 'Breadcrumb' | 'List' | 'Progress Bar' | 'Search' | 'Slider' | 'Tile' | 'Skeleton Loading',
  PartsExample
> = {
  Button: {
    specimen: <Button size="medium" leadingIcon={<CarbonIcon name="add" />}>Add item</Button>,
    compact: true,
    parts: [
      { name: 'Container', selector: '.m8-button', description: 'Sets the hit area and visual emphasis. Use a contained button for the main action in a form or dialog.' },
      { name: 'Label', selector: '.m8-button__label', side: 'top', description: 'Names the action with a short verb or phrase, such as Add item or Save changes.' },
      { name: 'Optional icon', selector: '.m8-button__icon svg', side: 'bottom', description: 'Use a leading Add icon for creation or a trailing arrow for a next step. Give icon-only buttons an accessible name.' },
    ],
  },
  Input: {
    specimen: <Input label="Project name" defaultValue="Website refresh" hint="Use a name your team recognises." />,
    parts: [
      { name: 'Label', selector: '.m8-field__label', description: 'Names the information to enter. Keep it visible while someone types.' },
      { name: 'Field and value', selector: '.m8-field__input', description: 'Holds a single entry. Choose the native input type for values such as an email address or date.' },
      { name: 'Hint or error', selector: '.m8-field__message', description: 'A hint explains the expected format. An error takes its place and explains how to fix the entry.' },
    ],
  },
  Textarea: {
    specimen: <Textarea label="Project notes" rows={3} defaultValue="Confirm scope before Friday." hint="Add decisions or follow-up tasks." />,
    parts: [
      { name: 'Label', selector: '.m8-field__label', description: 'Names the response, such as Project notes or Feedback.' },
      { name: 'Text area', selector: '.m8-field__input', description: 'Provides room for a multiline response. Use the initial row count to match the expected amount of writing.' },
      { name: 'Resize handle', selector: '.m8-field__input', side: 'bottom-right', description: 'Lets someone make more room to review their writing on browsers that show a resize handle.' },
      { name: 'Hint or error', selector: '.m8-field__message', description: 'Use a hint to suggest what to include. Use an error to explain what the response is missing.' },
    ],
  },
  Select: {
    specimen: (
      <Select label="Project type" defaultValue="research" hint="Choose one project type.">
        <option value="" disabled>Choose a project type</option>
        <option value="research">Research</option>
        <option value="design">Design</option>
        <option value="delivery">Delivery</option>
      </Select>
    ),
    parts: [
      { name: 'Label', selector: '.m8-field__label', description: 'Names the decision and stays visible after a choice is made.' },
      { name: 'Field and current value', selector: '.m8-select__control', description: 'Shows the chosen option or a prompt. Use a prompt when someone should make an explicit choice before submitting.' },
      { name: 'Chevron', selector: '.m8-select__icon svg', side: 'right', description: 'Signals that the field opens the device’s native list of options.' },
      { name: 'Hint or error', selector: '.m8-field__message', description: 'Briefly explain how to choose, or tell someone to make a required selection.' },
    ],
  },
  Checkbox: {
    specimen: <Checkbox label="Project updates" description="Send a monthly summary." defaultChecked />,
    compact: true,
    parts: [
      { name: 'Checkbox', selector: '.m8-checkbox__box', description: 'Shows whether the option is checked. Use independent checkboxes when several choices may apply.' },
      { name: 'Option label', selector: '.m8-checkbox__label', side: 'right', description: 'Names what will apply when the box is checked. Clicking the label also toggles the choice.' },
      { name: 'Optional description', selector: '.m8-checkbox__message', side: 'right', description: 'Clarifies what the choice does, such as how often updates will arrive.' },
    ],
  },
  Radio: {
    specimen: (
      <fieldset className="m8-parts-radio">
        <legend>Project visibility</legend>
        <Radio label="Project team" description="People in the project." name="parts-visibility" defaultChecked />
        <Radio label="Workspace" name="parts-visibility" />
      </fieldset>
    ),
    parts: [
      { name: 'Group label', selector: 'legend', description: 'Names the decision the options share, such as who can see a project.' },
      { name: 'Radio indicator', selector: 'input[type="radio"]', description: 'Shows the selected option. Use a shared group name so selecting a new option clears the previous one.' },
      { name: 'Option label', selector: '.m8-radio__label', side: 'right', description: 'Names one choice in the group. Use labels that are easy to compare side by side.' },
      { name: 'Optional description', selector: '.m8-radio__message', side: 'right', description: 'Explains the consequence of a choice when the label alone leaves room for doubt.' },
    ],
  },
  Badge: {
    specimen: <Badge variant="strong"><span>Draft</span></Badge>,
    compact: true,
    parts: [
      { name: 'Label', selector: '.m8-badge > span', side: 'top', description: 'Identify a status or category in a few words people can scan, such as Draft or Archived.' },
      { name: 'Container', selector: '.m8-badge', side: 'right', description: 'Use neutral styling for everyday labels and strong styling for a status that needs more emphasis.' },
    ],
  },
  Card: {
    specimen: (
      <Card eyebrow="Design project" title="Website refresh" footer={<Badge>Draft</Badge>}>
        Review the site navigation before the next team meeting.
      </Card>
    ),
    parts: [
      { name: 'Optional eyebrow', selector: '.m8-card__eyebrow', description: 'Adds context above the title, such as the type of project.' },
      { name: 'Title', selector: '.m8-card__title', description: 'Names the item so people can tell it apart from nearby cards.' },
      { name: 'Body', selector: '.m8-card__body', description: 'Holds the main content, such as a short summary, description, or related information.' },
      { name: 'Optional footer', selector: '.m8-card__footer', description: 'Use for a related status or an action that applies to the whole card.' },
    ],
  },
  'Dropdown Menu': {
    specimen: (
      <div className="m8-parts-menu">
        <Button className="m8-dropdown__trigger" size="medium" variant="ghost" aria-expanded="true" trailingIcon={<CarbonIcon name="chevronDown" />}>More actions</Button>
        <div className="m8-dropdown__surface m8-dropdown__menu">
          <button type="button" className="m8-dropdown__item">Rename</button>
          <button type="button" className="m8-dropdown__item">Duplicate</button>
          <button type="button" className="m8-dropdown__item">Archive</button>
        </div>
      </div>
    ),
    parts: [
      { name: 'Trigger', selector: '.m8-button', description: 'Opens the menu. Use a descriptive label, such as More actions, that fits the context.' },
      { name: 'Menu surface', selector: '.m8-dropdown__menu', side: 'right', description: 'Groups secondary commands that apply to the same item, such as one project.' },
      { name: 'Menu item', selector: '.m8-dropdown__item', description: 'Runs one command. Start with a clear verb, such as Rename or Duplicate.' },
    ],
  },
  Dialog: {
    specimen: (
      <div className="m8-dialog">
        <div className="m8-dialog__content">
          <header>
            <h2>Archive project?</h2>
            <p>Your team can restore it from the archive.</p>
          </header>
          <div className="m8-parts-dialog-body">Website refresh</div>
          <footer className="m8-dialog__footer">
            <Button size="large" variant="outline">Cancel</Button>
            <Button size="large">Archive</Button>
          </footer>
        </div>
      </div>
    ),
    parts: [
      { name: 'Title', selector: '.m8-dialog__content h2', description: 'Names the decision or task. Use a specific title such as Archive project?' },
      { name: 'Optional description', selector: '.m8-dialog__content header p', side: 'right', description: 'Explains what happens next, especially when a decision affects other people or their work.' },
      { name: 'Optional content', selector: '.m8-parts-dialog-body', description: 'Add details or a short field when someone needs more information before deciding.' },
      { name: 'Action footer', selector: '.m8-dialog__footer', side: 'right', description: 'Place Cancel before confirmation in the tab order. Label the confirming action with what it will do.' },
    ],
  },
  Toggle: {
    specimen: <Toggle label="Email notifications" description="Send updates when a project changes." defaultChecked />,
    parts: [
      { name: 'Setting label', selector: '.m8-toggle__name', description: 'Names the setting and stays the same in both states.' },
      { name: 'State and switch', selector: '.m8-toggle__control', side: 'right', description: 'The thumb position and On or Off text show the current state.' },
      { name: 'Optional description', selector: '.m8-toggle__description', description: 'Explains the effect when someone changes the setting.' },
    ],
  },
  Tabs: {
    specimen: <Tabs label="Project views" items={[
      { id: 'summary', label: 'Summary', content: 'Website refresh is in design.' },
      { id: 'files', label: 'Files', content: 'Project brief.' },
      { id: 'notes', label: 'Notes', content: 'Planning notes.' },
    ]} />,
    parts: [
      { name: 'Tab list', selector: '.m8-tabs__list', side: 'right', description: 'Groups the views in a single, named navigation control.' },
      { name: 'Active tab', selector: '[aria-selected=true]', side: 'bottom', description: 'An underline marks the view whose panel is visible.' },
      { name: 'Panel', selector: '.m8-tabs__panel:not([hidden])', description: 'Shows the content for the selected view.' },
    ],
  },
  Breadcrumb: {
    specimen: <Breadcrumb items={[{ label: 'Workspace', href: '/workspace' }, { label: 'Projects', href: '/workspace/projects' }]} current="Website refresh" />,
    parts: [
      { name: 'Ancestor links', selector: '.m8-breadcrumb__link', description: 'Go directly to a parent level that can orient someone in the hierarchy.' },
      { name: 'Separator', selector: '.m8-breadcrumb__item:nth-child(2)', description: 'A slash separates each level visually.' },
      { name: 'Current page', selector: '.m8-breadcrumb__current', side: 'bottom', description: 'Read the page name at the end of the path.' },
    ],
  },
  List: {
    specimen: <List variant="rows">
      <ListItem leading={<CarbonIcon name="document" />} description="Scope and milestones" trailing={<Badge>Draft</Badge>}>Project brief</ListItem>
      <ListItem leading={<CarbonIcon name="document" />} description="Notes from project members" trailing={<Badge>Ready</Badge>}>Research notes</ListItem>
    </List>,
    parts: [
      { name: 'Leading artwork', selector: '.m8-list__leading', description: 'Helps identify the type of item in a row.' },
      { name: 'Item and description', selector: '.m8-list__content', side: 'bottom', description: 'Names the item and adds useful context when needed.' },
      { name: 'Trailing content', selector: '.m8-list__trailing', side: 'right', description: 'Holds compact metadata or one labelled action.' },
    ],
  },
  'Progress Bar': {
    specimen: <ProgressBar label="Uploading project brief" value={50} />,
    parts: [
      { name: 'Operation label', selector: '.m8-progress__label', description: 'Names the work that is underway.' },
      { name: 'Track', selector: '.m8-progress__track', side: 'right', description: 'Shows the full width of the work when the total is known.' },
      { name: 'Fill', selector: '.m8-progress__fill', side: 'bottom', description: 'Shows how much is complete. It uses a moving segment when the total is unknown.' },
      { name: 'Value or message', selector: '.m8-progress__value', side: 'top', description: 'Shows the percentage or explains that the operation is still running.' },
    ],
  },
  Search: {
    specimen: <Search label="Search projects" defaultValue="Design" />,
    parts: [
      { name: 'Label', selector: '.m8-field__label', description: 'Names the scope of the search.' },
      { name: 'Search icon', selector: '.m8-search > svg', description: 'Identifies the field at a glance.' },
      { name: 'Query', selector: '.m8-search__input', side: 'bottom', description: 'Contains the keywords someone has entered.' },
      { name: 'Clear button', selector: '.m8-search__clear', side: 'right', description: 'Clears a non-empty query and returns focus to the field.' },
    ],
  },
  Slider: {
    specimen: <Slider label="Playback volume" value={35} step={5} onValueChange={() => {}} formatValue={value => `${value}%`} />,
    parts: [
      { name: 'Label', selector: '.m8-slider__label', description: 'Names what the slider adjusts.' },
      { name: 'Track and thumb', selector: '.m8-slider__input', description: 'Drag or move the square thumb with the keyboard to change the value.' },
      { name: 'Current value', selector: '.m8-slider__value', side: 'right', description: 'Shows the exact value as it changes.' },
      { name: 'Limits', selector: '.m8-slider__limits', side: 'bottom', description: 'Show the low and high endpoint values.' },
    ],
  },
  Tile: {
    specimen: <Tile label="Read project brief" description="Scope, decisions, and next steps." icon={<CarbonIcon name="document" size={20} />} href="/projects/brief" />,
    parts: [
      { name: 'Optional icon', selector: '.m8-tile__icon', description: 'Provides a quick visual cue for the destination.' },
      { name: 'Label and description', selector: '.m8-tile__text', side: 'bottom', description: 'Identify what opens and add a short description when it helps.' },
      { name: 'Action cue', selector: '.m8-tile__arrow', side: 'right', description: 'Marks tiles that open a destination or run a command.' },
    ],
  },
  'Skeleton Loading': {
    specimen: <div style={{ display: 'grid', gap: 'var(--m8-space-2)' }}>
      <Skeleton shape="circle" />
      <Skeleton width="60%" />
      <Skeleton shape="block" />
    </div>,
    parts: [
      { name: 'Circle', selector: '[data-shape=circle]', description: 'Reserves the space of a circular element such as an avatar.' },
      { name: 'Line', selector: '[data-shape=line]', side: 'right', description: 'Approximates the width of a text line.' },
      { name: 'Block', selector: '[data-shape=block]', description: 'Reserves a larger content area such as a thumbnail.' },
    ],
  },
}
