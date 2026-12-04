import { careCoordinator } from '../data/site.js'

// The coordinator pull quote ships as one string in site.js; the brief
// sets it as two lines — the clinicians' sentence, then the
// coordinator's beneath it. This only decides where the break falls;
// the copy itself is untouched.
export default function PullQuote({ className }) {
  const parts = careCoordinator.quote.split('. ')
  const lines = parts.map((part, i) =>
    i < parts.length - 1 ? `${part}.` : part
  )
  return (
    <blockquote className={className}>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </blockquote>
  )
}
