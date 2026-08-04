import SectionHeading from './SectionHeading'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Experience" title="Where I’ve worked" />

        <div className="space-y-10">
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="relative pl-8 border-l border-white/10">
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold text-slate-100">
                  {job.role} <span className="text-slate-500">· {job.company}</span>
                </h3>
                <span className="text-xs font-mono text-slate-500">{job.period}</span>
              </div>
              <p className="text-sm text-slate-500 mt-0.5">{job.location}</p>

              <ul className="mt-3 space-y-2">
                {job.bullets.map((b, i) => (
                  <li key={i} className="text-slate-400 text-sm leading-relaxed flex gap-2">
                    <span className="text-accent mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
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
