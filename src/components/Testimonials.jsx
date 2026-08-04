import SectionHeading from './SectionHeading'
import { testimonials } from '../data'

export default function Testimonials() {
  if (!testimonials?.length) return null

  return (
    <section id="testimonials" className="section px-6 py-20 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="05" title="What people say" />

        <div className="grid gap-10 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure key={i}>
              <blockquote className="font-serif text-xl leading-snug text-ink/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 font-mono text-xs uppercase tracking-widest text-ink/50">
                {t.name} — {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
