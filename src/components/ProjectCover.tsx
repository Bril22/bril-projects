import Image from "next/image";

import type { Project } from "@/content/projects";
import { FlowDiagram } from "./FlowDiagram";

const ZOOM = "transition-transform duration-1000 ease-soft motion-safe:group-hover:scale-[1.03]";

export function ProjectCover({ project }: { project: Project }) {
  const { cover, name, tint, category, flow } = project;
  const alt = `${name} screenshot`;

  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rule-soft bg-ink-soft"
      style={{
        backgroundImage: `linear-gradient(160deg, color-mix(in oklab, ${tint} 50%, transparent), color-mix(in oklab, ${tint} 12%, transparent))`,
      }}
    >
      {cover.kind === "screen" && (
        <div
          className={`absolute bottom-0 left-[8%] right-0 top-16 origin-top-left overflow-hidden rounded-tl-xl shadow-2xl ${ZOOM}`}
        >
          <Image
            src={cover.image}
            alt={alt}
            fill
            sizes="(min-width: 1400px) 600px, (min-width: 768px) 46vw, 90vw"
            placeholder="blur"
            className="object-cover object-left-top"
          />
        </div>
      )}
      {cover.kind === "phones" && (
        <div className={`absolute inset-x-[6%] top-16 flex origin-top justify-center gap-[4%] ${ZOOM}`}>
          {cover.images.map((image, index) => (
            <Image
              key={image.src}
              src={image}
              alt={index === 1 ? alt : ""}
              sizes="(min-width: 1400px) 180px, (min-width: 768px) 14vw, 28vw"
              placeholder="blur"
              className={`h-auto w-[28%] rounded-[8%/4%] shadow-2xl ${index === 1 ? "" : "mt-[7%]"}`}
            />
          ))}
        </div>
      )}
      {cover.kind === "flow" && flow && (
        <div className="absolute inset-0">
          <FlowDiagram steps={flow.steps} label={`${name}: ${flow.steps.map((step) => step.label).join(", ")}`} />
        </div>
      )}
      <p className="absolute left-5 top-4 rounded-full bg-ink/75 px-3 py-1.5 text-xs text-paper">{category}</p>
    </div>
  );
}
