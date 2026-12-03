"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Brief",
    summary: "Scope it in writing first.",
    description:
      "Clarify the business problem, what ships now, what waits, and what can break — before a single environment is provisioned.",
  },
  {
    number: "02",
    title: "Architecture",
    summary: "Structure that survives year two.",
    description:
      "Define product structure, workflows, data boundaries and cloud shape so delivery stays coherent as the product grows.",
  },
  {
    number: "03",
    title: "Build",
    summary: "Ship the product surfaces.",
    description:
      "Design, develop and test the application — loading, empty, error and happy paths included — with small reviewed increments.",
  },
  {
    number: "04",
    title: "Harden",
    summary: "Secure the edges.",
    description:
      "Access control, networking, backups, monitoring and the operational details that keep SaaS trustworthy in production.",
  },
  {
    number: "05",
    title: "Deploy",
    summary: "Release with confidence.",
    description:
      "Provision environments, wire DNS/SSL, ship to staging then production, and make sure updates actually reach users.",
  },
  {
    number: "06",
    title: "Operate",
    summary: "Improve what is live.",
    description:
      "Watch uptime, cost and incidents. Iterate on the product and the platform so the system keeps earning trust.",
  },
];

export function Approach() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="approach"
      className="section-shell scroll-mt-24 border-b border-border bg-background-elevated"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="03 · Approach"
            title="From first brief to production."
            description="Most products don't fail in the happy path. They fail at the edges: unclear scope, fragile infra, a release nobody monitors. This is the pipeline every engagement goes through."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="surface-panel mt-10 overflow-hidden sm:mt-12">
            <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
              <p className="font-mono text-[0.7rem] text-foreground-subtle">
                release.yml · running on main
              </p>
              <p className="font-mono text-[0.7rem] text-accent">
                {active + 1}/{steps.length}
              </p>
            </div>

            <div className="relative h-1 w-full bg-border-subtle">
              <div
                className="pipeline-rail absolute inset-y-0 left-0 transition-[width] duration-500"
                style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              />
            </div>

            <div className="grid lg:grid-cols-[16rem_1fr]">
              <ol className="border-b border-border lg:border-r lg:border-b-0">
                {steps.map((step, index) => (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      className={cn(
                        "flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors sm:px-5",
                        index === active
                          ? "bg-accent-soft/60"
                          : "hover:bg-surface/60",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-xs",
                          index === active ? "text-accent" : "text-foreground-subtle",
                        )}
                      >
                        {step.number}
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block text-sm font-semibold",
                            index === active
                              ? "text-foreground"
                              : "text-foreground-muted",
                          )}
                        >
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-foreground-subtle">
                          {step.summary}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                  Step {steps[active].number}
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground">
                  {steps[active].title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground-muted">
                  {steps[active].description}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
