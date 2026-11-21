import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  expertiseAreas,
  technologyCategories,
} from "@/content/technologies";

export function Technologies() {
  return (
    <section
      id="technologies"
      className="section-shell scroll-mt-24 border-b border-border bg-background-elevated"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Stack"
            title="Technologies I Work With"
            description="The tools and technologies I use to build SaaS products and operate cloud infrastructure securely."
          />
        </Reveal>

        <Reveal delay={0.04}>
          <div className="surface-card mt-10 divide-y divide-border overflow-hidden sm:mt-12">
            {technologyCategories.map((category) => (
              <div
                key={category.title}
                className="grid gap-3 px-5 py-5 transition-colors duration-200 hover:bg-surface-hover/40 sm:grid-cols-[12rem_1fr] sm:items-start sm:gap-8 sm:px-7 sm:py-6"
              >
                <h3 className="font-display text-[0.95rem] font-semibold tracking-tight text-foreground">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <Badge key={item.name}>{item.name}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8">
            <h3 className="font-display text-[0.95rem] font-semibold tracking-tight text-foreground">
              Areas of Expertise
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {expertiseAreas.map((area) => (
                <Badge key={area} variant="soft">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
