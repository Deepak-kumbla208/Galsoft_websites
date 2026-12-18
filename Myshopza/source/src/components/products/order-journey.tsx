import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "@/components/icons";
import accept from "@/assets/screens/step-accept.webp";
import cart from "@/assets/screens/step-cart.webp";
import collect from "@/assets/screens/step-collect.webp";
import door from "@/assets/screens/step-door.webp";

/**
 * One sample order (#QK48112) passing through the three apps, laid out as a single light board: the order's statuses
 * across the top, then four columns, each holding the piece of the screen that matters at that moment and a caption.
 */

const STEPS: { title: string; status: string; text: string; image: StaticImageData; alt: string }[] = [
  { title: "Ordered", status: "Placed", text: "The customer fills the cart and checks out, choosing cash on delivery.", image: cart, alt: "Bananas in the customer app, with one added to the cart" },
  { title: "Accepted", status: "Accepted", text: "The order lands on the store's board, tagged Express and Chilled. One tap accepts it.", image: accept, alt: "Order QK48112 on the orders board with an Accept order button" },
  { title: "Collected", status: "Picked up", text: "The rider checks every item against the list, then taps Pick up.", image: collect, alt: "Order QK48112, its six items and a Pick up button" },
  { title: "At the door", status: "Delivered", text: "A GPS check confirms the address, and the app shows exactly how much cash to collect.", image: door, alt: "The rider has arrived, with the address and the cash to collect" },
];

export function OrderJourney() {
  return (
    <div>
      <div data-reveal className="grid max-w-text gap-3">
        <h2 className="font-display text-[34px] font-extrabold leading-[38px] tracking-[-0.025em] sm:text-5xl sm:leading-[52px]">One order, two apps and a dashboard</h2>
        <p className="text-[19px] leading-[30px] text-on-basil-deep-muted">
          Follow a single order from the customer&apos;s cart to their front door. Each app picks it up where the last one left off.
        </p>
      </div>

      <div data-reveal className="mt-10 overflow-hidden rounded-lg bg-surface-sunken text-ink">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3 border-b border-line bg-surface px-5 py-4 sm:px-8">
          <ol aria-label="Order status" className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {STEPS.map(({ status }, i) => (
              <li key={status} className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-pill bg-basil-soft px-3 py-1.5 text-sm font-semibold text-basil">
                  <span aria-hidden className="size-2 rounded-full bg-basil" />
                  {status}
                </span>
                {i < STEPS.length - 1 && <ArrowRight aria-hidden className="size-4 text-line-strong" />}
              </li>
            ))}
          </ol>
          <p className="text-sm text-ink-muted lg:ml-auto">#QK48112 · 6 items · S$31.70 · Cash</p>
        </div>

        <ol data-stagger className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ title, text, image, alt }) => (
            <li key={title} data-reveal className="group flex flex-col bg-surface-sunken">
              <div className="grid h-[300px] place-items-center p-6">
                <Image
                  src={image}
                  alt={alt}
                  quality={90}
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                  className="h-auto max-h-[260px] w-auto max-w-full rounded-md bg-surface shadow-float transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                />
              </div>
              <div className="grid flex-1 content-start gap-1 border-t border-line bg-surface p-5">
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="text-[15px] leading-6 text-ink-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
