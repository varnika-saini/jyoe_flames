"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import type { Category, Product } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

export function ProductQuickView({
  product,
  category,
  onClose,
}: {
  product: Product | null;
  category?: Category;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative grid max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[2rem] shadow-soft sm:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-ink shadow-soft transition hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image */}
            <div className="relative aspect-square sm:aspect-auto sm:h-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
              {product.tags?.[0] && (
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-deep shadow-soft">
                  {product.tags[0]}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col overflow-y-auto p-6 sm:p-8">
              {category && (
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                  {category.name}
                </span>
              )}
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                {product.name}
              </h3>
              <p className="mt-3 font-display text-2xl font-semibold text-gold-deep">
                {product.price}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {product.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-ink-soft">
                {[
                  "Natural soy wax & cotton wick",
                  "Hand-poured in small batches",
                  "Gift-ready premium packaging",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-gold-deep" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(
                  `Hi ${site.name}! I'd like to order "${product.name}" (${product.price}). Is it available?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#1eb457]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order &ldquo;{product.name}&rdquo; on WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
