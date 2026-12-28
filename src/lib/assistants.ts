/**
 * AI assistants the docs can hand a page to. Each one is opened with the prompt
 * already in its input, through the query parameter the service reads on load.
 * Only assistants with such a parameter are listed; one that would open an
 * empty chat is left out.
 *
 * Icon paths are 24x24 brand marks from Simple Icons, except ChatGPT (Font
 * Awesome Free, CC BY 4.0) and Grok (supplied by the site owner). The marks
 * belong to their owners.
 */

import { buildAbsoluteUrl } from "../../site-config.mjs";
import { SUPPORT_EMAIL } from "./links";

const SITE_NAME = "CartBay";
/** The published docs root, ending in a slash. */
const PUBLISHED_DOCS_URL = buildAbsoluteUrl("/");

export interface Assistant {
	name: string;
	/** SVG path data on a 24x24 canvas, drawn with fill=currentColor. */
	icon: string;
	/** Link that opens the assistant with the prompt already in its input. */
	href: (prompt: string) => string;
}

const q = encodeURIComponent;

export const ASSISTANTS: Assistant[] = [
	{
		name: "ChatGPT",
		icon: "M9.21 8.71l0-2.28c0-.19 .07-.34 .24-.43l4.58-2.64c.62-.36 1.37-.53 2.14-.53 2.88 0 4.71 2.23 4.71 4.61 0 .17 0 .36-.02 .55L16.09 5.21c-.29-.17-.58-.17-.86 0L9.21 8.71zM19.91 17.59l0-5.45c0-.34-.15-.58-.43-.75L13.45 7.89 15.42 6.76c.17-.09 .31-.09 .48 0L20.48 9.41c1.32 .77 2.21 2.4 2.21 3.98 0 1.82-1.08 3.51-2.78 4.2l0 0zM7.79 12.79l-1.97-1.15c-.17-.09-.24-.24-.24-.43l0-5.28c0-2.57 1.97-4.51 4.63-4.51 1.01 0 1.95 .34 2.74 .94L8.22 5.09c-.29 .17-.43 .41-.43 .75l0 6.96 0 0zm4.24 2.45l-2.82-1.58 0-3.36 2.82-1.58 2.82 1.58 0 3.36-2.82 1.58zm1.81 7.3c-1.01 0-1.95-.34-2.74-.94l4.73-2.74c.29-.17 .43-.41 .43-.75l0-6.96 1.99 1.15c.17 .09 .24 .24 .24 .43l0 5.28c0 2.57-1.99 4.51-4.65 4.51l0 0zM8.15 17.18L3.57 14.54c-1.32-.77-2.21-2.4-2.21-3.98 0-1.85 1.11-3.51 2.81-4.2l0 5.47c0 .34 .15 .58 .43 .75l6 3.48-1.97 1.13c-.17 .09-.31 .09-.48 0zm-.26 3.94c-2.71 0-4.71-2.04-4.71-4.56 0-.19 .02-.38 .05-.58l4.73 2.74c.29 .17 .58 .17 .86 0l6.02-3.48 0 2.28c0 .19-.07 .34-.24 .43l-4.58 2.64c-.62 .36-1.37 .53-2.14 .53l0 0zm5.95 2.85c2.91 0 5.33-2.06 5.88-4.8 2.69-.7 4.42-3.22 4.42-5.78 0-1.68-.72-3.31-2.02-4.49 .12-.51 .19-1.01 .19-1.51 0-3.43-2.78-6-6-6-.65 0-1.27 .09-1.89 .31-1.08-1.05-2.57-1.73-4.2-1.73-2.91 0-5.33 2.06-5.88 4.8-2.69 .69-4.42 3.22-4.42 5.78 0 1.68 .72 3.31 2.02 4.49-.12 .51-.19 1.01-.19 1.51 0 3.43 2.78 6 6 6 .65 0 1.27-.09 1.89-.31 1.08 1.05 2.57 1.73 4.2 1.73z",
		href: (p) => `https://chatgpt.com/?hint=search&q=${q(p)}`,
	},
	{
		name: "Claude",
		icon: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z",
		href: (p) => `https://claude.ai/new?q=${q(p)}`,
	},
	{
		name: "Perplexity",
		icon: "M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z",
		href: (p) => `https://www.perplexity.ai/search?q=${q(p)}`,
	},
	{
		name: "Grok",
		icon: "M9.27 15.27L17.25 9.37C17.64 9.08 18.2 9.2 18.39 9.64C19.37 12.01 18.93 14.86 16.98 16.81C15.03 18.77 12.31 19.2 9.83 18.22L7.12 19.48C11.01 22.14 15.73 21.48 18.68 18.52C21.02 16.18 21.75 12.99 21.07 10.1L21.08 10.11C20.09 5.88 21.32 4.19 23.83 .73C23.89 .64 23.95 .56 24 .48L20.7 3.78V3.77L9.27 15.27ZM7.63 16.7C4.83 14.03 5.32 9.9 7.7 7.52C9.46 5.75 12.34 5.04 14.86 6.09L17.57 4.84C17.08 4.49 16.46 4.11 15.74 3.84C12.5 2.51 8.62 3.17 5.99 5.81C3.45 8.34 2.66 12.25 4.03 15.57C5.05 18.06 3.37 19.82 1.68 21.6C1.09 22.23 .49 22.85 0 23.52L7.62 16.71Z",
		href: (p) => `https://grok.com/?q=${q(p)}`,
	},
	{
		name: "Google AI Mode",
		icon: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
		// udm=50 is the AI Mode tab of Google Search.
		href: (p) => `https://www.google.com/search?udm=50&q=${q(p)}`,
	},
];

/** What both prompts tell the assistant to do with a question about a feature. */
const FEATURE_RULE =
	` When I ask whether ${SITE_NAME} can do something: if the docs show it, say yes and link the page. If they ` +
	`don't show it, tell me so and suggest I email ${SUPPORT_EMAIL} to request the feature, and the ` +
	`${SITE_NAME} team will bring it.`;

/** The home page prompt: the assistant reads the docs, explains the product, then takes questions. */
export function homePrompt() {
	const docs = PUBLISHED_DOCS_URL;
	return (
		`I'm looking at ${SITE_NAME}. Read its documentation, starting with ${docs}llms.txt ` +
		`(the complete text is at ${docs}llms-full.txt). Then tell me, briefly, what ${SITE_NAME} is, who it is for, ` +
		`the problems it solves and why it is worth a look. Use only what the docs say, and tell me when they don't ` +
		`cover something. Then say you are ready, and answer my questions about ${SITE_NAME}, linking the docs page ` +
		`behind each answer.` +
		FEATURE_RULE
	);
}

/** The prompt for one documentation page, given the published URL of its markdown. */
export function pagePrompt(markdownUrl: string) {
	return (
		`I'm reading a page of the ${SITE_NAME} documentation: ${markdownUrl}. Read it, then tell me in a few lines ` +
		`what it covers and what I can do with it. Then answer my questions about it. When the page doesn't cover ` +
		`something, look it up in the rest of the docs (${PUBLISHED_DOCS_URL}llms.txt) and link the page you used. ` +
		`Use only what the docs say.` +
		FEATURE_RULE
	);
}
