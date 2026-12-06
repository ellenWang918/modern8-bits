import { useState } from 'react'
import { Button } from '../components/Button/Button'
import './agent-prompt.css'

export function AgentPrompt({ prompt }: { prompt: string }) {
  return (
    <div className="m8-agent-prompt">
      {prompt.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </div>
  )
}

export function CopyAgentPrompt({ prompt }: { prompt: string }) {
  const [message, setMessage] = useState('')

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      setMessage('Prompt copied.')
    } catch {
      setMessage('Select the prompt text to copy it.')
    }
  }

  return (
    <div className="m8-agent-prompt__action">
      <Button variant="outline" size="medium" onClick={copyPrompt}>Copy prompt</Button>
      <span role="status">{message}</span>
    </div>
  )
}
