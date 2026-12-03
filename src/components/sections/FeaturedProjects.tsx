"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/content/projects";
import { cn } from "@/lib/utils";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const categories = useMemo(() => {
    const unique = Array.from(new Set(featured.map((project) => project.category)));
    return ["All", ...unique];
  }, [featured]);

  const [filter, setFilter] = useState("All");

  const visible = featured.filter(
    (project) => filter === "All" || project.category === filter,
  );

  return (
    <section
      id="work"
      className="section-shell section-atmosphere scroll-mt-24 border-b border-border"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="01 · Work"
            title={`${featured.length} products shipping. Here's the work.`}
            description="Every frame below is a live product or site — open the browser, read the story, or jump straight to production."
          />
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? featured.length
                  : featured.filter((project) => project.category === category)
                      .length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 font-mono text-[0.7rem] tracking-wide transition-colors",
                    filter === category
                      ? "border-accent/50 bg-accent-soft text-accent"
                      : "border-border bg-surface text-foreground-muted hover:border-accent/30 hover:text-foreground",
                  )}
                >
                  {category}
                  <span className="ml-2 text-foreground-subtle">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-14">
          {featured.map((project, index) => {
            const isVisible =
              filter === "All" || project.category === filter;
            if (!isVisible && filter !== "All") {
              return null;
            }
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                index={visible.findIndex((item) => item.slug === project.slug)}
                active={isVisible}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
