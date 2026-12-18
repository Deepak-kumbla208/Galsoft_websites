"use client";

import { ArrowRight, Check } from "@/components/icons";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { demoMailto, type DemoField } from "@/lib/contact";

/**
 * The demo request form. It sends the message through public/contact.php, which answers {"ok":true} only when the mail
 * server has accepted it, so "Message sent" is never shown for a message that failed. PHP runs on the live hosting only:
 * `testSite` is for the team's test link, where the form sends nothing and says so.
 * With no address set (src/lib/contact.ts) the form is switched off.
 */

const FIELD =
  "w-full rounded-sm border-[1.5px] border-line-strong bg-surface px-4 text-base text-ink placeholder:text-ink-muted hover:border-ink disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-sunken";
const CARD = "rounded-lg bg-surface-raised p-6 shadow-card sm:p-9";

type State =
  | { step: "ready" | "sending" | "test" }
  | { step: "sent"; name: string; email: string }
  /** `mailto` offers the visitor's own email app as another way to send it. */
  | { step: "problem"; text: string; mailto?: string };

function Field({ id, label, optional, ...input }: { id: string; label: string; optional?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
        {optional && <span className="font-medium text-ink-muted"> (optional)</span>}
      </label>
      <input id={id} name={id} required={!optional} className={`${FIELD} h-12`} {...input} />
    </div>
  );
}

/** Sends the form and says what happened. */
async function send(data: FormData, email: string): Promise<State> {
  const value = (name: DemoField) => String(data.get(name) ?? "").trim();
  const mailto = demoMailto(email, value);
  try {
    const response = await fetch("/contact.php", {
      method: "POST",
      body: new URLSearchParams([...data].map(([name, v]) => [name, String(v)])),
      signal: AbortSignal.timeout(25_000),
    });
    const result: { ok?: boolean; reason?: string } = await response.json();
    if (result.ok === true) return { step: "sent", name: value("name"), email: value("email") };
    if (result.reason === "check")
      return { step: "problem", text: "Your message was not sent. Please check your name, email and mobile number, and try again." };
    if (result.reason === "limit")
      return { step: "problem", text: "Your message was not sent, because several messages came from your connection. Try again in an hour.", mailto };
    return { step: "problem", text: "Sorry, your message was not sent. Nothing you typed is lost. Try again in a minute.", mailto };
  } catch {
    return { step: "problem", text: "We could not confirm that your message was sent. Check your internet connection and try again.", mailto };
  }
}

export function DemoForm({ email, testSite = false }: { email: string; testSite?: boolean }) {
  const [state, setState] = useState<State>({ step: "ready" });
  const message = useRef<HTMLTextAreaElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const sending = state.step === "sending";
  const finished = state.step === "sent" || state.step === "test";

  // The answer takes the form's place, so move there: screen readers read it out, and it is in view.
  useEffect(() => {
    if (!finished || !done.current) return;
    done.current.focus({ preventScroll: true });
    if (done.current.getBoundingClientRect().top < 90) done.current.scrollIntoView({ block: "center" });
  }, [finished]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    if (testSite) return setState({ step: "test" });
    const data = new FormData(e.currentTarget);
    setState({ step: "sending" });
    const result = await send(data, email);
    if (result.step === "sent" && message.current) message.current.value = "";
    setState(result);
  }

  function again() {
    flushSync(() => setState({ step: "ready" }));
    message.current?.focus();
  }

  return (
    <>
      {finished && (
        <div ref={done} tabIndex={-1} className={`${CARD} outline-none!`}>
          {state.step === "sent" && (
            <span className="mb-5 grid size-[52px] place-items-center rounded-full bg-basil-soft text-basil">
              <Check aria-hidden className="size-7" />
            </span>
          )}
          <h3 className="font-display text-[30px] font-extrabold leading-tight tracking-[-0.02em]">
            {state.step === "sent" ? "Message sent" : "Test site, message not sent"}
          </h3>
          <p className="mt-2.5 text-[17px] leading-relaxed [overflow-wrap:anywhere]">
            {state.step === "sent"
              ? `Thank you, ${state.name}. We have your message and will reply to ${state.email}.`
              : "This is a test link for our team, so nothing was sent. The form sends messages on the live website only."}
          </p>
          <button type="button" onClick={again} className="mt-6 min-h-11 text-[15px] font-bold underline underline-offset-4">
            {state.step === "sent" ? "Send another message" : "Back to the form"}
          </button>
        </div>
      )}
      <form onSubmit={onSubmit} hidden={finished} className={CARD}>
        <fieldset disabled={!email || sending} className="grid gap-5">
          <legend className="sr-only">Book a demo</legend>
          {/* People never see this box; only spam robots fill it in, and contact.php then refuses the message. */}
          <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
            <label>
              Leave this empty
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Name" autoComplete="name" maxLength={100} />
            <Field id="email" label="Email" type="email" autoComplete="email" maxLength={200} />
            <Field id="phone" label="Mobile number" type="tel" autoComplete="tel" maxLength={30} />
            <Field id="address" label="Shop address" optional autoComplete="street-address" maxLength={200} />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="message" className="text-sm font-bold">
              Message
            </label>
            <textarea ref={message} id="message" name="message" required rows={4} maxLength={1500} placeholder="How many stores do you have, and how do you take orders today?" className={`${FIELD} py-3`} />
          </div>
          <button
            type="submit"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-basil px-7 text-[15px] font-bold text-on-basil transition-colors hover:bg-basil-deep disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-muted"
          >
            {!email ? "Demo requests open soon" : sending ? "Sending..." : "Let's build your digital store"}
            {email && !sending && <ArrowRight aria-hidden className="size-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />}
          </button>
        </fieldset>
        <p className="mt-5 text-sm leading-6 text-ink-muted">
          You can also write to{" "}
          <a href="mailto:support@myshopza.com" className="font-semibold text-basil underline underline-offset-2 hover:text-basil-deep">
            support@myshopza.com
          </a>
          . See our{" "}
          <Link href="/privacy" className="font-semibold text-basil underline underline-offset-2 hover:text-basil-deep">
            Privacy Policy
          </Link>{" "}
          for how we use your details.
        </p>
        <p role="status" className="text-[15px] font-semibold leading-normal text-chilli [&:not(:empty)]:mt-4">
          {sending && <span className="sr-only">Sending your message</span>}
          {state.step === "problem" && state.text}
          {state.step === "problem" && state.mailto && (
            <>
              {" "}
              <a href={state.mailto} className="underline underline-offset-[3px]">
                Send it from your email app
              </a>
              .
            </>
          )}
        </p>
      </form>
    </>
  );
}
