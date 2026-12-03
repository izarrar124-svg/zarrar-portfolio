import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Technologies } from "@/components/sections/Technologies";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Technologies />
      <Approach />
      <About />
      <Contact />
    </>
  );
}
