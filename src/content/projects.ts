import type { StaticImageData } from "next/image";

import enerbuildHome from "@/images/enerbuild/home.webp";
import enerbuildLanding from "@/images/enerbuild/landing.webp";
import enerbuildSearch from "@/images/enerbuild/site-search.webp";
import ezworkAudit from "@/images/ezwork/audit-report.webp";
import ezworkCheck from "@/images/ezwork/invoice-check.webp";
import ezworkInvoices from "@/images/ezwork/invoices.webp";
import ezworkIndonesian from "@/images/ezwork/invoices-indonesian.webp";
import knsCourses from "@/images/kns/course-list.webp";
import knsDiagnostic from "@/images/kns/diagnostic-test.webp";
import knsStatistics from "@/images/kns/exam-statistics.webp";
import knsLessons from "@/images/kns/student-lessons.webp";
import knsClasses from "@/images/kns/teacher-classes.webp";
import plbMarketCap from "@/images/plb/market-cap.webp";
import plbMoat from "@/images/plb/moat-radar.webp";
import plbMortgage from "@/images/plb/mortgage-calculator.webp";
import plbChart from "@/images/plb/price-chart.webp";
import plbList from "@/images/plb/property-list.webp";
import plbOverview from "@/images/plb/property-overview.webp";
import reelyardBookings from "@/images/reelyard/bookings.webp";
import reelyardDashboard from "@/images/reelyard/dashboard.webp";
import reelyardGear from "@/images/reelyard/gear.webp";
import reelyardNewBooking from "@/images/reelyard/new-booking.webp";
import reelyardSchedule from "@/images/reelyard/schedule.webp";
import sakuAssistant from "@/images/smartsaku/assistant.webp";
import sakuHome from "@/images/smartsaku/home.webp";
import sakuLoans from "@/images/smartsaku/loans.webp";
import sakuPhoneHome from "@/images/smartsaku/phone-home.webp";
import sakuPhonePayoff from "@/images/smartsaku/phone-payoff-plan.webp";
import sakuPhoneWallet from "@/images/smartsaku/phone-wallet-stack.webp";
import sakuPhonesDark from "@/images/smartsaku/phones-dark.webp";
import sakuPhonesLight from "@/images/smartsaku/phones-light.webp";
import sqmKiosk from "@/images/squaremetre/kiosk.webp";
import sqmListings from "@/images/squaremetre/listings.webp";
import vocaBack from "@/images/voca/flashcard-back.webp";
import vocaHome from "@/images/voca/home.webp";
import vocaQuiz from "@/images/voca/quiz.webp";
import vocaReader from "@/images/voca/reader.webp";
import vocaStudy from "@/images/voca/study.webp";
import vocaWordSets from "@/images/voca/wordsets.webp";

export type Shot = { image: StaticImageData; caption: string };

export type FlowStep = { label: string; highlight?: boolean };

export type Cover =
  | { kind: "screen"; image: StaticImageData }
  | { kind: "phones"; images: StaticImageData[] }
  | { kind: "flow" };

export type Project = {
  slug: string;
  name: string;
  owner: string;
  category: string;
  personal?: boolean;
  usesAI?: boolean;
  role: string;
  tagline: string;
  summary: string;
  points: string[];
  stack: string[];
  tint: string;
  cover: Cover;
  flow?: { title: string; note?: string; steps: FlowStep[] };
  shots: Shot[];
  phoneShots?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "ezwork",
    name: "ezwork",
    owner: "Personal project",
    category: "Finance",
    usesAI: true,
    personal: true,
    role: "Full-Stack and AI Developer",
    tagline: "Checks supplier invoices before a company pays them.",
    summary:
      "AI reads each supplier invoice. Fixed rules then check it, so people only review the invoices that need attention.",
    points: [
      "Compares invoices with purchase orders and goods received.",
      "Flags duplicates, wrong VAT and changed bank details.",
      "Approves invoices that pass every check and are within a set limit. The rest go to a person.",
      "Creates PDF and Excel reports, and works in English and Indonesian.",
    ],
    stack: ["Next.js", "TypeScript", "Mastra", "PostgreSQL"],
    tint: "#e2682c",
    cover: { kind: "screen", image: ezworkInvoices },
    shots: [
      { image: ezworkInvoices, caption: "Invoices at each stage, with the amount at risk" },
      { image: ezworkCheck, caption: "An invoice on hold because some items weren’t received" },
      { image: ezworkAudit, caption: "Audit report" },
      { image: ezworkIndonesian, caption: "The same page in Indonesian" },
    ],
  },
  {
    slug: "smartsaku",
    name: "SmartSaku",
    owner: "Personal project",
    category: "Finance",
    usesAI: true,
    personal: true,
    role: "Full-Stack Developer",
    tagline: "One place for money, goals and debt.",
    summary:
      "A money app for Indonesia that brings accounts, spending, budgets, goals, investments and loans together.",
    points: [
      "Adds transactions by voice, photo or file, and lets people review them before saving.",
      "Answers questions about the user’s money with an AI assistant.",
      "Compares two ways to pay off debt, and forecasts 5 to 10 years ahead.",
      "Works on phone and desktop, with offline entry and light and dark themes.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI", "Gemini"],
    tint: "#c39a45",
    cover: { kind: "phones", images: [sakuPhoneWallet, sakuPhoneHome, sakuPhonePayoff] },
    shots: [
      { image: sakuPhonesLight, caption: "Accounts, spending, debt plan and goals" },
      { image: sakuHome, caption: "Home on desktop" },
      { image: sakuAssistant, caption: "Saku AI answering questions about spending and goals" },
      { image: sakuLoans, caption: "Loan payments and remaining debt" },
      { image: sakuPhonesDark, caption: "Dark theme" },
    ],
  },
  {
    slug: "kns",
    name: "KNS Learning Platform",
    owner: "Aisahub",
    category: "Learning",
    role: "Lead Software Engineer",
    tagline: "Lessons, exams and results for a Korean academy.",
    summary:
      "A learning platform for KNS, an academy in South Korea. Students watch lessons and take tests, teachers manage classes, and staff run courses, exams and grading.",
    points: [
      "Led the move from Java and Express to NestJS, for a platform used by thousands of students.",
      "Built the admin dashboard and student apps, including live classes.",
      "Designed the database and built APIs for courses, exams, payments and messages.",
      "Set up automated testing and deployment.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "MUI", "MySQL", "AWS"],
    tint: "#6f7cf0",
    cover: { kind: "screen", image: knsStatistics },
    shots: [
      { image: knsStatistics, caption: "Exam statistics, with the error rate for each question" },
      { image: knsLessons, caption: "A student’s video lessons and progress" },
      { image: knsClasses, caption: "A teacher’s classes" },
      { image: knsCourses, caption: "Course management for staff" },
      { image: knsDiagnostic, caption: "Landing page for the diagnostic test" },
    ],
  },
  {
    slug: "enerbuild",
    name: "Enerbuild",
    owner: "Aisahub",
    category: "Energy",
    usesAI: true,
    role: "Software Engineer",
    tagline: "Planned buildings in 3D on their real site, with solar simulations.",
    summary:
      "A platform that helps building teams in South Korea plan renewable energy. I mainly worked on its 3D simulations, which use VWorld, South Korea’s 3D map.",
    points: [
      "Used AI to turn 2D building plans into 3D buildings, placed on their real site in VWorld.",
      "Built automatic rooftop panel layouts and energy estimates for panels on walls.",
      "Added sun and shadow analysis throughout the day and year.",
      "Added geothermal borehole layouts and reports for clients.",
    ],
    stack: ["Next.js", "TypeScript", "VWorld", "CesiumJS", "Gemini", "Claude"],
    tint: "#2fa77a",
    cover: { kind: "screen", image: enerbuildLanding },
    flow: {
      title: "From 2D plan to solar simulation",
      steps: [
        { label: "2D building plan" },
        { label: "3D building on VWorld" },
        { label: "Sun and shadow analysis" },
        { label: "Solar panel layout" },
        { label: "Report for the client" },
      ],
    },
    shots: [
      { image: enerbuildLanding, caption: "Landing page showing solar, wall panel, geothermal and fuel cell options" },
      { image: enerbuildSearch, caption: "Searching for a redevelopment site on the map" },
      { image: enerbuildHome, caption: "Home page, with links to the design review and 3D simulation" },
    ],
  },
  {
    slug: "smith",
    name: "Smith",
    owner: "Aisahub",
    category: "Developer tools",
    usesAI: true,
    role: "Contributing Engineer",
    tagline: "An AI bot that turns tickets into tested code.",
    summary:
      "An internal bot that uses Claude Code to turn Notion tickets into code, browser tests and GitHub pull requests.",
    points: [
      "Added Slack actions so the team can create tickets, assign work and start coding from a chat.",
      "Added a backlog runner that works through tickets one at a time.",
      "Added an AI code review step before testing.",
      "Added permission levels, and limited database questions to SELECT queries.",
    ],
    stack: ["Python", "Claude Code", "Slack", "Notion", "GitHub"],
    tint: "#5d7191",
    cover: { kind: "flow" },
    flow: {
      title: "From request to pull request",
      note: "I built the highlighted steps.",
      steps: [
        { label: "Slack request", highlight: true },
        { label: "Notion ticket" },
        { label: "Claude Code" },
        { label: "AI code review", highlight: true },
        { label: "Browser tests" },
        { label: "Pull request" },
      ],
    },
    shots: [],
  },
  {
    slug: "plb",
    name: "PLB Tool Suite",
    owner: "PropertyLimBrothers",
    category: "Property",
    usesAI: true,
    role: "Full-Stack Engineer",
    tagline: "Property research tools for agents in Singapore.",
    summary:
      "PropertyLimBrothers agents use it to compare projects, past sales, prices, supply and demand, and to work out mortgages.",
    points: [
      "Built Handover Hero, which uses AI to label photos and creates PDF handover reports.",
      "Built Client Collections, where agents save properties, charts and calculator results.",
      "Set up the installable web app and improved the mobile layout.",
    ],
    stack: ["Next.js", "TypeScript", "AdonisJS", "OpenAI", "Highcharts"],
    tint: "#3d82cf",
    cover: { kind: "screen", image: plbMortgage },
    shots: [
      { image: plbMortgage, caption: "Mortgage calculator, with results that can be saved to a collection" },
      { image: plbOverview, caption: "Property overview" },
      { image: plbChart, caption: "Past sales and current listings" },
      { image: plbList, caption: "Property search" },
      { image: plbMoat, caption: "Comparing properties" },
      { image: plbMarketCap, caption: "Prices, supply and demand by district" },
    ],
  },
  {
    slug: "voca",
    name: "Voca",
    owner: "Aisahub",
    category: "Learning",
    usesAI: true,
    role: "Full-Stack Engineer",
    tagline: "English vocabulary practice for Korean students.",
    summary:
      "An app that helps Korean students learn English words with flashcards, quizzes, scheduled reviews and e-books. AI writes quiz questions and example sentences.",
    points: [
      "Moved the API from Express to NestJS.",
      "Worked on the home screen, flashcards, quizzes and word sets.",
      "Worked on the teacher dashboard, notifications and e-book reader.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "MySQL", "OpenAI"],
    tint: "#4a63e0",
    cover: { kind: "phones", images: [vocaStudy, vocaHome, vocaWordSets] },
    phoneShots: true,
    shots: [
      { image: vocaHome, caption: "Home, with word search and a study streak" },
      { image: vocaStudy, caption: "Words due for review" },
      { image: vocaBack, caption: "Flashcard with a meaning and example" },
      { image: vocaQuiz, caption: "Quiz" },
      { image: vocaWordSets, caption: "Word sets" },
      { image: vocaReader, caption: "E-book library" },
    ],
  },
  {
    slug: "squaremetre",
    name: "Squaremetre and Property Kiosk",
    owner: "Geonet",
    category: "Property",
    role: "Software Engineer",
    tagline: "Property listings online, and a kiosk for visitors.",
    summary:
      "Geonet’s property marketplace, plus a self-service kiosk where visitors can browse property projects in person.",
    points: [
      "Built property pages with filters and 360° views.",
      "Built admin tools to edit, copy, delete and export listings.",
      "Built the kiosk app used at physical locations.",
      "Automated property contracts with PandaDoc and Pipedrive.",
    ],
    stack: ["Next.js", "NestJS", "PandaDoc", "Pipedrive"],
    tint: "#c08c4a",
    cover: { kind: "screen", image: sqmListings },
    shots: [
      { image: sqmListings, caption: "Property listings and filters" },
      { image: sqmKiosk, caption: "Property kiosk screens" },
    ],
  },
  {
    slug: "reelyard",
    name: "Reelyard",
    owner: "Personal project",
    category: "Rental",
    personal: true,
    role: "Product direction, AI-assisted development",
    tagline: "Bookings and stock for film gear rental shops.",
    summary:
      "Shows which gear is going out, coming back or late, and checks stock before a booking is confirmed.",
    points: [
      "Shows bookings on a timeline, with a four-step form for new bookings.",
      "Works out prices and discounts.",
      "Blocks check-out until every item is ticked.",
      "Works on desktop, tablet and phone.",
    ],
    stack: ["React", "TypeScript", "Vite", "CSS"],
    tint: "#e0a81e",
    cover: { kind: "screen", image: reelyardDashboard },
    shots: [
      { image: reelyardDashboard, caption: "Today’s pickups and returns" },
      { image: reelyardSchedule, caption: "Bookings for each piece of gear" },
      { image: reelyardNewBooking, caption: "Adding gear to a booking" },
      { image: reelyardBookings, caption: "All bookings" },
      { image: reelyardGear, caption: "Gear and stock" },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);

export const getNextProject = (slug: string) => {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
};
