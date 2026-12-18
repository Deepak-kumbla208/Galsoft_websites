import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { OpenTocOnDesktop } from "@/components/legal-toc";
import { withBaseInHtml } from "@/lib/test-link";
import "@/content/legal/legal.css";

/**
 * The frame for the Privacy Policy, Terms & Conditions and Support pages: the site header and footer (their links lead
 * back to the home page's sections), then the page exactly as in the approved export (myshopza-website.zip): the
 * green title band, the "On this page" list and the text, with the export's own styles (src/content/legal/legal.css).
 */

export const HOME_NAV = [
  ["/#any-shop", "Who it's for"],
  ["/#apps", "Apps"],
  ["/#details", "Features"],
  ["/#integrations", "Integrations"],
  ["/#questions", "FAQ"],
] as const;

const HOME_FOOTER = [
  ["Explore", [["/#apps", "The platform"], ["/#order", "One order"], ["/#details", "In detail"]]],
  ["MyShopza", [["/#any-shop", "Any shop"], ["/#brand", "Your brand"], ["/#security", "Security"], ["/#integrations", "Integrations"], ["/#questions", "Questions"]]],
] as const;

/** One page's HTML from the export: the title band, the contents list items and the text. */
export interface LegalContent {
  hero: string;
  toc: string;
  article: string;
}

export function LegalPage({ content }: { content: LegalContent }) {
  return (
    <>
      <SiteHeader nav={HOME_NAV} demoOnly demoHref="/#contact" />
      <main id="top">
        <div className="doc-hero">
          <div dangerouslySetInnerHTML={{ __html: withBaseInHtml(content.hero) }} />
        </div>
        <div className="doc-wrap">
          <div className="doc-grid">
            <nav className="doc-toc" aria-label="On this page">
              <div>
                <details>
                  <summary>On this page</summary>
                  <ol dangerouslySetInnerHTML={{ __html: withBaseInHtml(content.toc) }} />
                </details>
              </div>
            </nav>
            <OpenTocOnDesktop />
            <article className="doc" dangerouslySetInnerHTML={{ __html: withBaseInHtml(content.article) }} />
          </div>
        </div>
      </main>
      <SiteFooter cols={HOME_FOOTER} demoHref="/#contact" />
    </>
  );
}
