export type Block = { type: "p" | "h2" | "h3"; text: string } | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readMins: number;
  author: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "ai-chatbots-for-business-2026",
    title: "How AI Chatbots Turn Website Visitors into Customers",
    excerpt:
      "Modern AI assistants do far more than answer FAQs. Here's how businesses use them to qualify leads, book meetings and support customers around the clock.",
    category: "Artificial Intelligence",
    date: "2026-11-20",
    readMins: 5,
    author: "EXO Team",
    body: [
      { type: "p", text: "Most visitors leave a website within seconds if they can't find what they need. An AI assistant changes that by giving every visitor an instant, accurate answer — at any hour, in any time zone." },
      { type: "h2", text: "Beyond scripted FAQ bots" },
      { type: "p", text: "Older chatbots followed rigid decision trees. Today's assistants are powered by large language models and grounded in your own business content, so they understand natural questions and respond the way a knowledgeable team member would." },
      { type: "h2", text: "Where the value comes from" },
      { type: "ul", items: ["Lead qualification — ask the right questions and route serious prospects to sales.", "Meeting booking — move from interest to a calendar slot in one conversation.", "Support deflection — resolve routine questions so your team can focus on complex ones.", "Insight — every conversation reveals what customers actually want."] },
      { type: "h2", text: "Getting it right" },
      { type: "p", text: "The best results come from a clear knowledge base, guardrails that keep answers accurate, and a smooth hand-off to a human when needed. Measure conversations, conversions and satisfaction from day one." },
      { type: "p", text: "Want to see one in action? The assistant in the corner of this page is built on the same approach." },
    ],
  },
  {
    slug: "choosing-tech-stack-for-startups",
    title: "Choosing the Right Tech Stack for Your Startup",
    excerpt:
      "Speed, scalability and hiring all depend on your stack. A practical guide to making the decision without over-engineering.",
    category: "Web Development",
    date: "2026-11-06",
    readMins: 6,
    author: "EXO Team",
    body: [
      { type: "p", text: "Your first technology choices shape how fast you ship, how much you spend and who you can hire. The goal isn't the trendiest stack — it's the one that lets you learn from customers fastest." },
      { type: "h2", text: "Principles we follow" },
      { type: "ul", items: ["Choose mature, well-documented tools with large communities.", "Prefer managed services over self-hosted infrastructure early on.", "Use one language across frontend and backend where possible.", "Design for change — your product will evolve."] },
      { type: "h2", text: "A proven default" },
      { type: "p", text: "For most web products we recommend Next.js with TypeScript, a managed Postgres database such as Supabase, and deployment on Vercel. It's fast to build with, scales comfortably and is easy to hire for." },
      { type: "h2", text: "When to go further" },
      { type: "p", text: "Heavy data processing, real-time systems or strict compliance needs can justify specialised services. Add them when the need is real, not hypothetical." },
    ],
  },
  {
    slug: "automation-quick-wins",
    title: "5 Business Automation Quick Wins You Can Ship This Month",
    excerpt:
      "You don't need a massive transformation project to save time. These five automations pay for themselves within weeks.",
    category: "Automation",
    date: "2026-10-22",
    readMins: 4,
    author: "EXO Team",
    body: [
      { type: "p", text: "Automation works best when it starts small and targets the most repetitive tasks. Here are five quick wins we implement for clients again and again." },
      { type: "h3", text: "1. Lead capture to CRM" },
      { type: "p", text: "Send every form submission straight to your CRM with the right owner assigned and a follow-up task created." },
      { type: "h3", text: "2. Invoice processing" },
      { type: "p", text: "Use AI to extract invoice data from emails and push it into your accounting software for approval." },
      { type: "h3", text: "3. Employee onboarding" },
      { type: "p", text: "Create accounts, send welcome packs and schedule training automatically when a new hire is added." },
      { type: "h3", text: "4. Weekly reporting" },
      { type: "p", text: "Pull KPIs from every system into one dashboard and email a summary every Monday morning." },
      { type: "h3", text: "5. Customer follow-ups" },
      { type: "p", text: "Trigger personalised follow-up messages after purchases, demos or support tickets." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
