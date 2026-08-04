# paddy-dev — Portfolio Website

A fast, editorial-style portfolio site built with React, Vite, and Tailwind CSS. Designed to help land remote / contract software engineering work: hero with a clear pitch, skills, projects with outcomes, experience, testimonials, and a contact section with the logistics recruiters actually ask about.

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
npm run lint      # eslint check
```

## Customizing content

Almost everything on the page is driven by one file: **`src/data.js`**.

Edit that file to replace:

- `profile` — your name, role, tagline, location, email, resume link, GitHub/LinkedIn URLs.
- `about` — 2–3 short paragraphs about how you work.
- `skills` — grouped skill tags (Languages, Backend, Frontend, Infra, Practices).
- `projects` — your real projects: title, description, **impact** (a one-line outcome/metric — this is what turns a project list into proof), tags, live URL, repo URL. Aim for 3–5 with your strongest / most relevant work first.
- `experience` — work history with role, company, dates, and bullet points. Lead bullets with impact/metrics where possible.
- `education` — degree, school, dates.
- `testimonials` — 1–3 short quotes from a manager, client, or teammate. Delete the array (or leave it empty) if you don't have any yet — the section hides itself automatically.
- `elsewhere` — optional links to writing, talks, or a notable open-source contribution. Leave `url` empty on entries you don't have; empty ones are skipped.
- `logistics` — timezone, engagement model (hourly/fixed/full-time), and typical response time, shown near the contact form. This is the kind of detail that saves a back-and-forth email.
- `contact` — the heading/blurb above the contact CTA.

No other files need to change for a content update. Component files in `src/components/` control layout/styling only.

### Adding a resume

Drop your real PDF at `public/resume.pdf` (the "Download résumé" button already points there via `profile.resumeUrl`). Until you do, that link 404s, so don't skip this one.

### Social preview image

`public/og-image.png` is what shows up when the link is shared on LinkedIn, Twitter, Slack, etc. It's a static 1200×630 image matching the site's design — regenerate it if you change the palette or headline copy (any screenshot tool works; just match those dimensions). Once the site is deployed, update the `og:image`, `og:url`, and `twitter:image` URLs in `index.html` — they currently point at a placeholder `https://yourdomain.com`.

### Swapping colors

The palette (`paper`, `ink`, `rust`) is defined in `tailwind.config.js` under `theme.extend.colors`. Change the hex values there to re-theme the whole site. The design leans on a warm paper background, near-black ink text, and a single oxblood/rust accent — swap `rust` for your own accent color and keep `paper`/`ink` as a high-contrast pair for best results.

## Deploying

This is a static site after `npm run build` (output in `dist/`). Any static host works:

- **Vercel**: import the repo, framework preset "Vite", no config needed.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: run `npm run build`, then deploy the `dist/` folder (e.g. via `gh-pages` package or a GitHub Actions workflow).

## Tech stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- No backend, no database — pure static site, deploys anywhere for free.
