import type { Metadata } from "next";
import { Fragment } from "react";
import { Blocks, Check, Clock, Languages, LayoutDashboard, LayoutTemplate, MapPin, MessageCircle } from "@/components/icons";
import auditLog from "@/assets/screens/admin-audit.webp";
import { Accordion, Button, SectionHeader } from "@/components/ds";
import { ShopTypes, YourWay } from "@/components/any-shop";
import { AdminDashboardShowcase } from "@/components/products/admin-dashboard-showcase";
import { CustomerAppShowcase } from "@/components/products/customer-app-showcase";
import { RiderAppShowcase } from "@/components/products/rider-app-showcase";
import { AppExplorer } from "@/components/products/app-explorer";
import { BrandSwitcher } from "@/components/products/brand-switcher";
import { Connections } from "@/components/products/connections";
import { DemoForm } from "@/components/products/demo-form";
import { ErpPos } from "@/components/products/erp-pos";
import { WindowFrame } from "@/components/products/device";
import { HeroStage } from "@/components/products/hero-stage";
import { OrderJourney } from "@/components/products/order-journey";
import { Motion } from "@/components/products/motion";
import { Problems } from "@/components/products/problems";
import { Section, SiteFooter, SiteHeader } from "@/components/site-frame";
import { CONTACT } from "@/lib/contact";
import { TEST_LINK_BASE } from "@/lib/test-link";

/**
 * The products page, built around real MyShopza screens with sample data (src/assets/screens).
 * Figures and features come from "50 MyShopza features for marketing" (25 November 2026). It names no plans, prices or
 * currencies, and makes no speed claims.
 */

export const metadata: Metadata = {
  title: { absolute: "MyShopza: your own online store, with delivery built in" },
  description: "A shopping app for your customers, one dashboard for all your stores and a rider app for your delivery team. Set up your store in 20 minutes.",
};

const NAV = [
  ["#any-shop", "Who it's for"],
  ["#apps", "Apps"],
  ["#details", "Features"],
  ["#integrations", "Integrations"],
  ["#questions", "FAQ"],
] as const;

const FOOTER = [
  ["Explore", [["#apps", "Apps"], ["#order", "One order"], ["#details", "Features"]]],
  ["MyShopza", [["#any-shop", "Who it's for"], ["#brand", "Your brand"], ["#security", "Security"], ["#integrations", "Integrations"], ["#questions", "FAQ"], ["#contact", "Book a demo"]]],
] as const;

const FACTS = [
  { icon: Clock, value: "20 min", label: "to set up your store" },
  { icon: LayoutTemplate, value: "14", label: "ready-made home page sections" },
  { icon: MapPin, value: "50 m", label: "GPS check at the customer's door" },
];

const SECURITY = [
  ["MFA security", "One-time passwords at sign-in, and payment keys sealed once saved and never shown again."],
  ["Locked after 5 failed attempts", "Staff passwords are always sent encrypted."],
  ["Your data stays yours", "Each shop's data is kept separate from every other shop's."],
  ["Every change logged", "See who changed what, and when, with the values before and after."],
];

const QUESTIONS = [
  { q: "Who is MyShopza for?", a: "Any business that sells to customers: groceries, clothing, medicines, hardware and tools, electronics, beauty, pet supplies and more. One store or many, all under one business name." },
  { q: "How quickly can I get started?", a: "You can set up your store in about 20 minutes: add your logo and colours, import your products and set your delivery area." },
  { q: "Do my customers have to install an app?", a: "No. They can shop in a web browser, or use the app on Android or iOS." },
  { q: "Where does the money from online orders go?", a: "Straight into your own payment account. You connect your own Razorpay or PayU account from the admin dashboard and test it there." },
  { q: "Can I run more than one store?", a: "Yes. Manage and maintain all your stores from one dashboard. Customers see one shop, while each store keeps its own stock, opening hours, delivery area and riders. Every order goes to the nearest store that covers the address." },
  { q: "Do I need my own delivery riders?", a: "No. Use the rider app with your own delivery team, or integrate third-party delivery partners. Customers can also collect their order from a store." },
  { q: "Does MyShopza work with my ERP or POS?", a: "Yes. MyShopza works with our own MyShoptill POS and IERP, and can integrate with the ERP or POS you already use, so products, stock and sales stay in step." },
  { q: "Does MyShopza support other languages?", a: "Yes. MyShopza supports multiple languages, so you can serve customers in the language they prefer." },
  { q: "Can I bring in the products I already have?", a: "Yes. Import them from Excel or CSV, and preview everything before it's saved." },
  { q: "How much does it cost?", a: "Pricing depends on the plan and features you choose. Book a demo and we'll recommend the right plan for your shop." },
];

/** The four reasons to choose MyShopza, under the hero buttons. Each card jumps to the part of the page that shows it. */
/**
 * One proof point, set in the section it supports (setup time beside the demo form, the dashboard with the apps, and
 * so on), rather than grouped in the hero.
 */
function ProofBadge({ icon: Icon, value, label, tint, className = "" }: { icon: typeof Clock; value: string; label: string; tint: string; className?: string }) {
  return (
    <p data-reveal className={`inline-flex w-fit items-center gap-2 text-[17px] leading-7 text-ink-muted ${className}`}>
      <Icon className={`size-5 shrink-0 ${tint}`} strokeWidth={2.2} aria-hidden />
      <span>
        <strong className="font-bold text-ink">{value}</strong> {label}
      </span>
    </p>
  );
}

const HEADLINE = ["Your", "own", "online", "store,", "with"];
const HEADLINE_GREEN = ["delivery", "built", "in."];

/** The page width (same edge as the header, every Section and the footer), for sections that set their own band. */
const WIDE = "mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8";

export default function ProductsPage() {
  return (
    <>
      <Motion />
      <SiteHeader nav={NAV} demoOnly />
      <main id="top" className="overflow-x-clip">
        <section className="relative isolate pb-12 pt-10 md:pb-20 md:pt-14">
          <div className="mx-auto grid w-full max-w-[980px] justify-items-center gap-6 px-4 pb-16 text-center md:pb-24 lg:pb-28">
            <h1
              aria-label="Your own online store, with delivery built in."
              className="font-display text-[42px] font-extrabold leading-[46px] tracking-[-0.035em] sm:text-[64px] sm:leading-[68px] xl:text-[80px] xl:leading-[84px]"
            >
              {HEADLINE.map((word, i) => (
                <Fragment key={word}>
                  <span aria-hidden className="hero-word" style={{ animationDelay: `${120 + i * 70}ms` }}>
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
              <span aria-hidden className="relative inline-block text-basil sm:whitespace-nowrap">
                {HEADLINE_GREEN.map((word, i) => (
                  <Fragment key={word}>
                    {i > 0 && " "}
                    <span className="hero-word" style={{ animationDelay: `${470 + i * 70}ms` }}>
                      {word}
                    </span>
                  </Fragment>
                ))}
              </span>
            </h1>
            <p className="hero-fade max-w-[58ch] text-lg leading-7 text-ink-muted [animation-delay:650ms] sm:text-xl sm:leading-8">
              A shopping app for your customers, one dashboard for all your stores and a delivery app for your riders, all under your own brand.
            </p>
            <div className="hero-fade flex flex-wrap justify-center gap-3 [animation-delay:800ms]">
              <Button href="#contact" size="lg" arrow>
                Book a demo
              </Button>
              <Button href="#apps" size="lg" variant="outline">
                See the platform
              </Button>
            </div>
          </div>
          <HeroStage />
        </section>


        {/* Fades in from the hero's white to cream over the top 24rem, mirroring the cream-to-white fade at the top of
            #problems below (a deliberate one-off exception to the site's flat-colour rule). */}
        <Section
          id="any-shop"
          tone="cream"
          sectionClassName="bg-[linear-gradient(to_bottom,var(--color-surface),var(--color-mango-soft)_24rem)] pb-12 md:pb-16"
        >
          <ShopTypes
            title="One platform for every business that sells"
            lead="Clothes, medicines, tools or anything else you sell. You choose the products, categories, banners and rules."
          >
            <ProofBadge icon={Languages} value="Any language" label="for every customer" tint="text-sky" />
          </ShopTypes>
          <div className="mt-16 md:mt-20">
            <YourWay />
          </div>
        </Section>

        {/* Top padding is needed: the section above is cream, so its own bottom padding doesn't separate this white
            section's heading from the colour edge. The background fades from that cream to white over the top 24rem
            so there's no hard edge (a deliberate one-off exception to the site's flat-colour rule). No bottom
            padding: the pinned track ends exactly where the next section's own top padding starts. */}
        <section
          id="problems"
          className="scroll-mt-16 bg-[linear-gradient(to_bottom,var(--color-mango-soft),var(--color-surface)_24rem)] pt-16 md:pt-24"
        >
          <div className={WIDE}>
            <div className="mb-10 md:mb-12">
              <SectionHeader
                align="center"
                wide
                title="The problems shops face, solved"
                lead="MyShopza gives your business its own online store, in your own name, with everything you need to run it and deliver."
              />
            </div>
            <Problems />
          </div>
        </section>

        <section className="pb-20 pt-28 md:pb-32 md:pt-40">
          <div id="apps" className={`scroll-mt-24 ${WIDE}`}>
            <div className="mb-8 grid justify-items-center gap-3">
              <SectionHeader align="center" title="Three apps and a dashboard" />
              <ProofBadge icon={LayoutDashboard} value="1 dashboard" label="for all your stores" tint="text-[#b86e00]" />
            </div>
            <div data-reveal>
              <AppExplorer />
            </div>
          </div>
        </section>

        <Section id="order" tone="deep">
          <OrderJourney />
        </Section>

        <Section id="details">
          <CustomerAppShowcase />
        </Section>
        {/* Same soft fade as #any-shop: white to cream over the top 24rem, then back to white over the bottom 24rem, so the
            white sections either side meet it without a hard edge (the same one-off exception to the flat-colour rule). */}
        <Section
          tone="cream"
          sectionClassName="bg-[linear-gradient(to_bottom,var(--color-surface),var(--color-mango-soft)_24rem,var(--color-mango-soft)_calc(100%-24rem),var(--color-surface))] py-8!"
        >
          <AdminDashboardShowcase />
        </Section>
        <Section>
          <RiderAppShowcase />
          <div data-reveal className="mt-16">
            <dl data-stagger className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FACTS.map(({ icon: Icon, value, label }) => (
                <div data-reveal key={label} className="flex flex-col rounded-lg bg-basil-soft p-6 sm:p-8">
                  <span className="mb-8 grid size-12 place-items-center rounded-md bg-basil text-on-basil">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="flex flex-col-reverse gap-2">
                    <dt className="max-w-[24ch] text-base leading-6 text-ink-muted">{label}</dt>
                    <dd data-count={value} className="whitespace-nowrap font-display text-[44px] font-extrabold leading-none tracking-[-0.04em] text-basil-strong tabular-nums sm:text-[48px] xl:text-[64px]">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-center text-sm text-ink-muted">Some features depend on your plan.</p>
          </div>
        </Section>

        <section id="brand" className="scroll-mt-16">
          <div data-reveal className={WIDE}>
            <BrandSwitcher />
          </div>
        </section>

        <Section id="security">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <SectionHeader title="Secure by design" />
              <dl data-stagger className="mt-8 grid gap-5">
                {SECURITY.map(([title, text]) => (
                  <div data-reveal="left" key={title} className="grid grid-cols-[22px_1fr] gap-x-3">
                    <Check className="row-span-2 mt-0.5 size-[22px] text-basil" strokeWidth={2.5} aria-hidden />
                    <dt className="text-lg font-bold leading-7">{title}</dt>
                    <dd className="text-base leading-6 text-ink-muted">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal="right" className="overflow-hidden rounded-lg bg-basil-soft pl-5 pt-5 sm:pl-10 sm:pt-10">
              <WindowFrame src={auditLog} alt="The audit log: who changed what, and when" sizes="(min-width: 1024px) 800px, 760px" className="w-[760px] max-w-none rounded-r-none rounded-b-none lg:w-[112%]" />
            </div>
          </div>
        </Section>

        <Section id="integrations" tone="sunken">
          <SectionHeader wide title="Connects to your own accounts" lead="Payments and messages run through your own accounts, in your name.">
            <ProofBadge icon={Blocks} value="ERP + POS" label="MyShoptill, IERP and more" tint="text-basil-deep" className="mt-1" />
          </SectionHeader>
          <div data-reveal className="mt-10">
            <Connections />
          </div>
          <div data-reveal className="mt-14 md:mt-16">
            <ErpPos />
          </div>
        </Section>

        <Section id="questions">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader title="Questions shop owners ask" />
            </div>
            <div data-reveal className="border-t border-line">
              {QUESTIONS.map(({ q, a }, i) => (
                <Accordion key={q} question={q} defaultOpen={i === 0}>
                  {a}
                </Accordion>
              ))}
            </div>
          </div>
        </Section>

        <Section id="contact" tone="sunken">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
            <div className="grid gap-6">
              <SectionHeader
                title={
                  <>
                    See your business come to life with <span className="text-basil">MyShopza</span>
                  </>
                }
              />
              <p className="max-w-[46ch] text-[19px] leading-[30px] text-ink-muted">
                Tell us about your business, products and current sales process. We&apos;ll showcase a personalized MyShopza experience featuring your products, brand identity and business requirements.
              </p>
              <ProofBadge icon={Clock} value="20 min" label="to set up your store" tint="text-basil" />
            </div>
            <div data-reveal="right">
              <DemoForm email={CONTACT.email} testSite={TEST_LINK_BASE !== ""} />
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter cols={FOOTER} />
      {CONTACT.whatsapp && (
        <a
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with MyShopza on WhatsApp"
          className="fixed bottom-5 right-5 z-20 grid size-14 place-items-center rounded-full border-2 border-surface bg-basil text-on-basil shadow-float hover:bg-basil-deep"
        >
          <MessageCircle className="size-6" aria-hidden />
        </a>
      )}
    </>
  );
}
