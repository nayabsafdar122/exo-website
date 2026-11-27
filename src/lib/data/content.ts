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
    features: ["Trained on your documents", "Lead capture & CRM sync", "Web + WhatsApp channels", "Analytics dashboard"],
    audience: [
      { title: "For Businesses", text: "Answer customer questions instantly and never miss a lead." },
      { title: "For Support Teams", text: "Hand routine questions to AI and focus on complex cases." },
      { title: "For Sales", text: "Qualify visitors and book meetings automatically." },
      { title: "For Customers", text: "Get accurate answers 24/7 in seconds." },
    ],
    accent: "#22e1ff",
    sample: true,
  },
  {
    slug: "exo-flow",
    name: "EXO Flow",
    tagline: "Workflow automation for growing teams",
    description:
      "Visual workflow builder that connects your apps and automates approvals, invoicing, onboarding and reporting with AI steps built in.",
    status: "In development",
    features: ["Drag-and-drop workflows", "100+ integrations", "AI document steps", "Audit logs"],
    audience: [
      { title: "For Operations", text: "Automate repetitive approvals and hand-offs." },
      { title: "For Finance", text: "Process invoices and reconciliations automatically." },
      { title: "For HR", text: "Streamline onboarding and offboarding." },
      { title: "For Managers", text: "See live KPIs without chasing reports." },
    ],
    accent: "#14b8c4",
    sample: true,
  },
  {
    slug: "exo-shield",
    name: "EXO Shield",
    tagline: "Fraud & identity verification toolkit",
    description:
      "KYC onboarding, document verification and transaction risk scoring APIs designed for fintechs and marketplaces.",
    status: "R&D",
    features: ["Document OCR", "Liveness detection", "Risk scoring API", "Compliance reports"],
    audience: [
      { title: "For Fintechs", text: "Onboard customers securely in minutes." },
      { title: "For Marketplaces", text: "Verify sellers and reduce fraud." },
      { title: "For Compliance", text: "Exportable audit-ready reports." },
      { title: "For Developers", text: "Clean REST APIs and SDKs." },
    ],
    accent: "#7eeaff",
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
    accent: "#22e1ff",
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
    accent: "#14b8c4",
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
    accent: "#7eeaff",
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
    accent: "#22e1ff",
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
export const team = [
  { name: "Founder Name", role: "Founder & CEO", bio: "Leads company vision, strategy and partnerships.", linkedin: "#", sample: true },
  { name: "Team Member", role: "Head of Engineering", bio: "Oversees architecture, quality and delivery.", linkedin: "#", sample: true },
  { name: "Team Member", role: "AI / ML Lead", bio: "Drives AI research and intelligent product features.", linkedin: "#", sample: true },
  { name: "Team Member", role: "Design Lead", bio: "Owns product experience and brand design.", linkedin: "#", sample: true },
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
