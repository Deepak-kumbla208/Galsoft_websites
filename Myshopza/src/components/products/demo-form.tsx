"use client";

import { ArrowRight } from "@/components/icons";
import Link from "next/link";
import { useState } from "react";
import { demoMailto } from "@/lib/contact";

/**
 * The demo request form. The site has no server of its own to receive messages, so the form writes the email in the
 * visitor's own email app and they send it from there. With no address set (src/lib/contact.ts) it is switched off.
 */

const FIELD =
  "w-full rounded-sm border-[1.5px] border-line-strong bg-surface px-4 text-base text-ink placeholder:text-ink-muted hover:border-ink disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-sunken";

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

export function DemoForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.location.href = demoMailto(email, (name) => String(data.get(name) ?? "").trim());
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg bg-surface-raised p-6 shadow-card sm:p-9">
      <fieldset disabled={!email} className="grid gap-5">
        <legend className="sr-only">Book a demo</legend>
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
          <textarea id="message" name="message" required rows={4} maxLength={1500} placeholder="How many stores do you have, and how do you take orders today?" className={`${FIELD} py-3`} />
        </div>
        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-basil px-7 text-[15px] font-bold text-on-basil transition-colors hover:bg-basil-deep disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-muted"
        >
          {email ? "Let's build your digital store" : "Demo requests open soon"}
          {email && <ArrowRight aria-hidden className="size-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={2.4} />}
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
      <p role="status" className="text-sm leading-6 text-ink-muted [&:not(:empty)]:mt-4">
        {opened && `Your email app should now be open with the message written. Press send there. If nothing opened, write to ${email}.`}
      </p>
    </form>
  );
}
