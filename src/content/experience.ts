export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Xorora Tech",
    role: "Infrastructure and Cloud Ops Manager",
    period: "Mar 2026 to Present",
    summary:
      "Own cloud and infrastructure operations for the Xorora enterprise platform, covering environment provisioning, deployment, uptime and cost.",
    highlights: [
      "Deliver and operate production SaaS products including Xorora Procure and Xorora Punch",
      "Design and maintain AWS and Google Cloud environments, including networking, DNS, SSL, backups and disaster recovery",
      "Implement platform security controls such as role-based access, VPN and firewall policies, and audit logging",
      "Set up monitoring, alerting and incident response to ensure service availability",
    ],
  },
  {
    company: "Orange Line Metro Rail Transit System (OLMRTS)",
    role: "IT Officer",
    period: "Sep 2020 to Mar 2026",
    summary:
      "Supervised IT department operations and managed network, cloud and security infrastructure for a large transit organisation.",
    highlights: [
      "Managed network infrastructure including Cisco and Juniper switches, routers and firewalls",
      "Oversaw Google Cloud and AWS infrastructure for performance and reliability",
      "Monitored network performance with Nagios, SolarWinds and PRTG",
      "Implemented security measures including firewalls, IDS and VPNs",
    ],
  },
  {
    company: "Doxcta.com",
    role: "Front-End Web Developer",
    period: "Sep 2022 to Jan 2023",
    summary:
      "Developed responsive websites and improved UX using WordPress, HTML, CSS, JavaScript and jQuery.",
    highlights: [
      "Built custom themes and interactive features",
      "Resolved bugs, downtime and performance issues",
      "Applied SEO practices and modern web integrations",
    ],
  },
  {
    company: "Himont Pharmaceutical",
    role: "Database Developer Intern",
    period: "Jun 2019 to Aug 2019",
    summary:
      "Designed and maintained database structures for large-scale customer data with a focus on integrity and performance.",
    highlights: [
      "Optimised queries and table structures",
      "Supported database changes based on business feedback",
      "Collaborated with developers on web application integration",
    ],
  },
];

export const education = {
  school: "Lahore Garrison University",
  degree: "Bachelor of Science in Information Technology",
  period: "Sep 2017 to Oct 2021",
};
