"use client";

import { Check, ChevronLeft, type IconType } from "@/components/icons";
import Image, { type StaticImageData } from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { SectionHeader } from "@/components/ds";
import { PhoneMock } from "./device";
import { type Platform, PlatformChips } from "./platform-logos";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * An app "in detail", after Zoho's mobile app pages: the app in a phone in the middle, its features on both sides.
 * Choosing a feature changes the phone's screen. Until someone chooses, the features take turns while the section is on
 * screen (never for people who ask for less motion). On a phone or tablet the features are a row to swipe under the phone.
 */

export type Screen =
  /** A whole real screen (1170 × 2532). */
  | { kind: "full"; image: StaticImageData }
  /** A piece of a real screen, under the app's top bar. */
  | { kind: "part"; image: StaticImageData; header: string }
  /** A drawn piece of the app, under the app's top bar, for a feature with no real screen. */
  | { kind: "drawn"; header: string; content: ReactNode };

export interface ShowcaseFeature {
  title: string;
  short: string;
  icon: IconType;
  points: string[];
  screen: Screen;
  alt: string;
}

interface AppShowcaseProps {
  title: string;
  lead: string;
  platforms: Platform[];
  features: ShowcaseFeature[];
  /** How many features sit left of the phone on a computer; the rest go on the right. */
  left: number;
  /** The app's top bar, as in its real screens: green in the customer app, white in the admin dashboard. */
  bar: "brand" | "plain";
}

const AUTOPLAY_MS = 3600;
const TINTS = ["bg-basil-soft text-basil", "bg-mango-soft text-[#8a5600]", "bg-sky-soft text-sky"] as const;

/** The top of the app: the time, the signal, and a bar with the page's name. */
function AppBar({ title, bar }: { title: string; bar: AppShowcaseProps["bar"] }) {
  const brand = bar === "brand";
  const fill = brand ? "bg-white" : "bg-ink";
  return (
    <div className={`px-[6cqw] pb-[4cqw] pt-[3.5cqw] ${brand ? "bg-basil-strong text-white" : "border-b border-line bg-surface text-ink"}`}>
      <div className="flex items-center justify-between text-[4.2cqw] font-semibold">
        <span>11:24</span>
        <span aria-hidden className="flex items-end gap-[0.8cqw]">
          {[1.6, 2.4, 3.2, 4].map((h) => (
            <i key={h} className={`block w-[0.9cqw] rounded-[0.3cqw] ${fill}`} style={{ height: `${h}cqw` }} />
          ))}
          <i className={`ml-[1cqw] block h-[3.6cqw] w-[7cqw] rounded-[1cqw] border-[0.4cqw] p-[0.4cqw] ${brand ? "border-white/80" : "border-ink/70"}`}>
            <i className={`block h-full w-3/4 rounded-[0.4cqw] ${fill}`} />
          </i>
        </span>
      </div>
      <div className="mt-[5cqw] flex items-center gap-[3cqw] text-[5.4cqw] font-bold">
        <ChevronLeft className="size-[6cqw]" aria-hidden />
        {title}
      </div>
    </div>
  );
}

export function PhoneScreen({ feature, bar }: { feature: ShowcaseFeature; bar: AppShowcaseProps["bar"] }) {
  const { screen, alt } = feature;
  if (screen.kind === "full") {
    return <Image src={screen.image} alt={alt} sizes="(min-width: 1024px) 300px, 260px" quality={90} className="size-full object-cover object-top" />;
  }
  return (
    <div className="flex size-full flex-col bg-surface-sunken">
      <AppBar title={screen.header} bar={bar} />
      <div className="p-[5cqw]">
        {screen.kind === "part" ? (
          <Image src={screen.image} alt={alt} sizes="(min-width: 1024px) 280px, 240px" quality={90} className="h-auto w-full rounded-[3cqw] shadow-card" />
        ) : (
          <div role="img" aria-label={alt}>
            {screen.content}
          </div>
        )}
      </div>
    </div>
  );
}

function Callout({ feature, index, on, align, onPick }: { feature: ShowcaseFeature; index: number; on: boolean; align: "left" | "right"; onPick: () => void }) {
  const { title, short, icon: Icon } = feature;
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onPick}
      className={`group flex w-[78vw] max-w-[300px] shrink-0 snap-start gap-4 rounded-md border p-4 text-left transition-[background-color,border-color,box-shadow] duration-300 lg:w-full lg:max-w-none ${
        align === "left" ? "lg:flex-row-reverse lg:text-right" : ""
      } ${on ? "border-basil bg-surface shadow-card" : "border-line bg-surface lg:border-transparent lg:bg-transparent lg:hover:bg-surface/70"}`}
    >
      <span className={`grid size-11 shrink-0 place-items-center rounded-sm ${TINTS[index % TINTS.length]}`}>
        <Icon className="size-[22px]" strokeWidth={2.2} aria-hidden />
      </span>
      <span>
        <span className={`block font-display text-[18px] font-bold leading-6 tracking-[-0.01em] ${on ? "text-basil-strong" : "text-ink"}`}>{title}</span>
        <span className="mt-1 block text-[15px] leading-[22px] text-ink-muted">{short}</span>
      </span>
    </button>
  );
}

export function AppShowcase({ title, lead, platforms, features, left, bar }: AppShowcaseProps) {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false); // once someone picks a feature, the features stop taking turns
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (chosen || paused || reduced || !inView) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % features.length), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, chosen, paused, reduced, inView, features.length]);

  const pick = (i: number) => {
    setChosen(true);
    setActive(i);
  };
  const current = features[active] ?? features[0];

  const callouts = (from: number, to: number, align: "left" | "right") =>
    features.slice(from, to).map((feature, n) => (
      <Callout key={feature.title} feature={feature} index={from + n} on={from + n === active} align={align} onPick={() => pick(from + n)} />
    ));

  return (
    <div>
      <SectionHeader align="center" title={title} lead={lead}>
        <div className="mt-2">
          <PlatformChips center platforms={platforms} />
        </div>
      </SectionHeader>

      <div
        ref={stage}
        data-reveal
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-[1fr_300px_1fr] lg:gap-10"
      >
        <div className="hidden gap-2 lg:grid">{callouts(0, left, "left")}</div>

        <div className="mx-auto w-[260px] lg:w-[300px]">
          <PhoneMock>
            <div aria-live="polite" className="absolute inset-0">
              {features.map((feature, i) => (
                <div
                  key={feature.title}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${i === active ? "opacity-100" : "pointer-events-none scale-[0.98] opacity-0"}`}
                >
                  <PhoneScreen feature={feature} bar={bar} />
                </div>
              ))}
            </div>
          </PhoneMock>
        </div>

        <div className="hidden gap-2 lg:grid">{callouts(left, features.length, "right")}</div>

        {/* On a phone or tablet: one row to swipe under the phone */}
        <div role="group" aria-label={`${title}: features`} className="scrollbar-none -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:hidden">
          {callouts(0, features.length, "right")}
        </div>
      </div>

      {/* The chosen feature in full */}
      {current && (
        <div className="mx-auto mt-8 max-w-[640px] text-center" aria-live="polite">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] leading-6 text-ink-muted">
            {current.points.map((point) => (
              <li key={point} className="inline-flex items-start gap-2">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-basil-soft text-basil">
                  <Check className="size-3" strokeWidth={3.5} aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div aria-hidden className="mt-6 flex justify-center gap-2">
            {features.map((f, i) => (
              <span key={f.title} className={`h-2 rounded-pill transition-[width,background-color] duration-300 ${i === active ? "w-7 bg-basil" : "w-2 bg-basil/25"}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
