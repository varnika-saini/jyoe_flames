"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import type { Product } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

export function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect?: (product: Product) => void;
}) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
      }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/12 bg-white/70 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-20px_rgba(169,127,46,0.4)]"
    >
      <button
        type="button"
        onClick={() => onSelect?.(product)}
        aria-label={`Quick view ${product.name}`}
        className="relative aspect-square w-full overflow-hidden text-left"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.tags?.[0] && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-deep shadow-soft">
            {product.tags[0]}
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/30">
          <span className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100">
            <Eye className="h-4 w-4" /> Quick view
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <button
          type="button"
          onClick={() => onSelect?.(product)}
          className="flex items-start justify-between gap-2 text-left"
        >
          <h3 className="font-serif text-base font-semibold leading-tight text-ink transition-colors hover:text-gold-deep sm:text-lg">
            {product.name}
          </h3>
          <span className="whitespace-nowrap font-display text-base font-semibold text-gold-deep sm:text-lg">
            {product.price}
          </span>
        </button>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-soft sm:text-sm">
          {product.description}
        </p>
        <a
          href={whatsappLink(
            `Hi ${site.name}! I'm interested in the "${product.name}" (${product.price}). Is it available?`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 py-2.5 text-xs font-medium text-white transition-all hover:bg-[#1eb457] sm:mt-5 sm:px-4 sm:text-sm"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Inquire on </span>WhatsApp
        </a>
      </div>
    </motion.article>
  );
}
