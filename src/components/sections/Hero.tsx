"use client";

import { Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  briefingCardStyle,
  briefingStageStyle,
  FloatingHeaderTools,
} from "@/components/layout/FloatingHeaderTools";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";
import { revealEase } from "@/lib/motion";

const marqueeItems = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "Django",
  "FastAPI",
  "PostgreSQL",
  "AWS",
  "GCP",
  "Vercel",
  "Git",
  "Cloud Security",
];

function OpsBriefingPanel() {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(() => new Date(0));

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const timeLabel = mounted
    ? now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Karachi",
      })
    : "--:--";

  const dateLabel = mounted
    ? now.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "Asia/Karachi",
      })
    : siteConfig.location;

  return (
    <aside className="surface-panel relative z-[2] overflow-hidden bg-background-elevated p-5 sm:p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(77,150,255,0.12),transparent_55%)]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-foreground-subtle uppercase">
              Ops briefing
            </p>
            <p
              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground tabular-nums"
              suppressHydrationWarning
            >
              {timeLabel}
            </p>
            <p className="mt-1 text-sm text-foreground-muted" suppressHydrationWarning>
              {dateLabel}
            </p>
          </div>
          <div className="rounded-lg border border-success/25 bg-[#0f1f1a] px-2.5 py-1.5 text-right">
            <p className="font-mono text-[0.62rem] tracking-wide text-success uppercase">
              Status
            </p>
            <p className="mt-0.5 text-xs font-medium text-success">
              {siteConfig.availability.label}
            </p>
          </div>
        </div>

        <p className="mt-5 font-mono text-xs text-foreground-subtle">
          {siteConfig.location} · Asia/Karachi
        </p>

        <ul className="mt-5 space-y-3 border-t border-border pt-5">
          {siteConfig.statusFeed.map((entry) => (
            <li key={entry.source} className="grid grid-cols-[1fr_auto] gap-3">
              <div>
                <p className="text-sm font-medium text-foreground">{entry.source}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-foreground-muted">
                  {entry.message}
                </p>
              </div>
              <span className="font-mono text-[0.65rem] text-accent">{entry.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const shouldAnimate = ready && !reduceMotion;

  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: revealEase },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-border"
    >
      <HeroBackground />
      <Container className="hero-shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-12">
          <motion.div
            className="max-w-3xl"
            initial={shouldAnimate ? "hidden" : false}
            animate={shouldAnimate ? "show" : false}
            variants={{
              show: {
                transition: { staggerChildren: 0.09 },
              },
            }}
          >
            <motion.div
              variants={shouldAnimate ? item : undefined}
              className="mb-6 flex items-center gap-3"
            >
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-accent/35 ring-2 ring-accent/15 sm:h-12 sm:w-12">
                <Image
                  src={siteConfig.photo.src}
                  alt={siteConfig.photo.alt}
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="48px"
                  priority
                />
              </span>
              <div>
                <p className="font-mono text-[0.7rem] tracking-[0.12em] text-accent uppercase">
                  {siteConfig.tagline}
                </p>
                <p className="text-sm text-foreground-muted">
                  {siteConfig.role} · {siteConfig.location}
                </p>
              </div>
            </motion.div>

            <motion.h1
              variants={shouldAnimate ? item : undefined}
              className="font-display text-[2.85rem] font-extrabold tracking-[-0.05em] text-foreground sm:text-6xl md:text-7xl lg:text-[5rem] lg:leading-[0.96]"
            >
              {siteConfig.name}
            </motion.h1>

            <motion.p
              variants={shouldAnimate ? item : undefined}
              className="mt-5 max-w-2xl font-display text-xl font-semibold tracking-[-0.03em] text-balance text-foreground/92 sm:text-2xl md:text-[1.7rem] md:leading-snug"
            >
              {siteConfig.headline}
            </motion.p>

            <motion.p
              variants={shouldAnimate ? item : undefined}
              className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg"
            >
              {siteConfig.intro}
            </motion.p>

            <motion.div
              variants={shouldAnimate ? item : undefined}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button href="/#work" size="lg">
                Explore the work
              </Button>
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="secondary"
                size="lg"
                external
              >
                Say hello
              </Button>
            </motion.div>

            <motion.div
              variants={shouldAnimate ? item : undefined}
              className="mt-9 flex flex-col gap-3 text-sm text-foreground-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6"
            >
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <LinkedInIcon className="shrink-0" />
                LinkedIn
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <GitHubIcon className="shrink-0" />
                GitHub
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            style={briefingStageStyle}
            initial={shouldAnimate ? { opacity: 0, y: 28 } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : false}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: revealEase,
            }}
          >
            <FloatingHeaderTools />
            <div style={briefingCardStyle}>
              <OpsBriefingPanel />
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 border-t border-border pt-8 sm:grid-cols-4 sm:gap-4">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-foreground-subtle sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>

      <div className="border-t border-border bg-background-elevated/70">
        <div className="overflow-hidden py-3">
          <div className="marquee-track gap-8 px-4 font-mono text-xs tracking-[0.18em] text-foreground-subtle uppercase">
            {[...marqueeItems, ...marqueeItems].map((label, index) => (
              <span key={`${label}-${index}`} className="inline-flex items-center gap-8">
                {label}
                <span className="text-accent/50">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
