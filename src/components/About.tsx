import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";

const stats = [
  { value: "5,000+", label: "Candles poured" },
  { value: "100%", label: "Natural soy wax" },
  { value: "40 hr", label: "Avg. burn time" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream-deep/40 py-20 sm:py-28">
      <div className="section-x mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <Reveal className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-soft">
            <Image
              src="/images/img2.jpeg"
              alt="Hand-pouring an Aroma Artistry candle"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="glass-strong absolute -bottom-6 -right-2 rounded-2xl p-4 shadow-soft sm:right-6">
            <p className="font-display text-2xl font-semibold text-gold-deep">Poured</p>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">with love, by hand</p>
          </div>
          <div className="animate-float-slow absolute -left-4 top-8 grid h-16 w-16 place-items-center rounded-full bg-white/80 text-2xl shadow-soft backdrop-blur">
            🕯️
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              <span className="h-px w-6 bg-gold/60" />
              Our Story
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl md:text-5xl">
              A little studio with a big{" "}
              <span className="font-serif italic text-gradient-gold">glow</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
              Aroma Artistry began with a simple joy — the warm flicker of a
              candle turning an ordinary evening into something special. What
              started as a passion project is now a woman-led studio crafting
              premium soy candles, crochet keepsakes and thoughtful gift hampers.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              Every piece is hand-poured in small batches using natural soy wax,
              cotton wicks and skin-safe fragrances — so each candle is as kind
              to your home as it is beautiful.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/60 p-4 text-center shadow-soft">
                  <p className="font-display text-2xl font-semibold text-gold-deep sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-ink-soft sm:text-xs">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <Button href="/products" variant="outline" className="mt-8 group">
              Discover our candles
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
