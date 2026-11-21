export interface TechnologyItem {
  name: string;
}

export interface TechnologyCategory {
  title: string;
  items: TechnologyItem[];
}

export const technologyCategories: TechnologyCategory[] = [
  {
    title: "Frontend Development",
    items: [
      { name: "Next.js" },
      { name: "React" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend & Database",
    items: [
      { name: "Python" },
      { name: "Django" },
      { name: "FastAPI" },
      { name: "PostgreSQL" },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    items: [
      { name: "Amazon Web Services (AWS)" },
      { name: "Google Cloud Platform (GCP)" },
      { name: "DNS" },
      { name: "SSL" },
      { name: "VPN" },
      { name: "Disaster Recovery" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Vercel" },
      { name: "Cursor" },
      { name: "Claude Code" },
    ],
  },
];

export const expertiseAreas = [
  "Cloud Infrastructure & Security",
  "SaaS Application Development",
  "Spend Management Software",
  "Workforce & Attendance Systems",
  "Dashboard Development",
  "Workflow Automation",
  "AI Integrations",
  "Web Application Development",
];
