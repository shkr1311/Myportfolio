/* ============================================
   Krishna Sharma Portfolio — Design Constants
   Animation configs, breakpoints, chart colors
   ============================================ */

/** Breakpoints (px) matching Tailwind defaults */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/** 8-point spacing grid */
export const SPACING = {
  1: 8,
  2: 16,
  3: 24,
  4: 32,
  5: 40,
  6: 48,
  8: 64,
  10: 80,
  12: 96,
  16: 128,
  20: 160,
  24: 192,
} as const;

/** Animation duration constants (seconds) */
export const DURATION = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  slower: 0.8,
  cinematic: 1.2,
} as const;

/** GSAP easing presets */
export const EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  cinematic: "power4.out",
  spring: "elastic.out(1, 0.5)",
  smooth: "sine.inOut",
} as const;

/** Framer Motion transition presets */
export const TRANSITIONS = {
  fast: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
  normal: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  slow: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  cinematic: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  spring: { type: "spring", stiffness: 100, damping: 20 },
} as const;

/** Chart color palette */
export const CHART_COLORS = {
  primary: "#00E5FF",
  secondary: "#5EEAD4",
  highlight: "#38BDF8",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  muted: "#64748B",
  grid: "rgba(255, 255, 255, 0.06)",
  label: "#94A3B8",
} as const;

/** Project category colors */
export const CATEGORY_COLORS: Record<string, string> = {
  "analytics-dashboard": "#00E5FF",
  "machine-learning": "#A78BFA",
  "business-intelligence": "#5EEAD4",
  python: "#FBBF24",
  "power-bi": "#F59E0B",
  tableau: "#38BDF8",
  sql: "#60A5FA",
  streamlit: "#EF4444",
  "web-application": "#10B981",
  research: "#C084FC",
} as const;

/** Three.js scene configuration */
export const THREE_CONFIG = {
  particleCount: 1200,
  particleCountMobile: 400,
  connectionDistance: 150,
  connectionDistanceMobile: 100,
  maxConnections: 5,
  cameraPosition: { x: 0, y: 0, z: 50 },
  fogNear: 30,
  fogFar: 100,
  mouseInfluence: 0.002,
  rotationSpeed: 0.0002,
  particleSize: 2,
  particleSizeMobile: 1.5,
  accentColor: "#00E5FF",
  secondaryColor: "#5EEAD4",
  backgroundColor: "#05070A",
} as const;

/** Loading screen config */
export const LOADING_CONFIG = {
  typingSpeed: 35,
  linePause: 200,
  totalDuration: 3000,
  fadeOutDuration: 800,
} as const;

/** Custom cursor config */
export const CURSOR_CONFIG = {
  dotSize: 8,
  ringSize: 40,
  ringSizeHover: 64,
  dotSpeed: 0.25,
  ringSpeed: 0.12,
  color: "#00E5FF",
} as const;

/** Navigation config */
export const NAV_CONFIG = {
  scrollThreshold: 100,
  hideThreshold: 50,
} as const;

/** Section IDs for scroll tracking */
export const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "achievements",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
