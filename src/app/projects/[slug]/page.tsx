import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/content/projects";
import { siteConfig } from "@/content/site";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | ${siteConfig.name}`,
      description: project.shortDescription,
      images: [{ url: project.thumbnail.src, alt: project.thumbnail.alt }],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pb-20 sm:pb-28">
      <div className="border-b border-border bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_55%)]">
        <Container className="py-12 sm:py-16">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors duration-200 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to work
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge variant="soft">{project.category}</Badge>
              {project.status === "coming-soon" ? (
                <Badge>Coming soon</Badge>
              ) : null}
            </div>
            <h1 className="font-display text-[2.35rem] font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
              {project.name}
            </h1>
            <p className="prose-muted mt-5">{project.shortDescription}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.url ? (
                <Button href={project.url} external>
                  Visit live project
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </Button>
              ) : null}
              <Button href="/#contact" variant="secondary">
                Discuss a similar project
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="mt-10 space-y-8 sm:mt-14 sm:space-y-10">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem] border border-border bg-surface">
          <Image
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            unoptimized={project.thumbnail.src.endsWith(".svg")}
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 1100px"
            priority
          />
        </div>

        <section className="grid gap-5 lg:grid-cols-2">
          <CaseBlock title="Overview" body={project.caseStudy.overview} />
          <CaseBlock title="Problem" body={project.caseStudy.problem} />
          <CaseBlock title="Solution" body={project.caseStudy.solution} />
          <CaseBlock title="My contribution" body={project.caseStudy.contribution} />
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="surface-card p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
              Objectives
            </h2>
            <ul className="mt-5 space-y-3">
              {project.caseStudy.objectives.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-foreground-muted sm:text-[0.95rem]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
              Features & workflows
            </h2>
            <ul className="mt-5 space-y-3">
              {project.caseStudy.features.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-foreground-muted sm:text-[0.95rem]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="surface-card p-6 sm:p-7">
          <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
            Development approach
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground-muted sm:text-[0.95rem]">
            {project.caseStudy.approach}
          </p>
          <p className="mt-6 text-sm text-foreground-subtle">
            Role: <span className="text-foreground-muted">{project.role}</span>
          </p>
        </section>

        {project.gallery.length > 0 ? (
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
              Product screenshots
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {project.gallery.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-background-elevated"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 550px"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="surface-card p-6 sm:p-7">
      <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-foreground-muted sm:text-[0.95rem]">
        {body}
      </p>
    </div>
  );
}
