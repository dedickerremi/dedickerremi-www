import { Highlight } from "@/lib/content/site"

export function Highlights({
  highlights,
  label,
}: {
  highlights: Array<Highlight>
  label: string
}) {
  if (highlights.length === 0) return null

  const withMetric = highlights.filter(({ metric }) => metric)
  const rest = highlights.filter(({ metric }) => !metric)

  return (
    <div className="role-highlights">
      {withMetric.length > 0 && (
        <dl className="role-metrics" aria-label={label}>
          {withMetric.map(({ metric, text }) => (
            <div key={text}>
              <dt>{metric}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      )}
      {rest.length > 0 && (
        <ul className="role-notes" aria-label={label}>
          {rest.map(({ text }) => <li key={text}>{text}</li>)}
        </ul>
      )}
    </div>
  )
}
