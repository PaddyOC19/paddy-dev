const STYLES = {
  up: { label: 'Up', dot: 'bg-good', text: 'text-good' },
  down: { label: 'Down', dot: 'bg-critical', text: 'text-critical' },
  unknown: { label: 'Pending', dot: 'bg-ink/30', text: 'text-ink/50' },
}

export default function StatusBadge({ status }) {
  const s = STYLES[status] || STYLES.unknown
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${s.text}`}>
      <span className={`h-2 w-2 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}
