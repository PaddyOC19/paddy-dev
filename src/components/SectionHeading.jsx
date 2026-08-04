export default function SectionHeading({ index, title }) {
  return (
    <div className="mb-12 flex items-baseline gap-4">
      <span className="font-mono text-sm text-rust">{index}</span>
      <h2 className="font-serif text-3xl sm:text-4xl">{title}</h2>
    </div>
  )
}
