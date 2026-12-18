"use client";

import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import fashion from "@/assets/screens/shop-fashion.webp";
import hardware from "@/assets/screens/shop-hardware.webp";
import pharmacy from "@/assets/screens/shop-pharmacy.webp";
import grocery from "@/assets/screens/theme-green.webp";
import { MobileFrame } from "./device";

/**
 * The same customer app as four different shops, each with its own products, banner and colours. These are the
 * shops' colours, not ours, so they live here and not in the design tokens; each carries white text at 4.5:1 or better.
 */
const SHOPS: { name: string; colour: string; screen: StaticImageData; alt: string }[] = [
  { name: "Grocery", colour: "#0B7A43", screen: grocery, alt: "A grocery shop's customer app in green: a fresh vegetables banner, then bananas and mangoes" },
  { name: "Fashion", colour: "#1F4FA3", screen: fashion, alt: "A fashion shop's customer app in blue: a new-season banner, then a T-shirt and jeans" },
  { name: "Pharmacy", colour: "#7A2352", screen: pharmacy, alt: "A pharmacy's customer app in plum: a health and care banner, then vitamins and pain relief tablets" },
  { name: "Hardware", colour: "#B8420F", screen: hardware, alt: "A hardware shop's customer app in orange: a tools banner, then a cordless drill and a hammer" },
];

/** How long each shop shows before the next one, when the section plays by itself. */
const CYCLE_MS = 3500;

export function BrandSwitcher() {
  const [chosen, setChosen] = useState("Grocery");
  // Plays by itself while on screen; pauses while the pointer or keyboard focus is inside, and stops for good once
  // the visitor picks a shop. Never plays for visitors who ask for reduced motion.
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const shop = SHOPS.find((s) => s.name === chosen);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setOnScreen(entries.some((e) => e.isIntersecting)), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (picked || hovering || !onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      setChosen((name) => SHOPS[(SHOPS.findIndex((s) => s.name === name) + 1) % SHOPS.length]?.name ?? name);
    }, CYCLE_MS);
    return () => window.clearInterval(t);
  }, [picked, hovering, onScreen]);

  return (
    <div
      ref={root}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      className="on-deep grid overflow-hidden rounded-lg text-surface transition-colors duration-500 lg:h-[620px] lg:grid-cols-2" style={{ backgroundColor: shop?.colour }}>
      <div className="grid content-center gap-8 px-6 pt-12 sm:px-12 lg:py-12 xl:pl-24">
        <div className="grid gap-5">
          <h2 className="font-display text-[40px] font-extrabold leading-[42px] tracking-[-0.03em] sm:text-[60px] sm:leading-[60px]">
            Your store.
            <br />
            Your identity.
          </h2>
          <p className="max-w-[52ch] text-lg leading-7 opacity-90">
            From the products you sell to the way your brand looks, create a shopping experience that&apos;s uniquely yours. Customize your storefront,
            showcase your collections and make every customer interaction feel like your business.
          </p>
        </div>
        <fieldset>
          <legend className="text-[15px] font-semibold leading-6 opacity-80">Pick a shop and watch the whole app change: products, banner and colours.</legend>
          <div className="mt-5 flex flex-wrap gap-2.5 xl:w-max">
            {SHOPS.map(({ name, colour }) => (
              <label
                key={name}
                className="relative flex cursor-pointer items-center gap-2.5 rounded-pill border-2 border-surface/40 py-1.5 pl-1.5 pr-4 text-base font-bold transition-colors hover:border-surface has-checked:border-surface has-checked:bg-surface has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-focus-ring-inverse"
              >
                <input type="radio" name="shop-type" value={name} checked={name === chosen} onChange={() => {
                    setChosen(name);
                    setPicked(true);
                  }} className="absolute inset-0 cursor-pointer opacity-0" />
                <span aria-hidden className="size-7 rounded-full border-2 border-surface" style={{ backgroundColor: colour }} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="relative mx-auto mt-12 h-[430px] w-[270px] sm:h-[520px] sm:w-[330px] lg:mt-16 lg:h-full lg:w-[370px]">
        {SHOPS.map(({ name, screen, alt }) => (
          <div key={name} aria-hidden={name !== chosen} className={`absolute inset-x-0 top-0 transition-opacity duration-500 ${name === chosen ? "" : "opacity-0"}`}>
            <MobileFrame src={screen} alt={name === chosen ? alt : ""} sizes="370px" />
          </div>
        ))}
      </div>
    </div>
  );
}
