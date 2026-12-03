"use client";

import { Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";

const linkClass =
  "flex w-fit items-center gap-3 text-sm text-foreground-muted transition-colors hover:text-accent";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="section-shell section-atmosphere scroll-mt-24"
    >
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="05 · Contact"
              title="Have something interesting in mind?"
              description="I'm open to full-time, consulting and contract opportunities across cloud operations, SaaS delivery and software collaborations."
            />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
          <Reveal>
            <div className="surface-panel overflow-hidden">
              <div className="border-b border-border bg-background/50 px-5 py-4 sm:px-6">
                <p className="font-mono text-[0.68rem] tracking-[0.14em] text-foreground-subtle uppercase">
                  Direct line
                </p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group mt-3 flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-4 text-left transition-colors hover:border-accent/45"
                >
                  <span>
                    <span className="block font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {siteConfig.email}
                    </span>
                    <span className="mt-1 block text-xs text-foreground-subtle">
                      Click to copy · usually reply within a day
                    </span>
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background-elevated text-foreground-muted transition-colors group-hover:text-accent">
                    {copied ? (
                      <Check className="h-4 w-4 text-success" aria-hidden />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden />
                    )}
                  </span>
                </button>
                <p className="mt-2 min-h-5 font-mono text-xs text-success">
                  {copied ? "Copied to clipboard." : ""}
                </p>
              </div>

              <div className="space-y-5 px-5 py-6 sm:px-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-foreground-subtle uppercase">
                    Name
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-foreground">
                    {siteConfig.name}
                  </p>
                  <p className="mt-1 text-sm text-foreground-muted">
                    {siteConfig.location}
                  </p>
                </div>

                <div className="flex flex-col gap-3.5 border-t border-border pt-5">
                  <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                    <Mail className="h-4 w-4 shrink-0" aria-hidden />
                    Email
                  </a>
                  <a href={siteConfig.phoneHref} className={linkClass}>
                    <Phone className="h-4 w-4 shrink-0" aria-hidden />
                    {siteConfig.phone}
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <LinkedInIcon className="shrink-0" />
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <GitHubIcon className="shrink-0" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="surface-card border-accent/15 p-6 shadow-[0_20px_50px_-30px_rgba(77,150,255,0.4)] sm:p-8">
              <p className="eyebrow">Send a message</p>
              <p className="mb-5 text-sm text-foreground-muted">
                Prefer a form? Tell me about the role, product or infrastructure
                problem — I&apos;ll take it from there.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
