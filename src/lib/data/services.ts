export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: "brain" | "code" | "mobile" | "workflow" | "chart" | "cloud" | "megaphone";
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
    short: "AI chatbots, intelligent agents, generative AI, computer vision and RAG knowledge systems that turn data into decisions.",
    icon: "brain",
    intro:
      "We design and ship practical AI — from chatbots and autonomous agents to RAG knowledge systems and predictive models — built around measurable business outcomes, not hype.",
    features: [
      { title: "AI Chatbots & Virtual Assistants", text: "24/7 assistants for websites, WhatsApp and internal teams that answer, qualify and book." },
      { title: "AI Agents Development", text: "Autonomous agents that read, decide and act across your tools and workflows." },
      { title: "Generative AI Solutions", text: "Content, code and document copilots powered by the latest large language models." },
      { title: "Machine Learning Models", text: "Custom models for forecasting, classification, scoring and recommendations." },
      { title: "Computer Vision", text: "Image and video understanding — OCR, detection, inspection and identity verification." },
      { title: "RAG-Based Knowledge Systems", text: "Ask-anything search over your documents, policies and knowledge base." },
      { title: "AI-Powered Business Solutions", text: "End-to-end AI products tailored to your industry and processes." },
    ],
    stack: ["Python", "PyTorch", "TensorFlow", "LangChain", "OpenAI", "Claude", "Hugging Face", "FastAPI", "Pinecone"],
    outcomes: ["Faster decisions", "Lower support costs", "Automated document handling", "New AI-powered revenue streams"],
    useCases: ["Customer support automation", "Document & invoice extraction", "Sales forecasting", "Internal knowledge assistant"],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    short: "n8n workflows, AI-powered automation, CRM, email and WhatsApp automation that save hours every week.",
    icon: "workflow",
    intro:
      "We map your processes, remove manual bottlenecks and connect your tools so your team can focus on work that matters.",
    features: [
      { title: "n8n Workflow Automation", text: "Robust, self-hostable workflows connecting hundreds of apps." },
      { title: "AI-Powered Automation", text: "AI steps that read emails, classify requests and take action automatically." },
      { title: "CRM Automation", text: "Lead routing, follow-ups, pipelines and reporting — on autopilot." },
      { title: "Email & WhatsApp Automation", text: "Personalised campaigns, reminders and replies across channels." },
      { title: "Lead Generation Automation", text: "Capture, enrich and qualify leads from every source automatically." },
      { title: "Business Process Optimization", text: "Audit, redesign and streamline workflows for speed and accuracy." },
      { title: "API Integrations", text: "Connect CRMs, ERPs, payment gateways and any third-party API." },
    ],
    stack: ["n8n", "Make", "Zapier", "WhatsApp Business API", "HubSpot", "Python", "Node.js", "Supabase"],
    outcomes: ["Hours saved weekly", "Fewer human errors", "Faster lead response", "Real-time visibility"],
    useCases: ["Lead routing", "Invoice processing", "HR onboarding", "WhatsApp follow-ups"],
  },
  {
    slug: "software-web-development",
    title: "Software & Web Development",
    short: "Custom software, business and e-commerce websites, SaaS products, web apps, APIs and databases.",
    icon: "code",
    intro:
      "From business websites to multi-tenant SaaS platforms, we build fast, secure and SEO-ready software engineered to scale with your business.",
    features: [
      { title: "Custom Software Development", text: "Tailor-made systems built around how your business actually works." },
      { title: "Business Websites", text: "Premium, animated, SEO-optimised websites that convert visitors into leads." },
      { title: "E-commerce Websites", text: "Custom storefronts with secure payments, inventory and order management." },
      { title: "SaaS Product Development", text: "Subscriptions, multi-tenancy, roles and billing — production ready." },
      { title: "Web Applications", text: "Dashboards, portals and internal tools with clean architecture." },
      { title: "Backend & API Development", text: "Scalable REST and GraphQL APIs, authentication and integrations." },
      { title: "Database Solutions", text: "Design, optimisation and migration of SQL and NoSQL databases." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Laravel", "PostgreSQL", "MongoDB", "Tailwind CSS"],
    outcomes: ["Sub-second page loads", "Higher conversion rates", "Scalable architecture", "Better search rankings"],
    useCases: ["Company websites", "Client portals", "Online stores", "SaaS platforms"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short: "Android, iOS and cross-platform Flutter apps for businesses — plus ongoing maintenance and support.",
    icon: "mobile",
    intro:
      "We craft native and cross-platform mobile apps that users love — smooth, secure and backed by robust cloud infrastructure.",
    features: [
      { title: "Android Applications", text: "High-performance native Android apps built with Kotlin." },
      { title: "iOS Applications", text: "Polished iPhone and iPad apps built with Swift." },
      { title: "Cross-Platform Apps", text: "One codebase for iOS and Android with React Native or Flutter." },
      { title: "Business Applications", text: "Field-team, booking, delivery and customer apps for your operations." },
      { title: "Flutter Development", text: "Beautiful, fast apps with a single Flutter codebase." },
      { title: "App Maintenance & Support", text: "Updates, monitoring, bug fixes and new features after launch." },
    ],
    stack: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase", "Expo"],
    outcomes: ["Faster time to market", "Higher user retention", "One team for both platforms"],
    useCases: ["Customer apps", "Booking & delivery apps", "Field-team apps", "Fintech wallets"],
  },
  {
    slug: "data-science-analytics",
    title: "Data Science & Analytics",
    short: "Data analysis, business intelligence, Power BI dashboards, predictive analytics and data engineering.",
    icon: "chart",
    intro:
      "We turn raw data into clear insight — clean pipelines, live dashboards and predictive models that help you decide with confidence.",
    features: [
      { title: "Data Analysis", text: "Uncover trends, patterns and opportunities hidden in your data." },
      { title: "Business Intelligence (BI)", text: "A single source of truth for every team and decision." },
      { title: "Power BI Dashboards", text: "Interactive, auto-refreshing dashboards your managers will actually use." },
      { title: "Predictive Analytics", text: "Forecast demand, churn, revenue and risk before it happens." },
      { title: "Data Visualization", text: "Beautiful charts and reports that make complex data simple." },
      { title: "Statistical Analysis", text: "Rigorous statistical testing, modelling and research support." },
      { title: "Data Engineering", text: "ETL pipelines, warehouses and lakes that make your data AI-ready." },
    ],
    stack: ["Python", "Pandas", "Power BI", "SQL", "Tableau", "BigQuery", "Snowflake", "dbt"],
    outcomes: ["Data-driven decisions", "Live KPI visibility", "Accurate forecasts"],
    useCases: ["Sales dashboards", "Demand forecasting", "Customer segmentation", "Financial reporting"],
  },
  {
    slug: "cloud-it-solutions",
    title: "Cloud & IT Solutions",
    short: "Cloud deployment on AWS, Azure & Google Cloud, server management, DevOps CI/CD, hosting and maintenance.",
    icon: "cloud",
    intro:
      "We deploy, secure and run your systems in the cloud — reliable infrastructure, automated pipelines and round-the-clock peace of mind.",
    features: [
      { title: "Cloud Deployment", text: "Launch applications on scalable, secure cloud infrastructure." },
      { title: "Cloud Database Management", text: "Managed, backed-up and optimised cloud databases." },
      { title: "AWS, Azure & Google Cloud", text: "Certified expertise across the three major cloud platforms." },
      { title: "Server Management", text: "Monitoring, patching, security hardening and uptime." },
      { title: "DevOps & CI/CD", text: "Automated testing and deployment pipelines for faster releases." },
      { title: "System Integration", text: "Connect legacy systems, cloud services and third-party tools." },
      { title: "Hosting & Maintenance", text: "Reliable hosting, SSL, backups and ongoing maintenance plans." },
    ],
    stack: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Terraform", "Vercel"],
    outcomes: ["99.9% uptime targets", "Faster releases", "Lower infrastructure costs"],
    useCases: ["Cloud migration", "CI/CD setup", "Managed hosting", "Disaster recovery"],
  },
  {
    slug: "digital-marketing-creative",
    title: "Digital Marketing & Creative Solutions",
    short: "SEO, social media, digital advertising, content, branding, UI/UX design and website optimization.",
    icon: "megaphone",
    intro:
      "We help your brand get seen and remembered — data-driven marketing, standout creative and experiences designed to convert.",
    features: [
      { title: "Search Engine Optimization (SEO)", text: "Technical, on-page and content SEO to rank higher on Google." },
      { title: "Social Media Management", text: "Strategy, content calendars and community management." },
      { title: "Digital Advertising", text: "Google, Meta and LinkedIn ad campaigns optimised for ROI." },
      { title: "Content Creation", text: "Copy, video, reels and graphics that tell your story." },
      { title: "Branding & Graphic Design", text: "Logos, visual identity and brand guidelines." },
      { title: "UI/UX Design", text: "Research-driven, beautiful interfaces for web and mobile." },
      { title: "Website Optimization", text: "Speed, conversion-rate and Core Web Vitals improvements." },
    ],
    stack: ["Google Ads", "Meta Ads", "SEMrush", "Figma", "Adobe CC", "Canva", "Google Analytics"],
    outcomes: ["More qualified traffic", "Stronger brand recall", "Higher conversion rates"],
    useCases: ["Brand launches", "Lead-gen campaigns", "SEO growth", "Website redesigns"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
