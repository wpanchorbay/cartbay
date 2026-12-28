/**
 * The four steps under "How CartBay Works" on the home page. One list for the
 * diagram (HowItWorks.astro) and for the Markdown and llms feeds.
 */
export const STEPS = [
  {
    id: "email",
    title: "Shopper enters email",
    text: "At checkout, with consent",
  },
  {
    id: "leaves",
    title: "Leaves without buying",
    text: "Cart marked abandoned",
  },
  {
    id: "reminders",
    title: "CartBay sends emails",
    text: "Up to three reminders",
  },
  {
    id: "recovered",
    title: "Shopper comes back",
    text: "Sale recovered",
  },
] as const;

/** Swaps the diagram tag for a numbered list, which plain-text readers can use. */
export function expandHowItWorks(source: string) {
  if (!source.includes("<HowItWorks")) return source;

  const list = STEPS.map((step, i) => `${i + 1}. **${step.title}.** ${step.text}.`).join("\n");

  return source
    .replace(/^import HowItWorks .*\n+/m, "")
    .replace(/<HowItWorks\s*\/>/g, list);
}
