/**
 * The team's test link on GitHub Pages (.github/workflows/github-pages.yml). It serves ready-made files from a
 * subfolder, so the workflow sets PAGES_BASE_PATH (e.g. "/Galsoft_websites/Myshopza") for its build. Everywhere else
 * it is not set, and the site builds and runs as usual.
 */
export const TEST_LINK_BASE = process.env.PAGES_BASE_PATH ?? "";

/** Adds the subfolder to a plain link such as "/#apps". Next's own <Link> already does this by itself. */
export function withBase(href: string) {
  return href.startsWith("/") ? TEST_LINK_BASE + href : href;
}

/** The same for the links inside a page's ready-made HTML (src/content/legal). */
export function withBaseInHtml(html: string) {
  return html.replaceAll('href="/', `href="${TEST_LINK_BASE}/`);
}
