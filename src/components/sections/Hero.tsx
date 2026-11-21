"use client";

import { Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";
import { revealEase } from "@/lib/motion";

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
      <Container className="relative flex min-h-[86vh] flex-col justify-center py-20 sm:min-h-[calc(100vh-4.5rem)] sm:py-24">
        <motion.div
          className="max-w-4xl"
          initial={shouldAnimate ? "hidden" : false}
          animate="show"
          variants={{
            show: {
              transition: { staggerChildren: shouldAnimate ? 0.1 : 0 },
            },
          }}
        >
          <motion.p
            variants={shouldAnimate ? item : undefined}
            className="mb-4 text-sm font-medium tracking-[0.16em] text-accent uppercase"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.h1
            variants={shouldAnimate ? item : undefined}
            className="font-display text-[2.75rem] font-extrabold tracking-[-0.045em] text-foreground sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.98]"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            variants={shouldAnimate ? item : undefined}
            className="mt-5 max-w-2xl font-display text-xl font-semibold tracking-[-0.025em] text-balance text-foreground/90 sm:text-2xl md:text-[1.75rem] md:leading-snug"
          >
            Building Digital Products That Solve Real Problems.
          </motion.p>

          <motion.p
            variants={shouldAnimate ? item : undefined}
            className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg"
          >
            An Infrastructure and Cloud Operations Manager who builds and
            operates SaaS products — spanning spend management, workforce
            systems, dashboards and business automation.
          </motion.p>

          <motion.div
            variants={shouldAnimate ? item : undefined}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href="/#work" size="lg">
              Explore My Work
            </Button>
            <Button href="/#contact" variant="secondary" size="lg">
              Let&apos;s Connect
            </Button>
          </motion.div>

          <motion.div
            variants={shouldAnimate ? item : undefined}
            className="mt-10 flex flex-col gap-3 text-sm text-foreground-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3"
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
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon className="shrink-0" />
              LinkedIn
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              aria-label="GitHub profile"
            >
              <GitHubIcon className="shrink-0" />
              GitHub
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
