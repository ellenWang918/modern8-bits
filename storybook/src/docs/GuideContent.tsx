import type { ReactNode } from 'react'
import type { GuideTitle } from './component-guide.data'
import { componentGuidelines } from './component-guidelines.data'

interface GuideTableProps {
  labelledBy: string
  headings: readonly [string, string]
  rows: readonly (readonly [string, ReactNode])[]
}

export function GuideTable({ labelledBy, headings, rows }: GuideTableProps) {
  return (
    <table className="m8-guide-reference-table" aria-labelledby={labelledBy}>
      <thead>
        <tr>
          {headings.map(heading => <th key={heading} scope="col">{heading}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function GuideChoices({ name }: { name: GuideTitle }) {
  const rows = componentGuidelines[name].choose.map(([situation, use, reason]) => {
    const related = use !== name && Object.hasOwn(componentGuidelines, use)
    const href = `./?path=/docs/component-${use.toLowerCase().replaceAll(' ', '-')}--overview`
    return [situation, (
      <>
        <strong>{related ? <a href={href} target="_top">{use}</a> : use}</strong>
        <span className="m8-guide-choice-reason">{reason}</span>
      </>
    )] as const
  })

  return <GuideTable labelledBy="usage" headings={['Situation', 'Use']} rows={rows} />
}

export function GuideRules({ name }: { name: GuideTitle }) {
  const { rules, refs } = componentGuidelines[name]
  return (
    <>
      <div className="m8-guide-rules">
        {rules.map(([heading, instruction]) => (
          <div className="m8-guide-rule" key={heading}>
            <h3>{heading}</h3>
            <p>{instruction}</p>
          </div>
        ))}
      </div>
      {refs && (
        <ul className="m8-guide-references" role="list" aria-label="Design references">
          {refs.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
      )}
    </>
  )
}

export function GuideStates({ name, labelledBy = 'states' }: { name: GuideTitle; labelledBy?: string }) {
  return <GuideTable labelledBy={labelledBy} headings={['State or interaction', 'What happens']} rows={componentGuidelines[name].states} />
}
