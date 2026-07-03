"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Mail, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

const items = [
  { href: "/", label: "Home", Icon: Home, type: "route" as const },
  { href: "/products", label: "Shop", Icon: ShoppingBag, type: "route" as const },
  { href: "/contact", label: "Contact", Icon: Mail, type: "route" as const },
  { href: site.instagram, label: "Insta", Icon: InstagramIcon, type: "external" as const },
  {
    href: whatsappLink(`Hi ${site.name}! I'd love to order some candles.`),
    label: "Chat",
    Icon: WhatsAppIcon,
    type: "external" as const,
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="glass-strong mx-3 mb-3 flex items-stretch justify-around rounded-2xl border border-gold/20 px-1.5 py-1.5 shadow-[0_-6px_30px_-10px_rgba(58,47,42,0.25)]">
        {items.map(({ href, label, Icon, type }) => {
          const active = type === "route" && pathname === href;
          const inner = (
            <span className="relative flex flex-col items-center gap-1 px-2 py-1.5">
              {active && (
                <motion.span
                  layoutId="bottom-nav-active"
                  className="absolute inset-0 -z-10 rounded-xl bg-gold/12"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  "h-5 w-5 transition-colors",
                  label === "WhatsApp"
                    ? "text-[#25D366]"
                    : active
                      ? "text-gold-deep"
                      : "text-ink/70"
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-medium leading-none tracking-wide transition-colors",
                  active ? "text-gold-deep" : "text-ink/70"
                )}
              >
                {label}
              </span>
            </span>
          );

          return type === "route" ? (
            <Link key={label} href={href} className="flex-1" aria-current={active ? "page" : undefined}>
              {inner}
            </Link>
          ) : (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              {inner}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
