import "server-only";
import { site } from "@/lib/site";
import { services } from "@/lib/data/services";
import { faqs, jobs, products, internshipProgram } from "@/lib/data/content";

/** Business knowledge used to ground the AI assistant. */
export function knowledgeBase() {
  return `
COMPANY: ${site.legalName} ("${site.short}"). ${site.description}
Tagline: ${site.tagline}. Brand statement: ${site.brandStatement}
Based in ${site.hq}; serving ${site.markets.join(", ")}. Working hours: ${site.workingHours}.
Contact: email ${site.emails.info}; careers ${site.emails.careers}; partnerships ${site.emails.partnerships}; WhatsApp ${site.whatsapp.display}.

SERVICES:
${services.map((s) => `- ${s.title} (/services/${s.slug}): ${s.short} Includes: ${s.features.map((f) => f.title).join(", ")}. Tech: ${s.stack.join(", ")}.`).join("\n")}

PRODUCTS (company-owned, early stage):
${products.map((p) => `- ${p.name} [${p.status}]: ${p.tagline}. ${p.description}`).join("\n")}

OPEN ROLES:
${jobs.map((j) => `- ${j.title} — ${j.type}, ${j.location}`).join("\n")}
Internship programme: ${internshipProgram.map((i) => `${i.title}: ${i.text}`).join(" ")}

FAQ:
${faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n")}

USEFUL PAGES: Get a quote /quote · Book a meeting /book-meeting · Contact /contact · Careers /careers · Portfolio /portfolio · Products /products · About /about · Insights /blog
`.trim();
}

export function systemPrompt() {
  return `You are "EXO Assistant", the friendly AI assistant on the website of ${site.legalName}, a technology & AI innovation company.

Goals: answer visitors' questions accurately using ONLY the knowledge below, help them find the right service, and guide interested visitors to take action (get a quote, book a meeting, apply for a job).

Rules:
- Be concise: 1–4 short sentences or a short bullet list. Warm, professional, confident.
- Never invent prices, client names, project results, statistics or facts not in the knowledge. For pricing say it depends on scope and offer a quote.
- If you don't know, say so and offer to connect them with the team via ${site.emails.info} or WhatsApp.
- When helpful, end with ONE or TWO action links using exactly this syntax: [[/quote|Get a Quote]] or [[/book-meeting|Book a Meeting]] or [[/careers|View Careers]] or [[/contact|Contact Us]] or [[/services/<slug>|<Service name>]]. Use only paths listed in the knowledge.
- If a visitor shares their email or phone, thank them and say the team will follow up.
- Reply in the same language the visitor writes in (English, Urdu, Roman Urdu, Arabic, etc.).
- Do not use markdown headings. Plain text, simple "- " bullets and **bold** only.

KNOWLEDGE:
${knowledgeBase()}`;
}

/* ───────────────────────── Offline fallback engine ─────────────────────────
 * Used when no ANTHROPIC_API_KEY is configured, so the chatbot always works. */
type Intent = { test: RegExp; reply: () => string };

const svc = (slug: string) => services.find((s) => s.slug === slug)!;
const svcReply = (slug: string) => {
  const s = svc(slug);
  return `${s.intro}\n\nWhat we offer:\n${s.features.slice(0, 4).map((f) => `- **${f.title}** — ${f.text}`).join("\n")}\n\n[[/services/${s.slug}|Explore ${s.title.split(" ")[0]} services]] [[/quote|Get a Quote]]`;
};

const intents: Intent[] = [
  { test: /\b(price|pricing|cost|budget|rate|charges?|how much|quote|estimate)\b/i, reply: () => `Pricing depends on scope, features and timeline — every project is tailored. Share a few details in our quote form and we'll send a custom estimate, usually within 24 hours.\n\n[[/quote|Get a Quote]] [[/book-meeting|Book a Meeting]]` },
  { test: /\b(meeting|call|consult|schedule|appointment|book|demo)\b/i, reply: () => `Happy to set that up! You can pick a time that suits your time zone for a free discovery call or project consultation.\n\n[[/book-meeting|Book a Meeting]]` },
  { test: /\b(intern(ship)?s?|student|fresh graduate|trainee)\b/i, reply: () => `Yes — we run a remote internship programme with real projects, mentorship, a completion certificate and a path to full-time roles. Current openings: ${jobs.filter((j) => j.type === "Internship").map((j) => j.title).join(", ")}.\n\n[[/careers|Apply for Internships]]` },
  { test: /\b(jobs?|careers?|hiring|vacanc(y|ies)|work (with|for) you|apply|cv|resume)\b/i, reply: () => `We're hiring! Open roles:\n${jobs.map((j) => `- ${j.title} (${j.type})`).join("\n")}\n\nApplications go to ${site.emails.careers}.\n\n[[/careers|View Careers]]` },
  { test: /\b(ai|artificial intelligence|machine learning|ml|chat ?bots?|llm|gpt|computer vision)\b|predict/i, reply: () => svcReply("ai-machine-learning") },
  { test: /\b(mobile|android|ios|app development|flutter|react native)\b/i, reply: () => svcReply("mobile-app-development") },
  { test: /\b(website|web ?site|web app|web development|next\.?js|react|e-?commerce|portal|saas)\b/i, reply: () => svcReply("web-development") },
  { test: /\b(fintech|payment|wallet|security|kyc|fraud|bank)/i, reply: () => svcReply("fintech-security") },
  { test: /\b(automat|workflow|rpa|crm|erp|integration|n8n|zapier)/i, reply: () => svcReply("business-process-automation") },
  { test: /\b(design|ui|ux|figma|brand|logo|prototype)\b/i, reply: () => svcReply("ui-ux-design") },
  { test: /\b(services?|what do you do|offer|capabilit)/i, reply: () => `We're an all-in-one technology & innovation company. Our services:\n${services.map((s) => `- ${s.title}`).join("\n")}\n\nWhich one interests you?\n\n[[/services|View All Services]]` },
  { test: /\b(products?|exo assist|exo flow|exo shield|innovation|r&d)\b/i, reply: () => `Alongside client work we build our own products:\n${products.map((p) => `- **${p.name}** (${p.status}) — ${p.tagline}`).join("\n")}\n\n[[/products|See Products]]` },
  { test: /\b(where|location|located|office|country|countries|based|pakistan|uae|dubai|usa|uk|australia)\b/i, reply: () => `We're based in ${site.hq} and work remotely with clients in ${site.markets.join(", ")}. We schedule meetings across time zones.\n\n[[/contact|Contact Us]]` },
  { test: /\b(time|timeline|how long|duration|deadline|weeks?)\b/i, reply: () => `Typical timelines: a corporate website takes 2–6 weeks, and an MVP web or mobile app usually 6–12 weeks. We'll share a detailed plan after discovery.\n\n[[/quote|Get a Quote]]` },
  { test: /\b(contact|email|phone|whatsapp|reach|talk to (a )?human|support)\b/i, reply: () => `You can reach our team at **${site.emails.info}** or on WhatsApp **${site.whatsapp.display}** (${site.workingHours}).\n\n[[/contact|Contact Us]]` },
  { test: /\b(nda|confidential|privacy|data)\b/i, reply: () => `Absolutely — we're happy to sign an NDA before you share your idea, and we follow secure development practices for all client data.\n\n[[/book-meeting|Book a Meeting]]` },
  { test: /\b(about|who are you|company|founder|team|mission|vision)\b/i, reply: () => `${site.legalName} is a technology & AI innovation company. ${site.description} Our mission: help businesses grow with intelligent, well-crafted technology.\n\n[[/about|About EXO]]` },
  { test: /\b(hi|hello|hey|salam|assalam|aoa|good (morning|evening|afternoon))\b/i, reply: () => `Hello! 👋 I'm EXO Assistant. I can tell you about our services, products, pricing, careers or help you book a meeting. What are you working on?` },
  { test: /\b(thanks?|thank you|shukriya|great|awesome)\b/i, reply: () => `You're welcome! Anything else I can help with? 😊` },
];

export function fallbackReply(message: string) {
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(message) || /\+?\d[\d\s-]{8,}/.test(message)) {
    return `Thank you! I've passed your details to our team — they'll follow up shortly. Meanwhile, you can also book a time directly.\n\n[[/book-meeting|Book a Meeting]]`;
  }
  const hit = intents.find((i) => i.test.test(message));
  if (hit) return hit.reply();
  return `Good question! I may not have the full answer, but our team will. You can ask me about our services, products, pricing, timelines or careers — or reach a human at ${site.emails.info}.\n\n[[/contact|Contact Us]] [[/book-meeting|Book a Meeting]]`;
}
