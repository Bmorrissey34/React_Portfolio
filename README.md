# Brendan Morrissey Portfolio

Modern Next.js portfolio for Brendan Morrissey, focused on entry-level software development roles, full-stack web apps, Java/Spring Boot, Firebase, practical AI-assisted development, and IT support experience.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui-inspired local components
- Vercel-ready deployment

## Sections

- Home
- Projects
- More on GitHub
- Experience
- Skills
- Resume
- Contact

## Edit Portfolio Content

Most portfolio content lives in:

```txt
lib/data.ts
```

Update this file to edit:

- Name, headline, intro, email, GitHub, LinkedIn, and resume path
- Featured project descriptions, tech stacks, bullets, and links
- GitHub repository exclusion list
- Experience items
- Skills groups
- Resume highlights

Placeholder links are marked with:

```ts
placeholder: true
```

## Resume PDF

The site expects the resume PDF here:

```txt
public/Brendan_Morrissey_Resume.pdf
```

Replace that file with the latest resume when ready. The page intentionally shows a concise summary rather than embedding the full PDF.

## GitHub Repositories Section

The More on GitHub section fetches:

```txt
https://api.github.com/users/Bmorrissey34/repos?sort=updated&per_page=100
```

It filters out forks, excluded repos, and repositories that match manually featured projects. Edit `excludedRepos` in `lib/data.ts` to hide old tests, abandoned experiments, or school assignments.

## Local Development

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Build

```bash
npm run build
```

## Deploy to Vercel

This project is ready for Vercel.

Recommended settings:

- Framework preset: Next.js
- Build command: `npm run build`
- Output directory: leave default

The resume path is `/Brendan_Morrissey_Resume.pdf`, which maps to `public/Brendan_Morrissey_Resume.pdf`.

## Remaining Placeholders

- Wedding Website GitHub link is still marked as TBA because no public repo URL has been provided.
- Replace `public/Brendan_Morrissey_Resume.pdf` with the latest resume when ready.
- Replace `repo-name-1` and `repo-name-2` in `excludedRepos` with real repos you want hidden.
