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
  nav: [
    { label: "Home", href: "/#home" },
    { label: "Work", href: "/#work" },
    { label: "Technologies", href: "/#technologies" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
