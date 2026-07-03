export type Category = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string; // category slug
  price: string;
  description: string;
  image: string;
  tags?: string[];
};

export const categories: Category[] = [
  {
    slug: "floral",
    name: "Floral Candles",
    blurb: "Roses, daisies & blooms hand-sculpted in soy wax.",
    image: "/images/img11.jpeg",
  },
  {
    slug: "tealight",
    name: "Tea Light Candles",
    blurb: "Petite floating lights to set any mood.",
    image: "/images/img7.jpeg",
  },
  {
    slug: "ocean",
    name: "Ocean Candles",
    blurb: "Fresh, breezy coastal scents in serene blues.",
    image: "/images/img9.jpeg",
  },
  {
    slug: "dessert",
    name: "Dessert Candles",
    blurb: "Sundaes, cotton candy & treats good enough to gift.",
    image: "/images/img4.jpeg",
  },
  {
    slug: "mithai",
    name: "Mithai Candles",
    blurb: "Festive Indian sweets reimagined as candles.",
    image: "/images/img3.jpeg",
  },
];

// One product per real photo added in /public/images (img1–img11).
export const products: Product[] = [
  {
    slug: "rose-blossom-buckets",
    name: "Rose Blossom Buckets",
    category: "floral",
    price: "₹549",
    description:
      "Hand-piped rose candles nestled in pretty pastel mini buckets — our most-loved gift.",
    image: "/images/img11.jpeg",
    tags: ["Bestseller"],
  },
  {
    slug: "pink-daisy-bucket",
    name: "Pink Daisy Bucket",
    category: "floral",
    price: "₹499",
    description:
      "A soft blush soy candle topped with a hand-crafted daisy, set in a lilac bucket.",
    image: "/images/img2.jpeg",
  },
  {
    slug: "daisy-bloom-trio",
    name: "Daisy Bloom Trio",
    category: "floral",
    price: "₹1,299",
    description:
      "A set of three daisy candles in blush pink, lilac and sunny yellow.",
    image: "/images/img8.jpeg",
    tags: ["Set of 3"],
  },
  {
    slug: "daisy-wood-bowl",
    name: "Daisy Wood Bowl",
    category: "floral",
    price: "₹799",
    description:
      "Delicate daisies afloat blush wax, poured into a rustic wooden bowl.",
    image: "/images/img6.jpeg",
  },
  {
    slug: "motichoor-ladoo",
    name: "Motichoor Ladoo",
    category: "mithai",
    price: "₹249",
    description:
      "An irresistibly realistic ladoo candle finished with edible-look silver leaf.",
    image: "/images/img3.jpeg",
    tags: ["Festive"],
  },
  {
    slug: "ocean-breeze",
    name: "Ocean Breeze",
    category: "ocean",
    price: "₹599",
    description:
      "Our signature Ocean Breeze soy candle with a real shell and a fresh aquatic scent.",
    image: "/images/img9.jpeg",
    tags: ["Bestseller"],
  },
  {
    slug: "lotus-pond-set",
    name: "Lotus Pond Set",
    category: "ocean",
    price: "₹899",
    description:
      "Lotus blooms and little boats floating on shimmering blue water candles.",
    image: "/images/img10.jpeg",
    tags: ["Set"],
  },
  {
    slug: "lotus-floating-tea-lights",
    name: "Lotus Floating Tea Lights",
    category: "tealight",
    price: "₹399",
    description:
      "Delicate blue lotus tea lights that float — perfect for festive décor & pooja thalis.",
    image: "/images/img7.jpeg",
    tags: ["Floating"],
  },
  {
    slug: "cotton-candy",
    name: "Cotton Candy",
    category: "dessert",
    price: "₹449",
    description:
      "A sweet cotton-candy scented soy candle topped with pastel sugar hearts.",
    image: "/images/img5.jpeg",
  },
  {
    slug: "berry-sundae",
    name: "Berry Sundae",
    category: "dessert",
    price: "₹549",
    description:
      "A dreamy sundae candle with whipped 'cream', chocolate drizzle and berries.",
    image: "/images/img4.jpeg",
    tags: ["Yummy"],
  },
  {
    slug: "chocolate-treat-trio",
    name: "Chocolate Treat Trio",
    category: "dessert",
    price: "₹1,199",
    description:
      "Chocolate mousse, iced-coffee and a seashell candle — the ultimate treat trio.",
    image: "/images/img1.jpeg",
    tags: ["Set"],
  },
];

// Only categories that currently have at least one product (shown in nav & filters).
export const activeCategories = categories.filter((c) =>
  products.some((p) => p.category === c.slug)
);

export const galleryImages = [
  { src: "/images/img6.jpeg", alt: "Daisy candles in a wooden bowl" },
  { src: "/images/img11.jpeg", alt: "Rose candles in pastel buckets" },
  { src: "/images/img1.jpeg", alt: "Chocolate dessert candle spread" },
  { src: "/images/img8.jpeg", alt: "Daisy bloom candle trio" },
  { src: "/images/img7.jpeg", alt: "Blue lotus floating tea lights" },
  { src: "/images/img4.jpeg", alt: "Berry sundae dessert candle" },
  { src: "/images/img9.jpeg", alt: "Ocean Breeze soy candle" },
  { src: "/images/img2.jpeg", alt: "Pink daisy candle in a lilac bucket" },
  { src: "/images/img10.jpeg", alt: "Lotus and boat water candles" },
  { src: "/images/img3.jpeg", alt: "Motichoor ladoo candle" },
  { src: "/images/img5.jpeg", alt: "Cotton candy soy candle" },
];

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    location: "Delhi",
    quote:
      "The Rose Blossom Buckets are divine — my whole living room smells like a spa. The packaging felt so premium, I almost didn't want to open it!",
    rating: 5,
  },
  {
    name: "Ananya Verma",
    location: "Mumbai",
    quote:
      "Ordered a set for Diwali gifting. Every single person asked me where I got them. Absolutely gorgeous and long-lasting.",
    rating: 5,
  },
  {
    name: "Ritika Malhotra",
    location: "Bengaluru",
    quote:
      "The motichoor ladoo candle is unbelievably realistic and the daisy candles are the sweetest touch. Aroma Artistry is now my go-to gift shop.",
    rating: 5,
  },
  {
    name: "Sneha Kapoor",
    location: "Pune",
    quote:
      "Beautiful candles and the WhatsApp ordering was so quick and easy. Handmade quality you can genuinely feel.",
    rating: 5,
  },
];

export const whyChooseUs = [
  {
    icon: "Leaf",
    title: "100% Natural Soy Wax",
    text: "Clean-burning, eco-friendly wax with cotton wicks — safe for your home & family.",
  },
  {
    icon: "Sparkles",
    title: "Handcrafted in Small Batches",
    text: "Every candle is poured, cured and finished by hand with meticulous care.",
  },
  {
    icon: "Gift",
    title: "Beautiful Gift-Ready Packaging",
    text: "Each order arrives in premium, thoughtfully designed packaging worthy of gifting.",
  },
  {
    icon: "Heart",
    title: "Made with Love",
    text: "A woman-led small business pouring passion into every single creation.",
  },
];
