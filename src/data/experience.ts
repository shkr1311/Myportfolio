/* ============================================
   Krishna Sharma Portfolio — Experience Data
   ============================================ */

import { type Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "data-analyst-intern",
    role: "Data Analyst Intern",
    company: "TechVista Solutions",
    location: "Bangalore, India",
    type: "internship",
    startDate: "Jan 2025",
    endDate: "Jun 2025",
    description:
      "Analyzed business data and built interactive dashboards to support strategic decision-making across sales and marketing teams.",
    highlights: [
      "Built 8+ Power BI dashboards tracking $5M+ in revenue across multiple business units",
      "Wrote complex SQL queries optimizing report generation time by 60%",
      "Developed Python automation scripts reducing manual data cleaning by 15 hours/week",
      "Collaborated with cross-functional teams to define KPIs and data requirements",
    ],
    techStack: ["Python", "SQL", "Power BI", "Excel", "Pandas"],
  },
  {
    id: "freelance-analyst",
    role: "Freelance Data Analyst",
    company: "Self-Employed",
    location: "Remote",
    type: "freelance",
    startDate: "Jun 2024",
    endDate: "Dec 2024",
    description:
      "Provided data analysis and visualization services to small businesses and startups, delivering actionable insights from their data.",
    highlights: [
      "Delivered 5+ end-to-end analytics projects for clients across e-commerce and SaaS",
      "Created automated reporting pipelines reducing client reporting effort by 70%",
      "Built predictive models achieving 85%+ accuracy for customer behavior analysis",
      "Designed Tableau dashboards increasing client data literacy and self-service analytics",
    ],
    techStack: ["Python", "Tableau", "SQL", "Excel", "Streamlit"],
  },
  {
    id: "research-assistant",
    role: "Data Research Assistant",
    company: "University Research Lab",
    location: "India",
    type: "internship",
    startDate: "Jan 2024",
    endDate: "May 2024",
    description:
      "Assisted professors in data collection, statistical analysis, and visualization for academic research publications.",
    highlights: [
      "Processed and cleaned datasets with 500K+ records for research studies",
      "Performed statistical hypothesis testing and regression analysis using R and Python",
      "Created publication-quality visualizations using Matplotlib and Seaborn",
      "Co-authored a research paper on predictive analytics in healthcare",
    ],
    techStack: ["R", "Python", "SPSS", "Excel", "Matplotlib"],
  },
];
