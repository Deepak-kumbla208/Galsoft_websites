"use client";

import {
  Bike,
  Boxes,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  type IconType,
  Megaphone,
  MessageSquare,
  Package,
  SlidersHorizontal,
  Store,
  UserCog,
  Users,
} from "@/components/icons";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import adminBoard from "@/assets/screens/admin-board.webp";
import adminBuilder from "@/assets/screens/admin-builder.webp";
import adminCatalogue from "@/assets/screens/admin-catalogue.webp";
import adminCustomers from "@/assets/screens/admin-customers.webp";
import adminDashboard from "@/assets/screens/admin-dashboard.webp";
import adminDispatch from "@/assets/screens/admin-dispatch.webp";
import adminMessages from "@/assets/screens/admin-messages.webp";
import adminMobileBoard from "@/assets/screens/admin-mobile-board.webp";
import adminMobileBuilder from "@/assets/screens/admin-mobile-builder.webp";
import adminMobileCatalogue from "@/assets/screens/admin-mobile-catalogue.webp";
import adminMobileCustomers from "@/assets/screens/admin-mobile-customers.webp";
import adminMobileDashboard from "@/assets/screens/admin-mobile-dashboard.webp";
import adminMobileDispatch from "@/assets/screens/admin-mobile-dispatch.webp";
import adminMobileMessages from "@/assets/screens/admin-mobile-messages.webp";
import adminMobileRoles from "@/assets/screens/admin-mobile-roles.webp";
import adminMobileStock from "@/assets/screens/admin-mobile-stock.webp";
import adminMobileStores from "@/assets/screens/admin-mobile-stores.webp";
import adminMobileTax from "@/assets/screens/admin-mobile-tax.webp";
import adminRoles from "@/assets/screens/admin-roles.webp";
import adminStock from "@/assets/screens/admin-stock.webp";
import adminStores from "@/assets/screens/admin-stores.webp";
import adminTax from "@/assets/screens/admin-tax.webp";
import { SectionHeader } from "@/components/ds";
import { PhoneScreen } from "./app-showcase";
import { PhoneMock } from "./device";
import { PlatformChips } from "./platform-logos";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * "The admin dashboard in detail": one centred line about the open feature, whose name opens a menu of all eleven,
 * then the screen itself with round arrows at its sides. The dashboard runs on a computer and on a
 * phone, so the phone version stands in front of the computer screen. Choosing a feature changes the screens. Until
 * someone chooses, the features take turns while the section is on screen (never for people who ask for less motion).
 *
 * Every feature shows a real dashboard page, captured from the MyShopza prototype: 2720 × 1700 on a computer and
 * 1170 × 2532 on a phone. The words come from "50 MyShopza features for marketing".
 */

interface Feature {
  title: string;
  short: string;
  icon: IconType;
  points: string[];
  /** The page on a computer, and the same page on a phone. */
  screen: { image: StaticImageData; mobile: StaticImageData };
  alt: string;
}

const FEATURES: [Feature, ...Feature[]] = [
  {
    title: "The day at a glance",
    short: "Sales, low stock, riders and peak hours.",
    icon: ChartColumn,
    points: ["Sales compared with the same point last period", "Low stock, and riders online or on a delivery", "Best sellers and peak hours, ready to export"],
    screen: { image: adminDashboard, mobile: adminMobileDashboard },
    alt: "The dashboard: orders that need action, low stock, and sales and orders for 30 days",
  },
  {
    title: "Orders under control",
    short: "A board of stages, with timers and late flags.",
    icon: ClipboardList,
    points: ["A board of stages, with timers and late flags", "Confirm orders automatically, or accept each one", "A picking slip with product pictures", "Offer a substitute when an item is unavailable", "Take cash at the counter and print the invoice"],
    screen: { image: adminBoard, mobile: adminMobileBoard },
    alt: "The order board, with new orders to accept and the time each is due",
  },
  {
    title: "Stores and delivery slots",
    short: "Each store's area, fee, hours and slots.",
    icon: Store,
    points: ["Each store sets its own delivery area, fee and opening hours", "Delivery slots by date and time, up to 60 days ahead, with a limit for each", "Set and manage each store's delivery promise", "Express on or off, with its own charge"],
    screen: { image: adminStores, mobile: adminMobileStores },
    alt: "Stores: three stores, each with its opening hours, delivery distance, manager, pickup address, riders and orders",
  },
  {
    title: "Riders and smart dispatch",
    short: "Zones on the map and the best rider suggested.",
    icon: Bike,
    points: ["Delivery zones drawn on the map", "Suggests the best rider: on time first, then by zone, then fair turns", "Assign by hand, or up to 50 orders at once", "Vehicle capacity and a cash limit for each rider"],
    screen: { image: adminDispatch, mobile: adminMobileDispatch },
    alt: "Dispatch: express orders by area, and riders with their orders now and per trip",
  },
  {
    title: "Stock in every store",
    short: "Every change recorded, with reorder levels.",
    icon: Boxes,
    points: ["Every change recorded: received, sold, adjusted or moved", "Adjustments wait for a manager's approval", "Reorder levels, with a low-stock email to the right people", "Transfers between stores"],
    screen: { image: adminStock, mobile: adminMobileStock },
    alt: "Stock: stock value across three stores, with counts of low, out and negative stock for each store",
  },
  {
    title: "The catalogue",
    short: "SKUs, barcodes, pack sizes and Excel import.",
    icon: Package,
    points: ["SKU, barcode, pack sizes and multipacks", "Categories, brands, suppliers and tags", "Excel or CSV import, with a preview before anything is saved"],
    screen: { image: adminCatalogue, mobile: adminMobileCatalogue },
    alt: "The catalogue, with each product's category, price, cost and margin",
  },
  {
    title: "Your rules",
    short: "Tax, cancel and return windows, your colours.",
    icon: SlidersHorizontal,
    points: ["Tax rate, and prices with or without tax", "How late a customer can cancel or return", "Delivery fee and the most of one item per order", "Your logo and colours"],
    screen: { image: adminTax, mobile: adminMobileTax },
    alt: "Business settings: the tax name and rate, prices shown with tax included, and an example at checkout",
  },
  {
    title: "Customers and returns",
    short: "Spending, orders and who has stopped ordering.",
    icon: Users,
    points: ["Spending, orders, usual store and wallet for each customer", "See who has stopped ordering", "Returns by stage, refunded to the wallet or the original payment"],
    screen: { image: adminCustomers, mobile: adminMobileCustomers },
    alt: "Customers: repeat rate and average order, and each customer's orders, spending and last order",
  },
  {
    title: "Marketing",
    short: "Build the home page, promotions and coupons.",
    icon: Megaphone,
    points: ["Build the home page and schedule every section", "Banners, promotions, combos and Buy 1 Get 1", "Coupons with limits on use"],
    screen: { image: adminBuilder, mobile: adminMobileBuilder },
    alt: "The home screen builder, with each section switched on or off",
  },
  {
    title: "Team and roles",
    short: "Admin, manager, packer, rider, or your own.",
    icon: UserCog,
    points: ["Admin, store manager, packer and rider", "Roles you create, with view or edit rights for each screen", "Each person sees only their own stores"],
    screen: { image: adminRoles, mobile: adminMobileRoles },
    alt: "Roles and permissions: the store manager role, with no access, view or edit for each screen",
  },
  {
    title: "Messages in your words",
    short: "Reword every message, with a backup channel.",
    icon: MessageSquare,
    points: ["Reword every customer message, with a preview", "A backup channel takes over if the first one fails", "A log of every message sent"],
    screen: { image: adminMessages, mobile: adminMobileMessages },
    alt: "Message templates: the login code, password reset and order messages, each with its own wording",
  },
];

const AUTOPLAY_MS = 4200;
const WINDOW_SIZES = "(min-width: 1280px) 1100px, 94vw";

/** The dashboard as Zoho shows its apps: the bare screen, rounded, lifted off the band, with no browser around it. */
function ScreenFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container relative aspect-[2720/1700] overflow-hidden rounded-[14px] bg-surface shadow-float ring-1 ring-ink/10 sm:rounded-[20px]">
      {children}
    </div>
  );
}

function ArrowButton({ side, onClick }: { side: "prev" | "next"; onClick: () => void }) {
  const Icon = side === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "prev" ? "Previous feature" : "Next feature"}
      className={`absolute top-[38%] z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-surface text-ink shadow-card ring-1 ring-line transition-colors hover:text-basil lg:grid ${
        side === "prev" ? "-left-[72px]" : "-right-[72px]"
      }`}
    >
      <Icon className="size-5" strokeWidth={2.4} aria-hidden />
    </button>
  );
}

export function AdminDashboardShowcase() {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false); // once someone picks a feature, the features stop taking turns
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const count = FEATURES.length;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (chosen || paused || reduced || !inView) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, chosen, paused, reduced, inView, count]);

  // The feature menu: closes on a tap outside it or on Escape (focus goes back to its button), and opens with the
  // open feature's option focused so the arrow keys and Tab start from there.
  useEffect(() => {
    if (!menuOpen) return;
    options.current[active]?.focus({ preventScroll: true });
    const outside = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menu.current?.querySelector<HTMLButtonElement>("[aria-haspopup]")?.focus();
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const at = options.current.findIndex((o) => o === document.activeElement);
        const next = ((at < 0 ? active : at) + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
        options.current[next]?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
    // Only when the menu opens or closes: not every time the features take a turn.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  const pick = (i: number) => {
    setChosen(true);
    setActive(((i % count) + count) % count);
  };

  return (
    <div>
      <SectionHeader align="center" wide title="The admin dashboard in detail" lead="Owners, store managers, pickers and packers manage every store from one dashboard.">
        <div className="mt-2">
          <PlatformChips center platforms={["Web", "Android", "iOS"]} />
        </div>
      </SectionHeader>

      <div
        ref={stage}
        data-reveal
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="mx-auto mt-8 max-w-[1040px] lg:mt-9"
      >
        {/* One line about the open feature. Its name is a button that opens a menu of all eleven, so any feature is one
            tap away; the arrows at the screen's sides step through them. On a computer the name and its short line sit
            side by side; on a phone the name sits above, and every feature's short line is stacked in one grid cell so
            the block keeps the height of the longest one and the screen below never moves. */}
        <div className="relative z-30 flex flex-col items-center gap-2 text-[17px] leading-7 sm:flex-row sm:justify-center sm:gap-3 sm:text-[18px]">
          <div ref={menu} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              aria-label={`Feature: ${FEATURES[active]?.title}. Choose another`}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-pill bg-surface py-2 pl-5 pr-4 font-bold text-ink shadow-card ring-1 ring-line transition-shadow hover:ring-basil sm:py-1.5 sm:pl-4 sm:pr-3"
            >
              {FEATURES[active]?.title}
              <ChevronDown className={`size-3.5 text-ink-muted transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {menuOpen && (
              <ul
                role="listbox"
                aria-label="Dashboard features"
                className="absolute left-1/2 top-full mt-2 max-h-[min(70svh,520px)] w-[min(300px,calc(100vw-2rem))] -translate-x-1/2 overflow-y-auto rounded-[16px] bg-surface p-1.5 text-left text-[15px] leading-6 shadow-float ring-1 ring-line"
              >
                {FEATURES.map(({ title, icon: Icon }, i) => {
                  const on = i === active;
                  return (
                    <li key={title}>
                      <button
                        ref={(el) => {
                          options.current[i] = el;
                        }}
                        type="button"
                        role="option"
                        aria-selected={on}
                        onClick={() => {
                          pick(i);
                          setMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-basil sm:py-2 ${
                          on ? "bg-basil-soft font-bold text-ink" : "text-ink-muted hover:bg-surface-sunken hover:text-ink"
                        }`}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden />
                        <span className="flex-1">{title}</span>
                        {on && <Check className="size-3.5 shrink-0 text-basil" aria-hidden />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <span aria-live="polite" className="hidden text-ink-muted sm:inline">
            {FEATURES[active]?.short}
          </span>
          <div aria-live="polite" className="grid max-w-[34ch] text-center text-ink-muted sm:hidden">
            {FEATURES.map((feature, i) => (
              <p key={feature.title} className={`[grid-area:1/1] self-center ${i === active ? "" : "invisible"}`}>
                {feature.short}
              </p>
            ))}
          </div>
        </div>

        {/* The dashboard on a computer, with the same page on a phone standing in front of its lower right corner */}
        <div className="relative mt-6 pb-[10%] pr-[8%] lg:mt-7">
          <ArrowButton side="prev" onClick={() => pick(active - 1)} />
          <ArrowButton side="next" onClick={() => pick(active + 1)} />
          <ScreenFrame>
            {FEATURES.map((feature, i) => (
              <div
                key={feature.title}
                aria-hidden={i !== active}
                className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <Image src={feature.screen.image} alt={feature.alt} sizes={WINDOW_SIZES} quality={90} className="size-full object-cover object-left-top" />
              </div>
            ))}
          </ScreenFrame>
          <PhoneMock className="absolute bottom-0 right-0 z-10 w-[24%] max-w-[220px]">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.title}
                aria-hidden
                className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <PhoneScreen
                  bar="plain"
                  feature={{
                    ...feature,
                    alt: "",
                    screen: { kind: "full", image: feature.screen.mobile },
                  }}
                />
              </div>
            ))}
          </PhoneMock>
        </div>

        {/* What the open feature does, then where it sits among the rest */}
        {/* Stacked the same way, so the dots below stay put whichever feature is open */}
        <div className="mx-auto mt-8 grid max-w-[820px]">
          {FEATURES.map((feature, i) => (
            <ul
              key={feature.title}
              aria-hidden={i !== active}
              className={`grid gap-2 self-start text-[15px] leading-6 text-ink-muted [grid-area:1/1] sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 ${i === active ? "" : "invisible"}`}
            >
              {feature.points.map((point) => (
                <li key={point} className="inline-flex items-start gap-2">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-basil text-white">
                    <Check className="size-3" strokeWidth={3.5} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div aria-hidden className="mt-6 flex justify-center gap-2">
          {FEATURES.map((f, i) => (
            <span key={f.title} className={`h-2 rounded-pill transition-[width,background-color] duration-300 ${i === active ? "w-7 bg-basil" : "w-2 bg-basil/25"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
