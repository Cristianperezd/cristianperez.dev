import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../data/site";

export type Project = CollectionEntry<"projects">;

/** Files live in src/content/projects/<lang>/<slug>.md; the slug is the URL. */
export const slugOf = (p: Project) => p.id.split("/").slice(1).join("/");

const byOrderThenYear = (a: Project, b: Project) =>
  (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || b.data.year - a.data.year;

export async function getProjects(lang: Lang, kind?: Project["data"]["kind"]) {
  const all = await getCollection(
    "projects",
    (p) => p.id.startsWith(`${lang}/`) && !p.data.draft && (!kind || p.data.kind === kind),
  );
  return all.sort(byOrderThenYear);
}
