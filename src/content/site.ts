export const siteConfig = {
  name: "Zarrar Ahmad",
  title: "Zarrar Ahmad | Infrastructure, Cloud Ops & SaaS",
  description:
    "Zarrar Ahmad is an Infrastructure and Cloud Operations Manager who builds and operates SaaS products across spend management, workforce attendance, dashboards and business automation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zarrar-ahmad.vercel.app",
  email: "izarrar124@gmail.com",
  phone: "+92 333 4143038",
  phoneHref: "tel:+923334143038",
  location: "Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/zarrar-ahmad-401461179/",
  github: "https://github.com/izarrar124-svg",
  photo: {
    src: "/images/zarrar-ahmad.jpg",
    alt: "Zarrar Ahmad",
  },
  availability: {
    available: true,
    label: "Available for Opportunities",
  },
  tagline: "Infrastructure & Cloud Ops · SaaS Builder",
  role: "Infrastructure and Cloud Ops Manager",
  headline: "I build SaaS and infrastructure that businesses run on.",
  intro:
    "Give me the operational problem — spend, attendance, reporting, uptime — and I'll help ship the product and the platform underneath it: scope, architecture, delivery and the release button.",
  nav: [
    { label: "Work", href: "/#work", shortcut: "W" },
    { label: "Stack", href: "/#technologies", shortcut: "S" },
    { label: "Approach", href: "/#approach", shortcut: "P" },
    { label: "About", href: "/#about", shortcut: "A" },
    { label: "Contact", href: "/#contact", shortcut: "C" },
  ],
  stats: [
    { value: "5+", label: "products shipping" },
    { value: "2", label: "clouds operated" },
    { value: "6+", label: "years in IT ops" },
    { value: "Live", label: "SaaS in production" },
  ],
  statusFeed: [
    {
      source: "Xorora Procure",
      time: "now",
      message: "Spend requests and approvals running in production.",
    },
    {
      source: "Xorora Punch",
      time: "live",
      message: "Shift attendance syncing for real workforce schedules.",
    },
    {
      source: "Opervia",
      time: "shipped",
      message: "Multi-location ops reporting is live for operators.",
    },
  ],
} as const;
