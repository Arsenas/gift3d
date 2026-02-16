import type { FAQ, GalleryItem, NavItem, Product, Step } from "../types/site";

export const BRAND = {
  name: "GIFT3D",
  tagline: "Your photo. Turned into light.",
  instagram: "https://www.instagram.com/gift3dlt/",
  whatsapp: "https://wa.me/37065141286", // pakeisk jei reikia
};

export const NAV: NavItem[] = [
  { label: "Examples", href: "#examples" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const PRODUCTS: Product[] = [
  {
    name: "Backlit Photo Frame",
    desc: "Classic frame + LED backlight. Crisp detail.",
    price: "From €39",
    badge: "Best seller",
  },
  { name: "Night Light", desc: "Soft glow for bedside / kids room.", price: "From €29" },
  { name: "Multi-photo Lightbox", desc: "2–5 photos in one piece. Strong “wow” reveal.", price: "From €59" },
];

export const STEPS: Step[] = [
  { title: "Send a photo", desc: "Upload or message us on Instagram/WhatsApp." },
  { title: "Choose format", desc: "Frame / night light / size. We confirm details." },
  { title: "We print + ship", desc: "Hand-checked, packed gift-ready, shipped fast." },
];

export const GALLERY: GalleryItem[] = [
  { src: "/gallery/01.jpg", alt: "Backlit lithophane frame — lights on" },
  { src: "/gallery/02.jpg", alt: "Backlit lithophane frame — lights off" },
  { src: "/gallery/03.jpg", alt: "Pet lithophane backlit frame" },
  { src: "/gallery/04.jpg", alt: "Couple lithophane backlit frame" },
  { src: "/gallery/05.jpg", alt: "Lithophane night light" },
  { src: "/gallery/06.jpg", alt: "3D print detail close-up" },
];

export const FAQS: FAQ[] = [
  {
    q: "What photo works best?",
    a: "High-contrast, sharp faces, minimal blur. If it’s tricky, we’ll tell you before printing.",
  },
  { q: "How long does it take?", a: "Usually 1–3 business days to produce + shipping time." },
  { q: "Can I preview before printing?", a: "Yes — we can send a quick preview/confirmation." },
  { q: "Do you ship in Lithuania / EU?", a: "Yes. Tell us the country and we’ll confirm shipping." },
  { q: "Is it safe to leave the light on?", a: "LED backlights are low heat and fine for continuous use." },
  {
    q: "Returns?",
    a: "Custom-made items depend on the situation. If something’s wrong (damage/defect), we’ll fix it.",
  },
];

export const REVIEWS: string[] = [
  "Didn’t expect it to look this sharp. The detail is insane.",
  "Perfect gift. The reveal when you turn on the light hits hard.",
  "Looks premium and clean — not cheesy. Exactly what I wanted.",
];
