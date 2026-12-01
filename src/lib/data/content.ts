/**
 * Website content. Items flagged `sample: true` are placeholders that show a small
 * "Sample" tag on the site — replace them with verified, client-approved content
 * before launch (per the requirements: only verified projects may be published).
 */

/* ───────────────────────── Products ───────────────────────── */
export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "Live" | "Beta" | "In development" | "R&D";
  image: string;
  features: string[];
  audience: { title: string; text: string }[];
  accent: string;
  sample?: boolean;
};

export const products: Product[] = [
  {
    slug: "exo-assist",
    name: "EXO Assist",
    tagline: "AI customer assistant for websites & WhatsApp",
    description:
      "A plug-and-play AI assistant trained on your business knowledge. Answers questions, captures leads and books meetings around the clock — the same technology powering the assistant on this website.",
    status: "Beta",
    image: "/products/assist.jpg",
    features: ["Trained on your documents", "Lead capture & CRM sync", "Web + WhatsApp channels", "Analytics dashboard"],
    audience: [
      { title: "For Businesses", text: "Answer customer questions instantly and never miss a lead." },
      { title: "For Support Teams", text: "Hand routine questions to AI and focus on complex cases." },
      { title: "For Sales", text: "Qualify visitors and book meetings automatically." },
      { title: "For Customers", text: "Get accurate answers 24/7 in seconds." },
    ],
    accent: "#e5242f",
    sample: true,
  },
  {
    slug: "exo-flow",
    name: "EXO Flow",
    tagline: "n8n & AI workflow automation for growing teams",
    description:
      "Ready-made automation packs built on n8n with AI steps — connect WhatsApp, email, forms and your CRM so leads, invoices and reports move on their own.",
    status: "In development",
    image: "/products/flow.jpg",
    features: ["Visual n8n workflows", "AI classification steps", "WhatsApp & email automation", "CRM & API integrations"],
    audience: [
      { title: "For Operations", text: "Automate repetitive approvals and hand-offs." },
      { title: "For Sales", text: "Route and follow up every lead instantly." },
      { title: "For Finance", text: "Process invoices and reconciliations automatically." },
      { title: "For Managers", text: "Get daily summaries without chasing reports." },
    ],
    accent: "#ff3b47",
    sample: true,
  },
  {
    slug: "exo-insight",
    name: "EXO Insight",
    tagline: "Live BI dashboards & predictive analytics",
    description:
      "Power BI and custom dashboards that pull data from every system into one live view — with forecasting that shows where your business is heading.",
    status: "Beta",
    image: "/products/insight.jpg",
    features: ["Power BI dashboards", "Auto-refreshing KPIs", "Sales & demand forecasting", "Data pipelines included"],
    audience: [
      { title: "For Owners", text: "See the whole business on one screen." },
      { title: "For Managers", text: "Track team KPIs in real time." },
      { title: "For Finance", text: "Accurate revenue and cash-flow forecasts." },
      { title: "For Marketing", text: "Know exactly which campaigns perform." },
    ],
    accent: "#ff6b74",
    sample: true,
  },
  {
    slug: "exo-commerce",
    name: "EXO Commerce",
    tagline: "AI-powered online store platform",
    description:
      "A fast, beautiful e-commerce platform with secure payments, inventory management and AI product search that helps shoppers find what they want.",
    status: "In development",
    image: "/products/commerce.jpg",
    features: ["AI product search", "Secure payments", "Inventory & orders", "Mobile-first storefront"],
    audience: [
      { title: "For Retailers", text: "Launch a premium online store quickly." },
      { title: "For Shoppers", text: "Find products in seconds with AI search." },
      { title: "For Operations", text: "Manage stock and orders in one place." },
      { title: "For Growth", text: "Built-in SEO and analytics from day one." },
    ],
    accent: "#e5242f",
    sample: true,
  },
];

/* ───────────────────────── Projects / Portfolio ───────────────────────── */
export type Project = {
  slug: string;
  title: string;
  category: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  stack: string[];
  accent: string;
  sample?: boolean;
};

export const projects: Project[] = [
  {
    slug: "smart-property-suite",
    title: "Smart Property Management Suite",
    category: "Mobile Apps",
    industry: "Real Estate",
    summary: "Tenant, landlord and vendor apps with online rent payments and maintenance tracking.",
    challenge:
      "Property managers relied on phone calls and spreadsheets to track rent, maintenance requests and vendor work orders, causing delays and missed payments.",
    solution:
      "A suite of role-based mobile apps and an admin portal: tenants pay rent and raise requests, landlords monitor performance, vendors manage work orders and the public can browse units.",
    results: [
      { value: "4", label: "Role-based apps" },
      { value: "1", label: "Unified admin portal" },
      { value: "24/7", label: "Self-service access" },
    ],
    stack: ["React Native", "Node.js", "PostgreSQL", "Stripe"],
    accent: "#e5242f",
    sample: true,
  },
  {
    slug: "ai-support-assistant",
    title: "AI Support Assistant",
    category: "Artificial Intelligence",
    industry: "E-commerce",
    summary: "An LLM-powered assistant that answers order and product questions across web and WhatsApp.",
    challenge: "A growing online store was overwhelmed by repetitive support questions and slow response times.",
    solution:
      "A retrieval-augmented AI assistant connected to the product catalogue and order system, with human hand-off for complex cases.",
    results: [
      { value: "2", label: "Channels (Web + WhatsApp)" },
      { value: "<5s", label: "Typical answer time" },
      { value: "24/7", label: "Coverage" },
    ],
    stack: ["Next.js", "Python", "LLM APIs", "Vector DB"],
    accent: "#b3121d",
    sample: true,
  },
  {
    slug: "fintech-wallet",
    title: "Digital Wallet & Payments",
    category: "FinTech",
    industry: "Financial Services",
    summary: "A secure wallet app with KYC onboarding, P2P transfers and merchant payments.",
    challenge: "The client needed a compliant, secure wallet that could onboard users remotely and scale transactions.",
    solution:
      "A ledger-based backend with KYC verification, 2FA, fraud rules and a polished cross-platform mobile app.",
    results: [
      { value: "2FA", label: "Secure by default" },
      { value: "KYC", label: "Remote onboarding" },
      { value: "Audit", label: "Full transaction trail" },
    ],
    stack: ["Flutter", "Go", "PostgreSQL", "AWS"],
    accent: "#ff6b74",
    sample: true,
  },
  {
    slug: "operations-automation",
    title: "Operations Automation Hub",
    category: "Automation",
    industry: "Logistics",
    summary: "Automated order intake, invoicing and reporting across five disconnected systems.",
    challenge: "Teams were re-typing data between email, spreadsheets, accounting and the ERP every day.",
    solution:
      "An integration layer with AI document extraction, automated approvals and a live KPI dashboard.",
    results: [
      { value: "5", label: "Systems connected" },
      { value: "0", label: "Manual re-typing" },
      { value: "Live", label: "KPI dashboard" },
    ],
    stack: ["n8n", "Python", "Supabase", "Power BI"],
    accent: "#e5242f",
    sample: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/* ───────────────────────── Industries ───────────────────────── */
export const industries = [
  {
    key: "fintech",
    name: "FinTech",
    icon: "wallet",
    text: "Secure wallets, payment gateways, lending platforms and fraud detection built for regulated environments.",
    points: ["Payment integrations", "KYC & onboarding", "Fraud analytics"],
  },
  {
    key: "healthcare",
    name: "Healthcare",
    icon: "stethoscope",
    text: "Patient portals, appointment systems, telehealth and AI-assisted medical document processing.",
    points: ["Telehealth apps", "Appointment booking", "Records automation"],
  },
  {
    key: "education",
    name: "Education",
    icon: "graduation",
    text: "Learning platforms, student portals and AI tutors that make education accessible and measurable.",
    points: ["LMS platforms", "AI tutoring", "Student analytics"],
  },
  {
    key: "realestate",
    name: "Real Estate",
    icon: "building",
    text: "Property management apps, listing portals and tenant self-service with online payments.",
    points: ["Tenant apps", "Listing portals", "Maintenance tracking"],
  },
  {
    key: "ecommerce",
    name: "E-commerce",
    icon: "cart",
    text: "Custom storefronts, inventory automation and AI shopping assistants that lift conversions.",
    points: ["Headless commerce", "Inventory sync", "AI product search"],
  },
  {
    key: "logistics",
    name: "Logistics",
    icon: "truck",
    text: "Fleet tracking, route optimisation and automated dispatch for faster deliveries.",
    points: ["Live tracking", "Dispatch automation", "Delivery analytics"],
  },
];

/* ───────────────────────── Delivery process ───────────────────────── */
export const process = [
  {
    n: "01",
    title: "Discover & Strategize",
    text: "Workshops to understand your goals, users and constraints. We define scope, success metrics and a clear roadmap.",
  },
  {
    n: "02",
    title: "Design, Develop & Iterate",
    text: "Agile two-week sprints with working demos, transparent progress and your feedback built into every iteration.",
  },
  {
    n: "03",
    title: "Launch, Optimize & Scale",
    text: "Secure deployment, monitoring and continuous improvement so your product keeps getting better after launch.",
  },
];

/* ───────────────────────── Tech stack (marquee) ───────────────────────── */
export const techStack = [
  "Next.js", "React", "TypeScript", "Node.js", "Python", "TensorFlow", "PyTorch", "OpenAI", "Claude",
  "LangChain", "Flutter", "React Native", "Swift", "Kotlin", "PostgreSQL", "Supabase", "Firebase",
  "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Vercel", "Figma", "Tailwind CSS", "Stripe",
];

/* ───────────────────────── Team ───────────────────────── */
export type TeamMember = { name: string; role: string; bio: string; photo: string; linkedin: string; featured?: boolean; lead?: boolean };

/** Add each person's name when available — cards show the role until then. */
export const team: TeamMember[] = [
  { name: "", role: "Chief Executive Officer (CEO)", bio: "Leads EXO's vision, strategy, partnerships and global growth.", photo: "/team/ceo.jpg", linkedin: "#", featured: true },
  { name: "", role: "Co-Founder", bio: "Co-founded EXO and drives operations, delivery and client success.", photo: "/team/cofounder.jpg", linkedin: "#", featured: true },
  { name: "", role: "Team Lead & HR", bio: "Leads the delivery team and looks after hiring, people and culture at EXO.", photo: "/team/team-lead.jpg", linkedin: "#", lead: true },
  { name: "", role: "Team Member", bio: "Part of the EXO team building intelligent products.", photo: "/team/member-3.jpg", linkedin: "#" },
  { name: "", role: "Team Member", bio: "Part of the EXO team building intelligent products.", photo: "/team/member-4.jpg", linkedin: "#" },
  { name: "Nayab Safdar", role: "AI/ML Expert", bio: "AI/ML expert focused on AI security and fintech security.", photo: "/team/nayab.jpg", linkedin: "#" },
  { name: "", role: "Team Member", bio: "Part of the EXO team building intelligent products.", photo: "/team/member-5.jpg", linkedin: "#" },
  { name: "", role: "Team Member", bio: "Part of the EXO team building intelligent products.", photo: "/team/member-6.jpg", linkedin: "#" },
];

/* ───────────────────────── Values ───────────────────────── */
export const values = [
  { title: "Innovation First", text: "We explore emerging technology early so our clients stay ahead.", icon: "lightbulb" },
  { title: "Integrity", text: "Honest timelines, transparent pricing and verified results only.", icon: "shield" },
  { title: "Excellence", text: "Clean code, polished design and rigorous testing in everything we ship.", icon: "award" },
  { title: "Partnership", text: "We treat every client's product as if it were our own.", icon: "handshake" },
  { title: "Growth Mindset", text: "We invest in learning — for our team, interns and community.", icon: "growth" },
  { title: "Global Thinking", text: "Built in Pakistan, designed for clients across the world.", icon: "globe" },
];

/* ───────────────────────── Journey ───────────────────────── */
export const journey = [
  { year: "Foundation", title: "Exor-Innovation is founded", text: "Registered as Exor-Innovation (Private) Limited with a vision to build an all-in-one technology & innovation company." },
  { year: "Phase 1", title: "Digital foundation", text: "Brand identity, official website and core service lines in AI, web, mobile and automation." },
  { year: "Phase 2", title: "Business development", text: "Portfolio growth, first company-owned products and expansion into UAE, UK, USA and Australia." },
  { year: "Phase 3", title: "Talent & growth", text: "Careers portal, internship programme and a growing R&D lab for future products." },
];

/* ───────────────────────── Testimonials ───────────────────────── */
export const testimonials = [
  {
    quote:
      "The EXO team understood our business quickly and turned a rough idea into a polished product. Communication was clear at every step.",
    name: "Client Name",
    role: "Founder, Company",
    location: "UAE",
    sample: true,
  },
  {
    quote:
      "Their AI assistant now handles most of our routine customer questions. Our team finally has time for the work that matters.",
    name: "Client Name",
    role: "Operations Manager, Company",
    location: "UK",
    sample: true,
  },
  {
    quote: "Fast, professional and genuinely invested in our success. The website they built looks world-class.",
    name: "Client Name",
    role: "CEO, Company",
    location: "Pakistan",
    sample: true,
  },
];

/* ───────────────────────── FAQ ───────────────────────── */
export const faqs = [
  {
    q: "What services does Exor-Innovation offer?",
    a: "We provide AI & machine learning, web development, mobile app development, FinTech & security solutions, business process automation, and UI/UX design — end to end, from strategy to launch and support.",
  },
  {
    q: "Which countries do you work with?",
    a: "We are based in Pakistan and work with clients in the UAE, USA, UK, Australia and beyond. We schedule meetings across time zones and work fully remotely.",
  },
  {
    q: "How much does a project cost?",
    a: "Every project is different. Pricing depends on scope, complexity and timeline. Use our Get a Quote form and we'll send a tailored estimate, usually within 24 hours.",
  },
  {
    q: "How long does it take to build a website or app?",
    a: "A corporate website typically takes 2–6 weeks. An MVP web or mobile app usually takes 6–12 weeks. We'll share a detailed timeline after discovery.",
  },
  {
    q: "Do you sign NDAs and protect our data?",
    a: "Yes. We're happy to sign an NDA before discussing your idea, and we follow secure development practices for all client data and code.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance and support plans covering monitoring, updates, security patches and new feature development.",
  },
  {
    q: "Can you add AI to our existing product?",
    a: "Absolutely. We integrate AI assistants, document intelligence, smart search and predictive features into existing websites, apps and internal systems.",
  },
  {
    q: "Do you offer internships?",
    a: "Yes. Our internship programme offers hands-on experience on real projects with mentorship. Visit the Careers page to apply.",
  },
];

/* ───────────────────────── Careers ───────────────────────── */
export type Job = {
  id: string;
  title: string;
  type: "Full-time" | "Internship" | "Part-time" | "Contract";
  location: string;
  department: string;
  summary: string;
  requirements: string[];
};

export const jobs: Job[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer (React / Next.js)",
    type: "Full-time",
    location: "Remote / Pakistan",
    department: "Engineering",
    summary: "Build beautiful, high-performance interfaces for client products and our own platforms.",
    requirements: ["1+ years with React or Next.js", "Strong TypeScript & Tailwind CSS", "Eye for detail and animation"],
  },
  {
    id: "ai-ml-engineer",
    title: "AI / ML Engineer",
    type: "Full-time",
    location: "Remote / Pakistan",
    department: "AI Lab",
    summary: "Design and deploy LLM applications, RAG pipelines and machine-learning models.",
    requirements: ["Python & ML fundamentals", "Experience with LLM APIs or PyTorch", "Curiosity for research"],
  },
  {
    id: "ai-intern",
    title: "AI & Machine Learning Intern",
    type: "Internship",
    location: "Remote",
    department: "AI Lab",
    summary: "Work on real AI features with mentorship from our engineers. 3-month programme.",
    requirements: ["Final-year student or fresh graduate", "Basic Python", "Eagerness to learn"],
  },
  {
    id: "web-intern",
    title: "Web Development Intern",
    type: "Internship",
    location: "Remote",
    department: "Engineering",
    summary: "Build and ship real web pages and components with modern tooling.",
    requirements: ["HTML, CSS, JavaScript basics", "Some React exposure is a plus", "Portfolio or GitHub link"],
  },
  {
    id: "uiux-intern",
    title: "UI/UX Design Intern",
    type: "Internship",
    location: "Remote",
    department: "Design",
    summary: "Design interfaces, prototypes and brand assets alongside our design lead.",
    requirements: ["Figma proficiency", "A small design portfolio", "Understanding of UX basics"],
  },
];

export const internshipProgram = [
  { title: "Real projects", text: "Contribute to live client and product work — not dummy tasks." },
  { title: "Mentorship", text: "Weekly 1:1s and code/design reviews with senior team members." },
  { title: "Certificate & reference", text: "Completion certificate and recommendation for strong performers." },
  { title: "Path to full-time", text: "Top interns are offered full-time roles at EXO." },
];

/* ───────────────────────── Real delivered work (live projects) ───────────────────────── */
export type Work = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  features: string[];
  stack: string[];
  image: string;
  live?: string;
  code?: string;
  demo?: string;
};

export const work: Work[] = [
  {
    slug: "fde-copilot",
    name: "FDE Copilot — AI Deployment Blueprints",
    category: "AI · Claude",
    summary: "Built for forward deployed engineers: describe a client, their problem and their systems, and Claude turns it into a full AI deployment blueprint in about a minute — the discovery work that normally takes a week.",
    features: ["Use cases ranked by impact & effort", "Rollout route at true week scale", "Architecture fitted to the client's systems", "Risks, mitigations & ROI — copy as a brief"],
    stack: ["Claude API", "TypeScript", "Web app"],
    image: "/work/fde-copilot.jpg",
    demo: "/videos/fde-demo.mp4",
  },
  {
    slug: "lumen-store",
    name: "Lumen — Full E-commerce Store",
    category: "E-commerce",
    summary: "A complete online store with a polished storefront and a production-ready REST API — search, filters, reviews, wishlist, checkout with promo codes and an admin dashboard.",
    features: ["~150 products with instant search", "Cart, wishlist & promo-code checkout", "Reviews, ratings & order tracking", "Admin dashboard with revenue charts"],
    stack: ["Node.js", "Express", "Sequelize", "PostgreSQL"],
    image: "/work/lumen.jpg",
    live: "https://lumen-store-wheat.vercel.app",
    code: "https://github.com/nayabsafdar122/lumen-store",
  },
  {
    slug: "ledgerlens",
    name: "LedgerLens — AI Invoice Extraction",
    category: "AI · Automation",
    summary: "Turns invoices, receipts and scanned bills into clean, validated accounting data — reads PDFs and phone photos, checks the math, catches duplicates and exports to Excel.",
    features: ["In-browser OCR for photos & scans", "Key fields & line-item extraction", "Confidence scores & validation", "GL coding and Excel export"],
    stack: ["React", "FastAPI", "scikit-learn", "Tesseract.js"],
    image: "/work/ledgerlens.jpg",
    live: "https://ledgerlens-delta.vercel.app",
    code: "https://github.com/nayabsafdar122/ledgerlens",
  },
  {
    slug: "terrasight",
    name: "TerraSight — AI Geospatial Intelligence",
    category: "AI · Data Science",
    summary: "A full-stack AI platform that predicts wildfire risk on an interactive map, with climate scenario simulation, hotspot detection and response planning.",
    features: ["ML risk map over 19,000 km²", "Climate what-if simulator", "Hotspot clustering (DBSCAN)", "Explainable site assessments"],
    stack: ["React", "Leaflet", "FastAPI", "scikit-learn"],
    image: "/work/terrasight.jpg",
    live: "https://terrasight-lovat.vercel.app",
    code: "https://github.com/nayabsafdar122/terrasight",
  },
  {
    slug: "forecast-studio",
    name: "Forecast Studio — Time-Series Forecasting",
    category: "Data Science",
    summary: "An interactive forecasting dashboard: three models compete on a backtest and the most accurate one produces the forecast, with uncertainty bands and CSV export.",
    features: ["Upload any CSV", "3-model backtest leaderboard", "90% uncertainty band", "Trend & seasonality views"],
    stack: ["Python", "Streamlit", "scikit-learn", "Plotly"],
    image: "/work/forecast.jpg",
    code: "https://github.com/nayabsafdar122/forecast-studio",
  },
  {
    slug: "support-chatbot",
    name: "AI Customer Support Chatbot",
    category: "AI Chatbot",
    summary: "A Claude-powered support chatbot for business websites with a secure server-side API and an editable knowledge base of hours, prices, FAQs and policies.",
    features: ["Claude (Anthropic) AI", "API key kept server-side", "Custom business knowledge", "One-click Netlify deploy"],
    stack: ["JavaScript", "Netlify Functions", "Claude API"],
    image: "/work/support.jpg",
    code: "https://github.com/nayabsafdar122/support-chatbot",
  },
];
