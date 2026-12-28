/** Removes MDX component imports and tags, so the plain-text copies of a page stay readable. */
export function stripMdx(source: string) {
  return source
    .replace(/^import\s.+\sfrom\s+['"](?:@astrojs\/[^'"]+|[^'"]+\.astro)['"];?[ \t]*\n/gm, "")
    // A card holds its title and link in the tag, so keep them as a line of text.
    .replace(/^[ \t]*<Card\b[^>\n]*?\btitle="([^"]+)"[^>\n]*?\bhref="([^"]+)"[^>\n]*>[ \t]*$/gm, "**[$1]($2)**")
    .replace(/^[ \t]*<\/?[A-Z][A-Za-z]*\b[^>\n]*>[ \t]*\n/gm, "")
    .replace(/\n{3,}/g, "\n\n");
}
