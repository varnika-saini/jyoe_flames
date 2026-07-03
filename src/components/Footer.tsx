import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

export function Footer() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-gold/15 bg-cream-deep/50">
      <div className="section-x mx-auto grid max-w-7xl gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-white">
              <span className="text-lg">✦</span>
            </span>
            <span className="font-display text-lg font-semibold text-ink">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            Luxury handmade candles, crochet keepsakes & gift hampers — poured
            with love, in small batches.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-ink transition-all hover:-translate-y-0.5 hover:bg-gold/10"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink(`Hi ${site.name}!`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-ink transition-all hover:-translate-y-0.5 hover:bg-gold/10"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-deep">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li><Link href="/" className="transition-colors hover:text-ink">Home</Link></li>
            <li><Link href="/products" className="transition-colors hover:text-ink">Products</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-ink">Contact Us</Link></li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                Instagram
              </a>
            </li>
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-deep">
            Collections
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li><Link href="/products?category=floral" className="transition-colors hover:text-ink">Floral Candles</Link></li>
            <li><Link href="/products?category=dessert" className="transition-colors hover:text-ink">Dessert Candles</Link></li>
            <li><Link href="/products?category=mithai" className="transition-colors hover:text-ink">Mithai Candles</Link></li>
            <li><Link href="/products?category=ocean" className="transition-colors hover:text-ink">Ocean Candles</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-deep">
            Get in Touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
              <span>{site.address.line1}, {site.address.city}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold-deep" />
              <a href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`} className="transition-colors hover:text-ink">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold-deep" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="section-x mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 py-5 text-xs text-ink-soft sm:flex-row">
          <p>© {year} {site.name}. Handmade with love.</p>
          <p>Crafted with care · {site.instagramHandle}</p>
        </div>
      </div>
    </footer>
  );
}
