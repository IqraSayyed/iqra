# iqra

An editorial writer portfolio: scroll-spy resume, a blog with comments, and a
contact page. Built with React, TypeScript, Vite, Tailwind CSS v4, and Framer
Motion.

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (tested with Node 24)
- npm (bundled with Node.js)

Check your versions:

```bash
node --version
npm --version
```

## Run locally

1. Install dependencies (first time only):

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open http://localhost:5173 in your browser. The page reloads automatically
   when you edit files.

To stop the server, press `Ctrl+C` in the terminal.

## Build and preview

Create an optimized production build:

```bash
npm run build
```

The output is written to `dist/`. Preview that build locally:

```bash
npm run preview
```

## Project structure

```
src/
  main.tsx              App entry point (router + toaster)
  App.tsx               Route definitions
  index.css             Tailwind import + design tokens (fonts, colors)
  components/
    Navbar.tsx           Top navigation
    Star.tsx             Decorative ✦ marker
    EditorialLink.tsx    Underlined serif link
    sections/            Home page sections (Intro, About, Skills, …)
  pages/
    Home.tsx             Resume homepage with scroll-spy sidebar
    Projects.tsx         GitHub projects listing
    Blog.tsx             Blog listing
    BlogPost.tsx         Article page with comments
    Contact.tsx          Contact form
    StyleGuide.tsx       Design system reference
    NotFound.tsx         404 page
  data/
    github.generated.json  Profile + projects generated from GitHub
    profile.ts           Name, title, bio, links, avatar
    resume.ts            Experience, education, languages, skills
    projects.ts          Projects derived from github.generated.json
    blog.ts              Blog posts and comments
scripts/
  fetch-github.mjs        Fetches public GitHub data into the files below
iqras-information.json    Full GitHub record + personalization block
iqras-information.md      Human-readable summary of that record
public/
  resume.pdf              Placeholder CV — replace with your own PDF
reference/                Extracted original build (gitignored, for reference)
```

## Personalization data

`iqras-information.json` at the repo root is the source record for the
portfolio. It holds the GitHub profile, all public repositories (metadata,
language breakdown, README text), and a `personalization` block for details that
GitHub does not provide (location, email, education, human languages, and so on).

To refresh it from the GitHub API:

```bash
node scripts/fetch-github.mjs
```

The script uses the `GITHUB_TOKEN` environment variable if set, otherwise the
token from `gh auth token`. It rewrites `iqras-information.json`,
`iqras-information.md`, and `src/data/github.generated.json`, while preserving
any existing `personalization` values.

After updating, fill the remaining fields in the `personalization` block of
`iqras-information.json` and re-run the script (or edit the generated file) to
feed them into the app. You can also edit `src/data/profile.ts` and
`src/data/resume.ts` directly.

## Customize content

- `iqras-information.json` — GitHub data + personalization (email, location,
  education, certifications, résumé URL, languages, featured projects)
- `public/resume.pdf` — placeholder CV; replace it with your real PDF
- `src/data/profile.ts` — name, title, bio, social links, avatar
- `src/data/resume.ts` — experience, education, certifications, languages, skills
- `src/data/projects.ts` — projects shown on the Projects page
- `src/data/blog.ts` — blog posts, images, and comments (currently samples)

Fonts and colors are configured in `src/index.css`.

## Notes

- The contact form and blog comments are front-end demos: they show toasts and
  keep comments in memory. No data is sent to a server. Connect a backend or a
  form service before collecting real submissions.
- If you deploy to a subpath (for example GitHub Pages at `/iqra/`), set
  `base` in `vite.config.ts` and add a SPA fallback so client-side routes work.
