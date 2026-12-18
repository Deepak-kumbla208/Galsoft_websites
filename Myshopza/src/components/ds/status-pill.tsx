export type OrderStage = "awaiting_payment" | "confirmed" | "preparing" | "out_for_delivery" | "delivered" | "cancelled";

export const STAGE_LABEL: Record<OrderStage, string> = {
  awaiting_payment: "Awaiting payment",
  confirmed: "Confirmed",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const TONE: Record<OrderStage, { pill: string; dot: string }> = {
  awaiting_payment: { pill: "bg-mango-soft text-ink", dot: "bg-mango" },
  confirmed: { pill: "bg-sky-soft text-sky", dot: "bg-sky" },
  preparing: { pill: "bg-surface-sunken text-ink", dot: "bg-basil" },
  out_for_delivery: { pill: "bg-sky-soft text-sky", dot: "bg-sky" },
  delivered: { pill: "bg-basil-soft text-basil", dot: "bg-basil" },
  cancelled: { pill: "bg-chilli-soft text-chilli", dot: "bg-chilli" },
};

/** The order's stage. The word always shows; colour only supports it. */
export function StatusPill({ status, children }: { status: OrderStage; children?: React.ReactNode }) {
  const t = TONE[status];
  return (
    <span className={`inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-pill px-2.5 text-[13px] font-bold leading-4 ${t.pill}`}>
      <span aria-hidden className={`size-[7px] rounded-full ${t.dot}`} />
      {children ?? STAGE_LABEL[status]}
    </span>
  );
}
