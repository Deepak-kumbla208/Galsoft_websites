"use client";

import { Banknote, Bike, Camera, Check, Coffee, CornerUpLeft, EyeOff, House, LocateFixed, Lock, PackageX, Power, Route } from "@/components/icons";
import Image from "next/image";
import cash from "@/assets/screens/detail-cash.webp";
import riderDeliveries from "@/assets/screens/rider-deliveries.webp";
import riderDoor from "@/assets/screens/rider-door.webp";
import riderEarnings from "@/assets/screens/rider-earnings.webp";
import { AppShowcase, type ShowcaseFeature } from "./app-showcase";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * "The rider app in detail": the rider app in a phone, its features on both sides (see app-showcase.tsx).
 * The words come from "50 MyShopza features for marketing".
 */

/** The cash the rider holds against the limit, and a new trip waiting until it is handed in. */
function CashScreen() {
  return (
    <div className="grid gap-[3cqw]">
      <Image src={cash} alt="" sizes="(min-width: 1024px) 280px, 240px" quality={90} className="h-auto w-full rounded-[3cqw] shadow-card" />
      <div className="flex items-center gap-[3cqw] rounded-[4cqw] bg-surface p-[4cqw] shadow-card">
        <span className="grid size-[10cqw] shrink-0 place-items-center rounded-[2.5cqw] bg-mango-soft text-[#8a5600]">
          <Lock className="size-[5cqw]" aria-hidden />
        </span>
        <span className="text-[3.8cqw] leading-[1.3]">
          <span className="block font-bold">New trip waiting</span>
          <span className="text-ink-muted">Hand in the cash at the store to start it</span>
        </span>
      </div>
    </div>
  );
}

/** The rider reports a failed delivery: a reason, a photo, and the order heads back to the store. */
function NotDeliveredScreen() {
  return (
    <div className="rounded-[4cqw] bg-surface p-[5cqw] shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-[4.4cqw] font-bold">Order #QK48120</p>
        <span className="rounded-pill bg-chilli-soft px-[2.5cqw] py-[1cqw] text-[3.4cqw] font-bold text-chilli">Not delivered</span>
      </div>
      <p className="mt-[4cqw] text-[3.6cqw] font-semibold text-ink-muted">Reason</p>
      <div className="mt-[2cqw] flex flex-wrap gap-[2cqw] text-[3.6cqw] font-semibold">
        <span className="rounded-pill bg-basil px-[3cqw] py-[1.5cqw] text-on-basil">Not at home</span>
        <span className="rounded-pill border border-line px-[3cqw] py-[1.5cqw] text-ink-muted">Wrong address</span>
        <span className="rounded-pill border border-line px-[3cqw] py-[1.5cqw] text-ink-muted">Refused</span>
      </div>
      <div className="mt-[4cqw] flex items-center gap-[3cqw] rounded-[3cqw] bg-surface-sunken p-[3cqw]">
        <span className="grid size-[10cqw] shrink-0 place-items-center rounded-[2.5cqw] bg-mango-soft text-[#8a5600]">
          <Camera className="size-[5cqw]" aria-hidden />
        </span>
        <span className="text-[3.8cqw] leading-[1.3]">
          <span className="block font-bold">Photo added</span>
          <span className="text-ink-muted">At the door, 7:42 PM</span>
        </span>
        <Check className="ml-auto size-[5cqw] text-basil" strokeWidth={3} aria-hidden />
      </div>
      <p className="mt-[4cqw] flex items-center gap-[2cqw] text-[3.8cqw] font-bold text-basil-strong">
        <CornerUpLeft className="size-[4.4cqw]" aria-hidden />
        Returning to Tampines store
      </p>
    </div>
  );
}

const TRIP = "M20 120 C 70 120, 80 70, 130 72 S 200 34, 232 34";

/** A small map: the rider moving towards the customer's home, with what the customer can and cannot see. */
function LivePrivateScreen() {
  const reduced = useReducedMotion();
  return (
    <div className="overflow-hidden rounded-[4cqw] bg-surface shadow-card">
      <svg viewBox="0 0 256 170" className="block h-auto w-full bg-basil-soft">
        <path d="M0 52 H256 M0 104 H256 M72 0 V170 M176 0 V170" stroke="white" strokeWidth="9" />
        <path d={TRIP} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 9" className="text-basil/60" />
        <g transform="translate(232 34)">
          <circle r="14" className="fill-mango" />
          <foreignObject x="-8" y="-8" width="16" height="16">
            <House className="size-4 text-on-mango" aria-hidden />
          </foreignObject>
        </g>
        <g transform={reduced ? "translate(130 72)" : undefined}>
          {!reduced && <animateMotion dur="6s" repeatCount="indefinite" keyPoints="0;0.88;0.88" keyTimes="0;0.7;1" calcMode="linear" path={TRIP} />}
          <circle r="18" className="fill-basil/20" />
          <circle r="13" className="fill-basil" />
          <foreignObject x="-8" y="-8" width="16" height="16">
            <Bike className="size-4 text-on-basil" aria-hidden />
          </foreignObject>
        </g>
      </svg>
      <div className="flex items-center gap-[3cqw] p-[4cqw]">
        <EyeOff className="size-[5.4cqw] shrink-0 text-basil" aria-hidden />
        <span className="text-[3.8cqw] leading-[1.3]">
          <span className="block font-bold">Shown only when you&apos;re the next stop</span>
          <span className="text-ink-muted">Location off between trips</span>
        </span>
      </div>
    </div>
  );
}

const FEATURES: ShowcaseFeature[] = [
  {
    title: "Stop by stop",
    short: "Stops in order, photo proof and a GPS check.",
    icon: Route,
    points: ["Trips planned by slot, with the stops in order", "The address, the map pin and the cash to collect", "Photo proof at pickup and at the door", "A GPS check within 50 m of the customer's pin"],
    screen: { kind: "full", image: riderDoor },
    alt: "At the customer's door: arrived, the address, the cash to collect and a Take photo button",
  },
  {
    title: "Simple to start",
    short: "Code sign-in, then online or offline.",
    icon: Power,
    points: ["One-time password sign-in, only for riders you add", "Go online or offline, with figures for each shift"],
    screen: { kind: "full", image: riderDeliveries },
    alt: "The rider online, with the shift's deliveries, earnings and hours, and orders to collect",
  },
  {
    title: "Cash under control",
    short: "Cash held, with a limit you set.",
    icon: Banknote,
    points: ["Cash held, shown to the rider and the store", "Over your limit, a new trip waits until the cash is handed in"],
    screen: { kind: "drawn", header: "Cash", content: <CashScreen /> },
    alt: "Cash with the rider against the limit, and a new trip waiting until it is handed in",
  },
  {
    title: "Fair to riders",
    short: "A break every 2 hours, and earnings in the app.",
    icon: Coffee,
    points: ["A 10-minute break every 2 hours online", "Earnings in the app"],
    screen: { kind: "full", image: riderEarnings },
    alt: "Today's earnings, with each delivery and what it paid",
  },
  {
    title: "Not delivered?",
    short: "A reason and a photo; the order goes back.",
    icon: PackageX,
    points: ["The rider reports it with a reason and a photo", "The order goes back to the store"],
    screen: { kind: "drawn", header: "Not delivered", content: <NotDeliveredScreen /> },
    alt: "A failed delivery reported with a reason and a photo, returning to the store",
  },
  {
    title: "Live and private",
    short: "Location only on a trip, seen only at the next stop.",
    icon: LocateFixed,
    points: ["Live location only during a trip", "A customer sees the rider only when they are the next stop"],
    screen: { kind: "drawn", header: "Live location", content: <LivePrivateScreen /> },
    alt: "A rider on the map heading to the customer, shown only when they are the next stop",
  },
];

export function RiderAppShowcase() {
  return (
    <AppShowcase
      title="The rider app in detail"
      lead="Your delivery team collects, delivers and hands in cash. Prefer a delivery partner? Integrate third-party riders too."
      platforms={["Android", "iOS"]}
      features={FEATURES}
      left={3}
      bar="brand"
    />
  );
}
