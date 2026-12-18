import { ArrowRight } from "@/components/icons";
import Link from "next/link";

type Variant = "primary" | "dark" | "outline" | "ghost";

const VARIANT: Record<Variant, string> = {
  primary: "bg-basil text-on-basil hover:bg-basil-strong",
  dark: "bg-ink text-surface hover:opacity-90",
  outline: "border-[1.5px] border-line-strong text-ink hover:border-ink",
  ghost: "px-2 text-basil underline-offset-4 hover:underline",
};

export interface ButtonProps {
  /** primary = basil pill (one per view), dark = ink pill, outline = second action, ghost = text action */
  variant?: Variant;
  size?: "md" | "lg";
  /** Adds a Lucide arrow that nudges on hover. */
  arrow?: boolean;
  /** Renders a link: an in-page anchor (#…) or a path. */
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function Button({ variant = "primary", size = "md", arrow, href, children, className = "" }: ButtonProps) {
  const sizing = variant === "ghost" ? "h-10" : size === "lg" ? "h-12 px-7" : "h-10 px-6";
  const cls = `group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-pill text-[15px] font-bold leading-5 transition-colors ${sizing} ${VARIANT[variant]} ${className}`;
  const body = (
    <>
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="-ml-1 size-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />
      )}
    </>
  );
  if (href?.startsWith("/"))
    return (
      <Link href={href} className={cls}>
        {body}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls}>
        {body}
      </a>
    );
  return (
    <button type="button" className={cls}>
      {body}
    </button>
  );
}
