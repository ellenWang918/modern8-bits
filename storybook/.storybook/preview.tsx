import React from 'react'
import type { Preview } from '@storybook/react-vite'
import '../src/styles/tokens.css'
import '../src/styles/global.css'
import '../src/styles/presentation.css'

const preview: Preview = {
  parameters: {
    options: {
      storySort: (a, b) => {
        const sectionOrder = ['Get started', 'Foundation', 'Component', 'Pattern']
        const sectionA = a.title.split('/')[0]
        const sectionB = b.title.split('/')[0]
        const sectionDifference = sectionOrder.indexOf(sectionA) - sectionOrder.indexOf(sectionB)
        if (sectionDifference !== 0) return sectionDifference

        if (sectionA === 'Get started' && a.title !== b.title) {
          const pageOrder = ['Overview', 'Getting Started', 'Start Project', 'AI Usage Guidelines']
          return pageOrder.indexOf(a.title.split('/')[1]) - pageOrder.indexOf(b.title.split('/')[1])
        }

        if (a.title === b.title && a.title === 'Foundation/Grid') {
          const gridOrder = ['Docs', 'Bento Layout', 'Mobile Mockup', 'Website Mockup']
          return (gridOrder.indexOf(a.name) < 0 ? 99 : gridOrder.indexOf(a.name)) - (gridOrder.indexOf(b.name) < 0 ? 99 : gridOrder.indexOf(b.name)) || a.name.localeCompare(b.name)
        }

        if (a.title === b.title && a.title === 'Component/Button') {
          const buttonOrder = ['Overview', 'Action Hierarchy', 'Button Groups', 'Contained', 'Outline', 'Ghost', 'Pixel', 'Sizes', 'With Icons', 'Icon Only', 'Loading', 'Disable']
          return buttonOrder.indexOf(a.name) - buttonOrder.indexOf(b.name)
        }

        if (a.title === b.title && sectionA === 'Component' && a.type !== b.type) {
          return a.type === 'docs' ? -1 : 1
        }

        return a.title.localeCompare(b.title) || a.name.localeCompare(b.name)
      },
    },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    a11y: { test: 'error' },
    backgrounds: { disable: true },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/Ig6OBlF54TZEoe3D8BwwlJ/Modern8-bits',
    },
  },
  globalTypes: {
    presentation: {
      description: 'Default theme or structural prototype',
      defaultValue: 'default',
      toolbar: {
        title: 'Presentation',
        icon: 'paintbrush',
        items: [{ value: 'default', title: 'Default theme' }, { value: 'low-fidelity', title: 'Low-fidelity' }],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Color appearance',
      defaultValue: 'light',
      toolbar: {
        title: 'Appearance',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, { globals, parameters, viewMode }) => (
      <div
        className="m8-story-canvas"
        data-theme={globals.theme}
        data-presentation={globals.presentation ?? 'default'}
        style={{
          minHeight: viewMode === 'docs' ? 'auto' : '100vh',
          padding: `var(--m8-guide-example-padding, ${parameters.canvasPadding ?? '32px'})`,
          ...(viewMode === 'story' && parameters.canvasBackground && {
            background: parameters.canvasBackground,
            color: 'var(--m8-text-primary)',
          }),
        }}
      >
        <Story />
      </div>
    ),
  ],
}

export default preview
