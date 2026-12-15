# Full-Stack Developer Portfolio

A responsive, accessible portfolio built with **React**, **TypeScript**, and **Vite**, featuring a **Modern Engineering Dark & Light** theme toggle, interactive project filtering, architecture case-study modals, a full-stack skills matrix, experience timeline, and contact workflow.

## Quick Customization

1. Open `src/data/portfolio.ts` and update:
   - `profile`: your name, handle, role, location, bio, stats, email, and social links
   - `projects`: your full-stack, backend, and frontend projects (including `architectureHighlights` shown in the modal)
   - `skillCategories`: your frontend, backend, database, and DevOps stack
   - `experience`: your career timeline and key engineering metrics
   - `contact.formEndpoint` *(optional)*: plug in a Formspree or custom API URL to submit messages via `POST` JSON (otherwise the form opens a pre-filled `mailto:` draft)
2. Update `<title>` and `<meta name="description">` in `index.html`.

## Local Development

> Requires **Node.js 18+** and **npm** (or pnpm/yarn).

```bash
npm install
npm run dev
```

To typecheck and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

Both `vercel.json` and `netlify.toml` are pre-configured:

- **Vercel**: Import the repository in Vercel (`Framework Preset: Vite`, build command `npm run build`, output directory `dist`).
- **Netlify**: Connect the repository in Netlify (reads `netlify.toml` automatically).
