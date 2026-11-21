"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types/project";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group surface-card overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-28px_rgba(77,150,255,0.35)]">
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-background-elevated sm:aspect-[2/1]">
          <Image
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            unoptimized={project.thumbnail.src.endsWith(".svg")}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 1000px"
            priority={index === 0}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a11]/55 via-transparent to-transparent" />
          <div className="media-sheen" />
        </div>

        <div className="space-y-4 bg-surface p-5 sm:space-y-5 sm:p-7">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="soft">{project.category}</Badge>
              {project.status === "coming-soon" ? <Badge>Coming soon</Badge> : null}
            </div>

            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[1.85rem]">
                {project.name}
              </h3>
              <span className="pt-1.5 font-mono text-xs text-foreground-subtle">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-foreground-muted sm:text-[0.98rem]">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <p className="text-sm text-foreground-subtle">
            Role: <span className="text-foreground-muted">{project.role}</span>
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {project.url ? (
              <Button href={project.url} external>
                View Project
                <ExternalLink className="h-4 w-4" aria-hidden />
              </Button>
            ) : (
              <Button variant="secondary" disabled>
                Live link coming soon
              </Button>
            )}
            <Button href={`/projects/${project.slug}`} variant="secondary">
              View Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
