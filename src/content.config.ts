import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per project in src/content/projects/.
// kind "project": shown in the Projects section, with its own page.
// kind "lab": small or joke things, listed compactly, usually on a subdomain.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.number(),
      kind: z.enum(["project", "lab"]).default("project"),
      stack: z.array(z.string()).default([]),
      repo: z.url().optional(),
      link: z.url().optional(),
      linkLabel: z.string().default("Open"),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Lower numbers first; projects without it go last, newest first.
      order: z.number().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
