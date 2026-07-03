import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { activeCategories } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/Reveal";

export function FeaturedCategories() {
  return (
    <section id="categories" className="section-x mx-auto max-w-7xl py-20 sm:py-28">
      <SectionHeading
        eyebrow="Shop by Category"
        title="Find your signature scent"
        subtitle="From delicate florals to festive mithai, every collection is hand-poured with the same devotion to craft."
      />

      <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {activeCategories.map((cat) => (
          <RevealItem key={cat.slug}>
            <Link
              href={`/products?category=${cat.slug}`}
              className="group relative block overflow-hidden rounded-3xl shadow-soft"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-white sm:text-xl">
                      {cat.name}
                    </h3>
                    <p className="mt-1 hidden text-xs text-white/80 sm:block">
                      {cat.blurb}
                    </p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-ink transition-all duration-300 group-hover:bg-gold group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
