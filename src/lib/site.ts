/**
 * ─────────────────────────────────────────────────────────────
 *  EXO SITE CONFIG — edit this one file to update company details
 *  everywhere on the website (header, footer, contact, SEO, chatbot).
 *  Items marked TODO are placeholders waiting for real values.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Exor-Innovation",
  legalName: "Exor-Innovation (Private) Limited",
  short: "EXO",
  tagline: "Building Tomorrow. Today.",
  description:
    "Empowering businesses through intelligent technology, innovative products and digital transformation.",
  brandStatement: "EXO — Building Intelligent Solutions, Creating Future Possibilities.",

  // Live domain (exorinnovation.com, connected via Vercel)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://exorinnovation.com",

  emails: {
    // TODO: switch to the real domain mailboxes
    info: "info@exorinnovation.com",
    careers: "careers@exorinnovation.com",
    partnerships: "partnerships@exorinnovation.com",
  },

  // WhatsApp: display text + digits-only international number for wa.me links
  whatsapp: { display: "+92 341 5781817", link: "923415781817" },
  phone: "+92 341 5781817",

  // TODO: office address when available (set to null to hide)
  address: null as string | null,
  hq: "Pakistan",

  markets: ["Pakistan", "UAE", "USA", "UK", "Australia"],
  workingHours: "Mon – Fri, 9:00 AM – 6:00 PM (PKT, UTC+5)",

  social: {
    instagram: "https://www.instagram.com/exorinnovation",
    facebook: "https://www.facebook.com/profile.php?id=61597208421746",
    tiktok: "https://www.tiktok.com/@exorinnovation",
    // TODO: add the LinkedIn company page when it's ready
    linkedin: "",
  },

  // Optional: paste a Calendly / Cal.com link to embed it on /book-meeting
  schedulingUrl: process.env.NEXT_PUBLIC_SCHEDULING_URL ?? "",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Products", href: "/products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Honest, capability-based stats. Replace with real numbers as the company grows. */
export const stats = [
  { value: 7, suffix: "", label: "Core service lines" },
  { value: 5, suffix: "", label: "Markets served" },
  { value: 24, suffix: "/7", label: "AI assistant support" },
  { value: 24, suffix: "h", label: "Inquiry response target" },
];
