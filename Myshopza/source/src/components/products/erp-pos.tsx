import {
  ArrowLeftRight,
  Blocks,
  Boxes,
  Building2,
  type IconType,
  MonitorSmartphone,
  ReceiptText,
  Store,
  Tag,
  Users,
} from "@/components/icons";
import Image from "next/image";
import symbol from "@/assets/brand/myshopza-symbol.png";

/**
 * MyShopza next to the systems a shop already runs: our own MyShoptill POS and IERP, or any other ERP or POS.
 * A light panel: the heading and one line of text centred on top, then MyShopza as a green hexagon with one line down that branches left to the
 * systems it connects to and right to what it keeps in sync. Flat colours only: no gradients, glows or grids.
 * Phones and tablets get the same hexagon with the two groups stacked below it.
 */

type Node = { label: string; sub?: string; icon: IconType; tone: string };

const CONNECTS: Node[] = [
  { label: "MyShoptill", sub: "Our POS", icon: MonitorSmartphone, tone: "text-basil" },
  { label: "IERP", sub: "Our ERP", icon: Building2, tone: "text-sky" },
  { label: "Your ERP", sub: "Any system", icon: Blocks, tone: "text-chilli" },
  { label: "Your POS", sub: "Any system", icon: Store, tone: "text-basil-strong" },
];

const SYNCS: Node[] = [
  { label: "Products and prices", icon: Tag, tone: "text-sky" },
  { label: "Stock in every store", icon: Boxes, tone: "text-chilli" },
  { label: "Orders and sales", icon: ReceiptText, tone: "text-basil" },
  { label: "Customers", icon: Users, tone: "text-sky" },
];

export function ErpPos() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-surface p-6 shadow-card sm:p-10 lg:p-14">
      <div className="grid justify-items-center gap-5 text-center">
        {/* Auto layout: a centred stack. The first line balances itself across the width; "in sync" always gets its own line. */}
        <h3 className="flex flex-col items-center gap-1 font-display text-[30px] font-extrabold leading-[36px] tracking-[-0.03em] text-ink sm:text-[44px] sm:leading-[50px]">
          <span className="text-balance">Your counter, your back office and your online store</span>
          <span className="text-basil">in sync</span>
        </h3>
        <p className="max-w-[60ch] text-[17px] leading-7 text-ink-muted">
          MyShopza works with our own MyShoptill POS and IERP, and integrates with the ERP or POS you already use. No double entry, no stock surprises.
        </p>
      </div>

      <BranchDiagram />
      <StackedDiagram />
    </div>
  );
}

/** A pointy-top hexagon of radius r around (100, 110), in a 200 x 220 box. */
function hex(r: number) {
  const w = 0.866 * r;
  return [
    [100, 110 - r],
    [100 + w, 110 - r / 2],
    [100 + w, 110 + r / 2],
    [100, 110 + r],
    [100 - w, 110 + r / 2],
    [100 - w, 110 - r / 2],
  ]
    .map((p) => p.join(","))
    .join(" ");
}

/** MyShopza: three flat bands of green round a white core holding the bag symbol. */
function Hexagon({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg aria-hidden viewBox="0 0 200 220" className="block size-full" strokeLinejoin="round" strokeWidth="12">
        <polygon points={hex(96)} fill="#d4ecd8" stroke="#d4ecd8" />
        <polygon points={hex(80)} fill="#9fd3a8" stroke="#9fd3a8" />
        <polygon points={hex(64)} fill="#1b8e2d" stroke="#1b8e2d" />
        <polygon points={hex(42)} fill="#ffffff" stroke="#ffffff" />
      </svg>
      <Image src={symbol} alt="MyShopza" sizes="64px" className="absolute left-1/2 top-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

function SyncPill() {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-line bg-surface px-3 py-1 text-xs font-bold text-basil-strong">
      <ArrowLeftRight className="size-3.5" aria-hidden />
      Two-way sync
    </span>
  );
}

/** A round icon with its label below. */
function NodeItem({ node, className = "" }: { node: Node; className?: string }) {
  const { label, sub, icon: Icon, tone } = node;
  return (
    <div className={`group grid justify-items-center gap-2.5 text-center ${className}`}>
      <span className="grid size-[72px] place-items-center rounded-full border border-line bg-surface shadow-card transition-[transform,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-basil/50">
        <Icon aria-hidden strokeWidth={1.75} className={`size-7 ${tone}`} />
      </span>
      <span className="max-w-[108px] text-[14px] font-semibold leading-5 text-ink">
        {label}
        {sub && <span className="block text-[12px] font-medium leading-4 text-ink-muted">{sub}</span>}
      </span>
    </div>
  );
}

/* Computers: everything placed in a 1100 x 470 space. The hub sits top centre; its line splits at y 290 and runs
   into two rows of four at y 360, one to each side. */
const W = 1100;
const H = 470;
const ROW_Y = 360;
const LEFT_X = [75, 205, 335, 465];
const RIGHT_X = [635, 765, 895, 1025];
const LINES = [
  "M550 212 V290 C550 340 515 360 465 360 H75",
  "M550 290 C550 340 585 360 635 360 H1025",
];
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function BranchDiagram() {
  return (
    <div className="relative mx-auto mt-4 hidden aspect-[1100/470] w-full max-w-[1100px] lg:block">
      <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
        {LINES.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke="#1b8e2d" strokeOpacity="0.45" strokeWidth="1.5" />
            {/* Little mango marks running along the lines: the data on the move. */}
            <path className="erp-dash" d={d} fill="none" stroke="#ffb020" strokeWidth="2.5" strokeDasharray="3 29" strokeLinecap="round" style={{ animationDelay: `${i * -0.7}s` }} />
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-0 -translate-x-1/2" style={{ width: pct(200, W) }}>
        <Hexagon />
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: pct(252, H) }}>
        <SyncPill />
      </div>

      <p className="absolute text-xs font-bold uppercase tracking-[0.08em] text-ink-muted" style={{ left: pct(LEFT_X[0]! - 36, W), top: pct(262, H) }}>
        Connects to
      </p>
      <p className="absolute text-right text-xs font-bold uppercase tracking-[0.08em] text-ink-muted" style={{ right: pct(W - RIGHT_X[3]! - 36, W), top: pct(262, H) }}>
        Keeps in sync
      </p>

      <ul>
        {[...CONNECTS.map((n, i) => [n, LEFT_X[i]!] as const), ...SYNCS.map((n, i) => [n, RIGHT_X[i]!] as const)].map(([node, x]) => (
          <li key={node.label} className="absolute w-[12%] -translate-x-1/2" style={{ left: pct(x, W), top: pct(ROW_Y - 36, H) }}>
            <NodeItem node={node} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Phones and tablets: the hexagon, a short line down, then the two groups one under the other. */
function StackedDiagram() {
  const group = (title: string, nodes: Node[]) => (
    <div className="grid gap-5">
      <p className="text-center text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">{title}</p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {nodes.map((node) => (
          <li key={node.label}>
            <NodeItem node={node} />
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="mt-4 grid justify-items-center lg:hidden">
      <Hexagon className="w-32 sm:w-40" />
      <span aria-hidden className="h-6 w-px bg-basil/45" />
      <SyncPill />
      <span aria-hidden className="h-6 w-px bg-basil/45" />
      <div className="grid w-full gap-10 rounded-md border border-line bg-surface-sunken px-4 py-8 sm:px-8">
        {group("Connects to", CONNECTS)}
        {group("Keeps in sync", SYNCS)}
      </div>
    </div>
  );
}
