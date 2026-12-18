import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Croissant,
  Fish,
  Flower2,
  Languages,
  LayoutTemplate,
  MapPinned,
  PawPrint,
  Pill,
  Replace,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sofa,
  Sparkles,
  Store,
  TicketPercent,
  UsersRound,
  Wrench,
} from "@/components/icons";

/**
 * MyShopza is for every kind of shop, not only groceries, and each shop sets it up its own way. Used on both pages;
 * the parts rise into view with the page motion (components/products/motion.tsx).
 */

/** Each tile gets one flat brand tint (no gradients), mixed so no two neighbours match. */
const TONE = {
  basil: "bg-basil-soft text-basil",
  sky: "bg-sky-soft text-sky",
  mango: "bg-surface text-[#9a5b00]", // white, not mango-soft: the section's cream background is mango-soft
  chilli: "bg-chilli-soft text-chilli",
} as const;

const SHOP_TYPES = [
  [ShoppingBasket, "Groceries", "basil"],
  [Shirt, "Clothing", "sky"],
  [Pill, "Medicines", "chilli"],
  [Wrench, "Hardware and tools", "mango"],
  [Smartphone, "Electronics", "sky"],
  [Sparkles, "Beauty", "chilli"],
  [PawPrint, "Pet supplies", "mango"],
  [Croissant, "Bakery", "mango"],
  [Fish, "Meat and fish", "chilli"],
  [BookOpen, "Books and stationery", "sky"],
  [Flower2, "Flowers and gifts", "basil"],
  [Sofa, "Home and kitchen", "basil"],
] as const;

const YOUR_WAY = [
  [LayoutTemplate, "Your home screen", "Banners and category tiles arranged the way your shop needs."],
  [CalendarClock, "Delivery slots and promise", "Each store sets its time slots and the delivery time it promises."],
  [Languages, "Any language", "Serve customers in the language they prefer."],
  [MapPinned, "Delivery area and fee", "Each store sets its own boundary and its own delivery fee."],
  [TicketPercent, "Coupons and offers", "Coupons, offers and Buy 1 Get 1, on your terms."],
  [Replace, "Substitutes", "If an item is unavailable, the store offers a substitute."],
  [Store, "All stores, one dashboard", "Manage and maintain every store from one place, under one business name."],
  [UsersRound, "Roles", "Admin, store manager, packer and rider, each with the right access."],
] as const;

/** Zoho One's apps-grid layout: the headline, lead and a link on the left, colourful icon tiles (no boxes) on the right. */
export function ShopTypes({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="grid justify-items-start gap-5">
        <h2 data-reveal className="font-display text-[34px] font-extrabold leading-[38px] tracking-[-0.025em] sm:text-5xl sm:leading-[52px]">{title}</h2>
        <p data-reveal className="max-w-[40ch] text-[19px] leading-[30px] text-ink-muted">{lead}</p>
        {children}
        <a data-reveal href="#contact" className="group mt-1 inline-flex items-center gap-2 text-[16px] font-bold text-basil">
          See it with your products
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
      <ul data-stagger className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4">
        {SHOP_TYPES.map(([Icon, name, tone]) => (
          <li key={name} data-reveal="zoom" className="group grid content-start justify-items-center gap-3 text-center">
            <span className={`grid size-16 place-items-center rounded-md transition-transform duration-300 group-hover:-translate-y-1 ${TONE[tone]}`}>
              <Icon className="size-7" aria-hidden />
            </span>
            <span className="text-[15px] font-semibold leading-5">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function YourWay() {
  return (
    <div data-reveal className="on-deep relative isolate overflow-hidden rounded-lg bg-basil-deep px-6 py-12 text-on-basil-deep sm:px-12 sm:py-16">
      <h2 className="font-display text-[34px] font-extrabold leading-[38px] tracking-[-0.025em] sm:text-5xl sm:leading-[52px]">
        Set it up your way, store by store
      </h2>
      <ul data-stagger className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {YOUR_WAY.map(([Icon, title, text]) => (
          <li key={title} data-reveal className="grid content-start gap-3 border-t border-on-basil-deep/20 pt-6">
            <span className="grid size-11 place-items-center rounded-sm bg-mango text-on-mango">
              <Icon className="size-[22px]" aria-hidden />
            </span>
            <h3 className="font-display text-[22px] font-bold leading-7 tracking-[-0.02em]">{title}</h3>
            <p className="text-base leading-6 text-on-basil-deep-muted">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
