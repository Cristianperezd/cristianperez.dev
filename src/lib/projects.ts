import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

const byOrderThenYear = (a: Project, b: Project) =>
  (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || b.data.year - a.data.year;

export async function getProjects(kind?: Project["data"]["kind"]) {
  const all = await getCollection("projects", (p) => !p.data.draft && (!kind || p.data.kind === kind));
  return all.sort(byOrderThenYear);
}
