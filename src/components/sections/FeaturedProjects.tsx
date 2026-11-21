import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/content/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section
      id="work"
      className="section-shell section-atmosphere scroll-mt-24 border-b border-border"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected Work"
            description="A collection of digital products, platforms and software solutions I've worked on."
          />
        </Reveal>

        <div className="mt-10 space-y-7 sm:mt-12 sm:space-y-9">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
