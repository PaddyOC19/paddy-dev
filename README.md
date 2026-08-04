# paddy-dev — Portfolio Website

A fast, dark-themed portfolio site built with React, Vite, and Tailwind CSS. Designed to help land remote / contract software engineering work: hero with a clear pitch, skills, projects, experience, and a direct contact CTA.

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
- `projects` — your real projects: title, description, tags, live URL, repo URL. Aim for 3–5 with your strongest / most relevant work first.
- `experience` — work history with role, company, dates, and bullet points. Lead bullets with impact/metrics where possible.
- `education` — degree, school, dates.
- `contact` — the heading/blurb above the contact CTA.

No other files need to change for a content update. Component files in `src/components/` control layout/styling only.

### Adding a resume

Drop a PDF into `public/` (e.g. `public/resume.pdf`) and set `profile.resumeUrl` in `src/data.js` to `/resume.pdf`.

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
