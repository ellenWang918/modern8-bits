import '../../docs/component-demos.css'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { ProgressBar, type ProgressBarProps } from './ProgressBar'

function SimulatedUpload({ value = 25, ...props }: ProgressBarProps) {
  const [percent, setPercent] = useState<number | undefined>()
  const current = percent ?? value
  const complete = current >= 100

  return (
    <div className="m8-demo-stack">
      <ProgressBar {...props} value={current} />
      <Button variant="outline" size="medium"
        onClick={() => setPercent(complete ? 0 : Math.min(100, current + 25))}>
        {complete ? 'Restart upload' : 'Advance upload'}
      </Button>
      <span className="m8-demo-announcement" role="status">{complete ? 'Upload complete.' : ''}</span>
    </div>
  )
}

const meta = {
  title: 'Component/Progress Bar',
  component: ProgressBar,
  args: { label: 'Uploading the project brief' },
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const FileUpload: Story = { args: { value: 25 }, render: args => <SimulatedUpload {...args} /> }
export const UnknownDuration: Story = { args: { label: 'Preparing the export', pendingText: 'Working…' } }
export const Complete: Story = { args: { label: 'Project brief uploaded', value: 100 } }
