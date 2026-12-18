"use client";

import { Check, Pause, Play, X } from "@/components/icons";
import type { StaticImageData } from "next/image";
import { SCENES } from "./problem-scenes";
import { useReducedMotion } from "./use-reduced-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";
import brand from "@/assets/screens/detail-brand.webp";
import coupon from "@/assets/screens/detail-coupon.webp";
import missing from "@/assets/screens/detail-missing.webp";
import order from "@/assets/screens/detail-order.webp";
import pay from "@/assets/screens/detail-pay.webp";
import stock from "@/assets/screens/detail-stock.webp";
import track from "@/assets/screens/detail-track.webp";
import door from "@/assets/screens/step-door.webp";

/**
 * The problems a shop has before MyShopza, as a carousel: the problem crossed out, its answer, and the live screen
 * that gives it, on a card in the middle with its neighbours at the sides. It moves on by itself, always sliding the
 * same way; numbered tabs, the side cards and a swipe move it by hand. The problems were worked out from what the
 * features solve; every answer is a built feature.
 */

export type Problem = {
  problem: string;
  pain: string;
  answer: string;
  how: string;
  points: [string, string];
  image: StaticImageData;
  alt: string;
};

export const PROBLEMS: Problem[] = [
  {
    problem: "You sell through someone else's app",
    pain: "Its name is on the order, and the customer becomes theirs.",
    answer: "Your own store, in your own name",
    how: "Your logo and colours in both apps and the dashboard. The customer list belongs to you.",
    points: ["Your logo and colours", "Your customer list"],
    image: brand,
    alt: "The customer app in blue, with a shop's own logo at the top",
  },
  {
    problem: "Your online money goes to others first",
    pain: "You wait for it, and it's hard to match to your orders.",
    answer: "Paid straight into your account",
    how: "Online payments go to your own payment account. Cash on delivery is tracked order by order.",
    points: ["Paid to your account", "Cash tracked per order"],
    image: pay,
    alt: "Payment choices at checkout: online, card or cash on delivery",
  },
  {
    problem: "Orders come by calls and messages",
    pain: "They're easy to miss, and hard to follow on a busy day.",
    answer: "Every order on one board",
    how: "A timer on each order, a list of what needs action, and an alert on your staff's mobiles.",
    points: ["A timer on each order", "Alerts on staff mobiles"],
    image: order,
    alt: "A new order with its timer, its stages and pictures of the items",
  },
  {
    problem: "An item runs out after the order",
    pain: "The order is cancelled, and the sale is lost.",
    answer: "The customer decides, the order goes on",
    how: "They pick a replacement, a refund or wallet credit in the app.",
    points: ["Replacement, refund or credit", "The order goes on"],
    image: missing,
    alt: "Fresh milk is out of stock, with refund choices for the customer",
  },
  {
    problem: "One store is empty, another is full",
    pain: "Nobody sees the stock of every store at the same time.",
    answer: "All your stock in one place",
    how: "Low-stock emails, transfers between stores, and each order sent to the nearest store that covers the address.",
    points: ["Low-stock emails", "Sent to the nearest store"],
    image: stock,
    alt: "Stock in one store: 97 percent in stock, three products low",
  },
  {
    problem: "Customers call to ask where their order is",
    pain: "Your team stops packing to answer.",
    answer: "Live tracking in the app",
    how: "Customers see every step, and get a message when the order is confirmed, on its way and delivered.",
    points: ["Every step shown", "A message at each step"],
    image: track,
    alt: "An order out for delivery, with each finished step ticked",
  },
  {
    problem: "You can't see what happens at the door",
    pain: "Was it delivered? Was the cash collected?",
    answer: "Proof for every delivery",
    how: "A GPS check at the door, a photo, and the exact cash to collect. You set how much cash a rider can hold.",
    points: ["GPS check and a photo", "The exact cash to collect"],
    image: door,
    alt: "The rider has arrived, with the address and the cash to collect",
  },
  {
    problem: "Customers order once and don't return",
    pain: "You have no way to bring them back.",
    answer: "Reasons to order again",
    how: "Coupons, combos, back-in-stock alerts, and a Buy again list of each customer's regular products.",
    points: ["Coupons and combos", "A Buy again list"],
    image: coupon,
    alt: "A coupon applied at checkout, with another offer below it",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");
const wrap = (n: number, count: number) => ((n % count) + count) % count;

/** How long each problem stays before the next slides in, and how long the slide takes. */
const DWELL_MS = 5500;
const SLIDE_MS = 800;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Cards kept on each side of the middle one; the outer ones wait out of sight, ready to slide in. */
const REACH = 2;

/** Shrinks its content to fit the box when the box is shorter than the content, as on a phone's card. */
export function Fit({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const b = box.current;
    const c = inner.current;
    if (!b || !c) return;
    const measure = () => setScale(Math.min(1, b.clientHeight / Math.max(1, c.offsetHeight)));
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative h-full w-full min-h-0 overflow-hidden">
      <div
        ref={inner}
        className="absolute inset-x-0 top-1/2 grid origin-center place-items-center"
        style={{ transform: `translateY(-50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

function Card({ p, index, place, play, onPick }: { p: Problem; index: number; place: number; play: boolean; onPick: () => void }) {
  const S = SCENES[index];
  const on = place === 0;
  const far = Math.abs(place) > 1;
  return (
    <article
      aria-hidden={!on}
      onClick={on ? undefined : onPick}
      style={{
        transform: `translate(calc(-50% + ${place * 108}%), -50%) scale(${on ? 1 : 0.86})`,
        transition: `transform ${SLIDE_MS}ms ${EASE}, opacity ${SLIDE_MS}ms ${EASE}`,
      }}
      className={`problem-card absolute left-1/2 top-1/2 flex h-[540px] w-[min(520px,84vw)] flex-col rounded-lg bg-surface p-5 shadow-float will-change-transform motion-reduce:!transition-none sm:h-[560px] sm:p-6 ${
        on ? "z-10 opacity-100" : far ? "pointer-events-none opacity-0" : "cursor-pointer opacity-50 hover:opacity-75"
      }`}
    >
      <p className="flex items-start gap-1.5 text-sm font-semibold text-chilli">
        <X className="mt-0.5 size-3.5 shrink-0" strokeWidth={3} aria-hidden />
        <span>
          <span className="sr-only">The problem: </span>
          <span className="line-through decoration-2">{p.problem}</span>
        </span>
      </p>
      <h3 className="mt-2 font-display text-[22px] font-bold leading-7 tracking-[-0.02em] text-basil-deep sm:text-[26px] sm:leading-8">
        <span className="sr-only">With MyShopza: </span>
        {p.answer}
      </h3>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.points.map((point) => (
          <li key={point} className="inline-flex items-center gap-1 rounded-pill bg-basil-soft px-2.5 py-1 text-xs font-semibold text-basil-deep">
            <Check className="size-3.5 text-basil" strokeWidth={3} aria-hidden />
            {point}
          </li>
        ))}
      </ul>
      <div role="img" aria-label={p.alt} className="mt-4 min-h-0 flex-1 rounded-md bg-basil-soft p-3 sm:p-4">
        {S && (
          <Fit>
            <S play={play} />
          </Fit>
        )}
      </div>
    </article>
  );
}

export function Problems() {
  const count = PROBLEMS.length;
  const reduce = useReducedMotion();
  // An endless strip of slots: moving on only ever slides the cards one way. Each slot keeps its key while it
  // slides, and a problem that comes round again arrives as a fresh card, so its scene starts from the top.
  const [pos, setPos] = useState(0);
  const [settled, setSettled] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const active = wrap(pos, count);
  const running = !reduce && !paused && !hover && onScreen;

  // The middle card's scene starts once its slide has finished, so nothing changes inside a card while it moves.
  useEffect(() => {
    setSettled(false);
    const t = setTimeout(() => setSettled(true), reduce ? 0 : SLIDE_MS - 150);
    return () => clearTimeout(t);
  }, [pos, reduce]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setPos((v) => v + 1), DWELL_MS);
    return () => clearTimeout(t);
  }, [running, pos]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(!!e?.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** To problem i by the shortest way round. */
  const go = (i: number) => {
    const half = Math.floor(count / 2);
    const delta = wrap(i - active + half, count) - half;
    setPos((v) => v + delta);
  };

  const slots = Array.from({ length: REACH * 2 + 1 }, (_, k) => pos - REACH + k);

  return (
    <div>
      <div
        ref={box}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          const end = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (start == null || end == null || Math.abs(end - start) < 40) return;
          setPos((v) => v + (end < start ? 1 : -1));
        }}
        className="relative h-[600px] touch-pan-y overflow-hidden rounded-lg bg-basil-soft sm:h-[640px]"
      >
        {slots.map((slot) => {
          const i = wrap(slot, count);
          const p = PROBLEMS[i];
          if (!p) return null;
          const place = slot - pos;
          return <Card key={slot} p={p} index={i} place={place} play={place === 0 && settled} onPick={() => setPos(slot)} />;
        })}

        {/* Where we are in the eight problems: sits inside the stage, under the cards it steers. */}
        <ol aria-label="The eight problems" className="absolute inset-x-0 bottom-3 z-20 flex justify-center gap-1.5 sm:bottom-4">
          {PROBLEMS.map((p, i) => (
            <li key={p.problem}>
              <button
                type="button"
                aria-current={i === active ? "step" : undefined}
                aria-label={`${num(i)}: ${p.answer}`}
                onClick={() => go(i)}
                className="grid h-6 place-items-center px-0.5"
              >
                <span
                  aria-hidden
                  className={`block h-2 rounded-pill transition-all duration-500 ${
                    i === active ? "w-6 bg-basil" : "w-2 bg-basil/30 hover:bg-basil/60"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>

        {/* Pause sits inside the stage, bottom right, centred on the dots' row: an icon only, named for screen readers. */}
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Play" : "Pause"}
            title={paused ? "Play" : "Pause"}
            className="absolute right-3 bottom-1 z-20 grid size-10 place-items-center rounded-pill border border-line bg-surface-raised text-ink shadow-card hover:border-line-strong sm:right-4 sm:bottom-2"
          >
            {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        )}
      </div>

      <p key={active} aria-live="polite" className="problem-how mt-3 text-center text-[15px] leading-6 text-ink-muted">
        {PROBLEMS[active]?.how}
      </p>
    </div>
  );
}
