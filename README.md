# suhyeonus.github.io

Personal blog of Suhyeon Jeong, live at [suhyeonus.github.io](https://suhyeonus.github.io).

Built with Next.js (App Router, static export), TypeScript, and Tailwind CSS. Posts are Markdown files rendered at build time with `remark` and `gray-matter`.

## Getting started

Requires Node.js 22.

```bash
npm install
npm run dev
```

The dev server runs on [http://localhost:3005](http://localhost:3005).

| Script | Description |
| --- | --- |
| `npm run dev` | Generate thumbnails, then start the dev server (Turbopack, port 3005) |
| `npm run build` | Generate thumbnails, then export the static site to `out/` |
| `npm run thumbs` | Generate cover and OG images from `_posts/<slug>/cover.*` |

## Writing a post

Each post is a folder in `_posts/`. The folder name becomes the slug.

```
_posts/my-post/
  index.md     → /posts/my-post/
  cover.png    source cover image (png, jpg, jpeg, or webp)
```

`index.md` starts with front matter:

```md
---
title: "Post title"
excerpt: "One-line summary"
date: "2026-01-23T00:00:00.0000"
---

Post body in Markdown.
```

`npm run thumbs` (run automatically before `dev` and `build`) turns `cover.*` into:

- `public/assets/blog/<slug>/cover.webp`: 1600px wide cover
- `public/assets/blog/<slug>/og.jpg`: 1200×630 Open Graph image

These generated files are gitignored, and unchanged sources are skipped. To use a different image, set `coverImage` or `ogImage.url` in the front matter.

A single file (`_posts/my-post.md`) also works, but it has no cover folder, so set `coverImage` and `ogImage.url` in its front matter.

Reading time is calculated from the post body (Korean, Chinese, and Japanese text is counted by characters). Line breaks are kept as-is (`remark-breaks`).

## Project structure

```
_posts/<slug>/           index.md and source cover image
public/
  assets/blog/<slug>/    Generated cover.webp and og.jpg (gitignored)
  assets/hero/           Lanyard badge image
  favicon/               Favicons and web manifest
scripts/
  thumbs.mjs             Cover / OG image generator
  lanyard-badge/         Hero badge source and chroma-key script
src/
  app/                   Routes: home, /posts, /posts/page/[page], /posts/[slug], 404
  app/_components/       UI components
  interfaces/post.ts     Post type
  lib/api.ts             Post loading and pagination (9 per page)
  lib/markdownToHtml.ts  Markdown → HTML
  lib/site.ts            Site metadata and profile links
```

Edit `src/lib/site.ts` to change the name, bio, and profile links.

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `out/` to GitHub Pages.
