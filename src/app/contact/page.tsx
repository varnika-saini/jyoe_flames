import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Aroma Artistry for custom candles, bulk return gifts and gift hampers. Message us on WhatsApp or Instagram.",
};

const details = [
  { icon: Phone, label: "Call us", value: site.phoneDisplay, href: `tel:${site.phoneDisplay.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Studio", value: `${site.address.line1}, ${site.address.city}` },
  { icon: Clock, label: "Hours", value: "Mon–Sat · 10am – 7pm" },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pb-6 pt-32 sm:pt-40">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blush/50 to-cream" />
        <div className="absolute -right-12 top-16 -z-10 h-56 w-56 rounded-full bg-gold-soft/25 blur-3xl" />
        <div className="section-x mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              <span className="h-px w-6 bg-gold/60" />
              Say Hello
              <span className="h-px w-6 bg-gold/60" />
            </span>
            <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">
              Let&apos;s craft something{" "}
              <span className="font-serif italic text-gradient-gold">special</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-ink-soft sm:text-lg">
              Questions, custom orders, bulk return gifts or collaborations — we
              would love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-x mx-auto max-w-7xl py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info column */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-3xl border border-gold/15 bg-white/60 p-7 shadow-soft">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Contact details
                </h2>
                <ul className="mt-6 space-y-5">
                  {details.map((d) => {
                    const Icon = d.icon;
                    const content = (
                      <div className="flex items-start gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blush to-cream-deep text-gold-deep">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                            {d.label}
                          </p>
                          <p className="mt-0.5 text-sm text-ink">{d.value}</p>
                        </div>
                      </div>
                    );
                    return (
                      <li key={d.label}>
                        {d.href ? (
                          <a href={d.href} className="block transition-opacity hover:opacity-80">
                            {content}
                          </a>
                        ) : (
                          content
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={whatsappLink(`Hi ${site.name}! I have a question.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-[#1eb457]"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
                  </a>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-gold/10"
                  >
                    <InstagramIcon className="h-4 w-4" /> {site.instagramHandle}
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="relative min-h-56 flex-1 overflow-hidden rounded-3xl border border-gold/15 shadow-soft">
                {site.mapEmbedUrl ? (
                  <iframe
                    src={site.mapEmbedUrl}
                    title="Aroma Artistry location"
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-full min-h-56 flex-col items-center justify-center gap-2 bg-gradient-to-br from-cream-deep to-blush/60 text-center">
                    <MapPin className="h-8 w-8 text-gold-deep" />
                    <p className="font-serif text-lg text-ink">{site.address.line1}</p>
                    <p className="text-sm text-ink-soft">{site.address.city}</p>
                    <p className="mt-1 px-6 text-xs text-ink-soft/70">
                      Google Maps embed appears here once added in{" "}
                      <code className="rounded bg-white/60 px-1">lib/site.ts</code>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-3xl border border-gold/15 bg-white/60 p-7 shadow-soft sm:p-9">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                Fill this in and we&apos;ll pick up the conversation on WhatsApp.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
