export default function SectionHeading({ index, title }) {
  return (
    <div className="mb-12 grid gap-3 sm:grid-cols-[4rem_1fr] sm:items-end">
      <span className="font-mono text-xs uppercase tracking-[0.24em] text-rust/80">{index}</span>
      <h2 className="font-serif text-3xl sm:text-[2.6rem] leading-tight tracking-tight">{title}</h2>
    </div>
  )
}
