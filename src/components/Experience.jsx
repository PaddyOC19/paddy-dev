import SectionHeading from './SectionHeading'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section px-6 py-20 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="04" title="Experience" />

        <div>
          {experience.map((job, i) => (
            <div
              key={`${job.company}-${job.period}`}
              className={`py-8 ${i !== 0 ? 'border-t border-ink/10' : ''}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-xl">
                  {job.role} <span className="text-ink/50 italic">— {job.company}</span>
                </h3>
                <span className="font-mono text-xs text-ink/50">{job.period}</span>
              </div>
              <p className="text-sm text-ink/50 mt-0.5">{job.location}</p>

              <ul className="mt-4 space-y-2">
                {job.bullets.map((b, j) => (
                  <li key={j} className="text-ink/75 text-sm leading-relaxed flex gap-3">
                    <span className="text-rust">—</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
