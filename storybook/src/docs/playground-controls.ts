import type { GuideTitle } from './component-guide.data'

type PlaygroundValue = string | number | boolean

export type PlaygroundControl =
  | { name: string; label: string; type: 'text' }
  | { name: string; label: string; type: 'boolean' }
  | { name: string; label: string; type: 'select'; initial?: PlaygroundValue; options: readonly (readonly [string, PlaygroundValue])[] }

export const playgroundControls: Partial<Record<GuideTitle, readonly PlaygroundControl[]>> = {
  Badge: [
    { name: 'variant', label: 'Style', type: 'select', options: [['Neutral', 'neutral'], ['Strong', 'strong'], ['Pixel', 'pixel']] },
    { name: 'children', label: 'Badge text', type: 'text' },
  ],
  Breadcrumb: [{ name: 'current', label: 'Current page label', type: 'text' }],
  Button: [
    { name: 'variant', label: 'Primary style', type: 'select', options: [['Contained', 'contained'], ['Outline', 'outline'], ['Ghost', 'ghost'], ['Pixel', 'pixel']] },
    { name: 'size', label: 'Button size', type: 'select', options: [['Small', 'small'], ['Medium', 'medium'], ['Large', 'large']] },
  ],
  Card: [
    { name: 'variant', label: 'Style', type: 'select', options: [['Default', 'default'], ['Pixel', 'pixel']] },
    { name: 'title', label: 'Card title', type: 'text' },
  ],
  Checkbox: [
    { name: 'disabled', label: 'Disable Project notes', type: 'boolean' },
    { name: 'error', label: 'Project notes error', type: 'text' },
  ],
  Dialog: [
    { name: 'title', label: 'Dialog title', type: 'text' },
    { name: 'description', label: 'Dialog description', type: 'text' },
  ],
  'Dropdown Menu': [
    { name: 'iconOnly', label: 'Icon-only trigger', type: 'boolean' },
    { name: 'disabled', label: 'Disable menu', type: 'boolean' },
  ],
  Input: [
    { name: 'type', label: 'Input type', type: 'select', options: [['Text', 'text'], ['Email', 'email'], ['Password', 'password'], ['Number', 'number']] },
    { name: 'error', label: 'Error message', type: 'text' },
    { name: 'disabled', label: 'Disable field', type: 'boolean' },
  ],
  List: [
    { name: 'variant', label: 'List style', type: 'select', options: [['Rows', 'rows'], ['Bulleted', 'bulleted'], ['Numbered', 'numbered']] },
  ],
  Modal: [
    { name: 'title', label: 'Modal title', type: 'text' },
    { name: 'description', label: 'Modal description', type: 'text' },
  ],
  Radio: [{ name: 'disabled', label: 'Disable workspace option', type: 'boolean' }],
  Search: [
    { name: 'placeholder', label: 'Placeholder', type: 'text' },
    { name: 'disabled', label: 'Disable search', type: 'boolean' },
  ],
  Select: [
    { name: 'hint', label: 'Hint text', type: 'text' },
    { name: 'error', label: 'Error message', type: 'text' },
    { name: 'disabled', label: 'Disable picker', type: 'boolean' },
  ],
  Slider: [
    { name: 'step', label: 'Step size', type: 'select', options: [['1% steps', 1], ['5% steps', 5]] },
    { name: 'disabled', label: 'Disable slider', type: 'boolean' },
  ],
  Textarea: [
    { name: 'rows', label: 'Initial rows', type: 'select', initial: 4, options: [['2 rows', 2], ['4 rows', 4], ['6 rows', 6]] },
    { name: 'error', label: 'Error message', type: 'text' },
    { name: 'disabled', label: 'Disable field', type: 'boolean' },
  ],
  Tile: [{ name: 'description', label: 'Description', type: 'text' }],
  Toggle: [
    { name: 'label', label: 'Setting label', type: 'text' },
    { name: 'disabled', label: 'Disable setting', type: 'boolean' },
  ],
}
