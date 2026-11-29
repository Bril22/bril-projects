import Link from "next/link";

import type { Project } from "@/content/projects";
import { ProjectCover } from "./ProjectCover";
import { Arrow, TagList } from "./ui";

export function ProjectCard({ project, as: Heading = "h3" }: { project: Project; as?: "h2" | "h3" }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className="group block rounded-2xl">
      <ProjectCover project={project} />
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <Heading className="font-display text-2xl tracking-[-0.02em] transition-colors duration-350 group-hover:text-accent md:text-3xl">
            {project.name}
          </Heading>
          <p className="mt-1 text-sm text-paper-faint">{project.owner}</p>
        </div>
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-rule transition-colors duration-350 group-hover:border-accent group-hover:text-accent"
        >
          <Arrow className="-rotate-45 transition-transform duration-350 ease-soft group-hover:rotate-0" />
        </span>
      </div>
      <p className="mt-4 max-w-[52ch] leading-relaxed text-paper-dim">{project.tagline}</p>
      <TagList items={project.stack.slice(0, 4)} className="mt-4" />
    </Link>
  );
}
