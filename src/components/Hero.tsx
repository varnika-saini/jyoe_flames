"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

const words = ["Handcrafted", "candles", "that", "tell", "a", "story."];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20">
        <Image
          src="/images/img1.jpeg"
          alt="Aroma Artistry handmade candles"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/50 via-cream/30 to-cream" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent,rgba(251,246,239,0.6))]" />
      </motion.div>

      {/* Floating decorative elements */}
      <FloatingBlob className="left-[6%] top-[18%] h-40 w-40 from-blush to-blush-deep" delay={0} />
      <FloatingBlob className="right-[8%] top-[24%] h-56 w-56 from-gold-soft/50 to-gold/30" delay={1.5} />
      <FloatingBlob className="bottom-[12%] left-[14%] h-28 w-28 from-rose/40 to-blush-deep" delay={0.8} />
      <FloatingBlob className="bottom-[18%] right-[16%] h-24 w-24 from-cream-deep to-gold-soft/40" delay={2.2} />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="section-x relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.28em] text-gold-deep"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Luxury Handmade · Small Batch
        </motion.span>

        <h1 className="font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="sr-only">Handcrafted candles that tell a story.</span>
          <span aria-hidden className="flex flex-wrap justify-center gap-x-4">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  word === "story." || word === "candles"
                    ? "font-serif italic text-gradient-gold"
                    : ""
                }
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-7 max-w-xl text-base text-ink-soft sm:text-lg"
        >
          Poured by hand in soft blush, cream & gold. Floral, ocean, dessert &
          mithai scents, crochet keepsakes and gift hampers — crafted to make
          every moment glow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button href="/products" size="lg" className="group">
            Explore the Collection
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            href={whatsappLink(`Hi ${site.name}! I'd love to order some candles.`)}
            variant="whatsapp"
            size="lg"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Order on WhatsApp
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-gold/50 p-1.5">
          <motion.span
            className="h-2 w-1 rounded-full bg-gold-deep"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function FloatingBlob({
  className,
  delay,
}: {
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute -z-10 rounded-full bg-gradient-to-br blur-2xl ${className}`}
      animate={{ y: [0, -28, 0], x: [0, 12, 0] }}
      transition={{
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}
