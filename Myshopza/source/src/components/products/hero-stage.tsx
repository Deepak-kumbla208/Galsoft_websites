import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { FloatingChip } from "@/components/ds";
import dashboard from "@/assets/screens/admin-dashboard.webp";
import dashboardMobile from "@/assets/screens/admin-mobile-dashboard.webp";
import customer from "@/assets/screens/customer-home-fashion.webp";
import rider from "@/assets/screens/rider-door.webp";
import { MobileFrame, WindowFrame } from "./device";

const DASHBOARD = "The MyShopza dashboard: sales, orders and average order value for 30 days, with a chart for each";

/**
 * The three apps together: the dashboard, with the customer and rider mobiles standing in front of it. On a small
 * screen the dashboard shows its own mobile view, which stays readable there.
 */
const CHIPS = [
  { label: "New order", value: "#QK48120", note: "Accepted", place: "left-[17%] -top-7", delay: "500ms, 1300ms", parallax: 0.16 },
  { label: "Rider on the way", value: "About 10 min", note: "Live on the map", place: "right-[18%] -top-9", delay: "700ms, 1500ms", parallax: 0.2 },
  { label: "Online payment", value: "Paid", note: "Straight to your account", place: "left-[21%] -bottom-6", delay: "900ms, 1700ms", parallax: 0.06 },
];

const WIDE_SIZES = "(min-width: 1024px) 1010px, 860px";

export function HeroStage() {
  // The wide dashboard is the first large picture on a computer; mobiles never show it, so they don't fetch it.
  const { props: wide } = getImageProps({ src: dashboard, alt: "", sizes: WIDE_SIZES, quality: 90 });
  preload(wide.src, { as: "image", imageSrcSet: wide.srcSet, imageSizes: wide.sizes, media: "(min-width: 640px)" });

  return (
    <figure className="mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8">
      <div className="relative">
        <div className="relative h-[400px] overflow-hidden rounded-lg bg-basil sm:h-[480px] lg:h-auto lg:aspect-[1344/610]">
          {/* Folded panels, taken from the bag in the logo. */}
          <svg aria-hidden viewBox="0 0 1344 610" preserveAspectRatio="none" className="absolute inset-0 size-full text-basil-deep">
            <path d="M0 0h470L250 610H0z" fill="currentColor" opacity=".34" />
            <path d="M470 0 250 610h330L690 250z" fill="currentColor" opacity=".16" />
            <path d="M1344 130v480H880z" fill="currentColor" opacity=".42" />
          </svg>
          <WindowFrame
            src={dashboard}
            alt={DASHBOARD}
            sizes={WIDE_SIZES}
            parallax={0.035}
            className="absolute left-10 top-12 w-[860px] max-sm:hidden lg:left-[12.5%] lg:top-[9%] lg:w-[75%]"
          />
          <MobileFrame src={dashboardMobile} alt={DASHBOARD} sizes="200px" className="absolute left-[6%] top-8 w-[50%] max-w-[200px] sm:hidden" />
        </div>
        <MobileFrame
          src={customer}
          alt="The customer app of a fashion shop: a new-season banner, then a white T-shirt and jeans with prices"
          sizes="(min-width: 1024px) 270px, 220px"
          preload
          parallax={0.09}
          className="hero-rise absolute -bottom-10 right-[6%] w-[50%] max-w-[200px] sm:right-10 sm:max-w-none sm:w-[210px] lg:-bottom-[7%] lg:right-[3.5%] lg:w-[19.5%]"
        />
        <MobileFrame
          src={rider}
          alt="The rider app at the customer's door: address, a Navigate button and the cash to collect"
          sizes="240px"
          parallax={0.13}
          className="hero-rise absolute -bottom-[7%] left-[3.5%] hidden w-[17%] [animation-delay:90ms] lg:block"
        />
        {/* Moments from one sample order, as the apps show them. */}
        {CHIPS.map(({ label, value, note, place, delay, parallax }) => (
          <div key={label} aria-hidden data-parallax={parallax} className={`absolute z-10 hidden lg:block ${place}`}>
            <FloatingChip label={label} value={value} note={note} className="float border border-line" style={{ animationDelay: delay }} />
          </div>
        ))}
      </div>
      <figcaption className="pr-[54%] pt-4 text-sm leading-5 text-ink-muted sm:pr-64 lg:px-0 lg:pt-5 lg:text-center">
        Real MyShopza screens, with sample data.
      </figcaption>
    </figure>
  );
}
