// ─────────────────────────────────────────────────────────────
//  EDIT ME:  Central place for Varnika to update business details.
//  Change the phone number, email, address and links below —
//  everything on the site (WhatsApp buttons, footer, contact page)
//  updates automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Aroma Artistry",
  tagline: "Handcrafted Candles & Gifting",
  description:
    "Luxury handmade candles poured in small batches — floral, ocean, dessert & mithai scents, crochet creations, gift hampers and return gifts. Handcrafted with love by Aroma Artistry.",
  url: "https://aroma-artistry.example.com",

  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  // Example for India: 91 followed by the 10-digit number.
  whatsappNumber: "919999999999",

  instagram: "https://instagram.com/aroma_artistry_candles",
  instagramHandle: "@aroma_artistry_candles",
  email: "hello@aromaartistry.in",
  phoneDisplay: "+91 99999 99999",

  address: {
    line1: "Aroma Artistry Studio",
    line2: "Handmade with love",
    city: "India",
  },

  // Paste a Google Maps embed URL here to show a live map on the Contact page.
  // (Google Maps → Share → Embed a map → copy the src="..." link.)
  mapEmbedUrl: "",
} as const;

/** Build a WhatsApp deep link with a pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
