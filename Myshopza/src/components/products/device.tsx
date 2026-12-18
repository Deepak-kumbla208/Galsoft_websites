import Image, { type StaticImageData } from "next/image";

/**
 * Frames for the real app screens in src/assets/screens. The mobile's corners and bezel scale with its width, so it
 * looks the same at every size.
 */

interface ScreenProps {
  src: StaticImageData;
  alt: string;
  /** How wide the screen is shown, so the browser fetches the right file. */
  sizes: string;
  /** For screens visible when the page opens. */
  preload?: boolean;
  className?: string;
  /** How fast the frame drifts as the page scrolls, on a computer (see motion.tsx). */
  parallax?: number;
}

export function MobileFrame({ src, alt, sizes, preload, className = "", parallax }: ScreenProps) {
  return (
    <div data-parallax={parallax} className={`@container ${className}`}>
      <div className="rounded-[13.5cqw] bg-ink p-[2.6cqw] shadow-float">
        <Image src={src} alt={alt} sizes={sizes} preload={preload} quality={90} className="block h-auto w-full rounded-[11cqw]" />
      </div>
    </div>
  );
}

/**
 * A phone as it looks in the hand: a dark frame with side buttons and the camera island, holding any screen.
 * Everything is sized against the phone's width (cqw), so it looks the same at every size. The screen is 1170 × 2532.
 */
export function PhoneMock({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`@container ${className}`}>
      <div className="relative rounded-[15cqw] bg-ink p-[3cqw] shadow-float ring-1 ring-ink/40">
        {/* Side buttons: action and volume on the left, power on the right */}
        <span aria-hidden className="absolute -left-[1.4cqw] top-[17%] h-[6%] w-[1.4cqw] rounded-l-sm bg-ink" />
        <span aria-hidden className="absolute -left-[1.4cqw] top-[26%] h-[10%] w-[1.4cqw] rounded-l-sm bg-ink" />
        <span aria-hidden className="absolute -left-[1.4cqw] top-[38%] h-[10%] w-[1.4cqw] rounded-l-sm bg-ink" />
        <span aria-hidden className="absolute -right-[1.4cqw] top-[29%] h-[15%] w-[1.4cqw] rounded-r-sm bg-ink" />
        <div className="relative aspect-[1170/2532] overflow-hidden rounded-[12cqw] bg-surface">
          {children}
          {/* Camera island */}
          <span aria-hidden className="absolute left-1/2 top-[1.6%] z-10 h-[3.4%] w-[31%] -translate-x-1/2 rounded-pill bg-ink" />
        </div>
      </div>
    </div>
  );
}

export function WindowFrame({ src, alt, sizes, preload, className = "", parallax }: ScreenProps) {
  return (
    <div data-parallax={parallax} className={`overflow-hidden rounded-md bg-surface shadow-float ring-1 ring-ink/10 ${className}`}>
      <Image src={src} alt={alt} sizes={sizes} preload={preload} quality={90} className="block h-auto w-full" />
    </div>
  );
}
