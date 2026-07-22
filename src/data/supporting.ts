/* ============================================
   Krishna Sharma Portfolio — Real Data
   Education, Experience, Certs, Achievements
   ============================================ */

import { type Education, type Certificate, type Achievement, type SocialLink } from "@/types";

/* ── Education ────────────────────────────── */
export const education: Education[] = [
  {
    id: "btech",
    degree: "Bachelor of Technology",
    field: "Computer Science & Business Systems",
    institution: "Gyan Ganga Institute of Technology & Sciences",
    location: "Jabalpur, Madhya Pradesh, India",
    startYear: 2022,
    endYear: 2026,
    gpa: "8.11 CGPA",
    highlights: [
      "Specialized in Computer Science, Business Systems, Data Analytics",
      "Machine Learning, Cloud Computing, Database Management Systems",
      "Software Engineering & Business Intelligence",
    ],
  },
  {
    id: "higher-secondary",
    degree: "Higher Secondary (XII)",
    field: "PCM — Physics, Chemistry, Mathematics",
    institution: "Saraswati Vidya Mandir Senior Secondary School",
    location: "India",
    startYear: 2020,
    endYear: 2022,
    gpa: "81%",
    highlights: [],
  },
  {
    id: "secondary",
    degree: "Secondary (X)",
    field: "General Studies",
    institution: "Pooja Public School",
    location: "India",
    startYear: 2018,
    endYear: 2020,
    gpa: "78%",
    highlights: [],
  },
];

/* ── Experience & Training ────────────────── */
export interface TrainingExperience {
  id: string;
  role: string;
  organization: string;
  type: "virtual-experience" | "industrial-training" | "training";
  duration?: string;
  description: string;
  skills: string[];
}

export const experiences: TrainingExperience[] = [
  {
    id: "forage-viz",
    role: "Data Visualization Virtual Experience",
    organization: "Forage",
    type: "virtual-experience",
    description:
      "Completed a virtual job simulation focused on business storytelling, dashboard creation, data interpretation, and presenting actionable insights using visualization techniques.",
    skills: [
      "Data Visualization",
      "Business Insights",
      "Dashboard Design",
      "Presentation",
      "Analytical Thinking",
    ],
  },
  {
    id: "drdo-training",
    role: "Industrial Training — Steganography",
    organization: "Defence Research & Development Organisation (DRDO)",
    type: "industrial-training",
    duration: "3 Months",
    description:
      "Completed industrial training focused on secure data hiding techniques, image processing concepts, and software development using C++.",
    skills: [
      "Steganography",
      "Image Processing",
      "C++",
      "Data Security",
      "Software Development",
    ],
  },
  {
    id: "bbaitt-aiml",
    role: "AI & Machine Learning Training",
    organization: "BBAITT, Jabalpur",
    type: "training",
    duration: "5 Days",
    description:
      "Intensive training covering Machine Learning fundamentals, Artificial Intelligence concepts, model building workflows, and Data Science foundations.",
    skills: [
      "Machine Learning",
      "Artificial Intelligence",
      "Model Building",
      "Data Science Fundamentals",
    ],
  },
];

/* ── Certifications ───────────────────────── */
export const certificates: Certificate[] = [
  {
    id: "nptel-python",
    title: "Data Analytics with Python",
    issuer: "NPTEL (IIT Certified)",
    date: "2024",
    skills: ["Python", "Data Analytics", "Pandas", "NumPy", "Visualization"],
  },
  {
    id: "cisco-c",
    title: "C Essentials",
    issuer: "Cisco",
    date: "2023",
    skills: ["C Programming", "Algorithms", "Data Structures"],
  },
  {
    id: "drdo-cert",
    title: "Industrial Training Certificate",
    issuer: "DRDO",
    date: "2024",
    skills: ["Steganography", "Image Processing", "C++"],
  },
  {
    id: "forage-cert",
    title: "Data Visualization Virtual Experience",
    issuer: "Forage",
    date: "2024",
    skills: ["Data Visualization", "Business Insights", "Dashboard Design"],
  },
  {
    id: "bbaitt-cert",
    title: "AI & Machine Learning Training",
    issuer: "BBAITT",
    date: "2024",
    skills: ["Machine Learning", "AI", "Model Building"],
  },
];

/* ── Achievements ─────────────────────────── */
export const achievements: Achievement[] = [
  {
    id: "hackbyte-winner",
    title: "Winner — HACKBYTE 3.0",
    description:
      "Won Best Use of Gemini API at HACKBYTE 3.0 hackathon, building an innovative AI-powered solution.",
    date: "2025",
    icon: "Trophy",
    category: "competition",
  },
  {
    id: "design-patent",
    title: "Design Patent",
    description:
      "Filed and received a Design Patent for a Smart Temperature Control Water Geyser — an innovative IoT-enabled solution.",
    date: "2024",
    icon: "Award",
    category: "award",
  },
  {
    id: "drdo-achievement",
    title: "Industrial Training — DRDO",
    description:
      "Successfully completed 3-month industrial training at the Defence Research & Development Organisation.",
    date: "2024",
    icon: "Shield",
    category: "recognition",
  },
  {
    id: "continuous-learning",
    title: "Continuous Learning",
    description:
      "Earned multiple industry certifications including NPTEL (IIT), Cisco, Forage, and specialized AI/ML training.",
    date: "2023–2025",
    icon: "GraduationCap",
    category: "recognition",
  },
];

/* ── Social Links ─────────────────────────── */
export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/krishnasharma",
    icon: "Linkedin",
    label: "Connect on LinkedIn",
  },
  {
    name: "GitHub",
    url: "https://github.com/krishnasharma",
    icon: "Github",
    label: "View GitHub Profile",
  },
  {
    name: "Email",
    url: "mailto:krishna.sharma@email.com",
    icon: "Mail",
    label: "Send Email",
  },
];

/* ── Technology Stack (Grouped) ───────────── */
export interface TechGroup {
  category: string;
  icon: string;
  items: string[];
}

export const techStack: TechGroup[] = [
  {
    category: "Programming",
    icon: "Code2",
    items: ["Python", "SQL"],
  },
  {
    category: "Analytics",
    icon: "BarChart3",
    items: ["Power BI", "Tableau", "Looker Studio", "Excel"],
  },
  {
    category: "Libraries",
    icon: "Library",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "Streamlit"],
  },
  {
    category: "Databases",
    icon: "Database",
    items: ["MySQL", "SQLite", "Oracle 10g", "MongoDB"],
  },
  {
    category: "Developer Tools",
    icon: "Wrench",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab", "PyCharm"],
  },
];

/* ── Core Skill Cards ─────────────────────── */
export interface CoreSkill {
  title: string;
  icon: string;
  items: string[];
}

export const coreSkills: CoreSkill[] = [
  {
    title: "Data Analytics",
    icon: "Search",
    items: ["EDA", "Data Cleaning", "Feature Engineering", "Business Insights", "Visualization"],
  },
  {
    title: "Business Intelligence",
    icon: "TrendingUp",
    items: ["Power BI", "Tableau", "KPI Reporting", "Dashboard Development"],
  },
  {
    title: "Machine Learning",
    icon: "Brain",
    items: ["Regression", "Classification", "Model Evaluation", "Prediction"],
  },
  {
    title: "SQL",
    icon: "Database",
    items: ["Complex Queries", "Joins", "Subqueries", "Aggregation", "Window Functions"],
  },
  {
    title: "Python",
    icon: "Code2",
    items: ["Automation", "Data Processing", "Visualization", "Libraries"],
  },
  {
    title: "Business Skills",
    icon: "Briefcase",
    items: ["Critical Thinking", "Problem Solving", "Communication", "Stakeholder Reporting"],
  },
];

/* ── Recruiter Highlights ─────────────────── */
export const recruiterHighlights: string[] = [
  "Immediate Joiner",
  "Open to Data Analyst Roles",
  "Open to Business Analyst Roles",
  "Open to BI Analyst Roles",
  "Available Across India",
  "Resume Ready",
];
