import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/lib/site";
import { services } from "@/lib/data/services";
import { Navbar, TopBar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { ExitIntent } from "@/components/sections/ExitIntent";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});
const grotesk = localFont({
  src: [
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2", weight: "700" },
    { path: "../../node_modules/@fontsource/poppins/files/poppins-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} (EXO) — AI, Software & Digital Innovation`,
    template: `%s | ${site.name}`,
  },
  description: `${site.description} AI & machine learning, web and mobile development, FinTech, automation and UI/UX for clients in Pakistan, UAE, USA, UK and Australia.`,
  keywords: [
    "Exor-Innovation", "EXO", "AI company Pakistan", "software house", "web development", "mobile app development",
    "machine learning", "AI chatbot", "business automation", "FinTech", "UI/UX design", "Next.js agency",
  ],
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: [site.name, site.short],
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.emails.info,
  slogan: site.tagline,
  areaServed: site.markets,
  sameAs: Object.values(site.social).filter(Boolean),
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: site.emails.info, telephone: site.phone, availableLanguage: ["English", "Urdu"] },
    { "@type": "ContactPoint", contactType: "careers", email: site.emails.careers },
  ],
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-cyan-electric focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <ScrollProgress />
        <TopBar />
        <Navbar />
        <main id="main" className="relative">{children}</main>
        <Footer />
        <FloatingActions />
        <ChatWidget />
        <ExitIntent />
        <Analytics />
      </body>
    </html>
  );
}
