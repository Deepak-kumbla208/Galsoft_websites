import { ArrowRight, ArrowUp, Menu, X } from "@/components/icons";
import Image from "next/image";
import Link from "next/link";
import footerDoodles from "@/assets/brand/footer-doodles.svg";
import logoWhite from "@/assets/brand/myshopza-logo-white.svg";
import logo from "@/assets/brand/myshopza-logo.svg";
import { Button } from "@/components/ds";
import { withBase } from "@/lib/test-link";

/** Page frame (development step 4): header, footer and the shared section band. */

export const NAV = [
  ["#platform", "Platform"],
  ["#industries", "Industries"],
  ["#capabilities", "Capabilities"],
  ["#benefits", "Benefits"],
  ["#faq", "Questions"],
] as const;

type NavLinks = readonly (readonly [href: string, label: string])[];
type FooterColumns = readonly (readonly [title: string, links: NavLinks])[];

const FOOTER: FooterColumns = [
  ["Platform", [["#platform", "Storefront"], ["#platform", "Dashboard"], ["#platform", "Rider app"]]],
  ["Product", [["#industries", "Industries"], ["#capabilities", "Capabilities"], ["#integrations", "Integrations"], ["#plans", "Plans"]]],
  ["Help", [["#faq", "Questions"], ["#contact", "Book a demo"]]],
];

/**
 * The official logo, as supplied. On basil-deep (the footer) the blue wordmark would disappear, so the white version
 * is used there; it follows the official dark-background logo.
 */
export function Logo({ inverse }: { inverse?: boolean }) {
  const size = "h-[34px] w-auto max-[370px]:h-[28px] sm:h-14";
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="MyShopza home">
      {inverse ? (
        <Image src={logoWhite} alt="MyShopza" className={size} />
      ) : (
        <Image src={logo} alt="MyShopza" className={size} priority />
      )}
    </Link>
  );
}

/** `nav` lists this page's own sections. The header has one action: "Build your store", or "Book a demo" with `demoOnly`. */
export function SiteHeader({ nav = NAV, demoOnly = false, demoHref = "#contact" }: { nav?: NavLinks; demoOnly?: boolean; demoHref?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      {/* Logo on the left, the links in the exact middle of the page, one green button on the right */}
      <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-4 sm:px-6 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {nav.map(([href, label]) => (
            <a key={href} href={withBase(href)} className="whitespace-nowrap rounded-pill px-2 py-2 text-[14px] font-semibold text-ink hover:bg-surface-sunken xl:px-4 xl:text-[15px]">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button href={demoHref} className="max-sm:px-4">{demoOnly ? "Book a demo" : "Build your store"}</Button>
          <details className="group relative lg:hidden">
            <summary aria-label="Menu" className="grid size-10 cursor-pointer list-none place-items-center rounded-pill hover:bg-surface-sunken">
              <Menu className="size-5 group-open:hidden" aria-hidden />
              <X className="hidden size-5 group-open:block" aria-hidden />
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-12 w-60 rounded-md border border-line bg-surface-raised p-2 shadow-card">
              {nav.map(([href, label]) => (
                <a key={href} href={withBase(href)} className="block rounded-sm px-4 py-2.5 text-[15px] font-semibold hover:bg-surface-sunken">
                  {label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

/** A full-width band: white, sunken, or the one basil-deep band per page. */
export function Section({
  id,
  tone = "surface",
  children,
  className = "",
  sectionClassName = "",
}: {
  id?: string;
  tone?: "surface" | "sunken" | "cream" | "deep";
  children: React.ReactNode;
  className?: string;
  /** Extra classes for the full-width <section> itself (e.g. a background image), not the inner content column. */
  sectionClassName?: string;
}) {
  const bg = tone === "deep" ? "on-deep bg-basil-deep text-on-basil-deep" : tone === "sunken" ? "bg-surface-sunken" : tone === "cream" ? "bg-mango-soft" : "bg-surface";
  return (
    <section id={id} className={`scroll-mt-16 py-20 md:py-32 ${bg} ${sectionClassName}`}>
      <div className={`mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
    </section>
  );
}

/**
 * The footer: a short promise with a way to book a demo and the page's links, then the copyright with a way back to the top.
 */
/** The legal and help pages, linked at the foot of every page. */
const LEGAL = [
  ["/support", "Support"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms & Conditions"],
] as const;

export function SiteFooter({ cols = FOOTER, demoHref = "#contact" }: { cols?: FooterColumns; demoHref?: string }) {
  // "Book a demo" already has its own button above, so it is left out of the link columns.
  const groups = cols
    .map(([title, group]) => [title, group.filter(([href]) => !href.endsWith("#contact") && href !== "#top")] as const)
    .filter(([, group]) => group.length > 0);
  return (
    <footer className="on-deep relative isolate overflow-hidden bg-[#04301f] text-on-basil-deep">
      {/* Chalk doodles of shop things (carts, bags, parcels, a scooter, a storefront…), tiled at 380px and faded to 14%.
          No gradients or grids anywhere on the site. The tile is footer-doodles.svg. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.14]"
        style={{ backgroundImage: `url(${footerDoodles.src})`, backgroundSize: "380px" }}
      />
      <div className="mx-auto w-full max-w-content px-4 pt-12 sm:px-6 md:pt-14 lg:px-8">
        {/* One row: the logo, the promise, and a way to book a demo. Then the page's links in a row across the full width. */}
        <div className="grid gap-8 border-b border-on-basil-deep/15 pb-8">
          <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
            <Link href="/" aria-label="MyShopza home" className="w-fit">
              <Image src={logoWhite} alt="MyShopza" className="h-12 w-auto sm:h-14" />
            </Link>
            <p className="font-display text-[24px] font-bold leading-[32px] tracking-[-0.02em] text-white sm:text-[28px] sm:leading-[36px] lg:border-l lg:border-on-basil-deep/15 lg:pl-12">
              Your store, your riders, your customers.
            </p>
            <a
              href={withBase(demoHref)}
              className="group inline-flex w-fit items-center gap-2 rounded-pill bg-mango px-6 py-3 text-sm font-bold text-on-mango transition-colors hover:bg-[#ffc453]"
            >
              Book a demo
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <nav aria-label="Footer" className="grid gap-5 border-t border-on-basil-deep/15 pt-7 lg:flex lg:justify-between lg:gap-12">
            {groups.map(([title, group]) => (
              <div key={title} className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
                <p className="shrink-0 text-xs font-bold uppercase tracking-[0.08em] text-on-basil-deep/50">{title}</p>
                <ul className="flex flex-wrap gap-x-8 sm:gap-y-2">
                  {group.map(([href, label]) => (
                    <li key={label}>
                      <a href={withBase(href)} className="inline-block py-3 text-[15px] text-on-basil-deep-muted transition-colors hover:text-on-basil-deep sm:py-0">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
      <div className="mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-5 text-sm text-on-basil-deep-muted">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
          <p>© {new Date().getFullYear()} MyShopza</p>
          <ul aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="underline-offset-2 transition-colors hover:text-on-basil-deep hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid size-10 place-items-center rounded-full border border-on-basil-deep/30 transition-colors hover:bg-on-basil-deep hover:text-basil-deep"
          >
            <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
