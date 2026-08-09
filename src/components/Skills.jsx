import SectionHeading from './SectionHeading'
import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="section px-6 py-20 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="02" title="Capabilities" />

        <dl>
          {skills.map((group, i) => (
            <div
              key={group.category}
              className={`grid gap-2 sm:grid-cols-[10rem_1fr] py-5 ${i !== 0 ? 'border-t border-ink/10' : ''}`}
            >
              <dt className="font-mono text-xs uppercase tracking-widest text-rust">
                {group.category}
              </dt>
              <dd className="text-ink/80 leading-relaxed">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
