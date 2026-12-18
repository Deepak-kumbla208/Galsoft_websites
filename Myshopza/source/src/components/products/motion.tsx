"use client";

import { useEffect, useRef } from "react";

/**
 * The page's motion, in one place: parts marked data-reveal rise into view as the reader reaches them, numbers marked
 * data-count count up, parts marked data-parallax drift at their own speed, and a bar at the top shows how far down
 * the page the reader is. Nothing moves for readers who ask for less motion, and without JavaScript everything is
 * simply shown.
 */
export function Motion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    root.dataset.motion = "on";

    const countUp = (el: HTMLElement) => {
      const match = (el.dataset.count ?? "").match(/^(\D*?)([\d,]+)(.*)$/);
      if (!match) return;
      const [, prefix = "", digits = "", suffix = ""] = match;
      const end = Number(digits.replace(/,/g, ""));
      const commas = digits.includes(",");
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 1600);
        const value = Math.round(end * (1 - Math.pow(1 - k, 4)));
        el.textContent = prefix + (commas ? value.toLocaleString("en-US") : String(value)) + suffix;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.shown = "";
          if (el.dataset.count) countUp(el);
          seen.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]").forEach((el) => seen.observe(el));

    const drifting = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    const wide = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        const middle = window.innerHeight / 2;
        for (const el of drifting) {
          if (!wide.matches) {
            el.style.translate = "";
            continue;
          }
          const box = el.getBoundingClientRect();
          if (box.bottom < -200 || box.top > window.innerHeight + 200) continue;
          el.style.translate = `0 ${((box.top + box.height / 2 - middle) * -Number(el.dataset.parallax)).toFixed(1)}px`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete root.dataset.motion;
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-basil motion-reduce:hidden"
    />
  );
}
