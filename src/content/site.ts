export const SITE = {
  url: "https://www.bril.works",
  domain: "bril.works",
  name: "Brilian Natanael Zega",
  studio: "Studio Bril",
  role: "Full-stack software engineer",
  location: "Indonesia",
  availability: "Available for new work",
  headline: "I build web and mobile products, and add AI where it saves people time.",
  intro:
    "A full-stack software engineer and one-person studio. I’ve worked with teams in South Korea, Singapore, Australia and Indonesia on products for learning, energy, property and finance.",
  email: "fttmbril22@gmail.com",
  whatsapp: { label: "+62 821 1525 8854", href: "https://wa.me/6282115258854" },
};

export const COUNTRIES = ["South Korea", "Singapore", "Australia", "Indonesia"];

export const NAV = [
  { href: "/", label: "Index" },
  { href: "/portfolio", label: "Work" },
  { href: "/services", label: "Studio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const SOCIALS = [
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/briliannatan" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/briliantnz" },
  { label: "GitHub", icon: "github", href: "https://github.com/Bril22" },
  { label: "Email", icon: "email", href: `mailto:${SITE.email}` },
] as const;

export const ROLES = ["Software engineer.", "Studio of one.", "AI-assisted builder.", "Product partner."];

export const SERVICES = [
  {
    title: "End-to-end web apps",
    text: "From the first screen to launch: the interface, the API, the database and deployment.",
    points: ["Next.js, NestJS, Laravel and AdonisJS", "AWS, Vercel and GitHub Actions", "Automated tests for key flows"],
  },
  {
    title: "B2B platforms",
    text: "Dashboards and internal tools that help a team do its daily work.",
    points: ["Sign-in, roles and permissions", "PDF and Excel reports", "Slack, Notion and Pipedrive"],
  },
  {
    title: "SaaS products",
    text: "Subscription products, with billing, error tracking and usage data.",
    points: ["Stripe subscriptions", "Separate data for each company", "Sentry and PostHog"],
  },
  {
    title: "Booking and marketplace",
    text: "Listings, schedules and stock, so people can find and book what they need.",
    points: ["Search, filters and 360° views", "Booking timelines and stock checks", "PortOne payments and KakaoTalk messages"],
  },
  {
    title: "AI-assisted features",
    text: "AI that reads files, answers questions or drafts work, with people in control.",
    points: ["OpenAI, Gemini and Claude", "Reads invoices, photos and building plans", "Checks and reviews before anything is final"],
  },
  {
    title: "Mobile apps",
    text: "Apps for iPhone and Android, built from one codebase.",
    points: ["React Native and Expo", "Google sign-in with Supabase", "Maps, photo uploads and notifications"],
  },
];

export const PROCESS = [
  {
    title: "Discover",
    text: "We talk about your goals, your users and any limits. A short paid discovery comes before we agree on the scope.",
  },
  {
    title: "Shape",
    text: "I plan the main screens and the look in Figma, and you give feedback along the way.",
  },
  {
    title: "Build",
    text: "You see a demo every week and can preview each change. Key flows get automated tests.",
  },
  {
    title: "Launch",
    text: "I launch it with analytics and error tracking in place. Monthly work after that is optional.",
  },
];

export const ENGAGEMENTS = [
  {
    title: "Fixed-scope project",
    text: "An agreed scope, clear milestones and a fixed price. Good for new products and redesigns.",
  },
  {
    title: "Embedded engineer",
    text: "I join your team at a day rate. Good when you need an extra pair of hands.",
  },
  {
    title: "Monthly retainer",
    text: "Improvements, upkeep and small features each month. Good for live products.",
  },
];

export const SKILLS = [
  {
    title: "Web and mobile",
    items: ["Next.js", "React", "TypeScript", "React Native", "Expo", "Tailwind CSS", "MUI", "TipTap"],
  },
  { title: "Backend", items: ["NestJS", "Node.js", "Laravel", "AdonisJS", "Hono", "tRPC", "Python"] },
  { title: "Data", items: ["PostgreSQL", "MySQL", "Supabase", "Redis", "Prisma", "TypeORM"] },
  { title: "AI", items: ["OpenAI", "Gemini", "Claude", "Claude Code", "Cursor", "Mastra", "LangChain"] },
  {
    title: "Testing and deployment",
    items: ["Playwright", "Cypress", "Vitest", "Docker", "GitHub Actions", "AWS", "Vercel"],
  },
  {
    title: "Integrations",
    items: ["Stripe", "PortOne", "KakaoTalk", "Slack", "PandaDoc", "VWorld", "Sentry", "PostHog"],
  },
];

export const COMPANIES = [
  {
    name: "Aisahub",
    role: "Lead Software Engineer",
    location: "Remote, South Korea",
    text: "Products for learning, renewable energy and AI.",
  },
  {
    name: "PropertyLimBrothers",
    role: "Full-Stack Engineer",
    location: "Singapore",
    text: "Property research tools for agents, including Handover Hero and Client Collections.",
  },
  {
    name: "Resync",
    role: "Full-Stack Engineer",
    location: "Remote, Indonesia",
    text: "Cashbook, an accounting app for small businesses.",
  },
  {
    name: "Geonet",
    role: "Software Engineer",
    location: "Melbourne, Australia",
    text: "A property marketplace, a self-service kiosk and automated contracts.",
  },
];

export const FREELANCE = {
  name: "Freelance",
  role: "Software and Frontend Engineer",
  location: "Remote, Indonesia",
  text: "Websites, dashboards and automated tests for finance, government and software clients.",
};

export const ALSO_NOTABLE = [
  { title: "Cashbook", text: "Accounting app, Resync" },
  { title: "Gass!", text: "Social activity app, personal project" },
  { title: "Metabase analytics", text: "Company reports, Geonet" },
  { title: "Two government websites", text: "Next.js, freelance" },
  { title: "DBS Web", text: "For JobTech in Singapore, freelance" },
  { title: "Cypress test suites", text: "Angular and React, freelance" },
];

export const EDUCATION = {
  school: "Bandung Institute of Technology (ITB)",
  degree: "B.Sc. Geophysical Engineering",
  note: "Research: Seismic Hazard Potential in Yogyakarta Based on HVSR Curve Estimation, published in IOP Conference Series.",
};

export const COURSES = [
  {
    title: "LLM Engineering: Master AI, LLMs & Agents",
    issuer: "Ligency Team",
    note: "Hands-on work with Hugging Face, LangChain, RAG, fine-tuning and AI agents.",
  },
  {
    title: "Web Development Course",
    issuer: "OnlyKiosk Tech",
    note: "Front-end and back-end web development.",
  },
];
