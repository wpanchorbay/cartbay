// The changelog page wraps each plugin in a component. The markdown copies keep the text and drop the tags.
export function expandChangelog(source: string) {
  if (!source.includes("<ChangelogPlan")) return source;

  return source
    .replace(/^import Changelog\w+ .*\n+/gm, "")
    .replace(/^<ChangelogSwitch \/>\n+/gm, "")
    .replace(/^<\/?ChangelogPlan[^>]*>\n+/gm, "")
    .replace(/\n<\/ChangelogPlan>\s*$/, "");
}
