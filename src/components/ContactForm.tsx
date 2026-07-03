"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

const inputBase =
  "w-full rounded-2xl border border-gold/25 bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/20";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    const text =
      `Hi ${site.name}! 👋\n\n` +
      `Name: ${name}\n` +
      (email ? `Email: ${email}\n` : "") +
      (subject ? `Subject: ${subject}\n` : "") +
      `\n${message}`;

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
            Name
          </label>
          <input id="name" name="name" required placeholder="Your name" className={inputBase} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input id="email" name="email" type="email" placeholder="you@email.com" className={inputBase} />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-ink">
          Subject
        </label>
        <input id="subject" name="subject" placeholder="e.g. Custom gift hamper" className={inputBase} />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what you're looking for…"
          className={`${inputBase} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft px-6 py-3.5 text-sm font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(169,127,46,0.55)]"
      >
        <Send className="h-4 w-4" />
        Send via WhatsApp
      </button>

      {sent && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366]/12 px-4 py-3 text-sm text-[#1eb457]"
        >
          <Check className="h-4 w-4" />
          Opening WhatsApp — just hit send to reach us!
        </motion.p>
      )}

      <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-ink-soft">
        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
        Your message opens a pre-filled WhatsApp chat with us.
      </p>
    </form>
  );
}
