import { Gift, Heart, Leaf, Sparkles, type LucideIcon } from "lucide-react";
import { whyChooseUs } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/Reveal";

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  Sparkles,
  Gift,
  Heart,
};

export function WhyChooseUs() {
  return (
    <section className="section-x mx-auto max-w-7xl py-20 sm:py-28">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="Crafted with intention"
        subtitle="Little details that turn a candle into a keepsake."
      />

      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item) => {
          const Icon = iconMap[item.icon] ?? Sparkles;
          return (
            <RevealItem key={item.title}>
              <div className="group h-full rounded-3xl border border-gold/15 bg-white/60 p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_20px_50px_-16px_rgba(169,127,46,0.35)]">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blush to-cream-deep text-gold-deep transition-colors duration-300 group-hover:from-gold-soft group-hover:to-gold group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.text}
                </p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
