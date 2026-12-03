import type { Metadata } from "next";
import { getSite, getSkills, getExperience, getProjects, getStats, getNav } from "@/lib/db/queries";
import { AnimatedBackground } from "@/components/animated-background";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";

export const metadata: Metadata = {
  title: "Ankit Bhalke — Software Engineer",
  description:
    "Software engineer building full-stack products with TypeScript, Next.js, Node.js, and PostgreSQL.",
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const [site, skills, experience, projects, stats, nav] = await Promise.all([
    getSite(),
    getSkills(),
    getExperience(),
    getProjects(),
    getStats(),
    getNav(),
  ]);

  return (
    <main className="relative min-h-screen flex flex-col overflow-hidden">
      <AnimatedBackground />
      <Hero site={site} stats={stats} nav={nav} />
      <About site={site} experience={experience} nav={nav} />
      <Skills skillGroups={skills} nav={nav} />
      <Experience experience={experience} education={[]} nav={nav} />
      <Projects projects={projects} nav={nav} />
      <Contact site={site} nav={nav} />
    </main>
  );
}
