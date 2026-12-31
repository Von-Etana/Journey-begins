export type ProductCategory = "hoodies" | "crewnecks" | "lounge" | "kids";

export interface GalleryImage {
  label: string;
  src: string;
}

export interface ProductColour {
  name: string;
  hex: string;
  front: string;
  back?: string;
  side?: string;
  gallery: GalleryImage[];
}

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  /** Price in base currency (BRAND.currency) */
  price: number;
  /** 4:5 studio portrait aspect ratio */
  ratio: number;
  sideRatio: number;
  availabilityUrl: string;
  colours: ProductColour[];
  sizes: string[];
  /** Per-size inventory count (0 = sold out, 1-3 = low stock) */
  stockBySize?: Record<string, number>;
  description: string;
  bullets: string[];
  isNew?: boolean;
  isRailDrop?: boolean;
  material?: string;
}

export interface ProductBundle {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  discountPercent: number;
  image: string;
  productIds: string[];
}

export interface CategoryMeta {
  slug: ProductCategory;
  label: string;
  shortLabel: string;
  subtitle: string;
  heroImage: string;
  hoverImage: string;
  accentTint: string;
}

export interface EditorialLook {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  season: string;
  image: string;
  productIds: string[];
}

export interface ThermalReceipt {
  id: string;
  orderNo: string;
  date: string;
  city: string;
  customer: string;
  items: { name: string; price: number }[];
  quote: string;
  rating: number;
}

export interface CareLabelSpec {
  code: string;
  title: string;
  composition: string;
  note: string;
  symbol: string;
}

/**
 * JOURNEY BEGINS — Drop 01 Authentic Studio Collection (15 Multi-Angle Sets)
 */
export const PRODUCTS: Product[] = [
  // 1. HERO FLAGSHIP
  {
    id: "obsidian-hoodie-set",
    title: "OBSIDIAN HEAVYWEIGHT HOODIE SET",
    category: "hoodies",
    price: 185000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/obsidian-hoodie-set",
    isNew: true,
    isRailDrop: true,
    material: "480GSM Brushed Fleece",
    colours: [
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/obsidian-hoodie-front.webp",
        back: "/assets/outfits/obsidian-hoodie-back.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/obsidian-hoodie-front.webp" },
          { label: "BACK PRINT", src: "/assets/outfits/obsidian-hoodie-back.webp" },
          { label: "HOOD UP", src: "/assets/outfits/obsidian-hoodie-hoodup.webp" },
          { label: "STRIDE", src: "/assets/outfits/obsidian-hoodie-stride.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 6, M: 2, L: 3, XL: 0 },
    description:
      "Signature two-piece heavyweight fleece tracksuit in deep obsidian, finished with our embroidered JB crown crest on the chest and leg and bold JOURNEY BEGINS typography across the back.",
    bullets: [
      "480GSM heavyweight brushed cotton fleece",
      "Embroidered JB crown crest at chest & thigh",
      "Bold JOURNEY BEGINS puff-print back graphic",
      "Relaxed boxy hoodie with wide-leg matching joggers",
    ],
  },

  // 2. HERO FLAGSHIP
  {
    id: "cocoa-crewneck-set",
    title: "COCOA CREWNECK SWEAT SET",
    category: "crewnecks",
    price: 165000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/cocoa-crewneck-set",
    isNew: true,
    isRailDrop: true,
    material: "460GSM Loopback Cotton",
    colours: [
      {
        name: "COCOA",
        hex: "#4C2F2B",
        front: "/assets/outfits/cocoa-crewneck-front.webp",
        back: "/assets/outfits/cocoa-crewneck-back.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/cocoa-crewneck-front.webp" },
          { label: "BACK PRINT", src: "/assets/outfits/cocoa-crewneck-back.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 4, M: 2, L: 5, XL: 1 },
    description:
      "Rich espresso-cocoa crewneck and relaxed wide-leg sweatpant pairing. Cut with dropped shoulders, tonal ribbed cuffs, and the statement JOURNEY BEGINS back print.",
    bullets: [
      "460GSM heavyweight loopback cotton jersey",
      "Statement JOURNEY BEGINS back print",
      "Embroidered JB crest on chest & left leg",
      "Clean straight-drape open hem trousers",
    ],
  },

  // 3. HERO FLAGSHIP
  {
    id: "coral-hoodie-set",
    title: "CORAL SHORT-SLEEVE HOODIE SET",
    category: "hoodies",
    price: 155000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/coral-hoodie-set",
    isNew: true,
    isRailDrop: true,
    material: "360GSM French Terry",
    colours: [
      {
        name: "CORAL",
        hex: "#E8746B",
        front: "/assets/outfits/coral-hoodie-front.webp",
        back: "/assets/outfits/coral-hoodie-styled.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/coral-hoodie-front.webp" },
          { label: "STYLED", src: "/assets/outfits/coral-hoodie-styled.webp" },
          { label: "EDITORIAL", src: "/assets/outfits/coral-hoodie-editorial.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 0, M: 3, L: 4, XL: 2 },
    description:
      "Sun-washed coral short-sleeve hooded top paired with fluid drawstring wide-leg lounge pants. Engineered for warm-weather layering with full architectural drape.",
    bullets: [
      "360GSM breathable combed French terry",
      "Boxy short-sleeve hood silhouette with tonal drawcords",
      "High-waist fluid wide-leg trousers",
      "Tonal JB crown crest embroidery",
    ],
  },

  // 4. HERO FLAGSHIP
  {
    id: "powder-blue-zip-set",
    title: "POWDER BLUE ZIP-UP TRACKSUIT",
    category: "hoodies",
    price: 175000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/powder-blue-zip-set",
    isNew: true,
    isRailDrop: true,
    material: "440GSM Brushed Terry",
    colours: [
      {
        name: "POWDER BLUE",
        hex: "#98ACC4",
        front: "/assets/outfits/powder-blue-zip-front.webp",
        back: "/assets/outfits/powder-blue-zip-back.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/powder-blue-zip-front.webp" },
          { label: "BACK", src: "/assets/outfits/powder-blue-zip-back.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Muted sky-blue zip hoodie and sculpted wide-leg sweatpant set crafted in brushed cotton terry with a clean full-zip front and structured ribbed waistband.",
    bullets: [
      "440GSM plush brushed cotton terry",
      "Full-length matte silver zipper front",
      "Sculpted rib-knit waist and cuffs",
      "Embroidered JB crown crest on leg",
    ],
  },

  // 5. HERO FLAGSHIP
  {
    id: "obsidian-zip-set",
    title: "OBSIDIAN CONTRAST-CORD ZIP SET",
    category: "hoodies",
    price: 180000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/obsidian-zip-set",
    isNew: true,
    isRailDrop: true,
    material: "460GSM Heavy Fleece",
    colours: [
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/obsidian-zip-front.webp",
        back: "/assets/outfits/obsidian-zip-back.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/obsidian-zip-front.webp" },
          { label: "BACK", src: "/assets/outfits/obsidian-zip-back.webp" },
          { label: "CLOSE-UP", src: "/assets/outfits/obsidian-zip-closeup.webp" },
          { label: "SIDE", src: "/assets/outfits/obsidian-zip-side.webp" },
          { label: "SEATED", src: "/assets/outfits/obsidian-zip-seated.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    stockBySize: { S: 5, M: 2, L: 0, XL: 3 },
    description:
      "Architectural obsidian zip-up tracksuit distinguished by elongated ivory contrast drawcords, a crisp white full-zip line, and tailored wide-leg proportions.",
    bullets: [
      "460GSM structured cotton fleece",
      "Elongated ivory contrast drawcord & zip accent",
      "Dual-pocket wide-leg trousers with JB crest",
      "Clean double-lined structured hood",
    ],
  },

  // 6. MIDNIGHT NAVY HOODIE SET
  {
    id: "navy-hoodie-set",
    title: "MIDNIGHT NAVY HOODIE SET",
    category: "hoodies",
    price: 185000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/navy-hoodie-set",
    isNew: true,
    material: "480GSM Brushed Fleece",
    colours: [
      {
        name: "MIDNIGHT NAVY",
        hex: "#232B3A",
        front: "/assets/outfits/navy-hoodie-front.webp",
        back: "/assets/outfits/look-navy-duo.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/navy-hoodie-front.webp" },
          { label: "EDITORIAL", src: "/assets/outfits/look-navy-duo.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Deep midnight-navy pullover hoodie and matching straight-leg joggers with double-layered hood architecture and crisp silver-white JB crest embroidery.",
    bullets: [
      "480GSM heavyweight midnight-navy fleece",
      "Oversized double-lined structured hood",
      "High-density silver-white JB crown crest",
      "Deep kangaroo pocket & relaxed leg drape",
    ],
  },

  // 7. OBSIDIAN CREWNECK SWEAT SET
  {
    id: "obsidian-crewneck-set",
    title: "OBSIDIAN CREWNECK SWEAT SET",
    category: "crewnecks",
    price: 165000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/obsidian-crewneck-set",
    isNew: true,
    material: "460GSM Loopback Cotton",
    colours: [
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/obsidian-crewneck-front.webp",
        back: "/assets/outfits/obsidian-crewneck-seated.webp",
        gallery: [
          { label: "EDITORIAL", src: "/assets/outfits/obsidian-crewneck-front.webp" },
          { label: "SEATED", src: "/assets/outfits/obsidian-crewneck-seated.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Minimalist obsidian crewneck sweatshirt and relaxed lounge trousers tailored for effortless monochrome uniform dressing from studio to street.",
    bullets: [
      "460GSM combed loopback cotton",
      "Double-ribbed crewneck collar that holds shape",
      "Embroidered JB crest at left chest & thigh",
      "Relaxed full-length straight hem",
    ],
  },

  // 8. MIDNIGHT NAVY CREWNECK SET
  {
    id: "navy-crewneck-set",
    title: "MIDNIGHT NAVY CREWNECK SET",
    category: "crewnecks",
    price: 165000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/navy-crewneck-set",
    isNew: true,
    material: "460GSM Loopback Cotton",
    colours: [
      {
        name: "MIDNIGHT NAVY",
        hex: "#232B3A",
        front: "/assets/outfits/navy-crewneck-seated.webp",
        back: "/assets/outfits/navy-crewneck-crest.webp",
        gallery: [
          { label: "EDITORIAL", src: "/assets/outfits/navy-crewneck-seated.webp" },
          { label: "CREST DETAIL", src: "/assets/outfits/navy-crewneck-crest.webp" },
          { label: "COLLECTIVE", src: "/assets/outfits/campaign-navy-trio.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Refined midnight-navy crewneck and wide-leg trouser set highlighting our signature fine-stitch JB crown monogram in crisp bone thread.",
    bullets: [
      "460GSM garment-dyed midnight-navy cotton",
      "Precision bone-thread JB crown crest embroidery",
      "Generous dropped-shoulder boxy block",
      "Side-seam pockets & elastic drawstring waist",
    ],
  },

  // 9. IVORY BONE TEE & WIDE-LEG SET
  {
    id: "ivory-bone-set",
    title: "IVORY BONE TEE & WIDE-LEG SET",
    category: "lounge",
    price: 145000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/ivory-bone-set",
    isNew: true,
    material: "320GSM Heavy Jersey",
    colours: [
      {
        name: "IVORY BONE",
        hex: "#EFECE6",
        front: "/assets/outfits/ivory-tee-front.webp",
        back: "/assets/outfits/ivory-tee-editorial.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/ivory-tee-front.webp" },
          { label: "EDITORIAL", src: "/assets/outfits/ivory-tee-editorial.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Gallery-toned ivory bone cropped boxy tee paired with elongated wide-leg trousers accented by a contrast obsidian drawcord.",
    bullets: [
      "320GSM heavyweight combed cotton jersey",
      "Contrast obsidian braided waist drawcord",
      "Subtle tonal JB crest at chest & hip",
      "Clean tailored wide-leg drape",
    ],
  },

  // 10. CORAL RELAXED TEE & LOUNGE SET
  {
    id: "coral-tee-set",
    title: "CORAL RELAXED TEE & LOUNGE SET",
    category: "lounge",
    price: 140000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/coral-tee-set",
    material: "320GSM Heavy Jersey",
    colours: [
      {
        name: "CORAL",
        hex: "#E8746B",
        front: "/assets/outfits/coral-tee-front.webp",
        back: "/assets/outfits/coral-tee-side.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/coral-tee-front.webp" },
          { label: "SIDE PROFILE", src: "/assets/outfits/coral-tee-side.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Vibrant coral oversized crewneck tee paired with matching wide-leg lounge trousers for effortless statement monochrome comfort.",
    bullets: [
      "320GSM soft-washed heavy cotton jersey",
      "Dropped-shoulder relaxed boxy tee",
      "Fluid wide-leg trousers with side pockets",
      "Tonal JB crown crest embroidery",
    ],
  },

  // 11. OBSIDIAN OVERSIZED TEE SET (MEN'S)
  {
    id: "obsidian-mens-tee-set",
    title: "OBSIDIAN OVERSIZED TEE SET",
    category: "lounge",
    price: 145000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/obsidian-mens-tee-set",
    material: "320GSM Heavy Jersey",
    colours: [
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/obsidian-mens-tee-front.webp",
        back: "/assets/outfits/obsidian-mens-tee-seated.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/obsidian-mens-tee-front.webp" },
          { label: "SEATED", src: "/assets/outfits/obsidian-mens-tee-seated.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Heavyweight obsidian short-sleeve tee and relaxed straight-leg pant set cut for all-day movement with crisp white crest detailing.",
    bullets: [
      "320GSM structured cotton jersey",
      "Thick mock-rib neckline",
      "Relaxed straight-leg lounge trousers",
      "Signature JB crown crest on chest & thigh",
    ],
  },

  // 12. OBSIDIAN BOXY TEE & WIDE SET (WOMEN'S)
  {
    id: "obsidian-womens-tee-set",
    title: "OBSIDIAN BOXY TEE & WIDE SET",
    category: "lounge",
    price: 145000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/obsidian-womens-tee-set",
    material: "320GSM Heavy Jersey",
    colours: [
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/obsidian-womens-tee-front.webp",
        back: "/assets/outfits/obsidian-womens-tee-seated.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/obsidian-womens-tee-front.webp" },
          { label: "SEATED", src: "/assets/outfits/obsidian-womens-tee-seated.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Slightly cropped boxy obsidian tee paired with high-rise full-volume wide-leg lounge trousers for a sharp minimalist silhouette.",
    bullets: [
      "320GSM breathable heavyweight cotton",
      "High-rise elasticated waistband",
      "Elongated wide-leg floor drape",
      "Embroidered JB crown crest detailing",
    ],
  },

  // 13. OBSIDIAN V-NECK LOUNGE SET
  {
    id: "obsidian-vneck-set",
    title: "OBSIDIAN V-NECK LOUNGE SET",
    category: "lounge",
    price: 160000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/obsidian-vneck-set",
    isNew: true,
    material: "400GSM French Terry",
    colours: [
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/obsidian-vneck-front.webp",
        back: "/assets/outfits/obsidian-vneck-detail.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/obsidian-vneck-front.webp" },
          { label: "DETAIL", src: "/assets/outfits/obsidian-vneck-detail.webp" },
          { label: "SIDE", src: "/assets/outfits/obsidian-vneck-side.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Sculpted long-sleeve open V-neck pullover paired with tailored drawstring lounge trousers in dense 400GSM obsidian French terry.",
    bullets: [
      "400GSM smooth-face French terry",
      "Open V-neck collar with blouson sleeves",
      "Adjustable elasticated waist & drawcord",
      "Embroidered JB crest on chest & thigh",
    ],
  },

  // 14. MIDNIGHT NAVY LOUNGE SET
  {
    id: "navy-lounge-set",
    title: "MIDNIGHT NAVY LOUNGE SET",
    category: "lounge",
    price: 145000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/navy-lounge-set",
    material: "320GSM Heavy Jersey",
    colours: [
      {
        name: "MIDNIGHT NAVY",
        hex: "#232B3A",
        front: "/assets/outfits/navy-lounge-seated.webp",
        back: "/assets/outfits/campaign-navy-trio.webp",
        gallery: [
          { label: "STUDIO", src: "/assets/outfits/navy-lounge-seated.webp" },
          { label: "COLLECTIVE", src: "/assets/outfits/campaign-navy-trio.webp" },
        ],
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Relaxed midnight-navy tee and wide-leg trouser set designed for effortless tonal studio layering.",
    bullets: [
      "320GSM garment-dyed midnight-navy jersey",
      "Boxy short-sleeve cut",
      "Fluid wide-leg trousers with deep pockets",
      "Crisp white JB crown crest embroidery",
    ],
  },

  // 15. KIDS JOURNEY BEGINS SET (2 COLOURWAYS!)
  {
    id: "kids-journey-set",
    title: "KIDS JOURNEY BEGINS SET",
    category: "kids",
    price: 85000,
    ratio: 0.8,
    sideRatio: 0.8,
    availabilityUrl: "/product/kids-journey-set",
    isNew: true,
    material: "280GSM Soft Combed Cotton",
    colours: [
      {
        name: "MIDNIGHT NAVY",
        hex: "#232B3A",
        front: "/assets/outfits/kids-navy-front.webp",
        back: "/assets/outfits/kids-navy-back.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/kids-navy-front.webp" },
          { label: "BACK PRINT", src: "/assets/outfits/kids-navy-back.webp" },
        ],
      },
      {
        name: "OBSIDIAN",
        hex: "#141414",
        front: "/assets/outfits/kids-obsidian-front.webp",
        back: "/assets/outfits/kids-navy-back.webp",
        gallery: [
          { label: "FRONT", src: "/assets/outfits/kids-obsidian-front.webp" },
        ],
      },
    ],
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
    stockBySize: { "2Y": 4, "4Y": 2, "6Y": 5, "8Y": 1, "10Y": 0 },
    description:
      "Mini-me edition of our signature two-piece tee and jogger set crafted in ultra-soft 280GSM combed cotton with the JB crown crest and JOURNEY BEGINS back print.",
    bullets: [
      "280GSM ultra-soft breathable combed cotton",
      "Tag-free comfort neckline for all-day play",
      "JOURNEY BEGINS back graphic & JB crest",
      "Gentle elasticated waistband and ankle cuffs",
    ],
  },
];

/** The 5 flagship sets featured in the Homepage Editorial Runway Hero */
export const RAIL_PRODUCTS: Product[] = PRODUCTS.filter((p) => p.isRailDrop);

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "hoodies",
    label: "HOODIES & ZIP-UPS",
    shortLabel: "HOODIES",
    subtitle: "480GSM brushed fleece pullovers, contrast-cord zips & short-sleeve hoods",
    heroImage: "/assets/outfits/obsidian-hoodie-front.webp",
    hoverImage: "/assets/outfits/obsidian-hoodie-back.webp",
    accentTint: "#141414",
  },
  {
    slug: "crewnecks",
    label: "CREWNECK SETS",
    shortLabel: "CREWNECKS",
    subtitle: "Heavy loopback sweatshirts & matching wide-leg trousers in cocoa, navy & obsidian",
    heroImage: "/assets/outfits/cocoa-crewneck-front.webp",
    hoverImage: "/assets/outfits/cocoa-crewneck-back.webp",
    accentTint: "#4C2F2B",
  },
  {
    slug: "lounge",
    label: "TEE & LOUNGE SETS",
    shortLabel: "LOUNGE SETS",
    subtitle: "320GSM boxy tees, open V-neck knits & elongated wide-leg silhouettes",
    heroImage: "/assets/outfits/ivory-tee-front.webp",
    hoverImage: "/assets/outfits/ivory-tee-editorial.webp",
    accentTint: "#EFECE6",
  },
  {
    slug: "kids",
    label: "KIDS ARCHIVE",
    shortLabel: "KIDS",
    subtitle: "Soft combed-cotton Journey Begins two-piece sets sized for the next generation",
    heroImage: "/assets/outfits/kids-navy-front.webp",
    hoverImage: "/assets/outfits/kids-navy-back.webp",
    accentTint: "#232B3A",
  },
];

export const LOOKS: EditorialLook[] = [
  {
    id: "look-01",
    number: "01",
    title: "THE DROP 01 COLLECTIVE",
    subtitle:
      "Every signature palette of the debut release—Powder Blue, Midnight Navy, Obsidian, and Sun-Washed Coral—styled together.",
    season: "DROP 01 · LAGOS",
    image: "/assets/outfits/campaign-collective.webp",
    productIds: ["powder-blue-zip-set", "navy-crewneck-set", "coral-hoodie-set"],
  },
  {
    id: "look-02",
    number: "02",
    title: "OBSIDIAN MONOCHROME",
    subtitle:
      "Head-to-toe obsidian fleece pairing the contrast-cord zip tracksuit with our heavyweight loopback crewneck uniform.",
    season: "DROP 01 · STUDIO",
    image: "/assets/outfits/look-obsidian-duo.webp",
    productIds: ["obsidian-crewneck-set", "obsidian-zip-set"],
  },
  {
    id: "look-03",
    number: "03",
    title: "MIDNIGHT NAVY DUO",
    subtitle:
      "Tonal midnight-navy layering built around our 480GSM double-lined pullover hoodie and bone-crest crewneck set.",
    season: "DROP 01 · ARCHIVE",
    image: "/assets/outfits/look-navy-duo.webp",
    productIds: ["navy-hoodie-set", "navy-crewneck-set", "navy-lounge-set"],
  },
  {
    id: "look-04",
    number: "04",
    title: "STUDIO ZIP & LOUNGE",
    subtitle:
      "Relaxed studio proportions combining elongated ivory drawcords, heavyweight jersey, and open wide-leg hems.",
    season: "DROP 01 · ATELIER",
    image: "/assets/outfits/look-zip-duo.webp",
    productIds: ["obsidian-zip-set", "obsidian-vneck-set", "obsidian-mens-tee-set"],
  },
];

export const RECEIPTS: ThermalReceipt[] = [
  {
    id: "rec-01",
    orderNo: "JB-01048",
    date: "14 DEC 2026",
    city: "LAGOS, NG",
    customer: "TOBI A.",
    items: [
      { name: "OBSIDIAN HOODIE SET", price: 185000 },
      { name: "COCOA CREWNECK SET", price: 165000 },
    ],
    quote:
      "The 480GSM fleece weight and JB crown embroidery feel like luxury couture. Zero compromise on drape.",
    rating: 5,
  },
  {
    id: "rec-02",
    orderNo: "JB-01072",
    date: "18 DEC 2026",
    city: "LONDON, UK",
    customer: "AMARA O.",
    items: [
      { name: "POWDER BLUE ZIP SET", price: 175000 },
      { name: "IVORY BONE TEE SET", price: 145000 },
    ],
    quote:
      "Arrived in 3 days to London. Both sets fit right out of the bag—the wide-leg cut is unreal.",
    rating: 5,
  },
  {
    id: "rec-03",
    orderNo: "JB-01091",
    date: "21 DEC 2026",
    city: "NEW YORK, US",
    customer: "DEVON K.",
    items: [
      { name: "MIDNIGHT NAVY HOODIE SET", price: 185000 },
      { name: "KIDS JOURNEY SET", price: 85000 },
    ],
    quote:
      "Grabbed the matching navy set for myself and my son. Easily our favorite matching rotation.",
    rating: 5,
  },
  {
    id: "rec-04",
    orderNo: "JB-01105",
    date: "23 DEC 2026",
    city: "CAPE TOWN, ZA",
    customer: "ZURI M.",
    items: [
      { name: "CORAL SHORT-SLEEVE SET", price: 155000 },
      { name: "OBSIDIAN ZIP SET", price: 180000 },
    ],
    quote:
      "The contrast ivory drawcords on the obsidian zip set and the coral colourway are both 10/10.",
    rating: 5,
  },
];

export const CARE_LABELS: CareLabelSpec[] = [
  {
    code: "SPEC 01 / FABRIC",
    title: "HEAVYWEIGHT COTTON FLEECE",
    composition: "320–480 GSM BRUSHED FLEECE & FRENCH TERRY",
    note: "Every set is milled from dense combed cotton chosen for clean drape, lasting structure, and plush interior warmth.",
    symbol: "480G",
  },
  {
    code: "SPEC 02 / CREST",
    title: "HIGH-DENSITY EMBROIDERY",
    composition: "SIGNATURE JB CROWN CREST & BACK PRINT",
    note: "Each piece features precision-stitched JB crown crest embroidery paired with durable matte JOURNEY BEGINS typography.",
    symbol: "JB",
  },
  {
    code: "SPEC 03 / CARE",
    title: "BUILT TO LAST",
    composition: "COLD GENTLE WASH 30°C · AIR DRY FLAT",
    note: "Wash inside-out with similar colours to preserve the brushed fleece interior, embroidery luster, and back print.",
    symbol: "30°C",
  },
  {
    code: "SPEC 04 / DISPATCH",
    title: "WORLDWIDE EXPRESS",
    composition: "LAGOS SAME-DAY · DHL EXPRESS GLOBAL (2–4 DAYS)",
    note: "Packed in custom garment bags with archival tissue and a printed thermal dispatch slip for every order.",
    symbol: "DHL",
  },
];

export function getSizeStock(product: Product, size: string): number {
  if (!product.stockBySize) return 8;
  return product.stockBySize[size] ?? 6;
}

export const BUNDLES: ProductBundle[] = [
  {
    id: "family-navy-pack",
    badge: "FAMILY PACK · SAVE 12%",
    title: "PARENT & KIDS NAVY PACK",
    subtitle:
      "Matching Midnight Navy Heavyweight Hoodie Set + Kids Journey Begins Set for the next generation.",
    discountPercent: 12,
    image: "/assets/outfits/campaign-navy-trio.webp",
    productIds: ["navy-hoodie-set", "kids-journey-set"],
  },
  {
    id: "obsidian-duo-pack",
    badge: "DUO PACK · SAVE 10%",
    title: "OBSIDIAN MONOCHROME DUO",
    subtitle:
      "Pair the Obsidian Crewneck Sweat Set with our Contrast-Cord Zip Set for full monochrome rotation.",
    discountPercent: 10,
    image: "/assets/outfits/look-obsidian-duo.webp",
    productIds: ["obsidian-crewneck-set", "obsidian-zip-set"],
  },
  {
    id: "navy-studio-duo",
    badge: "DUO PACK · SAVE 10%",
    title: "MIDNIGHT NAVY STUDIO DUO",
    subtitle:
      "Two heavyweight navy icons—the 480GSM Pullover Hoodie Set and the Bone-Crest Crewneck Set.",
    discountPercent: 10,
    image: "/assets/outfits/look-navy-duo.webp",
    productIds: ["navy-hoodie-set", "navy-crewneck-set"],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(cat: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === cat);
}

export function titleCase(str: string): string {
  return str.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

/** Choose crisp #111 or #fff text for any hex background colour. */
export function inkFor(hex: string): "#111111" | "#FFFFFF" {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(full.substring(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35 ? "#111111" : "#FFFFFF";
}
