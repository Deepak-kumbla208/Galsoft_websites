import { AndroidLogo, AppleLogo, Globe } from "@/components/icons";

/** The places each app runs, as chips with each platform's own mark. */

export type Platform = "Web" | "Android" | "iOS";

const MARKS = {
  Web: { Icon: Globe, color: "text-sky" },
  Android: { Icon: AndroidLogo, color: "text-[#3ddc84]" },
  iOS: { Icon: AppleLogo, color: "text-ink" },
} as const;

/**
 * "Runs on" and the platforms stay on one line; anything passed as children (such as a count of features) follows,
 * and moves to the next line when there is no room. On a phone the chips are a little smaller so all three fit, and on
 * the narrowest phones "Runs on" is only read out, not shown.
 */
export function PlatformChips({ platforms, center = false, children }: { platforms: readonly Platform[]; center?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${center ? "justify-center" : ""}`}>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <span className="mr-1 text-sm font-semibold text-ink-muted max-[359px]:sr-only">Runs on</span>
        {platforms.map((name) => {
          const { Icon, color } = MARKS[name];
          return (
            <span
              key={name}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-line bg-surface-raised px-3 py-1.5 text-sm font-semibold text-ink shadow-card sm:gap-2 sm:px-4 sm:py-2"
            >
              <Icon className={`size-4 sm:size-[18px] ${color}`} />
              {name}
            </span>
          );
        })}
      </div>
      {children}
    </div>
  );
}
