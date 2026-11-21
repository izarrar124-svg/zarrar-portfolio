import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";

const linkClass =
  "flex w-fit items-center gap-3 text-sm text-foreground-muted transition-colors hover:text-accent";

export function Contact() {
  return (
    <section
      id="contact"
      className="section-shell section-atmosphere scroll-mt-24"
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:gap-10 lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Have Something Interesting in Mind?"
              description="I'm currently open to full-time, consulting and contract opportunities across cloud operations, SaaS delivery and software collaborations."
            />

            <div className="mt-8 space-y-5">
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
                  {siteConfig.email}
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
          </Reveal>

          <Reveal delay={0.05}>
            <div className="surface-card border-accent/15 p-6 shadow-[0_20px_50px_-30px_rgba(77,150,255,0.4)] sm:p-8">
              <p className="eyebrow">Send a message</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
