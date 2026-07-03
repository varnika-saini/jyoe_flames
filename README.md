# 🕯️ Aroma Artistry — Candle Store Website

A premium, fully responsive website for **Aroma Artistry Candles** built with
Next.js 15+ (App Router), TypeScript, Tailwind CSS, Framer Motion & next/image.

Pages: **Home** · **Products** · **Contact Us**

---

## ▶️ How to see the website

Open a terminal in this folder and run:

```bash
npm run dev
```

Then open the link it prints (usually **http://localhost:3000**) in your browser.

> ⚠️ **Important:** Do **not** run `npm run build` while `npm run dev` is
> running — it can make the page appear blank. Stop the dev server first.

---

## ✏️ How to customize it (no coding needed)

### 1. Your WhatsApp number, Instagram, email & address
Open **`src/lib/site.ts`** and change the values at the top. Everything on the
site (all WhatsApp buttons, the footer, the contact page) updates automatically.

- `whatsappNumber` — your number in international format, digits only.
  Example for India: `919876543210` (91 + your 10-digit number).
- `instagram`, `email`, `phoneDisplay`, `address` — self-explanatory.
- `mapEmbedUrl` — paste a Google Maps embed link to show a live map on the
  Contact page (Google Maps → *Share* → *Embed a map* → copy the `src` link).

### 2. Your products
Open **`src/lib/data.ts`**. Each product looks like this — copy one, change the
words, and save:

```ts
{
  slug: "rose-garden",          // short unique id (lowercase, dashes)
  name: "Rose Garden",
  category: "floral",           // must match a category slug
  price: "₹549",
  description: "Soft blush rose petals in creamy soy wax.",
  image: "/images/product-rose-garden.svg",
}
```

### 3. Your real photos (from Instagram)
Right now the site uses **elegant placeholder images** so nothing ever looks
broken. To use your own photos:

1. Put your image files inside the **`public/images`** folder.
2. In `src/lib/data.ts`, point each product's `image` to your file, e.g.
   `image: "/images/my-rose-candle.jpg"`.
3. For the Instagram gallery on the home page, replace the files named
   `gram-1.svg … gram-12.svg` (or update the list in `data.ts`).

Photos look best as **JPG or PNG**, roughly square for products.

---

## 📁 Where things live

| Folder | What's inside |
|--------|---------------|
| `src/app` | The three pages (Home, Products, Contact) |
| `src/components` | Reusable pieces (Navbar, Hero, Footer, cards…) |
| `src/lib/site.ts` | **Your business details** (edit this!) |
| `src/lib/data.ts` | **Your products & categories** (edit this!) |
| `public/images` | All images |

---

## 🚀 Putting it online (later)

The easiest free option is **Vercel** (made by the Next.js team):
push this folder to GitHub, then import it at [vercel.com](https://vercel.com).
It builds and hosts automatically.

Built with 💛 for Aroma Artistry.
