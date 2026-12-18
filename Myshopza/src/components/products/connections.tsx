import Image, { type StaticImageData } from "next/image";
import { Mail } from "@/components/icons";
import aws from "@/assets/partners/aws.svg";
import firebase from "@/assets/partners/firebase.svg";
import mailgun from "@/assets/partners/mailgun.svg";
import payu from "@/assets/partners/payu.svg";
import postmark from "@/assets/partners/postmark.svg";
import razorpay from "@/assets/partners/razorpay.svg";
import sendgrid from "@/assets/partners/sendgrid.png";
import twilio from "@/assets/partners/twilio.svg";
import vonage from "@/assets/partners/vonage.svg";
import whatsapp from "@/assets/partners/whatsapp.svg";

/**
 * The services a shop connects with its own accounts, as logo tiles passing right to left in an endless row.
 * Logos: simple-icons (CC0), Wikimedia Commons and postmarkapp.com, saved in src/assets/partners.
 */

type Partner = {
  name: string;
  use: string;
  /** A full wordmark, shown on its own. */
  wordmark?: StaticImageData;
  /** A symbol, shown beside the name in the brand's colour. */
  mark?: StaticImageData;
  color?: string;
  /** Extra text after a wordmark, e.g. the AWS service. */
  suffix?: string;
  wide?: boolean;
};

const PARTNERS: Partner[] = [
  { name: "Razorpay", use: "Payments", mark: razorpay, color: "#0C2451" },
  { name: "PayU", use: "Payments", wordmark: payu },
  { name: "Twilio", use: "SMS · Email · WhatsApp", wordmark: twilio, wide: true },
  { name: "SendGrid", use: "Email", wordmark: sendgrid, wide: true },
  { name: "Amazon SES", use: "Email", wordmark: aws, suffix: "SES" },
  { name: "Mailgun", use: "Email", mark: mailgun, color: "#F06B66" },
  { name: "Postmark", use: "Email", mark: postmark, color: "#0F1A16" },
  { name: "SMTP", use: "Email", color: "#51605A" },
  { name: "Vonage", use: "SMS", mark: vonage, color: "#000000" },
  { name: "Amazon SNS", use: "SMS", wordmark: aws, suffix: "SNS" },
  { name: "Firebase", use: "Push messages", mark: firebase, color: "#DD2C00" },
  { name: "WhatsApp", use: "WhatsApp messages", mark: whatsapp, color: "#25D366" },
];

function Logo({ name, wordmark, mark, color, suffix, wide }: Partner) {
  if (wordmark) {
    return (
      <span className="flex items-center gap-2">
        <Image src={wordmark} alt={suffix ? "Amazon Web Services" : name} unoptimized className={`w-auto ${wide ? "h-7" : "h-9"}`} />
        {suffix && <span className="font-display text-xl font-bold text-[#232F3E]">{suffix}</span>}
      </span>
    );
  }
  return (
    <span className="flex items-center gap-2.5" style={{ color }}>
      {mark ? <Image src={mark} alt="" unoptimized className="size-8" /> : <Mail aria-hidden className="size-8" strokeWidth={1.75} />}
      <span className="font-display text-[22px] font-bold tracking-[-0.02em]">{name}</span>
    </span>
  );
}

function Row({ copy }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`flex shrink-0 items-stretch gap-4 pr-4 ${copy ? "motion-reduce:hidden" : "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"}`}
    >
      {PARTNERS.map((p) => (
        <li
          key={p.name}
          className="grid h-[120px] w-[232px] shrink-0 grid-rows-[1fr_auto] justify-items-center rounded-md border border-line bg-surface px-5 pb-4 pt-5 shadow-card transition-transform duration-300 hover:-translate-y-1"
        >
          <span className="grid place-items-center">
            <Logo {...p} />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            <span className="sr-only">{p.name}: </span>
            {p.use}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Connections() {
  return (
    <div className="marquee-wrap mx-[calc(50%-50vw)] overflow-hidden py-2">
      <div className="marquee flex w-max motion-reduce:w-full">
        <Row />
        <Row copy />
      </div>
    </div>
  );
}
