# cristianperez.dev

My personal site: [cristianperez.dev](https://cristianperez.dev).

Static HTML built with [Astro](https://astro.build) and served by Cloudflare Workers. In English (`/`) and Spanish (`/es/`), with light and dark themes. The only JavaScript is a few lines for the theme switch.

Every push to `main` is built and deployed by Cloudflare Workers Builds.

## Adding a project

Add the same Markdown file in both `src/content/projects/en/` and `src/content/projects/es/`, translated. The file name becomes the URL (`/projects/<file-name>/` and `/es/projects/<file-name>/`).

```md
---
title: My project
summary: One or two sentences for the list.
year: 2027
kind: project        # "project" (own page) or "lab" (small/joke things, listed compactly)
stack: [Rust, USB HID]
repo: https://github.com/Cristianperezd/my-project
link: https://my-project.cristianperez.dev
linkLabel: Open
image: ../../../assets/projects/my-project.png   # optional, file in src/assets/projects/
imageAlt: What the image shows
order: 4             # optional; lower first, otherwise newest first
draft: false
---

Longer write-up for the project page.
```

The first project in order gets the screenshot on the home page. Page text in both languages, work history, toolbox and the revision history live in `src/data/site.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Build to `dist/` |
| `npm run deploy` | Build and deploy to Cloudflare (`wrangler login` first) |
