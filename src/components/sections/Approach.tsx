import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the business, requirements and underlying challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Define the product structure, user experience, workflows and technical direction.",
  },
  {
    number: "03",
    title: "Build",
    description: "Design, develop and test the application.",
  },
  {
    number: "04",
    title: "Improve",
    description: "Deploy, optimise and continuously improve the product.",
  },
];

export function Approach() {
  return (
    <section className="section-shell border-b border-border bg-background-elevated">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="How I Approach Every Project"
            description="A simple, practical process focused on clarity, delivery and continuous improvement."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.04}>
              <article className="group surface-card h-full p-5 sm:p-6">
                <span className="font-display text-2xl font-bold text-accent/35 transition-colors duration-200 group-hover:text-accent/70 sm:text-3xl">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-foreground-muted">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
