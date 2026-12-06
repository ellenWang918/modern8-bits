import type { GuideTitle } from './component-guide.data'

export type PlaygroundValue = string | number | boolean

interface PlaygroundVariant {
  name: string
  initial?: PlaygroundValue
  options: readonly [
    readonly [string, PlaygroundValue],
    ...(readonly [string, PlaygroundValue])[],
  ]
}

const availability = {
  name: 'disabled',
  options: [['Default', false], ['Disabled', true]],
} satisfies PlaygroundVariant

export const playgroundVariants: Partial<Record<GuideTitle, PlaygroundVariant>> = {
  Badge: { name: 'variant', options: [['Neutral', 'neutral'], ['Strong', 'strong'], ['Pixel', 'pixel']] },
  Button: { name: 'variant', options: [['Contained', 'contained'], ['Outline', 'outline'], ['Ghost', 'ghost'], ['Pixel', 'pixel']] },
  Card: { name: 'variant', options: [['Default', 'default'], ['Pixel', 'pixel']] },
  Checkbox: availability,
  'Dropdown Menu': { name: 'iconOnly', options: [['Text trigger', false], ['Icon only', true]] },
  Input: { name: 'type', options: [['Text', 'text'], ['Email', 'email'], ['Password', 'password'], ['Number', 'number']] },
  List: { name: 'variant', options: [['Rows', 'rows'], ['Bulleted', 'bulleted'], ['Numbered', 'numbered']] },
  Radio: availability,
  Search: availability,
  Select: availability,
  Slider: { name: 'step', options: [['1% steps', 1], ['5% steps', 5]] },
  Textarea: { name: 'rows', initial: 4, options: [['2 rows', 2], ['4 rows', 4], ['6 rows', 6]] },
  Toggle: availability,
}
