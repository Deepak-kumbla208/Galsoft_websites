export interface ProductTileProps {
  name: string;
  unit: string;
  /** Formatted money, e.g. "S$2.40" (GST included). */
  price: string;
  mrp?: string;
  /** An emoji in mocks, or an <img> on a real storefront. */
  picture: React.ReactNode;
  deal?: string;
  available?: boolean;
}

/** A product as it appears on a MyShopza storefront. Decorative inside marketing mocks. */
export function ProductTile({ name, unit, price, mrp, picture, deal, available = true }: ProductTileProps) {
  return (
    <div className="relative grid gap-1.5 rounded-md border border-line bg-surface-raised p-3">
      {deal && (
        <span className="absolute left-3 top-3 z-10 rounded-[6px] bg-mango px-1.5 py-0.5 text-[11px] font-bold leading-[14px] text-on-mango">{deal}</span>
      )}
      <div className={`grid aspect-square max-w-full place-items-center rounded-sm bg-surface-sunken text-[40px] ${available ? "" : "opacity-55 grayscale"}`}>
        {picture}
      </div>
      <p className="text-sm font-semibold leading-[18px]">{name}</p>
      <p className="text-xs font-medium leading-4 text-ink-muted">{unit}</p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
        <span>
          <span className="font-mono text-sm font-semibold leading-[18px] tabular-nums">{price}</span>
          {mrp && <span className="block font-mono text-xs font-medium leading-4 text-ink-muted line-through">{mrp}</span>}
        </span>
        <span
          className={`inline-flex h-[30px] items-center rounded-sm border-[1.5px] px-3 text-xs font-extrabold ${available ? "border-basil text-basil" : "border-line text-ink-muted"}`}
        >
          {available ? "ADD" : "Sold out"}
        </span>
      </div>
    </div>
  );
}

/** A dashboard figure floating over a product mock. Mock figures are sample data. */
export function FloatingChip({ label, value, note, className = "", style }: { label: React.ReactNode; value: React.ReactNode; note?: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div style={style} className={`inline-grid min-w-[150px] gap-0.5 rounded-md bg-surface-raised px-4 py-3 shadow-float ${className}`}>
      <span className="text-xs font-medium leading-4 text-ink-muted">{label}</span>
      <span className="font-display text-[22px] font-extrabold leading-7 tracking-[-0.02em] tabular-nums">{value}</span>
      {note && <span className="text-xs font-semibold leading-4 text-basil">{note}</span>}
    </div>
  );
}
