import SectionHeading from './SectionHeading'
import { about, education } from '../data'

export default function About() {
  return (
    <section id="about" className="section px-6 py-20 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="01" title="About" />

        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 space-y-5 text-ink/80 leading-relaxed">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="border-t md:border-t-0 md:border-l border-ink/15 pt-6 md:pt-0 md:pl-6 h-fit">
            <h3 className="font-mono text-xs uppercase tracking-widest text-rust mb-3">Education</h3>
            <p className="font-serif text-lg">{education.degree}</p>
            <p className="text-sm text-ink/60">{education.school}</p>
            <p className="text-xs font-mono text-ink/40 mt-1">{education.period}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
