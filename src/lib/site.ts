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

  // TODO: replace with the registered domain
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://exorinnovation.com",

  emails: {
    // TODO: switch to the real domain mailboxes
    info: "info@exorinnovation.com",
    careers: "careers@exorinnovation.com",
    partnerships: "partnerships@exorinnovation.com",
  },

  // TODO: real WhatsApp number in international format, digits only for the link
  whatsapp: { display: "+92 300 0000000", link: "923000000000" },
  phone: "+92 300 0000000",

  // TODO: office address when available (set to null to hide)
  address: null as string | null,
  hq: "Pakistan",

  markets: ["Pakistan", "UAE", "USA", "UK", "Australia"],
  workingHours: "Mon – Fri, 9:00 AM – 6:00 PM (PKT, UTC+5)",

  social: {
    // TODO: real profile URLs
    linkedin: "https://www.linkedin.com/company/exor-innovation",
    x: "https://x.com/exorinnovation",
    instagram: "https://www.instagram.com/exorinnovation",
    facebook: "https://www.facebook.com/exorinnovation",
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
  { value: 6, suffix: "", label: "Core service lines" },
  { value: 5, suffix: "", label: "Markets served" },
  { value: 24, suffix: "/7", label: "AI assistant support" },
  { value: 24, suffix: "h", label: "Inquiry response target" },
];
