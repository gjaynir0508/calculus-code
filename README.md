# Calculus Code

Personal portfolio and technical blog for **Jayanth Gudimella**, built with [Astro 7](https://astro.build/), React 19, Tailwind CSS v4, MDX, and KaTeX.

## Local Development

```bash
npm install
npm run dev      # starts local dev server
npm run build    # builds static output to ./dist
npm run preview  # previews the production build locally
```

## Editing Content

Everything is structured to be quick to update without touching layout components:

- **Profile, Experience, Skills, Education, Socials:** [`src/data/profile.ts`](src/data/profile.ts)
- **Projects:** Add or edit `.md` files in `src/content/projects/`
- **Blog Posts:** Add or edit `.md` or `.mdx` files in `src/content/blog/`
  - Supports **GFM tables**, **Shiki dual-theme code blocks** with copy buttons, **KaTeX math** (`$...$` and `$$...$$`), **table of contents**, **drafts** (`draft: true`), and custom MDX components (`Callout`, `TangentExplorer`).
- **Site URL (for RSS, canonical tags, sitemap):** Update `site` in [`astro.config.mjs`](astro.config.mjs).

## Pages

- `/` — Home (hero, selected work, latest writing, highlights, contact)
- `/projects` and `/projects/[slug]` — Filterable portfolio & project notes
- `/blog`, `/blog/[slug]`, `/blog/tags/[tag]` — Searchable blog with tag filtering
- `/about` — Bio, experience timeline, skills, education, certifications, community
- `/rss.xml` — Auto-generated RSS feed
- `/sitemap-index.xml` — Auto-generated sitemap