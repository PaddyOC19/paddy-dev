import SectionHeading from './SectionHeading'
import { about, education } from '../data'

export default function About() {
  return (
    <section id="about" className="section px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="About" title="A bit about how I work" />

        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 space-y-5 text-slate-400 leading-relaxed">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 h-fit">
            <h3 className="text-sm font-semibold text-slate-200 mb-3">Education</h3>
            <p className="text-sm text-slate-300">{education.degree}</p>
            <p className="text-sm text-slate-500">{education.school}</p>
            <p className="text-xs font-mono text-slate-600 mt-1">{education.period}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
