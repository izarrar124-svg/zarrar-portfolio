import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-elevated">
      <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-xs text-foreground-subtle">
            {siteConfig.tagline} · {siteConfig.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[0.68rem] tracking-wide text-foreground-subtle uppercase transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground-subtle transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground-subtle transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>

        <p className="text-xs text-foreground-subtle sm:text-right">
          © 2026 {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
