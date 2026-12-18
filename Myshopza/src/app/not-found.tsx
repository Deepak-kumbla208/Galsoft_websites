import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="font-display text-4xl font-extrabold tracking-[-0.025em]">Page not found</h1>
      <p className="text-base text-ink-muted">The page you were looking for doesn&apos;t exist.</p>
      <Link href="/" className="rounded-pill bg-basil px-6 py-3 text-[15px] font-bold text-on-basil hover:bg-basil-deep">
        Back to MyShopza
      </Link>
    </div>
  );
}
