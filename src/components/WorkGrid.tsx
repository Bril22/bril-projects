"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { PROJECTS, type Project } from "@/content/projects";
import { EASE } from "./motion";
import { ProjectCard } from "./ProjectCard";
import { Container } from "./ui";

const FILTERS: { label: string; matches: (project: Project) => boolean }[] = [
  { label: "All", matches: () => true },
  { label: "Company work", matches: (project) => !project.personal },
  { label: "Personal projects", matches: (project) => Boolean(project.personal) },
  { label: "Uses AI", matches: (project) => Boolean(project.usesAI) },
];

export function WorkGrid() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const projects = PROJECTS.filter(filter.matches);

  return (
    <section aria-label="Projects" className="border-t border-rule-soft pb-28 pt-10 md:pb-56 md:pt-14">
      <Container>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={option === filter}
              onClick={() => setFilter(option)}
              className="min-h-11 rounded-full border border-rule px-5 text-sm text-paper-dim transition-colors duration-350 hover:border-paper hover:text-paper aria-pressed:border-accent aria-pressed:text-accent"
            >
              {option.label}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {projects.length} projects shown
        </p>

        <ul className="relative mt-12 grid gap-x-10 gap-y-20 md:mt-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project) => (
              <motion.li
                key={project.slug}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="md:even:translate-y-20"
              >
                <ProjectCard project={project} as="h2" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Container>
    </section>
  );
}
