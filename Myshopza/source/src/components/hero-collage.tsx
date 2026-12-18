import { Bike, LayoutDashboard, Store } from "@/components/icons";
import { ProductTile, StatusPill, type OrderStage } from "@/components/ds";

/**
 * Hero collage: all three MyShopza apps as overlapping cards that break the frame (pattern from Brevo, via Inspo).
 * On phones the cards stack; from 640px they overlap. Every figure is sample data, and the caption says so.
 */

const ORDERS: [string, OrderStage][] = [
  ["QK01004", "preparing"],
  ["QK01003", "out_for_delivery"],
  ["QK01001", "delivered"],
];

// Orders per day for the sample week, Mon–Sun. Bar heights are scaled to the largest day.
const WEEK: [string, number][] = [
  ["Mon", 38],
  ["Tue", 44],
  ["Wed", 41],
  ["Thu", 52],
  ["Fri", 67],
  ["Sat", 81],
  ["Sun", 74],
];
const MAX = Math.max(...WEEK.map(([, n]) => n));

// The storefront card shows these shops one after another (see .shop-cycle in globals.css).
const STORES: { kind: string; total: string; items: { name: string; unit: string; price: string; mrp?: string; picture: string; deal?: string }[] }[] = [
  { kind: "Grocery shop", total: "S$5.65", items: [{ name: "Bananas", unit: "1 kg", price: "S$2.40", mrp: "S$2.90", picture: "🍌", deal: "17% OFF" }, { name: "Fresh milk", unit: "1 L", price: "S$3.25", picture: "🥛" }] },
  { kind: "Clothing store", total: "S$52.80", items: [{ name: "Cotton T-shirt", unit: "Size M", price: "S$12.90", picture: "👕" }, { name: "Slim-fit jeans", unit: "Size 32", price: "S$39.90", mrp: "S$49.90", picture: "👖", deal: "20% OFF" }] },
  { kind: "Pharmacy", total: "S$21.80", items: [{ name: "Vitamin C", unit: "60 capsules", price: "S$9.90", mrp: "S$12.50", picture: "💊", deal: "21% OFF" }, { name: "Body lotion", unit: "200 ml", price: "S$11.90", picture: "🧴" }] },
  { kind: "Hardware store", total: "S$103.90", items: [{ name: "Cordless drill", unit: "18 V", price: "S$89.00", mrp: "S$109.00", picture: "🪛", deal: "18% OFF" }, { name: "Claw hammer", unit: "450 g", price: "S$14.90", picture: "🔨" }] },
];

function CardTitle({ icon: Icon, children }: { icon: typeof Store; children: React.ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase leading-4 tracking-[0.08em] text-ink-muted">
      <Icon className="size-4 text-basil" aria-hidden /> {children}
    </p>
  );
}

export function HeroCollage() {
  return (
    <figure className="mx-auto w-full max-w-[560px]" aria-label="Sample screens from the MyShopza storefront, dashboard and rider app">
      <div aria-hidden className="grid gap-4 sm:relative sm:block sm:h-[480px]">
        {/* Storefront: four kinds of shop in turn */}
        <div data-parallax="0.05" className="float rounded-lg bg-surface-sunken p-4 [animation-delay:300ms,1100ms] sm:absolute sm:left-0 sm:top-6 sm:w-[60%]">
          <CardTitle icon={Store}>Storefront</CardTitle>
          <div className="grid">
            {STORES.map(({ kind, items, total }) => (
              <div key={kind} className="shop-cycle [grid-area:1/1]">
                <p className="mb-2 text-sm font-bold text-basil">{kind}</p>
                <div className="grid grid-cols-2 gap-3">
                  {items.map((item) => (
                    <ProductTile key={item.name} {...item} />
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 rounded-sm bg-ink px-4 py-3 text-surface">
                  <span className="text-xs font-semibold">2 items · {total}</span>
                  <span className="text-xs font-extrabold">View cart →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard */}
        <div data-parallax="0.11" className="float rounded-md border border-line bg-surface-raised p-4 shadow-float [animation-delay:480ms,1900ms] sm:absolute sm:right-0 sm:top-0 sm:w-[52%]">
          <CardTitle icon={LayoutDashboard}>Dashboard</CardTitle>
          <ul className="grid gap-2">
            {ORDERS.map(([no, stage]) => (
              <li key={no} className="flex items-center justify-between gap-2">
                <span className="font-mono text-[13px] font-semibold tabular-nums">{no}</span>
                <StatusPill status={stage} />
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-line pt-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-ink-muted">Orders this week</span>
              <span className="font-display text-lg font-extrabold tabular-nums">{WEEK.reduce((n, [, v]) => n + v, 0)}</span>
            </div>
            <div className="mt-2 flex h-16 items-end gap-1.5">
              {WEEK.map(([day, n]) => (
                <div key={day} className="flex flex-1 flex-col items-center gap-1">
                  <div className={`w-full rounded-t-[3px] ${n === MAX ? "bg-basil" : "bg-basil-soft"}`} style={{ height: `${Math.round((n / MAX) * 48)}px` }} />
                  <span className="text-[10px] leading-none text-ink-muted">{day[0]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rider app */}
        <div data-parallax="0.17" className="float rounded-md border border-line bg-surface-raised p-4 shadow-float [animation-delay:660ms,2600ms] sm:absolute sm:bottom-0 sm:right-[6%] sm:w-[46%]">
          <CardTitle icon={Bike}>Rider app</CardTitle>
          <p className="font-display text-lg font-extrabold leading-6">Stop 2 of 3</p>
          <p className="text-sm text-ink-muted">Blk 201 Tampines St 21</p>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-sm bg-mango-soft px-3 py-2">
            <span className="text-xs font-bold text-ink">Collect cash</span>
            <span className="font-mono text-sm font-semibold tabular-nums">S$24.60</span>
          </div>
        </div>
      </div>
      <figcaption className="hero-fade mt-6 [animation-delay:900ms] text-center text-xs text-ink-muted">Sample screens and figures</figcaption>
    </figure>
  );
}
