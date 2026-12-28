import { getCollection } from "astro:content";
import { buildAbsoluteUrl } from "../../site-config.mjs";

/** The how-to guides, newest first. */
export async function getGuides() {
  const pages = await getCollection(
    "docs",
    ({ id, data }) => id.startsWith("how-to/") && !(import.meta.env.PROD && data.draft),
  );

  return pages
    .map(({ id, data }) => {
      if (!data.guide) throw new Error(`${id}: a how-to guide needs a "guide" block in its frontmatter.`);
      return { id, ...data.guide };
    })
    .sort((a, b) => b.added.getTime() - a.added.getTime() || a.label.localeCompare(b.label));
}

/** In the markdown copies of a page, write out what the <GuideList /> component renders. */
export async function expandGuideList(source: string) {
  if (!source.includes("<GuideList")) return source;

  const guides = await getGuides();

  return source
    .replace(/^import GuideList .*\n+/m, "")
    .replace(/<GuideList(?:\s+limit=\{(\d+)\})?\s*\/>/g, (_tag, limit) => {
      const shown = guides.slice(0, limit ? Number(limit) : undefined);
      const lines = shown.map((g) => `- [${g.label}](${buildAbsoluteUrl(`/${g.id}/`)}): ${g.summary}`);
      if (shown.length < guides.length) {
        lines.push(`- [All how-to guides](${buildAbsoluteUrl("/how-to/")})`);
      }
      return lines.join("\n");
    });
}
