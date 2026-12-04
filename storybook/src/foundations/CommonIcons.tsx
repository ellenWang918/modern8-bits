import { useState } from 'react'
import { CarbonIcon, type CarbonIconName } from '../components/Icon/CarbonIcon'

const commonIcons = [
  { name: 'add', label: 'Add', use: 'Create or add an item.' },
  { name: 'arrowRight', label: 'Arrow right', use: 'Continue to the next step.' },
  { name: 'close', label: 'Close', use: 'Dismiss a dialog or panel.' },
  { name: 'search', label: 'Search', use: 'Find items by a query.' },
  { name: 'filter', label: 'Filter', use: 'Narrow a list of results.' },
  { name: 'overflowMenuHorizontal', label: 'Overflow menu', use: 'Open more actions.' },
  { name: 'download', label: 'Download', use: 'Save a copy to the device.' },
  { name: 'document', label: 'Document', use: 'Identify a file or report.' },
  { name: 'checkmark', label: 'Checkmark', use: 'Confirm success or completion.' },
] satisfies { name: CarbonIconName; label: string; use: string }[]

export function CommonIcons() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  return (
    <>
      <div className="m8-grid-controls m8-icons-controls">
        <label>Example appearance
          <select value={theme} onChange={event => setTheme(event.target.value === 'dark' ? 'dark' : 'light')}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>
      <ul className="m8-icons-gallery" data-theme={theme} role="list" aria-label="Common Carbon icons">
        {commonIcons.map(({ name, label, use }) => (
          <li key={name}>
            <span className="m8-icons-gallery__sample"><CarbonIcon name={name} size={24} /></span>
            <div><h3>{label}</h3><p>{use}</p></div>
          </li>
        ))}
      </ul>
    </>
  )
}
