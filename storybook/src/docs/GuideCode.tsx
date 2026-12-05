import { DocsContext, Source } from '@storybook/addon-docs/blocks'
import { useContext, useEffect, useState } from 'react'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import './guide-code.css'

export function GuideCode({ code }: { code: string }) {
  const docs = useContext(DocsContext)
  const [theme, setTheme] = useState(() => docs.getStoryContext(docs.storyById()).globals.theme)

  useEffect(() => {
    function updateTheme() {
      setTheme(docs.getStoryContext(docs.storyById()).globals.theme)
    }

    docs.channel.on(GLOBALS_UPDATED, updateTheme)
    return () => docs.channel.off(GLOBALS_UPDATED, updateTheme)
  }, [docs])

  return (
    <div className="m8-guide-code" data-theme={theme === 'dark' ? 'dark' : 'light'}>
      <Source code={code} language="tsx" format={false} dark={theme === 'dark'} />
    </div>
  )
}
