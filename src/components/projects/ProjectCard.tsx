"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  active = true,
}: {
  project: Project;
  index: number;
  active?: boolean;
}) {
  return (
    <Reveal delay={index * 0.05}>
      <article
        className={cn(
          "group",
          !active && "pointer-events-none opacity-40 grayscale-[0.35]",
        )}
      >
        <div className="browser-chrome transition-transform duration-500 group-hover:-translate-y-1">
          <div className="browser-bar">
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-dot" />
            <div className="ml-2 flex min-w-0 flex-1 items-center rounded-md border border-border/70 bg-background/70 px-3 py-1">
              <span className="truncate font-mono text-[0.68rem] text-foreground-subtle">
                {project.url
                  ? project.url.replace(/^https?:\/\//, "")
                  : `zarrar.dev/projects/${project.slug}`}
              </span>
            </div>
            <span className="hidden font-mono text-[0.65rem] text-foreground-subtle sm:inline">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="relative block aspect-[16/10] overflow-hidden bg-background-elevated sm:aspect-[2/1]"
          >
            <Image
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              fill
              unoptimized={project.thumbnail.src.endsWith(".svg")}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              sizes="(max-width: 768px) 100vw, 1000px"
              priority={index === 0}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080f]/70 via-transparent to-transparent" />
            <div className="media-sheen" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {project.name}
                </p>
                <p className="mt-1 max-w-xl text-xs text-white/75 sm:text-sm">
                  {project.shortDescription}
                </p>
              </div>
              <span className="hidden rounded-full border border-white/20 bg-black/30 p-2 text-white backdrop-blur-sm sm:inline-flex">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </div>
          </Link>
        </div>

        <div className="mt-4 space-y-4 px-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="soft">{project.category}</Badge>
            {project.status === "coming-soon" ? <Badge>Coming soon</Badge> : null}
            <span className="text-xs text-foreground-subtle">
              Role · {project.role}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.url ? (
              <Button href={project.url} external>
                Open live
                <ExternalLink className="h-4 w-4" aria-hidden />
              </Button>
            ) : (
              <Button variant="secondary" disabled>
                Live link coming soon
              </Button>
            )}
            <Button href={`/projects/${project.slug}`} variant="secondary">
              Full story
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
