import SectionHeading from './SectionHeading'
import { about } from '../data'

export default function About() {
  return (
    <section id="about" className="section px-6 py-20 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="01" title="About" />

        <div className="max-w-2xl space-y-5 text-ink/80 leading-relaxed">
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
