import { contact, profile } from '../data'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'

export default function Contact() {
  return (
    <section id="contact" className="section px-6 py-28 border-t border-white/5">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">Contact</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">{contact.heading}</h2>
        <p className="mt-4 text-slate-400 leading-relaxed max-w-xl mx-auto">{contact.blurb}</p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-slate-950 hover:bg-accent/90 transition-colors"
        >
          <MailIcon className="h-4 w-4" />
          {profile.email}
        </a>

        <div className="mt-8 flex items-center justify-center gap-6 text-slate-400">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
