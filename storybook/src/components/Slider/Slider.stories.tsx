import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Slider, type SliderProps } from './Slider'

function AdjustableValue(props: SliderProps) {
  const [changedValue, setChangedValue] = useState<number>()
  return <Slider {...props} value={changedValue ?? props.value}
    onValueChange={value => { setChangedValue(value); props.onValueChange(value) }} />
}

const meta = {
  title: 'Component/Slider',
  component: Slider,
  args: { label: 'Playback volume', name: 'volume', value: 35, step: 5, onValueChange: fn(), formatValue: value => `${value}%` },
  argTypes: { formatValue: { control: false }, onValueChange: { control: false } },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Volume: Story = { render: args => <AdjustableValue key={args.step} {...args} /> }
export const Unavailable: Story = { args: { disabled: true } }
