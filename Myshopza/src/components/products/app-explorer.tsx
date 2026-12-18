"use client";

import { Bike, LayoutDashboard, Pause, Play, Smartphone, type IconType } from "@/components/icons";
import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import adminBoard from "@/assets/screens/admin-board.webp";
import adminBuilder from "@/assets/screens/admin-builder.webp";
import adminCatalogue from "@/assets/screens/admin-catalogue.webp";
import adminDashboard from "@/assets/screens/admin-dashboard.webp";
import adminDispatch from "@/assets/screens/admin-dispatch.webp";
import adminMobileBoard from "@/assets/screens/admin-mobile-board.webp";
import adminMobileBuilder from "@/assets/screens/admin-mobile-builder.webp";
import adminMobileCatalogue from "@/assets/screens/admin-mobile-catalogue.webp";
import adminMobileDashboard from "@/assets/screens/admin-mobile-dashboard.webp";
import adminMobileDispatch from "@/assets/screens/admin-mobile-dispatch.webp";
import customerCheckout from "@/assets/screens/customer-checkout.webp";
import customerMissing from "@/assets/screens/customer-missing.webp";
import customerShop from "@/assets/screens/customer-shop.webp";
import customerTrack from "@/assets/screens/customer-track.webp";
import riderDeliveries from "@/assets/screens/rider-deliveries.webp";
import riderDoor from "@/assets/screens/rider-door.webp";
import riderEarnings from "@/assets/screens/rider-earnings.webp";
import { MobileFrame, WindowFrame } from "./device";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * One app and one topic at a time, each shown on its real screen. The admin dashboard uses its wide screen on a computer.
 * On a computer the panel (--panel) is as tall as the window allows, so it fits one screen with its tabs.
 */

interface Topic {
  title: string;
  text: string;
  mobile: StaticImageData;
  wide?: StaticImageData;
}

interface App {
  id: string;
  name: string;
  runsOn: string;
  icon: IconType;
  topics: [Topic, ...Topic[]];
  /** How long each topic stays, if not the usual AUTOPLAY_MS. */
  autoplayMs?: number;
}

const APPS: [App, ...App[]] = [
  {
    id: "customer",
    name: "Customer app",
    runsOn: "Web, Android and iOS",
    icon: Smartphone,
    topics: [
      { title: "Shop", text: "Search, filters, offers and a wishlist.", mobile: customerShop },
      { title: "Choose a time", text: "Express, a delivery slot or store pickup.", mobile: customerCheckout },
      { title: "Follow the order", text: "Every step, from placed to delivered.", mobile: customerTrack },
      { title: "When an item runs out", text: "The customer decides what happens next.", mobile: customerMissing },
    ],
  },
  {
    id: "admin",
    name: "Admin dashboard",
    runsOn: "Web, Android and iOS",
    icon: LayoutDashboard,
    topics: [
      { title: "Sales", text: "What sold, and what needs you now.", mobile: adminMobileDashboard, wide: adminDashboard },
      { title: "Orders", text: "Accept, pack and send, with a timer on each order.", mobile: adminMobileBoard, wide: adminBoard },
      { title: "Riders", text: "See who is free and assign up to 50 orders at once.", mobile: adminMobileDispatch, wide: adminDispatch },
      { title: "Products", text: "One catalogue for every store, with Excel import.", mobile: adminMobileCatalogue, wide: adminCatalogue },
      { title: "Home page", text: "Switch sections on or off, or drag them into order.", mobile: adminMobileBuilder, wide: adminBuilder },
    ],
  },
  {
    id: "rider",
    name: "Rider app",
    runsOn: "Android and iOS",
    icon: Bike,
    autoplayMs: 2500,
    topics: [
      { title: "Collect", text: "What to pick up, and from which store.", mobile: riderDeliveries },
      { title: "Deliver", text: "Directions, a GPS check, cash to collect and a photo.", mobile: riderDoor },
      { title: "Earn", text: "Each delivery and what it paid.", mobile: riderEarnings },
    ],
  },
];

/** The shortest way round the ring from one screen to another: negative goes left, positive goes right. */
function sidePlace(steps: number, count: number) {
  const half = Math.floor(count / 2);
  return ((((steps + half) % count) + count) % count) - half;
}

/** Wraps any whole number into 0..count-1. */
function wrap(n: number, count: number) {
  return ((n % count) + count) % count;
}

/** Slots drawn on each side of the middle one; those beyond the first neighbour wait out of sight. */
const REACH = 3;

/** How long each topic stays before the next one slides in from the right. */
const AUTOPLAY_MS = 4000;

export function AppExplorer() {
  const [appIndex, setAppIndex] = useState(0);
  // An endless strip of slots: moving on only ever slides the screens one way, never back across the middle.
  const [pos, setPos] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const topicTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false); // the reader's choice
  const [holding, setHolding] = useState(false); // keyboard focus is in the panel
  const [onScreen, setOnScreen] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const running = !reduce && !paused && !holding && onScreen && !pageHidden;
  const app = APPS[appIndex] ?? APPS[0];
  const topicIndex = wrap(pos, app.topics.length);
  const setTopicIndex = (i: number) => setPos((p) => p + sidePlace(i - wrap(p, app.topics.length), app.topics.length));
  const topic = app.topics[topicIndex] ?? app.topics[0];
  // The middle slot and REACH more on each side; each keeps its key as the strip moves, so it slides rather than jumps.
  const slots = Array.from({ length: REACH * 2 + 1 }, (_, k) => {
    const slot = pos - REACH + k;
    return { slot, place: slot - pos, ...(app.topics[wrap(slot, app.topics.length)] ?? app.topics[0]) };
  });

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setOnScreen(entries.some((e) => e.isIntersecting)), { threshold: 0.3 });
    io.observe(el);
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Always one step to the right of the strip, so the screens only ever move left. Any pick restarts the wait.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setPos((p) => p + 1), app.autoplayMs ?? AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [running, pos, appIndex, app.autoplayMs]);

  // In the sideways row of topics on a mobile, keep the chosen one in view (without moving the page itself).
  useEffect(() => {
    const tab = topicTabs.current[topicIndex];
    const row = tab?.closest("ul");
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return;
    const left = row.scrollLeft + tab.getBoundingClientRect().left - row.getBoundingClientRect().left - 20;
    row.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [topicIndex, reduce]);

  function openApp(index: number, focus = false) {
    setAppIndex(index);
    setPos(0);
    if (focus) tabs.current[index]?.focus();
  }

  function onTabKey(e: React.KeyboardEvent) {
    const last = APPS.length - 1;
    const next = { ArrowRight: appIndex === last ? 0 : appIndex + 1, ArrowLeft: appIndex === 0 ? last : appIndex - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    openApp(next, true);
  }

  return (
    <div>
      <div role="tablist" aria-label="MyShopza apps and dashboard" onKeyDown={onTabKey} className="mx-auto grid max-w-[620px] grid-cols-3 gap-1 rounded-pill bg-surface-sunken p-1">
        {APPS.map(({ id, name, icon: Icon }, i) => (
          <button
            key={id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={i === appIndex}
            aria-controls="app-panel"
            tabIndex={i === appIndex ? 0 : -1}
            onClick={() => openApp(i)}
            className={`flex h-12 items-center justify-center gap-2 rounded-pill text-[15px] font-bold transition-colors sm:text-base ${i === appIndex ? "bg-basil text-on-basil" : "text-ink hover:bg-surface"}`}
          >
            <Icon className="hidden size-5 sm:block" aria-hidden />
            <span>
              {name.split(" ")[0]}
              <span className="max-sm:sr-only"> {name.split(" ").slice(1).join(" ")}</span>
            </span>
          </button>
        ))}
      </div>

      <div
        ref={panel}
        onFocus={(e) => setHolding(e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHolding(false);
        }}
        id="app-panel"
        role="tabpanel"
        aria-labelledby={`tab-${app.id}`}
        className="relative mt-4 grid overflow-hidden rounded-lg bg-basil-soft [--panel:clamp(540px,calc(100svh-210px),680px)] lg:h-(--panel) lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr]"
      >
        <div className="flex min-w-0 flex-col pt-5 lg:justify-center lg:py-8 lg:pl-8">
          <ul className="scrollbar-none flex gap-2 overflow-x-auto px-5 lg:grid lg:gap-1.5 lg:overflow-visible lg:px-0">
            {app.topics.map(({ title, text }, i) => {
              const on = i === topicIndex;
              return (
                <li key={title} className="shrink-0">
                  <button
                    ref={(el) => {
                      topicTabs.current[i] = el;
                    }}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setTopicIndex(i)}
                    className={`block h-11 rounded-pill px-5 text-left transition-colors lg:h-auto lg:w-full lg:rounded-md lg:px-5 lg:py-4 ${on ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:bg-surface/60 hover:text-ink"}`}
                  >
                    <span className="block whitespace-nowrap text-[15px] font-bold lg:font-display lg:text-[22px] lg:leading-7 lg:tracking-[-0.02em]">{title}</span>
                    <span className="mt-0.5 hidden text-[15px] leading-[22px] text-ink-muted lg:block">{text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p aria-live="polite" className="min-h-14 px-6 pt-4 text-base leading-6 text-ink-muted lg:hidden">
            {topic.text}
          </p>
          <p className="hidden px-5 pt-5 text-sm font-semibold text-basil lg:block">{app.runsOn}</p>
        </div>

        {/* On a computer the admin dashboard's wide screens run on the same strip, one at a time, sliding in from the right. */}
        {topic.wide && (
          <div key={`wide-${app.id}`} className="hidden overflow-hidden px-8 lg:grid lg:items-center">
            {slots.map(({ slot, place, title, text, wide }) => (
              <div
                key={slot}
                aria-hidden={place !== 0}
                style={{ transform: `translateX(calc(${place} * (100% + 4rem)))` }}
                className={`[grid-area:1/1] transition duration-500 ease-out ${Math.abs(place) > 1 ? "pointer-events-none opacity-0" : ""}`}
              >
                {/* Never wider than the panel's height allows (less 2rem above and below), so the whole screen always shows. */}
                {wide && (
                  <div className="mx-auto w-full" style={{ maxWidth: `calc((var(--panel) - 4rem) * ${wide.width / wide.height})` }}>
                    <WindowFrame src={wide} alt={place === 0 ? `${app.name}, ${title}: ${text}` : ""} sizes="(min-width: 1400px) 940px, 700px" className="w-full" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* The chosen screen stands in the middle, its neighbours on either side. */}
        <div key={app.id} className={`relative h-[540px] overflow-hidden sm:h-[600px] lg:h-full ${topic.wide ? "lg:hidden" : ""}`}>
          {slots.map(({ slot, place, title, text, mobile }) => {
            const on = place === 0;
            return (
              <div
                key={slot}
                aria-hidden={!on}
                onClick={on ? undefined : () => setPos(slot)}
                style={{ transform: `translate(calc(-50% + ${place * 112}%), -50%) scale(${on ? 1 : 0.84})` }}
                className={`absolute left-1/2 top-1/2 w-[228px] transition duration-500 ease-out sm:w-[256px] lg:w-[calc((var(--panel)-64px)/2.17)] ${on ? "z-10" : Math.abs(place) > 1 ? "pointer-events-none opacity-0" : "cursor-pointer opacity-55 hover:opacity-80"}`}
              >
                <MobileFrame src={mobile} alt={on ? `${app.name}, ${title}: ${text}` : ""} sizes="280px" />
              </div>
            );
          })}
        </div>

        {/* Pause sits inside the box, bottom right: an icon only, named for screen readers. */}
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Play" : "Pause"}
            title={paused ? "Play" : "Pause"}
            className="absolute right-3 bottom-3 z-20 grid size-10 place-items-center rounded-pill border border-line bg-surface-raised text-ink shadow-card hover:border-line-strong sm:right-4 sm:bottom-4"
          >
            {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
