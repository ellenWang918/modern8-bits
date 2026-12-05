import '../../docs/component-demos.css'
import { useEffect, useId, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { Breadcrumb, type BreadcrumbProps } from './Breadcrumb'

function ProjectNavigation({ current, items }: BreadcrumbProps) {
  const id = useId()
  const page = useRef<HTMLDivElement>(null)
  const [level, setLevel] = useState<number>()
  const currentLevel = level ?? items.length
  const ancestors = items.slice(0, currentLevel).map((item, index) => ({ ...item, href: `#${id}-${index}` }))
  const currentPage = items[currentLevel]?.label ?? current

  useEffect(() => {
    if (level !== undefined) page.current?.focus()
  }, [level])

  return (
    <div ref={page} tabIndex={-1} role="region" aria-label={currentPage} onClick={event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest('a') : null
      const index = ancestors.findIndex(item => item.href === link?.getAttribute('href'))
      if (index < 0) return
      event.preventDefault()
      setLevel(index)
    }}>
      <Breadcrumb items={ancestors} current={currentPage} />
      {currentLevel < items.length && (
        <Button variant="outline" size="medium" onClick={() => setLevel(items.length)}>Return to {current}</Button>
      )}
      <span className="m8-demo-announcement" role="status">{level !== undefined ? `Current page: ${currentPage}` : ''}</span>
    </div>
  )
}

const meta = {
  title: 'Component/Breadcrumb',
  component: Breadcrumb,
  args: { items: [{ label: 'Workspace', href: '/workspace' }, { label: 'Projects', href: '/workspace/projects' }], current: 'Website refresh' },
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const ProjectPath: Story = { render: args => <ProjectNavigation {...args} /> }
export const LongLabels: Story = { args: { current: 'Website navigation and accessibility improvements' } }
