export const SITE_ORIGIN =
  process.env.SITE_ORIGIN ||
  process.env.PUBLIC_SITE_ORIGIN ||
  "https://docs.wpanchorbay.com";

export const BASE_PATH = "/cartbay";

export const REPO_URL =
  process.env.DOCS_REPO_URL ??
  "";

export const LOGO_SVG_PATH = "./src/assets/wpanchorbay-icon.svg";

/** The favicon, as a path under public/ (Starlight adds the base path itself). */
export const FAVICON_PATH = "/assets/cartbay-icon.svg";

/** Absolute site-relative path to the icon used as the page favicon and navbar logo. */
export const ICON_HREF = `${BASE_PATH}${FAVICON_PATH}`;

/** The share image (1200x630) every page points at. */
export const OG_IMAGE_PATH = "/assets/CartBay-Documentation-OG.png";
export const OG_IMAGE_ALT = "CartBay Documentation, by WPAnchorBay";

/** Absolute site-relative path to the OpenGraph share image. */
export const OG_IMAGE_HREF = `${BASE_PATH}${OG_IMAGE_PATH}`;

export const WPANCHORBAY_URL = "https://wpanchorbay.com";
export const WPANCHORBAY_PROJECT_LANDING_URL = "https://wpanchorbay.com/plugins/cartbay/";

export function buildAbsoluteUrl(pathname = "/") {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(`${BASE_PATH}${normalizedPath}`, SITE_ORIGIN).toString();
}
