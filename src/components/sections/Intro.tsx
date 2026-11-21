import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Intro() {
  return (
    <section className="section-shell border-b border-border">
      <Container>
        <Reveal>
          <div className="relative max-w-3xl border-l-2 border-accent/40 pl-5 sm:pl-7">
            <SectionHeading
              eyebrow="Introduction"
              title="Turning Ideas Into Functional Digital Products."
              description="I enjoy building software that solves practical business problems. My work focuses on developing SaaS applications, creating intuitive dashboards, streamlining business workflows and integrating modern technologies to improve how organisations operate."
            />
            <Link
              href="/#about"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              More about me
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
