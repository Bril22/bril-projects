"use client";

import { useState, type SubmitEvent } from "react";

import { SITE } from "@/content/site";
import { SubmitButton } from "./ui";

const BUDGETS = ["Under 5k", "5k to 15k", "15k to 50k", "Over 50k", "Not sure"];

const FIELD =
  "mt-2 w-full border-b border-rule bg-transparent py-3 text-paper placeholder:text-paper-faint transition-colors duration-350 focus:border-accent focus:outline-none";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const budget = value("budget");
    const body = [value("message"), budget && `Budget (USD): ${budget}`, value("name")]
      .filter(Boolean)
      .join("\r\n\r\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-rule-soft bg-ink-soft/70 p-6 sm:p-8 md:p-12">
      <h2 className="label">New project</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <label>
          <span className="text-sm text-paper-dim">Your name</span>
          <input name="name" autoComplete="name" required className={FIELD} />
        </label>
        <label>
          <span className="text-sm text-paper-dim">Project or subject</span>
          <input name="subject" required className={FIELD} />
        </label>
      </div>

      <fieldset className="mt-8">
        <legend className="text-sm text-paper-dim">Budget in USD (optional)</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {BUDGETS.map((budget) => (
            <label
              key={budget}
              className="flex min-h-11 cursor-pointer items-center rounded-full border border-rule px-4 text-sm text-paper-dim transition-colors duration-350 hover:border-paper hover:text-paper has-checked:border-accent has-checked:text-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent"
            >
              <input type="radio" name="budget" value={budget} className="sr-only" />
              {budget}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-8 block">
        <span className="text-sm text-paper-dim">About your project</span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="What are you building, who is it for, and when do you need it?"
          className={`${FIELD} resize-y`}
        />
      </label>

      <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <SubmitButton>Open in email</SubmitButton>
        <p role="status" className="text-sm text-paper-dim">
          {opened
            ? `If your email app didn’t open, write to ${SITE.email}.`
            : "This opens your email app with your message ready to send."}
        </p>
      </div>
    </form>
  );
}
