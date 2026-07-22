/* ============================================
   Krishna Sharma Portfolio — Site Configuration
   Single source of truth for all site metadata
   ============================================ */

import { type SiteConfig, type NavItem, type HeroStat, type FloatingCard } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Krishna Sharma",
  title: "Data Analyst & Aspiring Data Scientist",
  description:
    "Business Intelligence & Data Professional transforming complex data into actionable insights through analytics, visualization, and machine learning.",
  email: "sharmakrishna0525@gmail.com",
  phone: "+91 7017715582",
  location: "Aligarh, Uttar Pradesh, India",
  linkedin: "https://linkedin.com/in/krishnasharma",
  github: "https://github.com/krishnasharma",
  profileImage: "/images/profile.jpeg",
  resume: "/resume.pdf",
  availability: "Available for Full-Time Opportunities",
  availabilityType: "immediate",
  seo: {
    title: "Krishna Sharma — Data Analyst & Aspiring Data Scientist",
    description:
      "Portfolio of Krishna Sharma, a Data Analyst specializing in Python, SQL, Power BI, Tableau, and Machine Learning. Transforming complex data into actionable business insights.",
    url: "https://krishnasharma.dev",
    ogImage: "/og-image.png",
    keywords: [
      "Krishna Sharma",
      "Data Analyst",
      "Business Analyst",
      "BI Analyst",
      "Data Scientist",
      "Python",
      "SQL",
      "Power BI",
      "Tableau",
      "Machine Learning",
      "Data Analytics Portfolio",
      "Business Intelligence",
      "Analytics Consultant",
      "Data Analyst Portfolio India",
    ],
  },
};

/** Navigation items */
export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

/** Professional titles for typewriter rotation */
export const professionalTitles: string[] = [
  "Data Analyst",
  "Business Analyst",
  "BI Analyst",
  "Aspiring Data Scientist",
  "Analytics Consultant",
];

/** Hero animated stats */
export const heroStats: HeroStat[] = [
  { label: "Projects Completed", value: 13, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "+" },
  { label: "Analytics Tools", value: 15, suffix: "+" },
];

/** Floating dashboard cards for hero background */
export const floatingCards: FloatingCard[] = [
  {
    id: "revenue-kpi",
    type: "kpi",
    title: "Revenue",
    value: "$1.28M",
    change: "+14%",
    trend: "up",
    delay: 0.5,
    position: { x: -35, y: -20 },
  },
  {
    id: "retention",
    type: "metric",
    title: "Customer Retention",
    value: "92%",
    change: "+4%",
    trend: "up",
    delay: 1.2,
    position: { x: 30, y: -15 },
  },
  {
    id: "growth",
    type: "metric",
    title: "User Growth",
    value: "+18%",
    change: "Q4 2025",
    delay: 0.8,
    position: { x: -30, y: 25 },
  },
  {
    id: "sql-query",
    type: "code",
    title: "SQL Query",
    code: `SELECT Region,\n  SUM(Sales) AS Total\nFROM Orders\nGROUP BY Region\nORDER BY Total DESC;`,
    delay: 1.5,
    position: { x: 35, y: 20 },
  },
  {
    id: "forecast",
    type: "chart",
    title: "Sales Forecast",
    value: "▁▂▃▅▆▇█▇▆▅▆▇",
    delay: 2.0,
    position: { x: -20, y: 40 },
  },
  {
    id: "conversion",
    type: "kpi",
    title: "Conversion Rate",
    value: "3.8%",
    change: "+0.6%",
    trend: "up",
    delay: 1.8,
    position: { x: 25, y: -35 },
  },
];

/** Loading screen terminal lines */
export const loadingLines: string[] = [
  "Initializing Analytics Engine...",
  "Loading Business Intelligence Modules...",
  "Preparing Data Pipelines...",
  "Connecting Neural Network...",
  "Optimizing Dashboard...",
  "Launching Portfolio...",
];

/** About section content */
export const aboutContent = {
  heading: "About Me",
  paragraphs: [
    "I am a passionate Data Analyst and aspiring Data Scientist with a strong foundation in Business Intelligence, Data Analytics, SQL, Python, Machine Learning, and Dashboard Development.",
    "I thrive on transforming raw datasets into meaningful business insights that drive smarter, data-backed decision-making. I have hands-on experience building analytics dashboards, machine learning projects, predictive models, and scalable business applications using modern analytical tools.",
    "I truly believe that data tells powerful stories, and my ultimate goal is to translate complex information into clear, simple, and actionable insights. I love tackling real-world business challenges head-on through visualization, analytics, automation, and machine learning.",
    "I am constantly learning emerging technologies and pushing my boundaries to build scalable, high-impact data-driven solutions.",
  ],
  careerGoal: "Become an exceptional Data Scientist capable of solving complex business problems at scale.",
  status: "Immediate Joiner",
};

/** About section animated statistics */
export const aboutStats: HeroStat[] = [
  { label: "Projects", value: 13, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "+" },
  { label: "Dashboards", value: 8, suffix: "+" },
  { label: "ML Models", value: 4, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
];
