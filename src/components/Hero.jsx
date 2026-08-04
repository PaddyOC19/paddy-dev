import { profile } from '../data'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'

export default function Hero() {
  return (
    <section id="top" className="section px-6 pt-36 pb-20">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-widest text-rust mb-6">
          ▸ {profile.availability}
        </p>

        <h1 className="font-serif text-5xl sm:text-7xl leading-[1.05] tracking-tight">
          {profile.name}
        </h1>
        <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-ink/70">
          {profile.role}
        </p>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80 border-l-2 border-ink/20 pl-5">
          {profile.tagline}
        </p>

        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ink/50">
          {profile.location}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-ink px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors"
          >
            View my work
          </a>
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-widest underline-link"
          >
            Download résumé
          </a>
        </div>

        <div className="mt-12 flex items-center gap-5 text-ink/60">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-rust transition-colors">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-rust transition-colors">
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-rust transition-colors">
            <MailIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
