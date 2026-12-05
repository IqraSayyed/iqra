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
    Blog.tsx             Blog listing
    BlogPost.tsx         Article page with comments
    Contact.tsx          Contact form
    StyleGuide.tsx       Design system reference
    NotFound.tsx         404 page
  data/
    profile.ts           Name, bio, email, avatar
    resume.ts            Experience, education, languages, skills
    blog.ts              Blog posts and comments
reference/               Extracted original build (gitignored, for reference)
```

## Customize content

Edit the files in `src/data/` to replace the placeholder persona:

- `profile.ts` — name, title, location, email, phone, avatar, bio
- `resume.ts` — work experience, education, languages, skills
- `blog.ts` — blog posts, images, and comments

Fonts and colors are configured in `src/index.css`.

## Notes

- The contact form and blog comments are front-end demos: they show toasts and
  keep comments in memory. No data is sent to a server. Connect a backend or a
  form service before collecting real submissions.
- If you deploy to a subpath (for example GitHub Pages at `/iqra/`), set
  `base` in `vite.config.ts` and add a SPA fallback so client-side routes work.
