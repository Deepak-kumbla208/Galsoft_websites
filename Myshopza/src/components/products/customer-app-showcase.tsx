"use client";

import {
  BadgePercent,
  Check,
  Download,
  KeyRound,
  LayoutGrid,
  MapPin,
  Receipt,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Trash2,
  Truck,
  Wallet,
} from "@/components/icons";
import Image from "next/image";
import type { ReactNode } from "react";
import logo from "@/assets/brand/myshopza-logo.svg";
import customerCheckout from "@/assets/screens/customer-checkout.webp";
import customerHome from "@/assets/screens/customer-home.webp";
import customerShop from "@/assets/screens/customer-shop.webp";
import customerTrack from "@/assets/screens/customer-track.webp";
import coupon from "@/assets/screens/detail-coupon.webp";
import pay from "@/assets/screens/detail-pay.webp";
import { AppShowcase, type ShowcaseFeature } from "./app-showcase";

/**
 * "The customer app in detail": the customer app in a phone, its features on both sides (see app-showcase.tsx).
 * The words come from "50 MyShopza features for marketing".
 */

/** Sign-in by one-time code: the six boxes filled in, and no password. */
function SignInScreen() {
  return (
    <div className="rounded-[4cqw] bg-surface p-[5cqw] shadow-card">
      <p className="text-[5cqw] font-bold">Enter the code</p>
      <p className="mt-[1cqw] text-[3.6cqw] text-ink-muted">Sent by SMS to +65 9123 ••••</p>
      <div className="mt-[4cqw] grid grid-cols-6 gap-[1.6cqw]">
        {["4", "8", "2", "9", "1", "6"].map((d, i) => (
          <span key={i} className="grid h-[11cqw] place-items-center rounded-[2cqw] border border-basil/40 bg-basil-soft font-mono text-[5cqw] font-bold text-basil-strong">
            {d}
          </span>
        ))}
      </div>
      <p className="mt-[5cqw] flex items-center justify-center gap-[1.5cqw] rounded-pill bg-basil py-[3cqw] text-[4cqw] font-bold text-on-basil">
        <Check className="size-[4.4cqw]" strokeWidth={3} aria-hidden />
        Signed in, cart kept
      </p>
      <p className="mt-[3cqw] text-center text-[3.6cqw] text-ink-muted">No password to remember</p>
    </div>
  );
}

/** The account settings: a code check to change the number, and deleting the account in the app. */
function PrivacyScreen() {
  return (
    <div className="grid gap-[3cqw]">
      {[
        { Icon: Smartphone, tint: "bg-sky-soft text-sky", title: "Change mobile number", note: "Code sent to the new number", end: <ShieldCheck className="ml-auto size-[5cqw] text-basil" aria-hidden /> },
        { Icon: Trash2, tint: "bg-chilli-soft text-chilli", title: "Delete my account", note: "Right here in the app", end: null },
      ].map(({ Icon, tint, title, note, end }) => (
        <div key={title} className="flex items-center gap-[3cqw] rounded-[4cqw] bg-surface p-[4cqw] shadow-card">
          <span className={`grid size-[10cqw] shrink-0 place-items-center rounded-[2.5cqw] ${tint}`}>
            <Icon className="size-[5cqw]" aria-hidden />
          </span>
          <span className="text-[3.8cqw] leading-[1.3]">
            <span className="block font-bold">{title}</span>
            <span className="text-ink-muted">{note}</span>
          </span>
          {end}
        </div>
      ))}
    </div>
  );
}

/** The sample order from the real screens. Prices include GST at 9%. */
const INVOICE_ITEMS = [
  ["Greek Yogurt 400g", "SKU 10231", 1, "4.90"],
  ["Bananas (6pc)", "SKU 10001", 1, "2.90"],
  ["Tomato 500g", "SKU 10418", 1, "2.20"],
  ["Basmati Rice 5kg", "SKU 20577", 1, "15.90"],
] as const;

function Stars({ value, size }: { value: number; size: string }) {
  return (
    <span className="flex gap-[0.6cqw]" aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${size} ${n <= value ? "fill-mango text-mango" : "fill-line text-line"}`} strokeWidth={1.5} />
      ))}
    </span>
  );
}

/** A label and its value on the invoice, as small capitals over the text. */
function Field({ label, children, end = false }: { label: string; children: ReactNode; end?: boolean }) {
  return (
    <div className={end ? "text-right" : ""}>
      <p className="text-[2cqw] font-bold uppercase tracking-[0.08em] text-ink-muted">{label}</p>
      <div className="mt-[0.6cqw] text-[2.5cqw] leading-[1.4] text-ink">{children}</div>
    </div>
  );
}

/**
 * After delivery: the tax invoice as the app shows it, a whole A4 page in a document viewer, with the rating and the
 * return a tap away at the bottom.
 */
function AfterDeliveryScreen() {
  return (
    <>
      {/* The page */}
      <div className="overflow-hidden rounded-[1.5cqw] bg-surface shadow-card ring-1 ring-ink/5">
        <div className="h-[1.2cqw] bg-basil" />
        <div className="px-[4.5cqw] pb-[3cqw] pt-[3cqw]">
          <div className="flex items-start justify-between gap-[3cqw]">
            <Image src={logo} alt="" className="h-auto w-[30cqw]" />
            <div className="text-right">
              <p className="font-display text-[4.2cqw] font-extrabold leading-none tracking-[0.02em]">TAX INVOICE</p>
              <p className="mt-[1cqw] font-mono text-[2.4cqw] text-ink-muted">INV-78101</p>
            </div>
          </div>

          <div className="mt-[3cqw] grid grid-cols-3 gap-[2cqw] rounded-[1.5cqw] bg-surface-sunken px-[3cqw] py-[2cqw]">
            <Field label="Date">15 Dec 2026</Field>
            <Field label="Order">#QK48112</Field>
            <Field label="Paid by" end>
              PayNow
            </Field>
          </div>

          <div className="mt-[2.5cqw] grid grid-cols-2 gap-[3cqw]">
            <Field label="Sold by">
              <span className="block font-bold">MyShopza Tampines</span>
              10 Sample Street, #03-21
              <br />
              Singapore 520123
              <br />
              GST Reg. M9-0000000-X
            </Field>
            <Field label="Bill to">
              <span className="block font-bold">Mei Tan</span>
              18 Sample Street, #07-112
              <br />
              Singapore 460018
              <br />
              +65 •••• ••••
            </Field>
          </div>

          <table className="mt-[3cqw] w-full border-collapse text-[2.5cqw] leading-[1.35]">
            <thead>
              <tr className="border-y border-ink/80 text-left text-[2cqw] font-bold uppercase tracking-[0.06em]">
                <th className="py-[1.4cqw] pr-[1cqw] font-bold">Item</th>
                <th className="w-[7cqw] py-[1.4cqw] text-center font-bold">Qty</th>
                <th className="w-[13cqw] py-[1.4cqw] text-right font-bold">Price</th>
                <th className="w-[14cqw] py-[1.4cqw] text-right font-bold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {INVOICE_ITEMS.map(([name, sku, qty, price]) => (
                <tr key={name} className="border-b border-line align-top">
                  <td className="py-[1.4cqw] pr-[1cqw]">
                    <span className="block font-semibold">{name}</span>
                    <span className="text-[2.1cqw] text-ink-muted">{sku}</span>
                  </td>
                  <td className="py-[1.4cqw] text-center tabular-nums">{qty}</td>
                  <td className="py-[1.4cqw] text-right tabular-nums">{price}</td>
                  <td className="py-[1.4cqw] text-right tabular-nums">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="ml-auto mt-[2cqw] grid w-[52%] gap-[1cqw] text-[2.5cqw] tabular-nums">
            {[
              ["Subtotal (excl. GST)", "23.76"],
              ["GST 9%", "2.14"],
              ["Delivery", "0.00"],
            ].map(([label, value]) => (
              <p key={label} className="flex justify-between text-ink-muted">
                <span>{label}</span>
                <span>{value}</span>
              </p>
            ))}
            <p className="mt-[0.6cqw] flex justify-between border-t border-ink/80 pt-[1.4cqw] text-[3.2cqw] font-extrabold">
              <span>Total (S$)</span>
              <span>25.90</span>
            </p>
            <p className="flex justify-between text-[2.2cqw] text-basil-strong">
              <span>Paid in full · PayNow</span>
              <span>0.00 due</span>
            </p>
          </div>

          <div className="mt-[2.5cqw] border-t border-dashed border-line pt-[2cqw] text-center text-[2.1cqw] leading-[1.5] text-ink-muted">
            <p className="font-semibold text-ink">Thank you for shopping with us.</p>
            <p>Returns accepted within 7 days of delivery. This invoice is computer-generated.</p>
            <p className="font-mono">Page 1 of 1</p>
          </div>
        </div>
      </div>

      {/* The viewer's bottom bar: the PDF, the rating and the return */}
      <div className="absolute inset-x-0 bottom-0 grid gap-[2.4cqw] border-t border-line bg-surface px-[4.5cqw] pb-[5cqw] pt-[2.5cqw] text-[3.2cqw]">
        <div className="flex items-center justify-between">
          <span className="font-bold">Rate your order</span>
          <Stars value={4} size="size-[4.6cqw]" />
        </div>
        <div className="grid grid-cols-2 gap-[2.4cqw] font-bold">
          <span className="flex items-center justify-center gap-[1.4cqw] rounded-pill border border-basil py-[2.2cqw] text-basil-strong">
            <RotateCcw className="size-[3.8cqw]" aria-hidden />
            Return item
          </span>
          <span className="flex items-center justify-center gap-[1.4cqw] rounded-pill bg-basil py-[2.2cqw] text-on-basil">
            <Download className="size-[3.8cqw]" aria-hidden />
            Download PDF
          </span>
        </div>
      </div>
    </>
  );
}

const FEATURES: ShowcaseFeature[] = [
  {
    title: "A home page you design",
    short: "Banners, category tiles and 14 ready-made sections.",
    icon: LayoutGrid,
    points: ["Your own banners and category tiles", "14 ready-made sections, from banners to product rows", "Each section can start and end on set dates", "Buy again shows each customer their regular products"],
    screen: { kind: "full", image: customerHome },
    alt: "The shop's home page, with a banner, a search box and the shop's own brand",
  },
  {
    title: "Find it fast",
    short: "Filters, sorting, a wishlist and back-in-stock alerts.",
    icon: Search,
    points: ["Filter by price, discount, brand and stock", "Sort by popular, biggest discount, price or name", "A wishlist, and alerts when a product is back"],
    screen: { kind: "full", image: customerShop },
    alt: "Fresh fruits, with filters, offers and products to add to the cart",
  },
  {
    title: "Offers that sell",
    short: "Coupons, combos, Buy 1 Get 1 and free delivery.",
    icon: BadgePercent,
    points: ["The app shows which coupons the customer can use", "Combos, Buy 1 Get 1 and discounts on product cards", "Free delivery above an amount you set"],
    screen: { kind: "part", image: coupon, header: "Offers" },
    alt: "A welcome coupon applied, with the amount saved",
  },
  {
    title: "Sign in in seconds",
    short: "A mobile number and a one-time code. No password.",
    icon: KeyRound,
    points: ["A mobile number and a one-time password", "No password to remember", "Shop first and sign in later: the cart is kept"],
    screen: { kind: "drawn", header: "Sign in", content: <SignInScreen /> },
    alt: "Sign-in with a six-digit code sent by SMS",
  },
  {
    title: "Pay their way",
    short: "Cards, wallets, bank, cash and a shop wallet.",
    icon: Wallet,
    points: ["Cards, wallets and bank payments, through your own Razorpay or PayU account", "Cash on delivery, or at the counter for pickups", "A shop wallet for refunds and credits, with a full statement"],
    screen: { kind: "part", image: pay, header: "Payment" },
    alt: "Payment choices: a wallet, a card or cash on delivery",
  },
  {
    title: "Delivery their way",
    short: "Express, a time slot, or pickup at a store.",
    icon: Truck,
    points: ["The app checks the address before they shop", "Express, a time slot, or pickup at a store", "The order goes to the nearest store that covers the address"],
    screen: { kind: "full", image: customerCheckout },
    alt: "Delivery choices: schedule, saver or express, with time slots",
  },
  {
    title: "Always know where it is",
    short: "Every step, an arrival time and a push message.",
    icon: MapPin,
    points: ["Every step, from confirmed to delivered", "An arrival estimate when theirs is the rider's next stop", "A push message at each step"],
    screen: { kind: "full", image: customerTrack },
    alt: "An order out for delivery, with each step ticked off",
  },
  {
    title: "After delivery",
    short: "A PDF tax invoice, ratings and easy returns.",
    icon: Receipt,
    points: ["A tax invoice as a PDF in the app", "Ratings for the order and for each product", "Returns within the number of days you set"],
    screen: { kind: "drawn", header: "Invoice INV-78101", content: <AfterDeliveryScreen /> },
    alt: "A full tax invoice page: the shop and customer, four items, GST and a total of S$25.90 paid, with buttons to rate the order, return an item and download the PDF",
  },
  {
    title: "Privacy",
    short: "A code to change the number; delete in the app.",
    icon: ShieldCheck,
    points: ["Changing the mobile number needs a code sent to the new one", "Customers can delete their account in the app"],
    screen: { kind: "drawn", header: "Account", content: <PrivacyScreen /> },
    alt: "Account settings: change the mobile number, or delete the account",
  },
];

export function CustomerAppShowcase() {
  return (
    <AppShowcase
      title="The customer app in detail"
      lead="Your customers shop, pay, follow the delivery and order again."
      platforms={["Web", "Android", "iOS"]}
      features={FEATURES}
      left={5}
      bar="brand"
    />
  );
}
