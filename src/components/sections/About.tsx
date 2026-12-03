import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experience } from "@/content/experience";
import { siteConfig } from "@/content/site";

const focusAreas = [
  "Cloud infrastructure & platform security",
  "SaaS delivery and operations",
  "Spend management & workforce systems",
  "Dashboards, automation and AI-assisted workflows",
];

const releaseMeta = [
  { version: "v4.0", period: experience[0]?.period ?? "" },
  { version: "v3.0", period: experience[1]?.period ?? "" },
  { version: "v2.0", period: experience[2]?.period ?? "" },
  { version: "v1.0", period: experience[3]?.period ?? "" },
];

export function About() {
  return (
    <section
      id="about"
      className="section-shell section-atmosphere scroll-mt-24 border-b border-border"
    >
      <Container>
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-10 lg:gap-12">
          <Reveal className="md:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.1rem] border border-accent/20 bg-surface shadow-[0_28px_70px_-32px_rgba(77,150,255,0.45)] ring-1 ring-accent/10 md:mx-0 md:max-w-none">
              <Image
                src={siteConfig.photo.src}
                alt={siteConfig.photo.alt}
                fill
                className="object-cover object-[center_15%] transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 360px, 420px"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080f]/40 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="rounded-lg border border-white/10 bg-black/35 px-3 py-2 backdrop-blur-sm">
                  <p className="font-mono text-[0.65rem] tracking-wide text-accent uppercase">
                    Based in {siteConfig.location}
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    Open to full-time, consulting and contract work.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="04 · About"
                title="More than infrastructure. More than code."
              />
              <div className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-foreground-muted sm:text-[1.05rem]">
                <p>
                  I&apos;m {siteConfig.name}, an Infrastructure and Cloud
                  Operations Manager who also builds practical SaaS products.
                  I lead cloud infrastructure and security for SaaS platforms,
                  while shipping software that makes business operations simpler
                  and more efficient.
                </p>
                <p>
                  I help deliver and operate production products such as Xorora
                  Procure and Xorora Punch — covering environment setup,
                  deployment, uptime, security and support. My work spans AWS
                  and Google Cloud, monitoring, access control and the product
                  workflows teams rely on every day.
                </p>
                <p>
                  Good systems are not only about infrastructure or code in
                  isolation. They are about understanding the problem, creating
                  a thoughtful user experience and delivering a solution that
                  genuinely helps people work better.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="surface-card mt-8 p-6">
                <p className="eyebrow">Focus</p>
                <ul className="mt-4 space-y-3">
                  {focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 border-b border-border-subtle pb-3 text-foreground last:border-0 last:pb-0"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="mt-16 border-t border-border pt-12">
            <p className="eyebrow">Career releases</p>
            <h3 className="font-display text-3xl font-bold tracking-tight text-foreground">
              From idea to company operations.
            </h3>
            <p className="prose-muted mt-3 max-w-2xl">
              Every role as a release: what I owned, what shipped, and what it
              changed.
            </p>

            <div className="mt-8 space-y-4">
              {experience.map((item, index) => (
                <article
                  key={`${item.company}-${item.role}`}
                  className="surface-card overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background-elevated/60 px-5 py-3 sm:px-6">
                    <span className="font-mono text-xs text-accent">
                      {releaseMeta[index]?.version ?? `v${experience.length - index}.0`}
                    </span>
                    <span className="font-mono text-xs text-foreground-subtle">
                      {item.period}
                    </span>
                    <span className="rounded-md border border-success/25 bg-[#0f1f1a] px-2 py-0.5 font-mono text-[0.65rem] text-success uppercase">
                      shipped
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h4 className="font-display text-xl font-semibold text-foreground">
                      {item.company}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {item.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-relaxed text-foreground-muted"
                        >
                          <span className="mt-1.5 text-accent">+</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="surface-panel mt-4 p-6">
              <p className="eyebrow">Education</p>
              <h4 className="font-display text-xl font-semibold text-foreground">
                {education.school}
              </h4>
              <p className="mt-1 text-foreground-muted">{education.degree}</p>
              <p className="mt-2 font-mono text-sm text-foreground-subtle">
                {education.period}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
