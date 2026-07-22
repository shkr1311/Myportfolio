import { type Project, type ProjectCategory } from "@/types";

/* ── Category Metadata ────────────────────── */
export interface CategoryMeta {
  id: string;
  label: string;
  color: string;
}

export const categoryMeta: CategoryMeta[] = [
  { id: "business-intelligence", label: "Business Intelligence", color: "#00E5FF" }, // Accent
  { id: "machine-learning", label: "Machine Learning", color: "#10B981" }, // Success
  { id: "analytics", label: "Data Analytics", color: "#F59E0B" }, // Warning
  { id: "python", label: "Python", color: "#38BDF8" }, // Highlight
  { id: "sql", label: "SQL", color: "#8B5CF6" }, // Purple
  { id: "web-app", label: "Web Applications", color: "#EF4444" }, // Error/Red
];

/* ── Exact Project List Required ────────────
   1. Retail Sales Analytics Dashboard (Featured)
   2. Telecom Churn Prediction Model (Featured)
   3. Stock Market Dashboard (Featured)
   4. Contract Management Dashboard (Featured)
   5. IPL Prediction Model (ChaseIQ) (Featured)
   6. Diwali Sales Analysis (Featured)
   7. Survey App
   8. Finnova
   9. Telecom KPI Dashboard
   10. Professional Risk Meter
   11. CAPM
   12. University Timetable Management System
   13. 2023 Cricket World Cup Dashboard
   14. Super Store Sales Dashboard
────────────────────────────────────────────── */

export const projects: Project[] = [
  // ── FEATURED PROJECTS ──────────────────────────────────────────
  {
    id: "retail-sales-dashboard",
    title: "Retail Sales Analytics Dashboard",
    category: "business-intelligence",
    description: "An interactive dashboard analyzing retail sales performance, customer behavior, product trends, regional performance, KPIs, and revenue insights to support business decision-making.",
    thumbnail: "/images/projects/retail-sales.png",
    techStack: ["Power BI", "SQL", "Excel", "DAX"],
    featured: true,
    github: "https://github.com/krishnasharma/retail-sales-dashboard",
    liveDemo: "",
    metrics: [
      { label: "Revenue Analyzed", value: "$1.2M+", trend: "up" },
      { label: "Data Rows", value: "150K+", trend: "neutral" },
      { label: "Insights Generated", value: "25+", trend: "up" },
    ],
    caseStudy: {
      overview: "A comprehensive retail analytics solution designed to provide executives with real-time visibility into sales performance across multiple regions and product categories.",
      problem: "The client was struggling to track sales performance across disparate regions, relying on static Excel reports that were updated weekly, leading to delayed decision-making.",
      solution: "Developed an automated Power BI dashboard connected to a SQL database, transforming raw sales data into actionable KPIs, trend analysis, and regional heatmaps.",
      workflow: ["Data Extraction (SQL)", "Data Cleaning (Excel)", "Data Modeling (DAX)", "Dashboard Design", "Stakeholder Review"],
      keyFeatures: ["Revenue & Profit KPIs", "Regional Performance Heatmap", "Customer Segmentation", "Product Sales Trend"],
      challenges: "Handling messy legacy data with inconsistent product categorization required complex SQL transformations and DAX measures to ensure accurate reporting.",
      outcome: "Reduced reporting time by 80% and enabled regional managers to identify underperforming stores instantly."
    }
  },
  {
    id: "telecom-churn",
    title: "Telecom Churn Prediction Model",
    category: "machine-learning",
    description: "Predict customer churn using historical customer behavior, demographics, and account information.",
    thumbnail: "/images/projects/telecom-churn.png",
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Machine Learning"],
    featured: true,
    github: "https://github.com/krishnasharma/telecom-churn",
    liveDemo: "",
    metrics: [
      { label: "Model Accuracy", value: "89%", trend: "up" },
      { label: "Features", value: "24", trend: "neutral" },
      { label: "Dataset Size", value: "7K+", trend: "neutral" },
    ],
    caseStudy: {
      overview: "An end-to-end machine learning project aimed at identifying telecom customers at high risk of churning, allowing for proactive retention strategies.",
      problem: "Customer acquisition costs were rising, and the company needed a way to predict which customers were likely to cancel their subscriptions before they actually did.",
      solution: "Built a classification model (Random Forest/XGBoost) to predict churn probability based on tenure, monthly charges, and service usage patterns.",
      workflow: ["Exploratory Data Analysis (EDA)", "Feature Engineering", "Data Cleaning", "Model Training", "Evaluation", "Prediction"],
      keyFeatures: ["Confusion Matrix Analysis", "ROC Curve Visualization", "Feature Importance Ranking", "Prediction Pipeline"],
      challenges: "Dealing with an imbalanced dataset (fewer churners than non-churners) required applying SMOTE techniques to improve model recall.",
      outcome: "Successfully identified the top 3 factors driving churn (month-to-month contracts, lack of tech support, high monthly charges)."
    }
  },
  {
    id: "stock-market-dashboard",
    title: "Stock Market Dashboard",
    category: "analytics",
    description: "Interactive dashboard for stock analysis featuring moving averages, risk assessment, and trend visualization.",
    thumbnail: "/images/projects/stock-market.png",
    techStack: ["Python", "Streamlit", "Pandas", "Finance APIs"],
    featured: true,
    github: "https://github.com/krishnasharma/stock-market-dashboard",
    liveDemo: "https://krishnasharma-stocks.streamlit.app",
    metrics: [
      { label: "Real-time Data", value: "Yes", trend: "up" },
      { label: "Indicators", value: "10+", trend: "neutral" },
    ],
    caseStudy: {
      overview: "A real-time financial dashboard allowing users to track stock performance, analyze historical trends, and calculate risk metrics.",
      problem: "Retail investors often lack access to simple, consolidated views of technical indicators and risk metrics without paying for premium platforms.",
      solution: "Created a Streamlit web application that pulls live data via Finance APIs and visualizes key metrics interactively.",
      workflow: ["API Integration", "Data Transformation (Pandas)", "UI/UX Design", "Interactive Charting", "Deployment"],
      keyFeatures: ["Moving Averages (SMA/EMA)", "Candlestick Charts", "Return vs Risk Analysis", "Interactive Date Filtering"],
      challenges: "Ensuring low latency when fetching and rendering large volumes of historical stock data in the browser.",
      outcome: "Deployed a fast, accessible web app used by peers for quick technical analysis."
    }
  },
  {
    id: "contract-management",
    title: "Contract Management Dashboard",
    category: "business-intelligence",
    description: "Business contract tracking focusing on lifecycle management, risk assessment, and expiry alerts.",
    thumbnail: "/images/projects/contract.png",
    techStack: ["Power BI", "Excel", "Data Modeling"],
    featured: true,
    github: "https://github.com/krishnasharma/contract-dashboard",
    liveDemo: "",
    metrics: [
      { label: "Contracts", value: "5,000+", trend: "neutral" },
      { label: "Risk Flags", value: "Active", trend: "up" },
    ],
    caseStudy: {
      overview: "A comprehensive dashboard for legal and procurement teams to monitor enterprise contract lifecycles and compliance risks.",
      problem: "Contracts were managed in disconnected spreadsheets, causing missed renewal deadlines and unmitigated compliance risks.",
      solution: "Centralized contract data into a modern UI dashboard with automated risk scoring and expiry alerts.",
      workflow: ["Requirements Gathering", "Data Consolidation", "KPI Definition", "Dashboard Prototyping", "Final Delivery"],
      keyFeatures: ["Contract Lifecycle Tracking", "Risk Exposure Analysis", "Expiry Alerts & Forecasting", "Vendor Performance"],
      challenges: "Standardizing unstructured contract data (dates, values, terms) from various regional offices.",
      outcome: "Provided clear visibility into upcoming renewals, potentially saving the business from costly auto-renewals of unused services."
    }
  },
  {
    id: "ipl-prediction",
    title: "IPL Prediction Model (ChaseIQ)",
    category: "machine-learning",
    description: "Predict IPL match outcomes using historical analysis, team comparisons, and win probability visualization.",
    thumbnail: "/images/projects/ipl.png",
    techStack: ["Python", "Machine Learning", "Pandas", "Streamlit"],
    featured: true,
    github: "https://github.com/krishnasharma/ipl-prediction",
    liveDemo: "https://chaseiq.streamlit.app",
    metrics: [
      { label: "Matches Analyzed", value: "800+", trend: "neutral" },
      { label: "Win Probability", value: "Dynamic", trend: "up" },
    ],
    caseStudy: {
      overview: "ChaseIQ is a predictive analytics application that calculates the real-time win probability of an IPL team during a run chase.",
      problem: "Cricket fans and analysts need a data-driven way to evaluate a team's chances of winning during the second innings based on current match conditions.",
      solution: "Developed a Logistic Regression model trained on ball-by-ball historical IPL data to output a win probability percentage.",
      workflow: ["Data Extraction (Kaggle)", "Extensive Feature Engineering", "Model Selection", "Web App Integration", "Deployment"],
      keyFeatures: ["Historical Team Comparison", "Live Match Scenario Input", "Dynamic Win Probability Visuals", "Venue Statistics"],
      challenges: "Calculating complex features like current run rate, required run rate, and wickets left dynamically for every ball in the training set.",
      outcome: "Created a highly engaging Streamlit app that visually represents the shifting momentum of a T20 cricket match."
    }
  },
  {
    id: "diwali-sales",
    title: "Diwali Sales Analysis",
    category: "python",
    description: "Exploratory Data Analysis identifying customer behavior, top-selling products, profitable customer segments, and seasonal sales trends.",
    thumbnail: "/images/projects/diwali.png",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    featured: true,
    github: "https://github.com/krishnasharma/diwali-sales",
    liveDemo: "",
    metrics: [
      { label: "Records", value: "11K+", trend: "neutral" },
      { label: "Visualizations", value: "15+", trend: "up" },
    ],
    caseStudy: {
      overview: "An in-depth Exploratory Data Analysis (EDA) project focusing on consumer purchasing patterns during India's biggest festival season.",
      problem: "Retailers needed to understand which demographic segments drove the most revenue to optimize future marketing campaigns.",
      solution: "Utilized Python libraries to clean the dataset and generate visual insights regarding gender, age, occupation, and geographical sales distribution.",
      workflow: ["Data Import & Cleaning", "Missing Value Treatment", "Univariate Analysis", "Bivariate Analysis", "Insight Generation"],
      keyFeatures: ["Customer Demographics Profiling", "Correlation Matrix", "Heatmaps & Bar Charts", "Category Profitability"],
      challenges: "Handling null values in critical demographic columns without skewing the overall distribution of the dataset.",
      outcome: "Discovered that married women in the 26-35 age group from IT and Healthcare sectors were the primary drivers of sales."
    }
  },
  
  // ── STANDARD PROJECTS ──────────────────────────────────────────
  {
    id: "telecom-kpi",
    title: "Telecom KPI Dashboard",
    category: "business-intelligence",
    description: "Dashboard tracking critical telecom metrics like ARPU, churn rate, and network uptime.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["Power BI", "SQL", "Excel"],
    featured: false,
    github: "https://github.com/krishnasharma/telecom-kpi",
    liveDemo: "",
    metrics: []
  },
  {
    id: "survey-app",
    title: "Survey App",
    category: "web-app",
    description: "Full-stack web application for creating, distributing, and analyzing user surveys.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["React", "Next.js", "Tailwind CSS"],
    featured: false,
    github: "https://github.com/krishnasharma/survey-app",
    liveDemo: "",
    metrics: []
  },
  {
    id: "finnova",
    title: "Finnova",
    category: "web-app",
    description: "Financial management application for tracking personal expenses and investments.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["React", "Node.js", "MongoDB"],
    featured: false,
    github: "https://github.com/krishnasharma/finnova",
    liveDemo: "",
    metrics: []
  },
  {
    id: "capm",
    title: "CAPM",
    category: "analytics",
    description: "Financial modeling tool implementing the Capital Asset Pricing Model to calculate expected returns.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["Python", "Pandas", "Finance"],
    featured: false,
    github: "https://github.com/krishnasharma/capm-model",
    liveDemo: "",
    metrics: []
  },
  {
    id: "risk-meter",
    title: "Professional Risk Meter",
    category: "machine-learning",
    description: "Predictive model assessing professional risk scores based on industry trends and personal metrics.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["Python", "Scikit-learn", "Streamlit"],
    featured: false,
    github: "https://github.com/krishnasharma/risk-meter",
    liveDemo: "",
    metrics: []
  },
  {
    id: "timetable-system",
    title: "University Timetable Management System",
    category: "web-app",
    description: "Automated scheduling system resolving conflicts for university lecture halls and professors.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["Python", "Algorithms", "SQL"],
    featured: false,
    github: "https://github.com/krishnasharma/timetable-system",
    liveDemo: "",
    metrics: []
  },
  {
    id: "cwc-2023",
    title: "2023 Cricket World Cup Dashboard",
    category: "business-intelligence",
    description: "Comprehensive analytics dashboard analyzing player performance, team standings, and match statistics for the 2023 CWC.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["Power BI", "Data Visualization"],
    featured: false,
    github: "https://github.com/krishnasharma/cwc-2023",
    liveDemo: "",
    metrics: []
  },
  {
    id: "superstore-sales",
    title: "Super Store Sales Dashboard",
    category: "business-intelligence",
    description: "Sales and profit analysis across different product categories, regions, and customer segments for a retail superstore.",
    thumbnail: "/images/projects/placeholder.png",
    techStack: ["Tableau", "Data Analysis", "Excel"],
    featured: false,
    github: "https://github.com/krishnasharma/superstore-sales",
    liveDemo: "",
    metrics: []
  }
];
