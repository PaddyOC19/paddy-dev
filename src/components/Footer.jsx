import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-ink/15">
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-ink/40">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="underline-link">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
