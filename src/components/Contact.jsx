import { contact, profile } from '../data'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Contact() {
  return (
    <section id="contact" className="section px-6 py-24 border-t border-ink/15">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-sm text-rust mb-4">05</p>
        <h2 className="font-serif text-4xl sm:text-5xl max-w-2xl leading-tight">
          {contact.heading}
        </h2>
        <p className="mt-5 max-w-lg text-ink/70 leading-relaxed">{contact.blurb}</p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block font-serif italic text-2xl sm:text-3xl underline-link decoration-1"
        >
          {profile.email}
        </a>

        <div className="mt-10 flex items-center gap-6 text-ink/60">
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-rust transition-colors">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-rust transition-colors">
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
