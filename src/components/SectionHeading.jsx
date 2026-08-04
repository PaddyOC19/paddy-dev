export default function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-xs uppercase tracking-widest text-accent mb-2">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">{title}</h2>
    </div>
  )
}
