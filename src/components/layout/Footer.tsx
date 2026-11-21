import { Mail } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";

const linkClass =
  "text-sm text-foreground-muted transition-colors duration-200 hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-elevated">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground-muted">
              {siteConfig.tagline}. Building practical SaaS products, dashboards
              and digital systems for modern businesses.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">
              Connect
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <Mail className="h-4 w-4 opacity-70" aria-hidden />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <LinkedInIcon className="opacity-70" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <GitHubIcon className="opacity-70" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-11 border-t border-border pt-6 text-sm text-foreground-subtle">
          © 2026 {siteConfig.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
