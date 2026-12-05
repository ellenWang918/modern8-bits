import '../../docs/component-demos.css'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { Card } from '../Card/Card'
import { Skeleton } from './Skeleton'

function LoadingProject() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="m8-demo-stack">
      <Button variant="outline" size="medium" onClick={() => setLoading(!loading)}>{loading ? 'Show loaded content' : 'Show loading skeleton'}</Button>
      <span role="status" className="m8-demo-announcement">{loading ? 'Loading project summary.' : 'Project summary loaded.'}</span>
      <div aria-busy={loading} aria-label="Project summary" role="region">
        <Card>
          <div className="m8-demo-skeleton">
            {loading ? <>
              <div className="m8-demo-skeleton__title"><Skeleton width="70%" height="var(--m8-space-6)" /></div>
              <div className="m8-demo-skeleton__body"><Skeleton width="85%" /></div>
            </> : <>
              <h3 className="m8-demo-skeleton__title">Website refresh</h3>
              <p className="m8-demo-skeleton__body">Review the site navigation.</p>
            </>}
          </div>
        </Card>
      </div>
    </div>
  )
}

const meta = { title: 'Component/Skeleton Loading', component: Skeleton } satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const ProjectSummary: Story = { render: () => <LoadingProject /> }
export const TextLines: Story = { render: () => <div className="m8-demo-skeleton"><Skeleton /><Skeleton width="68%" /></div> }
export const MediaBlock: Story = { args: { shape: 'block', height: '96px' } }
