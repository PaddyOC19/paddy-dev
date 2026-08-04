import SectionHeading from './SectionHeading'
import { projects } from '../data'
import { ArrowUpRightIcon, GithubIcon } from './Icons'

export default function Projects() {
  return (
    <section id="projects" className="section px-6 py-24 border-t border-white/5">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Projects" title="Things I’ve built" />

        <div className="grid gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-slate-100 group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <div className="flex items-center gap-3 shrink-0 text-slate-400">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" aria-label="Live site" className="hover:text-accent transition-colors">
                      <ArrowUpRightIcon className="h-5 w-5" />
                    </a>
                  )}
                  {p.codeUrl && (
                    <a href={p.codeUrl} target="_blank" rel="noreferrer" aria-label="Source code" className="hover:text-accent transition-colors">
                      <GithubIcon className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-3 text-slate-400 leading-relaxed">{p.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs font-mono text-slate-400"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
