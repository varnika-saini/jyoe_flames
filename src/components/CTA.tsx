import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

export function CTA() {
  return (
    <section className="section-x mx-auto max-w-7xl py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-gold-deep via-gold to-gold-soft px-6 py-16 text-center shadow-soft sm:px-12 sm:py-20">
          {/* decorative glows */}
          <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-16 -right-8 h-64 w-64 rounded-full bg-blush/40 blur-3xl" />
          <div className="animate-flicker absolute right-10 top-10 text-3xl">✦</div>

          <div className="relative mx-auto max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
              Ready to gift some glow?
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              Let&apos;s create something{" "}
              <span className="font-serif italic">beautiful</span> together
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85 sm:text-lg">
              Custom scents, bulk return gifts, or a hamper for someone special —
              message us on WhatsApp and we&apos;ll craft it just for you.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href={whatsappLink(`Hi ${site.name}! I'd like to place an order.`)}
                variant="whatsapp"
                size="lg"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </Button>
              <Button
                href="/contact"
                size="lg"
                className="bg-white text-ink hover:bg-cream"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
