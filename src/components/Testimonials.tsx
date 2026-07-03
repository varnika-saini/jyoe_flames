"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    setDir(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  const t = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush/40 to-cream py-20 sm:py-28">
      <div className="section-x mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Loved by 5,000+ customers"
          title="Kind words that keep us glowing"
        />

        <div className="relative mt-12 min-h-[19rem] sm:min-h-[16rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong mx-auto flex max-w-3xl flex-col items-center rounded-[2rem] p-8 text-center shadow-soft sm:p-12"
            >
              <Quote className="h-10 w-10 text-gold/50" />
              <div className="mt-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-ink sm:text-2xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-display text-lg font-semibold text-ink">{t.name}</p>
                <p className="text-sm uppercase tracking-[0.2em] text-gold-deep">
                  {t.location}
                </p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-ink transition-all hover:bg-gold/10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-gold-deep" : "w-2 bg-gold/30"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-ink transition-all hover:bg-gold/10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
