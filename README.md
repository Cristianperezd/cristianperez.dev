# cristianperez.dev

My personal site: [cristianperez.dev](https://cristianperez.dev).

Static HTML built with [Astro](https://astro.build) and served by Cloudflare Workers. No client-side JavaScript.

## Adding a project

Add a Markdown file to `src/content/projects/`. The file name becomes the URL (`/projects/<file-name>/`).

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
image: ../../assets/projects/my-project.png   # optional, file in src/assets/projects/
imageAlt: What the image shows
order: 4             # optional; lower first, otherwise newest first
draft: false
---

Longer write-up for the project page.
```

The first project in order gets the screenshot on the home page. Work history, toolbox and the revision history live in `src/data/site.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Build to `dist/` |
| `npm run deploy` | Build and deploy to Cloudflare (`wrangler login` first) |
