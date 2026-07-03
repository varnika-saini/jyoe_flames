"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { activeCategories, categories, products, type Product } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ProductQuickView } from "@/components/ProductQuickView";

export function ProductsExplorer() {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("category") ?? "all";
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  const setCategory = (slug: string) => {
    const query = slug === "all" ? "" : `?category=${slug}`;
    router.push(`/products${query}`, { scroll: false });
  };

  const filters = [{ slug: "all", name: "All" }, ...activeCategories];

  return (
    <div>
      {/* Filter pills */}
      <div className="scrollbar-none -mx-6 flex gap-2.5 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {filters.map((f) => {
          const isActive = active === f.slug;
          return (
            <button
              key={f.slug}
              type="button"
              onClick={() => setCategory(f.slug)}
              className={cn(
                "relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                isActive ? "text-white" : "text-ink/70 hover:text-ink"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="product-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold-deep to-gold shadow-soft"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {!isActive && (
                <span className="absolute inset-0 -z-10 rounded-full border border-gold/25 bg-white/50" />
              )}
              {f.name}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div
        key={active}
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
        className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} onSelect={setSelected} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-ink-soft">
          No products in this category yet — check back soon!
        </p>
      )}

      <ProductQuickView
        product={selected}
        category={categories.find((c) => c.slug === selected?.category)}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
