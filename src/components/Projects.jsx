import SectionHeading from './SectionHeading'
import { projects } from '../data'

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <section id="projects" className="section px-6 py-20 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="03" title="Selected Work" />

        <div className="space-y-4">
          {featuredProjects.map((p, i) => (
            <article
              key={p.title}
              className={`project-card grid gap-4 sm:grid-cols-[3rem_1fr] ${i === 0 ? 'project-card-featured' : ''}`}
            >
              <span className="font-mono text-sm text-ink/40">{String(i + 1).padStart(2, '0')}</span>

              <div>
                <h3 className="font-serif text-2xl sm:text-[2rem] leading-tight">{p.title}</h3>
                <p className="mt-2 text-ink/70 leading-relaxed max-w-2xl">{p.description}</p>

                {p.impact && (
                  <p className="mt-4 text-sm text-rust border-l-2 border-rust/40 pl-3">
                    {p.impact}
                  </p>
                )}

                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ink/50">
                  {p.tags.join(' / ')}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="underline-link pb-0.5">
                      Live ↗
                    </a>
                  )}
                  {p.codeUrl && (
                    <a href={p.codeUrl} target="_blank" rel="noreferrer" className="underline-link pb-0.5">
                      Source ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
