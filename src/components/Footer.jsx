import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-white/5">
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.</p>
        <a href="#top" className="hover:text-accent transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
