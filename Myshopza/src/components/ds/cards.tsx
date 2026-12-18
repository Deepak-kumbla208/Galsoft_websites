import type { IconType } from "@/components/icons";

/** A figure with its label and where it comes from. Every figure needs a source. */
export function StatCard({ value, label, source }: { value: React.ReactNode; label: React.ReactNode; source: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-l-2 border-basil pl-4">
      <span data-count={typeof value === "string" ? value : undefined} className="font-display text-[44px] font-extrabold leading-[48px] tracking-[-0.03em] tabular-nums">
        {value}
      </span>
      <span className="text-base leading-6">{label}</span>
      <span className="text-[13px] font-medium leading-[18px] text-ink-muted">{source}</span>
    </div>
  );
}

/** One capability: icon, title, two lines of text. Bordered at rest, lifted on hover. */
export function FeatureCard({ icon: Icon, title, children }: { icon: IconType; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <article className="grid content-start gap-3 rounded-md border border-line bg-surface-raised p-6 transition hover:-translate-y-0.5 hover:shadow-card">
      <span className="grid size-11 place-items-center rounded-sm bg-basil-soft text-basil">
        <Icon className="size-[22px]" aria-hidden />
      </span>
      <h3 className="mt-2 text-xl font-bold leading-7">{title}</h3>
      <p className="text-base leading-[26px] text-ink-muted">{children}</p>
    </article>
  );
}

/** A question that opens to its answer. Built on <details>: works without JavaScript and with the keyboard. */
export function Accordion({ question, children, defaultOpen }: { question: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-line" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-bold leading-[26px]">
        {question}
        <span
          aria-hidden
          className="grid size-8 flex-none place-items-center rounded-full border-[1.5px] border-line-strong text-lg transition-transform group-open:rotate-45 group-open:border-basil group-open:bg-basil group-open:text-on-basil"
        >
          +
        </span>
      </summary>
      <p className="mb-6 max-w-text text-base leading-[26px] text-ink-muted">{children}</p>
    </details>
  );
}
