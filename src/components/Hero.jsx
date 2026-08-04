import { profile } from '../data'
import { GithubIcon, LinkedinIcon, MailIcon, ArrowUpRightIcon } from './Icons'

export default function Hero() {
  return (
    <section id="top" className="section relative overflow-hidden pt-40 pb-28 px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(600px circle at 15% 20%, rgba(34,211,238,0.12), transparent 60%), radial-gradient(500px circle at 85% 30%, rgba(129,140,248,0.10), transparent 60%)',
        }}
      />

      <div className="mx-auto max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {profile.availability}
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-50">
          Hi, I’m {profile.name}.
          <br />
          <span className="text-gradient">{profile.role}.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
          {profile.tagline}
        </p>

        <p className="mt-2 text-sm font-mono text-slate-500">{profile.location}</p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-accent/90 transition-colors"
          >
            View my work
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-accent/50 hover:text-accent transition-colors"
          >
            Download resume
          </a>
        </div>

        <div className="mt-10 flex items-center gap-5 text-slate-400">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-accent transition-colors">
            <MailIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
