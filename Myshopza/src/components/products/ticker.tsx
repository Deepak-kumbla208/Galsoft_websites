/** The kinds of shop MyShopza is made for (any shop can use it), passing by in a slow, endless row. */

const SHOPS = [
  "Supermarkets",
  "Clothing stores",
  "Pharmacies",
  "Hardware and tool shops",
  "Electronics stores",
  "Beauty stores",
  "Pet shops",
  "Bakeries",
  "Bookshops",
  "Flower and gift shops",
  "Fruit and vegetable shops",
  "Convenience chains",
  "Distributors with outlets",
];

function Row({ copy }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`flex shrink-0 items-center ${copy ? "motion-reduce:hidden" : "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3"}`}>
      {SHOPS.map((shop) => (
        <li key={shop} className="flex items-center gap-8 whitespace-nowrap pr-8 font-display text-[26px] font-bold tracking-[-0.02em] sm:gap-12 sm:pr-12 sm:text-[34px]">
          {shop}
          <span aria-hidden className="size-3 rotate-45 rounded-[3px] bg-mango" />
        </li>
      ))}
    </ul>
  );
}

export function ShopTicker({ className = "mt-20 md:mt-24" }: { className?: string }) {
  return (
    <section aria-labelledby="made-for" className={`border-y border-line bg-surface py-8 sm:py-10 ${className}`}>
      <p id="made-for" className="mb-5 text-center text-sm font-bold uppercase tracking-[0.08em] text-basil">
        Made for
      </p>
      <div className="marquee-wrap overflow-hidden">
        <div className="marquee flex w-max motion-reduce:w-full">
          <Row />
          <Row copy />
        </div>
      </div>
    </section>
  );
}
