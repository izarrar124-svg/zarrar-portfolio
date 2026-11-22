import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "xorora-procure",
    name: "Xorora Procure",
    category: "Spend Management SaaS",
    shortDescription:
      "Purchase requests, sequential approvals and completed spend in one place — with a RAG spend assistant grounded in live ledger and report data.",
    thumbnail: {
      src: "/projects/xorora-procure/hero.png",
      alt: "Xorora Procure marketing site and product dashboard overview",
    },
    gallery: [
      {
        src: "/projects/xorora-procure/hero.png",
        alt: "Xorora Procure homepage with dashboard preview",
      },
      {
        src: "/projects/xorora-procure/hero.webp",
        alt: "Xorora Procure dashboard product shot",
      },
    ],
    technologies: ["Next.js", "React", "PostgreSQL"],
    role: "Infrastructure & Product Delivery",
    url: "https://procure.xorora.com",
    featured: true,
    status: "live",
    caseStudy: {
      overview:
        "Xorora Procure is a procurement and spend management SaaS product for raising purchase requests, running sequential approvals, recording completed purchases and reviewing spend — with an in-product RAG assistant for questions grounded in the organisation’s live ledger and report context.",
      problem:
        "Purchasing teams often chase request details over email, lose visibility in approval chains, and keep completed spend stuck in spreadsheets — making it harder for finance and leadership to see where money is going.",
      objectives: [
        "Keep purchase requests, approvals and recorded spend visible in one product",
        "Support sequential approval workflows based on organisation setup",
        "Give teams spend reporting and a grounded RAG assistant without a separate AI workspace",
      ],
      solution:
        "Xorora Procure covers request → approve → record purchase → report. Staff raise structured requests, approvers work from an inbox, procurement logs completed buys, and authorised users can ask natural-language questions answered from live expense and report context.",
      features: [
        "Structured purchase requests with category, priority, cost estimate and line items",
        "Sequential approval inbox with approve, reject or send-back comments",
        "Procurement queue to record vendor, final amount, invoice reference and notes",
        "Spend reporting by department, category and month with CSV, Excel or PDF export",
        "RAG spend assistant grounded in the organisation’s live ledger and report data",
      ],
      contribution:
        "I worked on building and refining the software product, focusing on practical procurement workflows, reporting surfaces and the product experience around spend visibility.",
      approach:
        "Developed as a modern web application with a clear request-to-report flow, admin-controlled roles and workflows, and iterative delivery of the capabilities that purchasing teams use day to day.",
    },
  },
  {
    slug: "xorora-punch",
    name: "Xorora Punch",
    category: "Workforce & Attendance SaaS",
    shortDescription:
      "Attendance and payroll support for real shift work — biometric sync, geofenced check-in, leave, compensation sheets and branded salary slips.",
    thumbnail: {
      src: "/projects/xorora-punch/hero.png",
      alt: "Xorora Punch attendance product homepage",
    },
    gallery: [
      {
        src: "/projects/xorora-punch/hero.png",
        alt: "Xorora Punch — Attendance built for real shift work",
      },
    ],
    technologies: ["Next.js", "React", "PostgreSQL"],
    role: "Infrastructure & Product Delivery",
    url: "https://ams.xorora.com",
    featured: true,
    status: "live",
    caseStudy: {
      overview:
        "Xorora Punch is an attendance and workforce SaaS product built for shift-based teams. It brings punches, leave, compensation sheets, salary slips and HR reporting into one place, timed in Pakistan Standard Time (Asia/Karachi).",
      problem:
        "Shift-based organisations often split attendance, leave and payroll prep across machines, spreadsheets and disconnected tools — making check-ins, deductions and month-end slips harder to keep accurate and visible.",
      objectives: [
        "Support reliable attendance capture for real shift schedules",
        "Connect punches, leave and payroll-ready sheets in one workspace",
        "Give HR reporting and branded salary slips when payroll is ready",
      ],
      solution:
        "Xorora Punch combines biometric machine sync, geofenced check-in, flexible shifts, meal breaks, leave management, compensation sheet uploads, branded PDF salary slips and admin reporting for HR.",
      features: [
        "Biometric machine sync with ZKTime terminals",
        "Geofenced check-in and check-out at the office",
        "Flexible day, afternoon and evening shift timing",
        "Scheduled meal breaks with live warnings",
        "Leave management with quotas, balances and approvals",
        "Monthly compensation sheet uploads and branded salary slips",
        "Admin reporting with date-range summaries and Excel exports",
      ],
      contribution:
        "I worked on building and refining the attendance product experience and supporting workflows for check-in, leave and payroll-ready outputs.",
      approach:
        "Delivered as a signed-in workforce application with clear onboarding — sign in, link employee number, then start tracking — and a focus on operational HR workflows rather than marketing-only presentation.",
    },
  },
  {
    slug: "opervia",
    name: "Opervia",
    category: "Operations Analytics SaaS",
    shortDescription:
      "Multi-location operations reporting that brings productivity, payroll efficiency and location performance into one analytics workspace.",
    thumbnail: {
      src: "/projects/opervia/hero.png",
      alt: "Opervia operations reporting product overview",
    },
    gallery: [
      {
        src: "/projects/opervia/hero.png",
        alt: "Opervia marketing site hero — Operations reporting kept in one place",
      },
      {
        src: "/projects/opervia/dashboard.png",
        alt: "Opervia dashboard product imagery",
      },
    ],
    technologies: ["Next.js", "React"],
    role: "Software Developer",
    url: "https://opervia-site-ten.vercel.app/",
    featured: true,
    status: "live",
    caseStudy: {
      overview:
        "Opervia is operations reporting software for multi-location teams. Operators import reports or enter rows manually; Opervia validates the data, stores durable facts and surfaces labor-efficiency insights across every site.",
      problem:
        "Multi-location teams often keep productivity and payroll in separate conversations — system exports, timecards and spreadsheets that leadership still reconciles by hand — so labor efficiency and location opportunities stay opaque.",
      objectives: [
        "Keep multi-location productivity and labor data in one analytics layer",
        "Support CSV import and manual entry with validation before commit",
        "Surface dashboards, trends, location breakdowns and attention queues",
      ],
      solution:
        "Opervia acts as an analytics layer rather than replacing source systems or payroll processors. Teams export or enter data, choose a location, validate, then use dashboards for productivity, payroll efficiency and labor vs output — with industry packs such as healthcare, restaurants, automotive and retail.",
      features: [
        "Dashboard with summary cards, trends, location breakdowns and needs attention",
        "CSV import and manual entry into one validation pipeline",
        "Payroll and labor-efficiency views without becoming a payroll processor",
        "Industry packs for healthcare, restaurants, automotive and retail",
        "Role-based access for Owner, Administrator and Branch Manager",
        "Invite-only accounts with organisation isolation",
      ],
      contribution:
        "I worked on building and refining the product and marketing experience around multi-location operations reporting, dashboards and industry-oriented analytics workflows.",
      approach:
        "Focused on a clear public-site / private-app split, durable analytics facts after validation, and navigation that matches each organisation’s industry pack without inventing unsupported claims.",
    },
  },
  {
    slug: "crest-led",
    name: "Crest LED",
    category: "Corporate Website",
    shortDescription:
      "A premium marketing and product website for Crest LED, a Pakistan-based LED lighting manufacturer serving industrial and commercial clients.",
    thumbnail: {
      src: "/projects/crest-led/hero.png",
      alt: "Crest LED website homepage hero",
    },
    gallery: [
      {
        src: "/projects/crest-led/hero.png",
        alt: "Crest LED — Every Site. Lit Right.",
      },
    ],
    technologies: ["Next.js", "React"],
    role: "Software Developer",
    url: "https://crestled.com",
    featured: true,
    status: "live",
    caseStudy: {
      overview:
        "Crest LED is the public website for a Pakistan-based LED manufacturer. It presents the brand, product catalogue, application environments, warranty options, installation case studies and enquiry flows for enterprise and commercial buyers.",
      problem:
        "A long-established lighting manufacturer needs a modern web presence that clearly organises a wide product range, showcases real installations and makes it easy for buyers to request quotes or samples.",
      objectives: [
        "Present Crest LED’s product range by category, application and warranty",
        "Highlight real installation case studies and manufacturer credibility",
        "Provide clear paths to explore products and request a quote",
      ],
      solution:
        "The site uses a dark, product-led marketing experience with catalogue browsing, case study storytelling, manufacturer narrative and enquiry forms — helping visitors move from discovery to contact.",
      features: [
        "Product catalogue browsable by category, application and warranty",
        "Installation case studies across industries",
        "Manufacturer story and capability messaging",
        "Quote and enquiry contact flows",
      ],
      contribution:
        "I worked on building and refining the Crest LED website experience, focusing on clear product presentation, case study storytelling and conversion-oriented enquiry paths.",
      approach:
        "Designed and developed as a content-rich marketing site with strong visual hierarchy, catalogue organisation and practical contact pathways for buyers.",
    },
  },
  {
    slug: "doxcta",
    name: "Doxcta",
    category: "Marketing Website",
    shortDescription:
      "A modern marketing website for Doxcta — an executive operations partner helping founders hand off inbox, calendar and day-to-day ops with documented systems.",
    thumbnail: {
      src: "/projects/doxcta/hero.png",
      alt: "Doxcta website homepage — focus on growth, we'll handle the operations",
    },
    gallery: [
      {
        src: "/projects/doxcta/hero.png",
        alt: "Doxcta homepage hero and primary call to action",
      },
    ],
    technologies: ["Next.js", "React"],
    role: "Front-End Web Developer",
    url: "https://www.doxcta.com",
    featured: true,
    status: "live",
    caseStudy: {
      overview:
        "Doxcta is a public marketing site for an executive operations partner. It positions managed support for inbox, calendar, meetings, CRM and customer support — with clear services, industries, pricing paths and discovery-call conversion.",
      problem:
        "Founders drowning in operations need a credible web presence that explains managed executive support, differentiates from freelancers or full-time hires, and makes it easy to book a discovery call.",
      objectives: [
        "Communicate Doxcta’s managed operations offering clearly",
        "Organise services and industry contexts for founders and growing teams",
        "Drive discovery calls and contact enquiries with a focused conversion path",
      ],
      solution:
        "The site uses a dark, high-contrast marketing experience with service and industry pages, process storytelling, FAQ, contact forms and strong primary CTAs around booking a discovery call.",
      features: [
        "Hero messaging and conversion CTAs for discovery calls",
        "Six core service workflows including inbox, calendar and CRM",
        "Industry pages for founders, agencies, SaaS, healthcare and more",
        "How-we-work process, FAQ and contact / booking flows",
      ],
      contribution:
        "I worked on building and refining the Doxcta website experience, focusing on responsive front-end delivery, clear information architecture and conversion-oriented UX.",
      approach:
        "Delivered as a modern marketing site with strong visual hierarchy, structured service and industry content, and practical paths from discovery to contact.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
