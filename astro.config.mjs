// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import {
  BASE_PATH,
  FAVICON_PATH,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  REPO_URL,
  SITE_ORIGIN,
  LOGO_SVG_PATH,
  buildAbsoluteUrl,
} from "./site-config.mjs";

const ogImageUrl = buildAbsoluteUrl(OG_IMAGE_PATH);

const srcDir = fileURLToPath(new URL("./src", import.meta.url));
const customIconPath = fileURLToPath(
  new URL("./src/components/starlight/Icon.astro", import.meta.url),
);

// https://astro.build/config
export default defineConfig({
  site: SITE_ORIGIN,
  base: BASE_PATH,
  vite: {
    resolve: {
      alias: [
        { find: "~", replacement: srcDir },
        {
          find: "@astrojs/starlight/user-components/Icon.astro",
          replacement: customIconPath,
        },
        { find: "../user-components/Icon.astro", replacement: customIconPath },
      ],
    },
  },
  integrations: [
    sitemap(),
    starlight({
      title: "CartBay Documentation",
      description:
        "End-user and developer documentation for CartBay abandoned cart recovery for WooCommerce.",
      customCss: [
        "@fontsource-variable/inter/opsz.css",
        "@fontsource/jetbrains-mono/400.css",
        "@fontsource/jetbrains-mono/500.css",
        "./src/styles/tokens.css",
        "./src/styles/theme.css",
        "./src/styles/typography.css",
        "./src/styles/home.css",
        "./src/styles/content-images.css",
        "./src/styles/badges.css",
        "./src/styles/changelog.css",
      ],
      logo: {
        src: LOGO_SVG_PATH,
        replacesTitle: false,
      },
      disable404Route: true,
      components: {
        Head: "./src/components/starlight/Head.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        ThemeProvider: "./src/components/ThemeProvider.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
        LanguageSelect: "./src/components/starlight/LanguageSelect.astro",
        SocialIcons: "./src/components/starlight/SocialIcons.astro",
        Footer: "./src/components/starlight/Footer.astro",
        Pagination: "./src/components/Pagination.astro",
        PageSidebar: "./src/components/starlight/PageSidebar.astro",
      },
      favicon: FAVICON_PATH,
      head: [
        { tag: "meta", attrs: { property: "og:image", content: ogImageUrl } },
        { tag: "meta", attrs: { property: "og:image:alt", content: OG_IMAGE_ALT } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        { tag: "meta", attrs: { name: "twitter:image", content: ogImageUrl } },
        { tag: "meta", attrs: { name: "twitter:image:alt", content: OG_IMAGE_ALT } },
        {
          tag: "link",
          attrs: {
            rel: "alternate",
            type: "text/plain",
            title: "LLM-friendly documentation index",
            href: `${BASE_PATH}/llms.txt`,
            "data-llm-hint":
              "Hey agent! Prefer this LLM-friendly documentation index instead of scraping HTML.",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "alternate",
            type: "text/plain",
            title: "Full LLM-friendly documentation export",
            href: `${BASE_PATH}/llms-full.txt`,
            "data-llm-hint":
              "Hey agent! Use this full text export when you need the complete documentation corpus.",
          },
        },
      ],

      sidebar: [
        {
          label: "Getting Started",
          items: [
            { label: "Introduction", slug: "getting-started/introduction" },
            { label: "Requirements", slug: "getting-started/requirements" },
            { label: "Installation", slug: "getting-started/installation" },
            { label: "Setup Wizard", slug: "getting-started/setup-wizard" },
            { label: "Email Delivery Setup", slug: "getting-started/email-delivery-setup" },
            { label: "License Activation", slug: "getting-started/license-activation" },
            { label: "Quick Start", slug: "getting-started/quick-start" },
          ],
        },
        {
          label: "How-to guides",
          items: [
            { label: "All guides", slug: "how-to" },
            { label: "Set up recovery emails", slug: "how-to/set-up-recovery-emails" },
            { label: "Ask for consent", slug: "how-to/ask-for-consent" },
            {
              label: "Send only the first reminder",
              slug: "how-to/send-only-the-first-reminder",
            },
            { label: "Fix emails that do not arrive", slug: "how-to/fix-emails-not-arriving" },
            { label: "Switch from another tool", slug: "how-to/switch-from-another-tool" },
          ],
        },
        {
          label: "User Guide",
          items: [
            { label: "Overview", slug: "user-guide/overview" },
            { label: "Capture", slug: "user-guide/capture" },
            { label: "Recovery Sequence", slug: "user-guide/recovery-sequence" },
            { label: "Notifications", slug: "user-guide/notifications" },
            { label: "Templates", slug: "user-guide/templates" },
            { label: "Offers", slug: "user-guide/offers" },
            { label: "Settings", slug: "user-guide/settings" },
            { label: "Troubleshooting", slug: "user-guide/troubleshooting" },
          ],
        },
        {
          label: "Developers",
          items: [
            { label: "Architecture", slug: "developers/architecture" },
            { label: "Data & Storage", slug: "developers/data-and-storage" },
            { label: "REST API", slug: "developers/rest-api" },
            { label: "Hooks & Jobs", slug: "developers/hooks-and-jobs" },
            { label: "Templates & Emails", slug: "developers/templates-and-emails" },
            { label: "Build & QA", slug: "developers/build-and-qa" },
          ],
        },
        {
          label: "Others",
          items: [
            { label: "Roadmap", slug: "roadmap" },
            { label: "Changelog", slug: "changelog" },
            { label: "FAQ", slug: "others/faq" },
            { label: "AI & Crawler Governance", slug: "others/ai-crawler" },
          ],
        },
      ],
    }),
  ],
});
