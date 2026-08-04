import SectionHeading from './SectionHeading'
import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="section px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Skills" title="Tools I reach for" />

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-accent/30 transition-colors"
            >
              <h3 className="text-sm font-mono uppercase tracking-wide text-accent mb-4">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300"
                  >
                    {item}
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
