export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: "brain" | "code" | "mobile" | "shield" | "workflow" | "palette";
  intro: string;
  features: { title: string; text: string }[];
  stack: string[];
  outcomes: string[];
  useCases: string[];
};

export const services: Service[] = [
  {
    slug: "ai-machine-learning",
    title: "Artificial Intelligence & Machine Learning",
    short: "Generative AI, intelligent assistants, computer vision and predictive models that turn data into decisions.",
    icon: "brain",
    intro:
      "We design and ship practical AI — from LLM-powered assistants and document intelligence to forecasting models — built around measurable business outcomes, not hype.",
    features: [
      { title: "Generative AI & LLM apps", text: "Custom assistants, RAG search over your documents, content and code copilots." },
      { title: "AI chatbots & agents", text: "Customer support and sales agents that work 24/7 across web, WhatsApp and internal tools." },
      { title: "Computer vision", text: "Detection, OCR, quality inspection and identity verification pipelines." },
      { title: "Predictive analytics", text: "Demand forecasting, churn prediction, scoring and anomaly detection models." },
      { title: "Data engineering", text: "Clean pipelines, warehouses and dashboards that make your data AI-ready." },
      { title: "MLOps", text: "Deployment, monitoring and evaluation so models stay accurate in production." },
    ],
    stack: ["Python", "PyTorch", "TensorFlow", "LangChain", "OpenAI", "Claude", "Hugging Face", "FastAPI"],
    outcomes: ["Faster decisions", "Lower support costs", "Automated document handling", "New AI-powered revenue streams"],
    useCases: ["Customer support automation", "Invoice & ID document extraction", "Sales forecasting", "Smart search"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "High-performance websites, web apps, portals and SaaS platforms built with modern frameworks.",
    icon: "code",
    intro:
      "From corporate websites to multi-tenant SaaS platforms, we build fast, secure and SEO-ready web products engineered to scale with your business.",
    features: [
      { title: "Corporate websites", text: "Premium, animated, SEO-optimised sites that convert visitors into leads." },
      { title: "Web applications", text: "Dashboards, portals and internal tools with clean architecture." },
      { title: "SaaS platforms", text: "Subscriptions, multi-tenancy, roles and billing — production ready." },
      { title: "E-commerce", text: "Custom storefronts and headless commerce with secure payments." },
      { title: "APIs & integrations", text: "REST/GraphQL APIs and integrations with CRMs, ERPs and payment gateways." },
      { title: "Performance & SEO", text: "Core Web Vitals tuning, technical SEO and analytics setup." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "Supabase", "Vercel"],
    outcomes: ["Sub-second page loads", "Higher conversion rates", "Scalable architecture", "Better search rankings"],
    useCases: ["Company websites", "Client portals", "Booking systems", "Marketplaces"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    short: "Native-quality iOS and Android apps with beautiful UX, offline support and secure payments.",
    icon: "mobile",
    intro:
      "We craft cross-platform and native mobile apps that users love — smooth, accessible and backed by robust cloud infrastructure.",
    features: [
      { title: "Cross-platform apps", text: "One codebase for iOS & Android with React Native or Flutter." },
      { title: "Native development", text: "Swift and Kotlin when performance and device features matter most." },
      { title: "In-app payments", text: "Secure card, wallet and subscription payments." },
      { title: "Real-time features", text: "Chat, notifications, live tracking and sync." },
      { title: "Offline-first", text: "Apps that keep working with poor or no connectivity." },
      { title: "Store launch", text: "App Store & Play Store submission, ASO and release management." },
    ],
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Expo", "GraphQL"],
    outcomes: ["Faster time to market", "Higher user retention", "One team for both platforms"],
    useCases: ["Customer apps", "Field-team apps", "Fintech wallets", "Booking & delivery apps"],
  },
  {
    slug: "fintech-security",
    title: "FinTech & Security Solutions",
    short: "Secure payment systems, digital wallets, compliance tooling and application security engineering.",
    icon: "shield",
    intro:
      "We build financial technology with security at the core — payment flows, wallets, KYC and fraud controls engineered to industry best practices.",
    features: [
      { title: "Payment integrations", text: "Gateways, wallets and payout flows for local and international markets." },
      { title: "Digital wallets", text: "Ledgers, transfers and transaction histories with audit trails." },
      { title: "KYC / identity", text: "Document verification, liveness checks and onboarding flows." },
      { title: "Fraud detection", text: "Rule engines and ML models to flag risky transactions." },
      { title: "Security audits", text: "Code review, penetration-test remediation and hardening." },
      { title: "Compliance tooling", text: "Reporting, data protection and access-control systems." },
    ],
    stack: ["Node.js", "Go", "PostgreSQL", "Redis", "AWS", "OAuth 2.0", "OWASP"],
    outcomes: ["Secure transactions", "Reduced fraud", "Faster customer onboarding"],
    useCases: ["Payment apps", "Lending platforms", "Merchant dashboards", "Secure admin portals"],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    short: "Automate repetitive work with workflows, integrations, RPA and AI agents that save hours every week.",
    icon: "workflow",
    intro:
      "We map your processes, remove manual bottlenecks and connect your tools so your team can focus on work that matters.",
    features: [
      { title: "Workflow automation", text: "Approvals, onboarding, invoicing and reporting — automated end to end." },
      { title: "System integrations", text: "Connect CRM, ERP, accounting, email and messaging platforms." },
      { title: "AI agents", text: "Agents that read emails, classify requests and take action." },
      { title: "RPA", text: "Bots that operate legacy systems without APIs." },
      { title: "Custom CRMs & ERPs", text: "Tailored internal systems that match how you actually work." },
      { title: "Reporting dashboards", text: "Live KPIs pulled automatically from every system." },
    ],
    stack: ["n8n", "Zapier", "Make", "Python", "Node.js", "Supabase", "Google Workspace", "Microsoft 365"],
    outcomes: ["Hours saved weekly", "Fewer human errors", "Real-time visibility"],
    useCases: ["Lead routing", "Invoice processing", "HR onboarding", "Inventory sync"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design & Digital Solutions",
    short: "Research-driven product design, design systems and brand experiences that feel premium.",
    icon: "palette",
    intro:
      "Great products start with great experiences. We combine research, interaction design and visual craft to build interfaces people enjoy using.",
    features: [
      { title: "UX research", text: "User interviews, journeys and usability testing." },
      { title: "UI design", text: "Pixel-perfect, accessible interfaces for web and mobile." },
      { title: "Design systems", text: "Reusable components and tokens for consistent products." },
      { title: "Prototyping", text: "Interactive prototypes to validate ideas before building." },
      { title: "Brand identity", text: "Logos, visual language and brand guidelines." },
      { title: "Digital transformation", text: "Strategy to modernise legacy processes and products." },
    ],
    stack: ["Figma", "Framer", "Adobe CC", "Spline", "Lottie", "Storybook"],
    outcomes: ["Higher engagement", "Lower development rework", "Consistent brand experience"],
    useCases: ["Product redesigns", "MVP design", "Design systems", "Brand launches"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
