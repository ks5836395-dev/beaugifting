export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  badge?: string;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  emoji: string;
  color: string;
}

export const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export function getWhatsAppLink(productName: string): string {
  const message = encodeURIComponent(
    `Hi! I'm interested in ordering "${productName}" from BeauGifting. Could you share more details? 💝`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export function getGeneralWhatsAppLink(): string {
  const message = encodeURIComponent(
    `Hi! I'd love to explore your handmade gifts at BeauGifting. Can you help me find something special? 🎁`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export const categories: Category[] = [
  {
    name: "Bouquets",
    slug: "bouquets",
    description: "Handcrafted floral arrangements",
    emoji: "💐",
    color: "from-rose-100 to-blush-100",
  },
  {
    name: "Gift Hampers",
    slug: "hampers",
    description: "Curated surprise boxes",
    emoji: "🎁",
    color: "from-cream-100 to-warm-100",
  },
  {
    name: "Scrapbooks",
    slug: "scrapbooks",
    description: "Memory keepsakes",
    emoji: "📖",
    color: "from-warm-100 to-cream-200",
  },
  {
    name: "Crochet Gifts",
    slug: "crochet",
    description: "Handmade with love",
    emoji: "🧶",
    color: "from-blush-50 to-rose-50",
  },
  {
    name: "Custom Gifts",
    slug: "custom",
    description: "Personalized for them",
    emoji: "✨",
    color: "from-sage-50 to-cream-100",
  },
];

export const products: Product[] = [
  {
    id: "romantic-scrapbook",
    name: "Romantic Scrapbook",
    price: 699,
    description:
      "A beautifully handcrafted scrapbook filled with love — perfect for anniversaries and special memories.",
    image: "/products/romantic-scrapbook.png",
    category: "scrapbooks",
    badge: "Bestseller",
  },
  {
    id: "mini-surprise-hamper",
    name: "Mini Surprise Hamper",
    price: 499,
    description:
      "A charming hamper with chocolates, candles, dried flowers, and a handwritten card.",
    image: "/products/mini-surprise-hamper.png",
    category: "hampers",
    badge: "Popular",
  },
  {
    id: "crochet-teddy",
    name: "Crochet Teddy",
    price: 399,
    description:
      "An adorable handmade crochet teddy bear in soft pastel colors — a keepsake gift.",
    image: "/products/crochet-teddy.png",
    category: "crochet",
  },
  {
    id: "luxury-rose-bouquet",
    name: "Luxury Rose Bouquet",
    price: 899,
    description:
      "Premium pink and white roses with baby's breath and eucalyptus, wrapped in kraft paper.",
    image: "/products/luxury-rose-bouquet.png",
    category: "bouquets",
    badge: "Premium",
  },
  {
    id: "birthday-surprise-hamper",
    name: "Birthday Surprise Hamper",
    price: 799,
    description:
      "The ultimate birthday box with cupcakes, confetti, handmade card, and wrapped gifts.",
    image: "/products/birthday-surprise-hamper.png",
    category: "hampers",
  },
  {
    id: "memory-photo-album",
    name: "Memory Photo Album",
    price: 599,
    description:
      "A vintage-style handmade photo album with pressed flowers — preserve your stories.",
    image: "/products/memory-photo-album.png",
    category: "scrapbooks",
  },
  {
    id: "crochet-flower-bouquet",
    name: "Crochet Flower Bouquet",
    price: 749,
    description:
      "Everlasting handmade crochet flowers in pastel hues — roses, tulips, and daisies.",
    image: "/products/crochet-flower-bouquet.png",
    category: "crochet",
    badge: "New",
  },
  {
    id: "anniversary-gift-box",
    name: "Anniversary Gift Box",
    price: 1299,
    description:
      "A premium anniversary box with love letters, chocolates, perfume, and a photo frame.",
    image: "/products/anniversary-gift-box.png",
    category: "hampers",
    badge: "Premium",
  },
  {
    id: "custom-love-letter",
    name: "Custom Love Letter",
    price: 349,
    description:
      "A handwritten calligraphy love letter with a wax seal — timeless and romantic.",
    image: "/products/custom-love-letter.png",
    category: "custom",
  },
  {
    id: "sunflower-bouquet",
    name: "Sunflower Bouquet",
    price: 649,
    description:
      "Bright and cheerful sunflowers wrapped in kraft paper — perfect to brighten any day.",
    image: "/products/sunflower-bouquet.png",
    category: "bouquets",
  },
  {
    id: "explosion-box",
    name: "Explosion Box",
    price: 899,
    description:
      "A multi-layered surprise box that unfolds with photos, messages, and small gifts.",
    image: "/products/explosion-box.png",
    category: "custom",
    badge: "Trending",
  },
  {
    id: "lavender-spa-hamper",
    name: "Lavender Spa Hamper",
    price: 999,
    description:
      "A luxury lavender-themed hamper with candles, bath bombs, soap, and dried lavender.",
    image: "/products/lavender-spa-hamper.png",
    category: "hampers",
  },
];

export const testimonials = [
  {
    name: "Priya S.",
    text: "The scrapbook was beyond beautiful! My boyfriend literally cried. So much detail and love in every page. 💕",
    rating: 5,
    product: "Romantic Scrapbook",
  },
  {
    name: "Ananya R.",
    text: "Ordered a surprise hamper for my best friend's birthday. She was speechless! The packaging was Instagram-worthy.",
    rating: 5,
    product: "Mini Surprise Hamper",
  },
  {
    name: "Rohan M.",
    text: "The crochet teddy was the cutest thing ever! My girlfriend carries it everywhere now. Totally worth it.",
    rating: 5,
    product: "Crochet Teddy",
  },
  {
    name: "Kavya D.",
    text: "I ordered the anniversary gift box and it exceeded all expectations. The attention to detail is incredible!",
    rating: 5,
    product: "Anniversary Gift Box",
  },
  {
    name: "Arjun P.",
    text: "The explosion box made my partner's day so special. Each layer had a surprise — it was magical! ✨",
    rating: 5,
    product: "Explosion Box",
  },
  {
    name: "Sneha K.",
    text: "BeauGifting turned my ideas into reality. The custom love letter with wax seal was absolutely stunning!",
    rating: 5,
    product: "Custom Love Letter",
  },
];
