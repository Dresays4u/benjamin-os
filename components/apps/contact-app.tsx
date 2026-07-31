"use client";

import { useState } from "react";
import { Send, Check, Paperclip } from "lucide-react";
import { site } from "@/lib/site";

/** Mail-client-style contact form. */
export function ContactApp() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Wire to your API route or form provider (Resend, Formspree…).
    setSent(true);
  };

  if (sent) {
    return (
      <div className="grid h-full place-items-center p-8">
        <div className="text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#00C853]/15 text-[#00C853]">
            <Check size={20} aria-hidden />
          </span>
          <p className="mt-4 font-medium">Message sent</p>
          <p className="mt-1 text-sm t-muted">I read everything personally and reply within two working days.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full min-h-0 flex-col">
      <div className="hairline-b flex items-center gap-3 px-5 py-2.5 text-sm">
        <span className="w-12 shrink-0 t-faint">To</span>
        <span className="aero rounded-full px-3 py-1 text-xs">{site.email}</span>
      </div>
      <div className="hairline-b flex items-center gap-3 px-5 py-2.5 text-sm">
        <label htmlFor="from" className="w-12 shrink-0 t-faint">From</label>
        <input
          id="from" name="from" type="email" required autoComplete="email"
          placeholder="you@company.com"
          className="w-full bg-transparent placeholder:text-[var(--text-faint)] focus:outline-none"
        />
      </div>
      <div className="hairline-b flex items-center gap-3 px-5 py-2.5 text-sm">
        <label htmlFor="subject" className="w-12 shrink-0 t-faint">Subject</label>
        <input
          id="subject" name="subject" type="text" required
          placeholder="The problem you're trying to solve"
          className="w-full bg-transparent placeholder:text-[var(--text-faint)] focus:outline-none"
        />
      </div>
      <label htmlFor="body" className="sr-only">Message</label>
      <textarea
        id="body" name="body" required
        placeholder={"Tell me about the business problem, the timeline, and anything you know so far.\n\nThe first conversation is free and useful either way."}
        className="os-scroll min-h-0 flex-1 resize-none bg-transparent p-5 text-sm leading-relaxed placeholder:text-[var(--text-faint)] focus:outline-none"
      />
      <div className="hairline-t flex items-center justify-between px-4 py-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
        >
          <Send size={14} aria-hidden /> Send
        </button>
        <p className="hidden items-center gap-1.5 text-xs t-faint sm:inline-flex">
          <Paperclip size={12} aria-hidden /> Attachments? Email {site.email} directly.
        </p>
      </div>
    </form>
  );
}
