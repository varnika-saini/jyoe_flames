"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <nav
        className={cn(
          "section-x mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500",
          scrolled
            ? "glass-strong shadow-soft py-2.5"
            : // Mobile: always a clean glass app-bar. Desktop: transparent until scroll.
              "glass shadow-soft py-2.5 md:bg-transparent md:shadow-none md:backdrop-blur-none md:py-2"
        )}
      >
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2 sm:gap-2.5" aria-label={site.name}>
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-white shadow-soft sm:h-10 sm:w-10">
            <span className="animate-flicker text-base sm:text-lg">✦</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-wide text-ink sm:text-lg">
              {site.name}
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-gold-deep sm:text-[10px]">
              Candles
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors",
                    active ? "text-gold-deep" : "text-ink/80 hover:text-ink"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-gold/12"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions — Instagram everywhere, WhatsApp label on desktop */}
        <div className="flex items-center gap-2">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 text-ink transition-all hover:-translate-y-0.5 hover:bg-gold/10 md:flex"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={whatsappLink(`Hi ${site.name}! I'd love to know more about your candles.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-2.5 text-sm font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#1eb457] sm:px-4"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
