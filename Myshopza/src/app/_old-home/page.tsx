import {
  ArrowRight,
  Bike,
  Boxes,
  ChartColumn,
  Check,
  CreditCard,
  FileSpreadsheet,
  Gauge,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  ShoppingCart,
  Shuffle,
  Smartphone,
  TrendingUp,
} from "@/components/icons";
import Link from "next/link";
import { Accordion, Button, SectionHeader, StatCard, StatusPill, type OrderStage } from "@/components/ds";
import { ShopTypes, YourWay } from "@/components/any-shop";
import { HeroCollage } from "@/components/hero-collage";
import { Motion } from "@/components/products/motion";
import { ShopTicker } from "@/components/products/ticker";
import { Section, SiteFooter, SiteHeader } from "@/components/site-frame";
import { CONTACT } from "@/lib/contact";
import { Fragment, type CSSProperties } from "react";

/**
 * NOT SERVED: the former home page, kept for reference. Folders starting with "_" are not routes in Next.js; the home
 * page is now src/app/page.tsx (the former products page). To bring this back, move it to a routed folder.
 *
 * The MyShopza home page, in six parts: 1. hero, 2. platform overview (the three connected apps), 3. industry
 * solutions, 4. core capabilities, 5. business benefits, 6. the closing call to action (with the questions just before
 * it). Every claim is a product feature; figures carry their source; mocks are labelled sample data. Edit the copy in
 * the lists below.
 */

// Shows an email button in the closing section ("Book a demo") once the address is set in src/lib/contact.ts.
const CONTACT_EMAIL = CONTACT.email;

const delay = (i: number) => ({ "--d": `${i * 90}ms` }) as CSSProperties;

// 2. Platform overview
const APPS = [
  { icon: Smartphone, title: "Storefront", text: "Your customers browse, fill a cart, choose express, a slot or pickup, and pay, in an app with your name on it." },
  { icon: LayoutDashboard, title: "Dashboard", text: "Your team runs orders, stock, riders, coupons and settings for every store, from one place." },
  { icon: Bike, title: "Rider app", text: "Your riders pick up, follow each trip stop by stop and record cash on delivery." },
];

const STEPS = [
  { title: "Set up your business", text: "Add your brand, your stores and their delivery areas, then your products by hand or from a spreadsheet." },
  { title: "Take orders", text: "Customers order in your app. Your team accepts, prepares and hands each order to a rider." },
  { title: "Deliver and grow", text: "Riders deliver in minutes. Coupons, combos and back-in-stock alerts bring customers back." },
];

const SAMPLE_ORDERS: [string, OrderStage][] = [
  ["QK01004", "preparing"],
  ["QK01003", "out_for_delivery"],
  ["QK01001", "delivered"],
];

// 4. Core capabilities
const CAPABILITIES = [
  { icon: ShoppingCart, title: "Ordering", items: ["Express, scheduled slots or pickup", "Substitutes when an item runs out", "Live tracking for every order"] },
  { icon: LayoutDashboard, title: "Management", items: ["Many stores under one business", "Roles for managers, packers and riders", "An audit log of every change"] },
  { icon: CreditCard, title: "Payments", items: ["Cards, PayNow and wallet credit", "Paid into your own account", "Cash on delivery tracked per order"] },
  { icon: Boxes, title: "Inventory", items: ["Stock per store, with its history", "Low-stock emails", "Transfers between stores"] },
  { icon: Bike, title: "Delivery", items: ["Trips planned stop by stop", "A delivery area and fee per store", "A GPS check and photo at the door"] },
  { icon: ChartColumn, title: "Analytics", items: ["Sales by day, item and hour", "Report exports", "A GST invoice for every order"] },
];

const INTEGRATIONS = [
  { icon: CreditCard, group: "Payments", items: ["Razorpay", "PayNow", "Cards", "Cash on delivery", "Wallet"] },
  { icon: MapPin, group: "Maps", items: ["Google Maps", "Delivery radius", "Rider navigation"] },
  { icon: MessageCircle, group: "Messages", items: ["SMS codes", "Email", "Push", "WhatsApp links"] },
  { icon: FileSpreadsheet, group: "Data", items: ["Spreadsheet import", "Report exports", "Picture uploads"] },
];

// 5. Business benefits
const BENEFITS = [
  {
    icon: Shuffle,
    title: "Flexibility",
    lead: "Sell what you sell, the way you sell it.",
    items: ["Any products, categories and banners", "Your own brand in all three apps", "Express, slots or pickup, store by store"],
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    lead: "Start with one store and grow to many.",
    items: ["Add stores under one business name", "Switch on modules as you grow", "Orders go to the nearest store"],
  },
  {
    icon: Gauge,
    title: "Operational efficiency",
    lead: "Less time on the phone, more orders out the door.",
    items: ["Every order on one board", "Products imported from a spreadsheet", "Customers track orders themselves"],
  },
];

const FACTS = [
  { value: "3 apps", label: "Storefront, dashboard and rider app", source: "Included for every business" },
  { value: "~20 min", label: "Express delivery from the nearest open store", source: "The time customers see at checkout" },
  { value: "15 min", label: "For a customer to finish an online payment", source: "Then the order and its stock are released" },
];

const MODULES: [string, boolean][] = [
  ["Storefront, orders and stock", true],
  ["Rider app and delivery trips", true],
  ["Promotions and coupons", true],
  ["Several stores", true],
  ["Scheduled delivery slots", true],
  ["Loyalty", false],
  ["Subscriptions", false],
];

const FAQ = [
  { q: "Who is MyShopza for?", a: "Any business that wants to take orders online and deliver from its own stores, under its own brand: groceries, clothing, medicines, hardware and tools, electronics and more, from one store to many." },
  { q: "Do I need to write code?", a: "No. You set up your brand, products, stores, delivery fees and slots from the dashboard, or import your products from a spreadsheet." },
  { q: "Which payments can I accept?", a: "Cash on delivery, PayNow and cards through Razorpay, and wallet credit. Each business connects its own payment account." },
  { q: "Can I run more than one store?", a: "Yes. Each store has its own stock, opening hours and delivery radius, and each order goes to the nearest store that can serve it." },
  { q: "How much does it cost?", a: "Each feature is a module we switch on for your business. Plans are being finalised; book a demo and we'll take you through the options." },
];

export default function Home() {
  return (
    <>
      <Motion />
      <SiteHeader />
      <main id="top" className="overflow-x-clip">
        <Hero />
        <ShopTicker className="" />
        <Platform />
        <Industries />
        <Capabilities />
        <Benefits />
        <Questions />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}

// 1. Hero
function Hero() {
  const lines: [string, boolean][] = [
    ["Sell anything.", false],
    ["Customize everything.", true],
  ];
  let w = 0;
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative mx-auto grid w-full max-w-content items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
        <div className="space-y-7">
          <p className="hero-fade inline-flex items-center gap-2.5 rounded-pill border border-line bg-surface-raised/80 px-4 py-2 text-xs font-bold uppercase leading-4 tracking-[0.08em] text-basil shadow-card backdrop-blur">
            <span aria-hidden className="live-dot relative size-2 rounded-full bg-basil after:absolute after:inset-0 after:rounded-full after:bg-basil" />
            Your business, your products, your way
          </p>
          <h1
            aria-label="Sell anything. Customize everything."
            className="font-display text-[40px] font-extrabold leading-[44px] tracking-[-0.03em] sm:text-[60px] sm:leading-[64px]"
          >
            {lines.map(([line, accent]) => (
              <span key={line} aria-hidden className={`block ${accent ? "text-basil" : ""}`}>
                {line.split(" ").map((word, i) => (
                  <Fragment key={word}>
                    {i > 0 && " "}
                    <span className="hero-word" style={{ animationDelay: `${120 + w++ * 80}ms` }}>
                      {word}
                    </span>
                  </Fragment>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-fade max-w-text [animation-delay:600ms] text-[19px] leading-[30px] text-ink-muted">
            MyShopza empowers businesses across industries to build their own digital storefronts. Showcase products, organize custom categories, design promotional banners and manage your store your way — all from one flexible platform.
          </p>
          <div className="hero-fade flex flex-wrap gap-3 [animation-delay:750ms]">
            <Button href="#contact" size="lg" arrow>
              Build your store
            </Button>
            <Button href="#platform" variant="outline" size="lg">
              Explore the platform
            </Button>
          </div>
        </div>
        <HeroCollage />
      </div>
    </section>
  );
}

// 2. Platform overview: the three connected apps, how an order moves through them, and the first steps.
function Platform() {
  return (
    <Section id="platform" tone="deep">
      <SectionHeader
        inverse
        title="Three connected applications"
        lead="One order moves from your customer's cart to your dashboard to a rider's phone, with nothing to connect."
      />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {APPS.map(({ icon: Icon, title, text }, i) => (
          <article
            key={title}
            data-reveal
            style={delay(i)}
            className="grid content-start gap-3 rounded-md border border-on-basil-deep/15 p-6 hover:-translate-y-1.5 hover:border-mango/60"
          >
            <span className="grid size-11 place-items-center rounded-sm bg-mango text-on-mango">
              <Icon className="size-[22px]" aria-hidden />
            </span>
            <h3 className="mt-2 font-display text-[28px] font-bold leading-9 tracking-[-0.02em]">{title}</h3>
            <p className="text-base leading-[26px] text-on-basil-deep-muted">{text}</p>
          </article>
        ))}
      </div>
      <div data-reveal aria-label="Sample orders on the dashboard" className="mt-6 grid gap-3 rounded-md bg-surface-raised p-4 text-ink sm:grid-cols-3">
        {SAMPLE_ORDERS.map(([no, stage]) => (
          <div key={no} className="flex items-center justify-between gap-3 rounded-sm bg-surface-sunken px-4 py-3">
            <span className="font-mono text-sm font-semibold tabular-nums">{no}</span>
            <StatusPill status={stage} />
          </div>
        ))}
      </div>
      <div className="mt-14 border-t border-on-basil-deep/20 pt-10">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-mango">How it works</p>
        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={delay(i)} className="grid content-start gap-2">
              <span className="font-mono text-sm font-bold text-mango">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-[22px] font-bold leading-7 tracking-[-0.02em]">{s.title}</h3>
              <p className="text-base leading-6 text-on-basil-deep-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

// 3. Industry solutions: every kind of business, set up its own way.
function Industries() {
  return (
    <Section id="industries">
      <ShopTypes
        title="Built for every kind of business"
        lead="Groceries, fashion, pharmacy, hardware, electronics and more. Each business sets its own products, categories, banners and rules."
      />
      <div className="mt-16 md:mt-20">
        <YourWay />
      </div>
    </Section>
  );
}

// 4. Core capabilities, with the services already connected.
function Capabilities() {
  return (
    <Section id="capabilities" tone="sunken">
      <SectionHeader
        align="center"
        title="Everything to sell, run and deliver"
        lead="Ordering, management, payments, inventory, delivery and analytics, in one platform."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map(({ icon: Icon, title, items }, i) => (
          <article
            key={title}
            data-reveal
            style={delay(i % 3)}
            className="group grid content-start gap-4 rounded-md border border-line bg-surface-raised p-6 hover:-translate-y-1.5 hover:border-basil/40 hover:shadow-float"
          >
            <span className="grid size-11 place-items-center rounded-sm bg-basil-soft text-basil transition-colors duration-300 group-hover:bg-basil group-hover:text-on-basil">
              <Icon className="size-[22px]" aria-hidden />
            </span>
            <h3 className="font-display text-2xl font-bold leading-8 tracking-[-0.02em]">{title}</h3>
            <ul className="grid gap-2.5">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-6 text-ink-muted">
                  <Check className="mt-0.5 size-5 shrink-0 text-basil" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div id="integrations" data-reveal className="mt-6 scroll-mt-24 rounded-md border border-line bg-surface-raised p-6">
        <p className="text-sm font-bold">Already connected</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INTEGRATIONS.map(({ icon: Icon, group, items }) => (
            <div key={group}>
              <p className="flex items-center gap-2 text-[15px] font-semibold text-ink-muted">
                <Icon className="size-4 text-basil" aria-hidden /> {group}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <li key={item} className="rounded-pill bg-surface-sunken px-3 py-1 text-[13px] font-semibold">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// 5. Business benefits, the figures behind them, and the modules switched on as a business grows.
function Benefits() {
  return (
    <Section id="benefits">
      <SectionHeader title="Built to grow with your business" />
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {BENEFITS.map(({ icon: Icon, title, lead, items }, i) => (
          <article key={title} data-reveal style={delay(i)} className="grid content-start gap-3 rounded-lg bg-basil-soft p-6 sm:p-8">
            <span className="grid size-12 place-items-center rounded-md bg-basil text-on-basil">
              <Icon className="size-6" aria-hidden />
            </span>
            <h3 className="mt-2 font-display text-[28px] font-bold leading-9 tracking-[-0.02em] text-basil-deep">{title}</h3>
            <p className="text-[17px] leading-7 text-ink-muted">{lead}</p>
            <ul className="mt-2 grid gap-2.5 border-t border-basil/15 pt-4">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-semibold leading-6 text-basil-deep">
                  <Check className="mt-0.5 size-5 shrink-0 text-basil" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-8 border-t border-line pt-12 sm:grid-cols-3">
        {FACTS.map((f, i) => (
          <div key={f.value} data-reveal style={delay(i)}>
            <StatCard {...f} />
          </div>
        ))}
      </div>

      <div id="plans" className="mt-12 grid scroll-mt-24 gap-8 rounded-lg border border-line p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div data-reveal className="grid gap-3">
          <h3 className="font-display text-[28px] font-bold leading-9 tracking-[-0.02em]">Switch on what you need</h3>
          <p className="text-[17px] leading-7 text-ink-muted">
            Each feature is a module we switch on for your business, so you start simple and add more as you grow. Plans and prices are being finalised.
          </p>
          <Link href="/products#problems" className="mt-1 inline-flex items-center gap-1.5 font-semibold text-basil hover:underline">
            See the problems it solves <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul data-stagger className="flex flex-wrap gap-2">
          {MODULES.map(([name, ready]) => (
            <li
              key={name}
              data-reveal
              className={`inline-flex items-center gap-2 rounded-pill px-4 py-2 text-[15px] font-semibold ${
                ready ? "bg-basil-soft text-basil-deep" : "bg-surface-sunken text-ink-muted"
              }`}
            >
              {ready ? <Check className="size-4 text-basil" strokeWidth={2.5} aria-hidden /> : null}
              {name}
              {!ready && <span className="text-[12px] font-bold uppercase tracking-[0.06em]">· Coming later</span>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

// Questions, just before the closing call to action.
function Questions() {
  return (
    <Section id="faq" tone="sunken">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeader title="What business owners ask first" />
        <div data-reveal className="border-t border-line">
          {FAQ.map(({ q, a }, i) => (
            <Accordion key={q} question={q} defaultOpen={i === 0}>
              {a}
            </Accordion>
          ))}
        </div>
      </div>
    </Section>
  );
}

// 6. Closing call to action.
function Closing() {
  return (
    <section id="contact" className="scroll-mt-16 bg-surface py-16 md:py-24">
      <div className="mx-auto w-full max-w-content px-4 sm:px-6">
        <div data-reveal="zoom" className="on-deep relative isolate overflow-hidden rounded-lg bg-basil-deep px-6 py-14 text-center text-on-basil-deep sm:px-16 sm:py-20">
          <div className="relative mx-auto grid max-w-text justify-items-center gap-6">
            <h2 className="font-display text-[34px] font-extrabold leading-[38px] tracking-[-0.025em] sm:text-5xl sm:leading-[52px]">
              Transform the way you do business
            </h2>
            <p className="text-[19px] leading-[30px] text-on-basil-deep-muted">
              Book a demo and we&apos;ll set up your store, your branches and your first products with you.
            </p>
            {CONTACT_EMAIL ? (
              <Button href={`mailto:${CONTACT_EMAIL}?subject=MyShopza%20demo`} size="lg" arrow>
                Book a demo
              </Button>
            ) : (
              <p className="inline-flex items-center gap-2 rounded-pill border border-on-basil-deep/30 px-5 py-3 text-[15px] font-semibold">
                Contact details coming soon <ArrowRight className="size-4 text-on-basil-deep-muted" aria-hidden />
              </p>
            )}
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-on-basil-deep-muted">
              <li className="flex items-center gap-2">
                <Check className="size-4 text-mango" strokeWidth={2.5} aria-hidden /> Your brand
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-mango" strokeWidth={2.5} aria-hidden /> Several stores, one dashboard
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-mango" strokeWidth={2.5} aria-hidden /> No code to launch
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
