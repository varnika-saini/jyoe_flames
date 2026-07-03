import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { CTA } from "@/components/CTA";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse handmade soy candles, crochet keepsakes, gift hampers and return gifts by Aroma Artistry. Floral, tea light, ocean, dessert & mithai collections.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pb-4 pt-32 sm:pt-40">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blush/50 to-cream" />
        <div className="absolute -left-16 top-24 -z-10 h-56 w-56 rounded-full bg-gold-soft/25 blur-3xl" />
        <div className="absolute -right-10 top-10 -z-10 h-64 w-64 rounded-full bg-blush-deep/40 blur-3xl" />
        <div className="section-x mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              <span className="h-px w-6 bg-gold/60" />
              Our Collection
              <span className="h-px w-6 bg-gold/60" />
            </span>
            <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">
              Every candle,{" "}
              <span className="font-serif italic text-gradient-gold">a little luxury</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-ink-soft sm:text-lg">
              Explore our hand-poured collections. Found a favourite? Tap
              &ldquo;Inquire on WhatsApp&rdquo; and we&apos;ll take it from there.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="section-x mx-auto max-w-7xl py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] animate-pulse rounded-3xl bg-white/50 shimmer"
                />
              ))}
            </div>
          }
        >
          <ProductsExplorer />
        </Suspense>
      </section>

      <CTA />
    </>
  );
}
