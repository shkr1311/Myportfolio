/* ============================================
   Krishna Sharma Portfolio — Skills Data
   Categorized skills with proficiency levels
   ============================================ */

import { type SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "programming",
    label: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", proficiency: 90, category: "programming" },
      { name: "SQL", proficiency: 95, category: "programming" },
      { name: "R", proficiency: 72, category: "programming" },
      { name: "JavaScript", proficiency: 65, category: "programming" },
      { name: "VBA", proficiency: 60, category: "programming" },
    ],
  },
  {
    category: "visualization",
    label: "Visualization",
    icon: "BarChart3",
    skills: [
      { name: "Power BI", proficiency: 92, category: "visualization" },
      { name: "Tableau", proficiency: 85, category: "visualization" },
      { name: "Matplotlib", proficiency: 82, category: "visualization" },
      { name: "Seaborn", proficiency: 80, category: "visualization" },
      { name: "Plotly", proficiency: 75, category: "visualization" },
    ],
  },
  {
    category: "data-science",
    label: "Data Science",
    icon: "Brain",
    skills: [
      { name: "Pandas", proficiency: 92, category: "data-science" },
      { name: "NumPy", proficiency: 88, category: "data-science" },
      { name: "Scikit-learn", proficiency: 78, category: "data-science" },
      { name: "TensorFlow", proficiency: 62, category: "data-science" },
      { name: "Statistical Analysis", proficiency: 85, category: "data-science" },
    ],
  },
  {
    category: "databases",
    label: "Databases",
    icon: "Database",
    skills: [
      { name: "MySQL", proficiency: 90, category: "databases" },
      { name: "PostgreSQL", proficiency: 82, category: "databases" },
      { name: "MongoDB", proficiency: 68, category: "databases" },
      { name: "SQLite", proficiency: 85, category: "databases" },
      { name: "Google BigQuery", proficiency: 70, category: "databases" },
    ],
  },
  {
    category: "tools",
    label: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      { name: "Excel / Sheets", proficiency: 95, category: "tools" },
      { name: "Jupyter Notebook", proficiency: 92, category: "tools" },
      { name: "Git & GitHub", proficiency: 80, category: "tools" },
      { name: "Google Analytics", proficiency: 78, category: "tools" },
      { name: "Streamlit", proficiency: 75, category: "tools" },
    ],
  },
];
