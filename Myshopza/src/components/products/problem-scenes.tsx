"use client";

import {
  AlertCircle,
  ArrowRight,
  Bell,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Truck,
  Users,
  Wallet,
  Warehouse,
} from "@/components/icons";
import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import orderShot from "@/assets/screens/detail-order.webp";
import brandShot from "@/assets/screens/detail-brand.webp";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Live versions of the eight problem screens. Each plays its answer out step by step while `play` is true; the
 * parent remounts a scene (via key) each time it comes on screen, so it starts again from the top. With reduced
 * motion a scene shows its finished state at once.
 */

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** How many of the timed steps have been reached since the scene started playing. */
function useSteps(play: boolean, at: number[]) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const key = at.join();
  useEffect(() => {
    if (!play) return;
    const times = key.split(",").map(Number);
    const ids = reduce
      ? [setTimeout(() => setStep(times.length), 0)]
      : times.map((t, i) => setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach(clearTimeout);
  }, [play, reduce, key]);
  return step;
}

/** A number that runs from `from` to `to` over `ms` once `on` turns true. */
function useCount(on: boolean, from: number, to: number, ms: number) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(from);
  useEffect(() => {
    if (!on) return;
    if (reduce) {
      const id = setTimeout(() => setValue(to), 0);
      return () => clearTimeout(id);
    }
    const start = performance.now();
    const id = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / ms);
      const eased = 1 - (1 - t) ** 3;
      setValue(from + (to - from) * eased);
      if (t === 1) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [on, from, to, ms, reduce]);
  return value;
}

function Rise({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      className={`transition-all duration-500 motion-reduce:transition-none ${EASE} ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

/** A note that slides up over the bottom of a scene. */
function Toast({ on, icon, title, sub, tone = "basil" }: { on: boolean; icon: ReactNode; title: string; sub?: string; tone?: "basil" | "ink" }) {
  return (
    <div
      className={`absolute inset-x-3 bottom-3 z-10 flex items-center gap-3 rounded-md px-4 py-3 shadow-float transition-all duration-500 motion-reduce:transition-none ${EASE} ${
        tone === "basil" ? "bg-basil text-on-basil" : "bg-ink text-white"
      } ${on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15">{icon}</span>
      <span className="min-w-0">
        <span className="block text-sm font-bold leading-5">{title}</span>
        {sub && <span className="block text-xs leading-4 opacity-80">{sub}</span>}
      </span>
    </div>
  );
}

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-full max-w-[380px] overflow-hidden rounded-lg bg-white text-ink shadow-float ring-1 ring-ink/5 ${className}`}>
      {children}
    </div>
  );
}

/** A product picture cut from the order screen (tomatoes, oranges or apples). */
function Thumb({ y, className = "size-10" }: { y: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block shrink-0 rounded-md bg-no-repeat ring-1 ring-ink/5 ${className}`}
      style={{ backgroundImage: `url(${orderShot.src})`, backgroundSize: "360px 432px", backgroundPosition: `-14px -${y}px` }}
    />
  );
}
const TOMATO = 260;
const ORANGE = 320.7;
const APPLE = 381;

const money = (n: number) => `S$${n.toFixed(2)}`;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** One version of the shop screen: someone else's marketplace app, or the shop's own. Both share one layout, so the
 * wipe between them lines up row for row. */
function StoreScreen({ own, customers }: { own: boolean; customers?: number }) {
  const head = own ? "#1f4fa3" : "#6b6f76";
  return (
    <div className="bg-surface-sunken">
      <div className="px-4 pb-4 pt-4" style={{ background: head }}>
        <div className="flex items-center gap-3">
          <span
            className="grid size-12 shrink-0 place-items-center rounded-md bg-white text-center text-[10px] font-black leading-[11px]"
            style={{ color: head }}
          >
            {own ? (
              <>
                YOUR
                <br />
                LOGO
              </>
            ) : (
              <>
                BIG
                <br />
                APP
              </>
            )}
          </span>
          <span className="text-white">
            <span className="block text-[15px] font-bold leading-5">{own ? "Your Shop" : "BigApp Marketplace"}</span>
            <span className="flex items-center gap-1 text-xs opacity-90">
              {own ? "Delivery today, 4 PM – 6 PM" : "200+ shops near you"} <ChevronDown className="size-3" />
            </span>
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-md bg-white px-3 py-2.5 text-sm text-ink-muted">
          <Search className="size-4" />
          {own ? "Search Your Shop" : "Search all shops"}
        </div>
      </div>
      <div className="grid gap-2 p-3">
        <div className="relative h-[104px] overflow-hidden rounded-md">
          {/* The photo from the real screen, cropped above its own words. */}
          <Image src={brandShot} alt="" sizes="400px" className="absolute left-[-4%] h-auto w-[108%] max-w-none" style={{ marginTop: "-44%" }} />
          {/* The words sit on a solid label in the shop's colour, so they stay readable on any photo. */}
          <p className="absolute bottom-2 left-3 rounded-sm px-2 py-0.5 text-sm font-bold text-white" style={{ background: head }}>
            {own ? "New season, new styles" : "Deals from 200+ shops"}
          </p>
        </div>
        <div className="rounded-md bg-white px-3 py-2.5 text-sm ring-1 ring-line">
          <b>Order #QK48120</b>
          <span className={`block text-xs font-semibold ${own ? "text-basil" : "text-chilli"}`}>
            {own ? "Order from Your Shop" : "Sold by Your Shop via BigApp"}
          </span>
        </div>
        <div className="flex items-center gap-3 rounded-md bg-white px-3 py-2.5 text-sm ring-1 ring-line">
          <span className={`grid size-8 shrink-0 place-items-center rounded-full ${own ? "bg-basil-soft text-basil" : "bg-chilli-soft text-chilli"}`}>
            <Users className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <b>Aarav Mehta</b>
            <span className={`block text-xs font-semibold ${own ? "text-basil" : "text-chilli"}`}>
              {own ? "Added to your customer list" : "Customer of BigApp"}
            </span>
          </span>
          {own ? (
            <span className="text-right text-xs text-ink-muted">
              <b className="block text-base tabular-nums text-ink">{Math.round(customers ?? 0).toLocaleString("en")}</b>
              yours
            </span>
          ) : (
            <span className="text-right text-xs text-ink-muted">
              <b className="block text-base text-chilli">18%</b>
              their fee
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* 01 — your own store, in your own name: it opens as someone else's marketplace app, then the shop's own store
   wipes across it, row for row, and the customer joins the shop's own list. */
function BrandScene({ play }: { play: boolean }) {
  // 1 the marketplace is read · 2 the wipe · 3 the wipe lands · 4 the customer is counted
  const step = useSteps(play, [400, 1700, 2700, 3100]);
  const customers = useCount(step >= 4, 1283, 1284, 500);
  const wiped = step >= 2;
  return (
    <Frame>
      <StoreScreen own={false} />
      <div
        aria-hidden
        className={`absolute inset-0 transition-[clip-path] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${
          wiped ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"
        }`}
      >
        <StoreScreen own customers={customers} />
      </div>
      {/* The edge of the wipe. */}
      <span
        aria-hidden
        className={`absolute inset-y-0 w-1 bg-basil shadow-[0_0_24px_6px_rgba(27,142,45,0.45)] transition-[left,opacity] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:hidden ${
          wiped ? "left-full" : "left-0"
        } ${step === 2 ? "opacity-100" : "opacity-0"}`}
      />
      {/* Whose app this is. */}
      <span
        className={`absolute right-3 top-3 rounded-pill px-2.5 py-1 text-[11px] font-bold shadow-card transition-all duration-500 ${EASE} ${
          step >= 3 ? "bg-basil text-white" : "bg-white text-chilli"
        } ${step >= 1 ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}
      >
        {step >= 3 ? "Your own app" : "Someone else’s app"}
      </span>
    </Frame>
  );
}

/* 02 — paid straight into your account: the customer picks PayNow, pays, and the money lands with the shop. */
function PayScene({ play }: { play: boolean }) {
  const step = useSteps(play, [150, 350, 550, 1300, 2100, 2900, 3800]);
  const options = [
    { tag: "PayNow", bg: "#7b1d8f", title: "PayNow", sub: "Approve in your bank app" },
    { tag: "CARD", bg: "#1b1f6e", title: "Credit / Debit Card", sub: "Visa, Mastercard, AMEX" },
    { tag: "CASH", bg: "#8a5300", title: "Cash on Delivery", sub: "Pay the rider · no extra fee" },
  ];
  return (
    <Frame className="p-4 pb-[124px]">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">Pay with</p>
      <div className="mt-2 grid gap-2">
        {options.map((o, i) => {
          const picked = i === 0 && step >= 4;
          return (
            <Rise key={o.title} on={step >= i + 1}>
              <div
                className={`flex items-center gap-3 rounded-md border px-3 py-2.5 transition-colors duration-300 ${picked ? "border-basil bg-basil-soft/60" : "border-line"}`}
              >
                <span className="grid h-8 w-12 place-items-center rounded text-[10px] font-black text-white" style={{ background: o.bg }}>
                  {o.tag}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{o.title}</span>
                  <span className="block text-xs text-ink-muted">{o.sub}</span>
                </span>
                <span className={`grid size-5 place-items-center rounded-full border-2 transition-colors ${picked ? "border-basil" : "border-line"}`}>
                  <span className={`size-2.5 rounded-full bg-basil transition-transform duration-300 ${picked ? "scale-100" : "scale-0"}`} />
                </span>
              </div>
            </Rise>
          );
        })}
      </div>
      <Rise on={step >= 4} className="mt-3">
        <div
          className={`flex items-center justify-center gap-1.5 rounded-md bg-basil py-2.5 text-sm font-bold text-on-basil transition-transform duration-150 ${step === 5 ? "scale-95" : "scale-100"}`}
        >
          {step >= 5 ? (
            <>
              Paid <Check aria-hidden className="size-4" strokeWidth={3} />
            </>
          ) : (
            "Pay S$42.50"
          )}
        </div>
      </Rise>
      <Toast on={step >= 6} icon={<Landmark className="size-4" />} title="S$42.50 in your bank account" sub="Straight from the customer · #QK48120" />
      <div
        className={`absolute inset-x-3 bottom-[72px] flex items-center justify-between rounded-md bg-mango-soft px-3 py-2 text-xs transition-all duration-500 ${EASE} ${
          step >= 7 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <span className="font-semibold">Cash on delivery · #QK48095</span>
        <span className="font-bold text-basil">S$31.70 collected</span>
      </div>
    </Frame>
  );
}

/* 03 — every order on one board: the order arrives, staff get an alert, the timer runs and the order moves on. */
function OrderScene({ play }: { play: boolean }) {
  const step = useSteps(play, [200, 900, 2200, 3400]);
  const secs = useCount(step >= 1, 0, 52, 5000);
  const stages = ["Placed", "Accepted", "Preparing", "Ready", "Out", "Delivered"];
  const reached = step >= 4 ? 2 : step >= 3 ? 1 : 0;
  const badge = ["New", "Accepted", "Preparing"][reached];
  return (
    <Frame className="p-4">
      <div
        className={`absolute inset-x-3 top-3 z-10 flex items-center gap-3 rounded-md bg-ink px-3 py-2.5 text-white shadow-float transition-all duration-500 ${EASE} ${
          step >= 2 && step < 4 ? "translate-y-0 opacity-100" : "-translate-y-16 opacity-0"
        }`}
      >
        <Bell className="size-4 animate-[ping_1s_ease-out_2] text-mango" />
        <span className="text-sm">
          <b>New order #QK48120</b>
          <span className="block text-xs opacity-75">4 items · S$27.80 · to all staff phones</span>
        </span>
      </div>
      <Rise on={step >= 1}>
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-bold">#QK48120</span>
          <span
            className={`rounded-pill px-2 py-0.5 text-xs font-bold transition-colors ${reached === 0 ? "bg-mango-soft text-[#8a5300]" : "bg-basil-soft text-basil"}`}
          >
            {badge}
          </span>
        </div>
        <p className="text-xs text-ink-muted">15 Dec, 11:23 am · Express · MyShopza Tampines</p>
        <div className="mt-3 flex items-center gap-3 rounded-md bg-basil-soft px-3 py-2.5">
          <Clock className="size-5 text-basil" />
          <span className="flex-1 text-xs text-basil-deep">
            <b>On time</b> · target 3m
            <span className="block">Delivery due in 34 min</span>
          </span>
          <span className="font-mono text-lg font-bold tabular-nums text-basil-deep">{clock(secs)}</span>
        </div>
      </Rise>
      <Rise on={step >= 1} className="mt-4">
        <div className="relative grid grid-cols-6">
          <span className="absolute left-[8%] right-[8%] top-[5px] h-0.5 bg-line" />
          <span
            className="absolute left-[8%] top-[5px] h-0.5 bg-basil transition-all duration-700"
            style={{ width: `${(reached / 5) * 84}%` }}
          />
          {stages.map((s, i) => (
            <span key={s} className="relative grid justify-items-center gap-1">
              <span
                className={`size-3 rounded-full transition-all duration-500 ${i <= reached ? "bg-basil" : "bg-line"} ${i === reached ? "ring-4 ring-basil/20" : ""}`}
              />
              <span className={`text-[9px] tracking-tight sm:text-[10px] sm:tracking-normal ${i <= reached ? "font-bold text-basil" : "text-ink-muted"}`}>{s}</span>
            </span>
          ))}
        </div>
      </Rise>
      <div className="mt-4 grid gap-2 border-t border-line pt-3">
        {[
          [TOMATO, "Tomato 500g", "Qty 2", "S$4.40"],
          [ORANGE, "Sunkist Oranges 1kg", "Qty 2", "S$9.00"],
          [APPLE, "Royal Gala Apples 1kg", "Qty 1", "S$5.90"],
        ].map(([y, name, qty, price]) => (
          <Rise key={name as string} on={step >= 1} className="flex items-center gap-3">
            <Thumb y={y as number} />
            <span className="flex-1 text-sm">
              <b className="font-semibold">{name}</b>
              <span className="block text-xs text-ink-muted">{qty}</span>
            </span>
            <span className="text-sm font-bold">{price}</span>
          </Rise>
        ))}
      </div>
    </Frame>
  );
}

/* 04 — the customer decides: an item runs out, the clock runs, the customer taps the wallet refund, the order goes on. */
function MissingScene({ play }: { play: boolean }) {
  const step = useSteps(play, [200, 700, 2600, 3300, 4100]);
  const left = useCount(step >= 2, 599, 591, 2400);
  return (
    <Frame className="bg-mango-soft p-4">
      <Rise on={step >= 1}>
        <p className="flex items-center gap-2 font-bold text-chilli">
          <AlertCircle className="size-5" /> Fresh Milk 1L is out of stock
        </p>
        <p className="mt-1 text-sm text-ink-muted">Sorry about that. Choose what you’d like:</p>
      </Rise>
      <Rise on={step >= 2} className="mt-3">
        <div className="flex items-center gap-2 rounded-md bg-white/60 px-3 py-2 text-xs text-[#7a4a00]">
          <Clock className="size-4" />
          <span className="flex-1">Choose within, or it goes to your wallet</span>
          <b className="font-mono text-sm tabular-nums">{clock(left)}</b>
        </div>
      </Rise>
      <div className="mt-3 grid gap-2">
        <Rise on={step >= 2}>
          <div
            className={`relative rounded-md px-3 py-3 text-center text-sm font-bold text-basil transition-all duration-300 ${
              step >= 3 ? "bg-basil text-on-basil ring-4 ring-basil/25" : "bg-basil-soft"
            } ${step === 3 ? "scale-[0.97]" : ""}`}
          >
            Refund S$7.48 to wallet — instant, +10% bonus
          </div>
        </Rise>
        <Rise on={step >= 2}>
          <div className={`rounded-md bg-white px-3 py-3 text-center text-sm font-semibold transition-opacity ${step >= 3 ? "opacity-40" : ""}`}>
            Swap for Farm Fresh Milk 1L
          </div>
        </Rise>
        <Rise on={step >= 2}>
          <div className={`rounded-md bg-white px-3 py-3 text-center text-sm font-semibold transition-opacity ${step >= 3 ? "opacity-40" : ""}`}>
            Refund S$6.80 to PayNow (3–5 days)
          </div>
        </Rise>
      </div>
      <Rise on={step >= 4} className="mt-3">
        <div className="flex items-center gap-3 rounded-md bg-white px-3 py-2.5 ring-1 ring-line">
          <span className="grid size-8 place-items-center rounded-full bg-basil text-white">
            <Wallet className="size-4" />
          </span>
          <span className="text-sm">
            <b>S$7.48 added to wallet</b>
            <span className="block text-xs text-ink-muted">No call needed</span>
          </span>
        </div>
      </Rise>
      <Rise on={step >= 5} className="mt-2">
        <div className="flex items-center justify-between rounded-md bg-basil-soft px-3 py-2 text-xs font-semibold text-basil-deep">
          <span>#QK48120 · 3 items</span>
          <span className="flex items-center gap-1">
            <Check className="size-3.5" strokeWidth={3} /> Order goes on
          </span>
        </div>
      </Rise>
    </Frame>
  );
}

/* 05 — all your stock in one place: the bar fills, a low item emails the team, stock moves to the store that needs it. */
function StockScene({ play }: { play: boolean }) {
  const step = useSteps(play, [200, 500, 2100, 3100, 4100]);
  const pct = useCount(step >= 2, 0, 97, 1400);
  const low = useCount(step >= 2, 0, 3, 1400);
  return (
    <Frame className="p-4 pb-20">
      <Rise on={step >= 1}>
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-md bg-basil-soft text-basil">
            <Warehouse className="size-5" />
          </span>
          <span>
            <b className="block font-display text-lg leading-6">MyShopza Tampines</b>
            <span className="text-xs text-ink-muted">Stock value S$30,154.67</span>
          </span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="h-2 flex-1 overflow-hidden rounded-pill bg-chilli-soft">
            <span className="block h-full rounded-pill bg-basil" style={{ width: `${pct}%` }} />
          </span>
          <span className="text-sm font-semibold tabular-nums text-ink-muted">{Math.round(pct)}% in stock</span>
        </div>
        <div className="mt-3 grid grid-cols-3 divide-x divide-line rounded-md bg-surface-sunken">
          {[
            [Math.round(low), "Low", "text-[#8a5300]"],
            [0, "Out", ""],
            [0, "Negative", ""],
          ].map(([n, l, c]) => (
            <span key={l as string} className="px-3 py-2">
              <b className={`block text-xl tabular-nums ${c}`}>{n}</b>
              <span className="text-xs text-ink-muted">{l}</span>
            </span>
          ))}
        </div>
      </Rise>
      <Rise on={step >= 3} className="mt-3">
        <div className="flex items-center gap-3 rounded-md border border-line px-3 py-2.5">
          <Mail className="size-4 text-sky" />
          <span className="flex-1 text-xs">
            <b className="text-sm">Low stock: Fresh Milk 1L</b>
            <span className="block text-ink-muted">Emailed to the store manager</span>
          </span>
        </div>
      </Rise>
      <Rise on={step >= 4} className="mt-2">
        <div className="flex items-center gap-2 rounded-md border border-line px-3 py-2.5 text-xs">
          <span className="font-semibold">Bedok</span>
          <span className="relative h-0.5 flex-1 overflow-hidden rounded-pill bg-line">
            <span className={`absolute inset-y-0 left-0 bg-basil transition-all duration-1000 ${step >= 4 ? "w-full" : "w-0"}`} />
          </span>
          <ArrowRight className="size-3.5 text-basil" />
          <span className="font-semibold">Tampines</span>
          <span className="ml-1 rounded-pill bg-basil-soft px-2 py-0.5 font-bold text-basil">24 moved</span>
        </div>
      </Rise>
      <Toast on={step >= 5} icon={<MapPin className="size-4" />} title="#QK48121 sent to Tampines" sub="The nearest store that covers the address" />
    </Frame>
  );
}

/* 06 — live tracking: each step ticks off, the rider sets out, the customer gets a message. */
function TrackScene({ play }: { play: boolean }) {
  const steps = ["Order Placed", "Order Confirmed", "Preparing Your Order", "Packed — waiting for a rider", "Out for Delivery", "Delivered"];
  const step = useSteps(play, [200, 700, 1200, 1700, 2200, 2700, 3500]);
  const done = Math.max(0, step - 1); // ticked steps, up to 5
  return (
    <Frame className="p-4 pb-20">
      <Rise on={step >= 1}>
        <div className="flex items-center justify-between">
          <span>
            <b className="block">Order #QK48112</b>
            <span className="text-xs text-ink-muted">15 Dec, 11:08 am</span>
          </span>
          <span className={`rounded-pill px-2 py-0.5 text-[11px] font-bold transition-colors ${done >= 5 ? "bg-basil text-white" : "bg-surface-sunken text-ink-muted"}`}>
            {done >= 5 ? "PICKED UP" : "IN PROGRESS"}
          </span>
        </div>
        <div className="relative mt-3 overflow-hidden rounded-md bg-basil-soft px-3 py-2.5">
          <span className="block text-sm font-bold text-basil-deep">{done >= 5 ? "Out for Delivery" : "Getting your order ready"}</span>
          <span className="relative mt-2 block h-1 rounded-pill bg-white">
            <span className="absolute inset-y-0 left-0 rounded-pill bg-basil transition-all duration-500" style={{ width: `${(done / 5) * 100}%` }} />
            <Truck
              className="absolute -top-2 size-5 -translate-x-1/2 text-basil transition-all duration-500"
              style={{ left: `${(done / 5) * 100}%` }}
            />
          </span>
        </div>
      </Rise>
      <ol className="mt-3 grid gap-2">
        {steps.map((s, i) => {
          const ticked = i < done;
          const current = i === done;
          return (
            <li key={s} className="relative flex items-center gap-3 text-sm">
              {i < steps.length - 1 && (
                <span className="absolute left-[9px] top-5 h-3 w-0.5 bg-line">
                  <span className={`block w-full bg-basil transition-all duration-500 ${ticked ? "h-full" : "h-0"}`} />
                </span>
              )}
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                  ticked ? "scale-100 bg-basil text-white" : current && step >= 1 ? "animate-pulse bg-mango" : "bg-line"
                }`}
              >
                {ticked && <Check className="size-3" strokeWidth={3.5} />}
              </span>
              <span className={ticked || current ? "font-semibold" : "text-ink-muted"}>{s}</span>
            </li>
          );
        })}
      </ol>
      <Toast
        on={step >= 7}
        tone="ink"
        icon={<MessageCircle className="size-4" />}
        title="Your order is on its way"
        sub="Rajesh Kumar is delivering it · track live"
      />
    </Frame>
  );
}

/* 07 — proof at the door: the rider closes in, GPS confirms the door, a photo is taken, the cash to collect is shown. */
function DoorScene({ play }: { play: boolean }) {
  const step = useSteps(play, [200, 2300, 3000, 3700, 4300]);
  const metres = useCount(step >= 1, 350, 0, 2000);
  const arrived = step >= 2;
  const cash = useCount(step >= 4, 0, 31.7, 900);
  return (
    <Frame className="bg-surface-sunken p-3">
      <div
        className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-bold transition-colors duration-500 ${
          arrived ? "bg-basil-soft text-basil-deep" : "bg-white text-ink"
        }`}
      >
        {arrived ? <Check className="size-4" strokeWidth={3} /> : <Navigation className="size-4 text-basil" />}
        {arrived ? "You’ve arrived · GPS checked" : `${Math.round(metres)} m to the door`}
      </div>
      <div className="relative mt-2 h-2 rounded-pill bg-white">
        <span className="absolute inset-y-0 left-0 rounded-pill bg-basil" style={{ width: `${100 - (metres / 350) * 100}%` }} />
        <MapPin className="absolute -top-1.5 right-0 size-5 text-chilli" />
      </div>
      <div className="mt-2 rounded-md bg-white p-3 ring-1 ring-line">
        <p className="text-xs font-bold text-ink-muted">Customer</p>
        <div className="flex items-center justify-between">
          <span>
            <b className="block text-lg leading-6">Aarav Mehta</b>
            <span className="text-xs text-ink-muted">+65 •••• ••••</span>
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-basil text-white">
            <Phone className="size-4" />
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-xs">
          <MapPin className="size-3.5 text-basil" /> 12 Sample Street, #05–123
        </p>
      </div>
      <Rise on={step >= 3} className="mt-2">
        <div className="relative flex items-center gap-3 overflow-hidden rounded-md bg-white p-2.5 ring-1 ring-line">
          <span className="relative grid size-11 place-items-center rounded bg-[#a8916f] text-white">
            <Camera className="size-4" />
            <span className={`absolute inset-0 rounded bg-white transition-opacity duration-500 ${step === 3 ? "opacity-90" : "opacity-0"}`} />
          </span>
          <span className="text-sm">
            <b>Photo at the door</b>
            <span className="block text-xs text-ink-muted">11:52 am · saved to the order</span>
          </span>
          <Check className="ml-auto size-4 text-basil" strokeWidth={3} />
        </div>
      </Rise>
      <Rise on={step >= 4} className="mt-2">
        <div className="flex items-center gap-3 rounded-md bg-chilli-soft px-3 py-2.5">
          <Wallet className="size-5 text-chilli" />
          <span className="flex-1">
            <span className="block text-xs text-chilli">Collect in cash at the door</span>
            <b className="font-display text-2xl tabular-nums text-chilli">{money(cash)}</b>
          </span>
          <span className="max-w-[110px] text-right text-[11px] leading-4 text-ink-muted">Set by the shop. The rider can’t change it.</span>
        </div>
      </Rise>
      <Rise on={step >= 5} className="mt-2">
        <div className="flex items-center justify-between rounded-md bg-white px-3 py-2 text-xs ring-1 ring-line">
          <span className="text-ink-muted">Cash held by rider</span>
          <span className="font-bold">S$148 of S$200 limit</span>
        </div>
      </Rise>
    </Frame>
  );
}

/* 08 — reasons to order again: the best coupon applies itself, the total drops, regulars wait in Buy again. */
function CouponScene({ play }: { play: boolean }) {
  const step = useSteps(play, [200, 1100, 1800, 2700, 3500]);
  const total = useCount(step >= 2, 41.33, 35.13, 900);
  return (
    <Frame className="p-4">
      <Rise on={step >= 1}>
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">Offers</p>
        <div
          className={`mt-2 flex items-center gap-3 rounded-md px-3 py-3 transition-all duration-500 ${
            step >= 2 ? "bg-basil-soft" : "border border-dashed border-line-strong"
          }`}
        >
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 ${step >= 2 ? "scale-100 bg-basil text-white" : "scale-90 bg-surface-sunken text-ink-muted"}`}
          >
            <Check className="size-4" strokeWidth={3} />
          </span>
          <span className="flex-1 text-sm">
            <b>{step >= 2 ? "WELCOME15 applied" : "WELCOME15"}</b>
            <span className="block text-xs text-basil">You save S$6.20 · 15% off · best for this basket</span>
          </span>
        </div>
        <div className="mt-2 flex items-center gap-3 rounded-md border border-line px-3 py-2.5 text-xs">
          <b className="text-sm text-basil">10% off</b>
          <span className="flex-1 text-ink-muted">Combo: milk + bread, orders above S$20</span>
          <span className="rounded-md border border-basil px-2.5 py-1 font-bold text-basil">Apply</span>
        </div>
        <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
          <span className="text-sm font-semibold">Total</span>
          <span className="flex items-baseline gap-2">
            <s className={`text-xs text-ink-muted transition-opacity ${step >= 2 ? "opacity-100" : "opacity-0"}`}>S$41.33</s>
            <b className="font-display text-xl tabular-nums">{money(total)}</b>
          </span>
        </div>
      </Rise>
      <Rise on={step >= 3} className="mt-3">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">Buy again</p>
        <div className="mt-2 flex gap-2">
          {[
            [TOMATO, "Tomato 500g"],
            [ORANGE, "Oranges 1kg"],
            [APPLE, "Gala Apples"],
          ].map(([y, n], i) => (
            <span
              key={n}
              className={`grid flex-1 justify-items-center gap-1 rounded-md bg-surface-sunken p-2 text-center text-[11px] font-semibold transition-all duration-500 ${EASE} ${
                step >= 3 ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <Thumb y={y as number} />
              {n}
            </span>
          ))}
        </div>
      </Rise>
      <Rise on={step >= 4} className="mt-3">
        <div className="flex items-center gap-3 rounded-md bg-ink px-3 py-2.5 text-white">
          <Bell className="size-4 text-mango" />
          <span className="text-xs">
            <b className="block text-sm">Fresh Milk 1L is back in stock</b>
            Tap to add it to your basket
          </span>
        </div>
      </Rise>
    </Frame>
  );
}

export const SCENES = [BrandScene, PayScene, OrderScene, MissingScene, StockScene, TrackScene, DoorScene, CouponScene];
