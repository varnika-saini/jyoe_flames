// Generates elegant on-brand SVG placeholder images into /public/images.
// These guarantee a beautiful, no-broken-image UI out of the box.
// Replace any file in /public/images with a real photo of the same name later.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "images");
mkdirSync(OUT, { recursive: true });

// Warm, on-palette gradient duos keyed by mood.
const palettes = {
  floral: ["#f7e3e0", "#ecc7c2", "#d99a95"],
  tealight: ["#fbf6ef", "#f4ead9", "#e3c987"],
  ocean: ["#dfeaf0", "#c6d9e2", "#9db8c6"],
  dessert: ["#f6e6d6", "#eccdb0", "#d9a874"],
  mithai: ["#f8eccf", "#eed9a0", "#d9b45c"],
  crochet: ["#f2ece4", "#e2d6c4", "#c9b28f"],
  hamper: ["#f5e6e2", "#e6cabf", "#c99a7e"],
  gift: ["#f7e3e6", "#ebc4cd", "#d597a5"],
  hero: ["#fbf6ef", "#f7e3e0", "#e3c987"],
  about: ["#f4ead9", "#ecc7c2", "#c9a24b"],
  instagram: ["#fbf6ef", "#f7e3e0", "#ecc7c2"],
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function svg({ w, h, pal, label, sub, seed = 1 }) {
  const [c1, c2, c3] = pal;
  const gx = 30 + ((seed * 37) % 40);
  const gy = 20 + ((seed * 53) % 30);
  // decorative floating dots
  let dots = "";
  for (let i = 0; i < 6; i++) {
    const dx = ((seed * (i + 3) * 97) % 100);
    const dy = ((seed * (i + 5) * 61) % 100);
    const r = 3 + ((seed + i) % 5);
    dots += `<circle cx="${dx}%" cy="${dy}%" r="${r}" fill="#ffffff" opacity="0.16"/>`;
  }
  const cx = w / 2;
  const flameTop = h * 0.34;
  const bodyTop = h * 0.42;
  const bodyH = h * 0.24;
  const bodyW = Math.min(w * 0.26, 150);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="0.55" stop-color="${c2}"/>
      <stop offset="1" stop-color="${c3}"/>
    </linearGradient>
    <radialGradient id="glow" cx="${gx}%" cy="${gy}%" r="70%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.65"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="flame" cx="50%" cy="60%" r="60%">
      <stop offset="0" stop-color="#fff7d6"/>
      <stop offset="0.5" stop-color="#f4c95a"/>
      <stop offset="1" stop-color="#e08a3c"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  ${dots}
  <g opacity="0.9">
    <path d="M ${cx} ${flameTop - h * 0.06}
             C ${cx + bodyW * 0.28} ${flameTop - h * 0.01}, ${cx + bodyW * 0.22} ${bodyTop}, ${cx} ${bodyTop}
             C ${cx - bodyW * 0.22} ${bodyTop}, ${cx - bodyW * 0.28} ${flameTop - h * 0.01}, ${cx} ${flameTop - h * 0.06} Z"
          fill="url(#flame)"/>
    <rect x="${cx - bodyW / 2}" y="${bodyTop}" width="${bodyW}" height="${bodyH}" rx="${bodyW * 0.14}"
          fill="#ffffff" opacity="0.72"/>
    <rect x="${cx - bodyW / 2}" y="${bodyTop}" width="${bodyW}" height="${bodyH * 0.28}" rx="${bodyW * 0.14}"
          fill="#ffffff" opacity="0.45"/>
  </g>
  <text x="${cx}" y="${h * 0.8}" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(h * 0.075)}"
        fill="#3a2f2a" opacity="0.82" font-style="italic">${esc(label)}</text>
  ${sub ? `<text x="${cx}" y="${h * 0.88}" text-anchor="middle"
        font-family="Georgia, serif" font-size="${Math.round(h * 0.038)}" letter-spacing="3"
        fill="#3a2f2a" opacity="0.5">${esc(sub.toUpperCase())}</text>` : ""}
</svg>`;
}

function write(name, content) {
  writeFileSync(join(OUT, name), content, "utf8");
}

// --- Hero + about + brand assets ---
write("hero.svg", svg({ w: 1600, h: 1000, pal: palettes.hero, label: "Aroma Artistry", sub: "Handmade Candles", seed: 7 }));
write("about.svg", svg({ w: 1000, h: 1200, pal: palettes.about, label: "Poured by hand", sub: "Small batch", seed: 3 }));

// --- Categories ---
const categories = [
  ["floral", "Floral Candles"],
  ["tealight", "Tea Light Candles"],
  ["ocean", "Ocean Candles"],
  ["dessert", "Dessert Candles"],
  ["mithai", "Mithai Candles"],
  ["crochet", "Crochet Products"],
  ["hamper", "Gift Hampers"],
  ["gift", "Return Gifts"],
];
categories.forEach(([key, label], i) => {
  write(`category-${key}.svg`, svg({ w: 900, h: 1100, pal: palettes[key], label, sub: "Aroma Artistry", seed: i + 2 }));
});

// --- Products (image per product name) ---
const products = [
  ["floral", "Rose Garden", "Blush Rose"],
  ["floral", "Jasmine Bloom", "Night Jasmine"],
  ["floral", "Lavender Fields", "Calm Lavender"],
  ["tealight", "Golden Tea Lights", "Set of 12"],
  ["tealight", "Pearl Tea Lights", "Set of 24"],
  ["ocean", "Sea Breeze", "Ocean Mist"],
  ["ocean", "Coastal Wave", "Blue Lagoon"],
  ["dessert", "Vanilla Cupcake", "Sweet Treat"],
  ["dessert", "Chocolate Swirl", "Cocoa Bliss"],
  ["dessert", "Macaron Trio", "Pastel Set"],
  ["mithai", "Ladoo Delight", "Festive Gold"],
  ["mithai", "Kaju Katli", "Silver Leaf"],
  ["crochet", "Crochet Coaster", "Handwoven"],
  ["crochet", "Crochet Bouquet", "Everlasting"],
  ["hamper", "Luxe Gift Hamper", "Signature Box"],
  ["hamper", "Festive Hamper", "Diwali Special"],
  ["gift", "Mini Return Gift", "Party Favor"],
  ["gift", "Thank You Gift", "Bulk Set"],
];
products.forEach(([key, name, sub], i) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  write(`product-${slug}.svg`, svg({ w: 900, h: 1100, pal: palettes[key], label: name, sub, seed: i + 11 }));
});

// --- Instagram gallery (varied heights for masonry) ---
const heights = [1100, 900, 1300, 1000, 1200, 950, 1150, 1050, 900, 1250, 1000, 1100];
heights.forEach((h, i) => {
  const keys = Object.keys(palettes).filter((k) => !["hero", "about", "instagram"].includes(k));
  const pal = palettes[keys[i % keys.length]];
  write(`gram-${i + 1}.svg`, svg({ w: 900, h, pal, label: "@aroma_artistry", sub: "candles", seed: i + 21 }));
});

console.log("Generated placeholder images in public/images");
