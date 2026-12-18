/** No small uppercase label above the title: the site doesn't use them. */
export interface SectionHeaderProps {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "start" | "center";
  as?: "h1" | "h2";
  /** On a basil-deep band. */
  inverse?: boolean;
  /** Let the title run past the text width (the lead keeps it), so a long title can stay on one line. */
  wide?: boolean;
  children?: React.ReactNode;
}

export function SectionHeader({ title, lead, align = "start", as: Tag = "h2", inverse, wide, children }: SectionHeaderProps) {
  return (
    <div data-reveal className={`grid gap-3 ${wide ? "" : "max-w-text"} ${align === "center" ? "mx-auto justify-items-center text-center" : ""}`}>
      <Tag
        className={`font-display text-[34px] font-extrabold leading-[38px] tracking-[-0.025em] sm:text-5xl sm:leading-[52px] ${inverse ? "text-on-basil-deep" : "text-ink"}`}
      >
        {title}
      </Tag>
      {lead && <p className={`max-w-text text-pretty text-[19px] leading-[30px] ${inverse ? "text-on-basil-deep-muted" : "text-ink-muted"}`}>{lead}</p>}
      {children}
    </div>
  );
}
