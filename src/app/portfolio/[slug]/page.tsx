import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Gallery } from "@/components/Gallery";
import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { Arrow, DashList, Eyebrow, Section, TagList } from "@/components/ui";
import { PROJECTS, getNextProject, getProject } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <article>
      <PageHeader
        label={
          <Link href="/portfolio" className="group/back -my-3 flex items-center gap-3 py-3 transition-colors duration-350 hover:text-accent">
            <Arrow className="rotate-180 transition-transform duration-350 ease-soft group-hover/back:-translate-x-1" />
            All work
          </Link>
        }
        aside={project.category}
        title={project.name}
      >
        <Reveal className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <p className="text-lead max-w-[58ch] md:col-span-7">{project.summary}</p>
          <dl className="grid gap-5 self-start rounded-2xl border border-rule-soft bg-ink-soft/70 p-6 md:col-span-4 md:col-start-9 md:p-8">
            <div>
              <dt className="label">{project.personal ? "Type" : "Company"}</dt>
              <dd className="mt-1.5">{project.owner}</dd>
            </div>
            <div>
              <dt className="label">Role</dt>
              <dd className="mt-1.5">{project.role}</dd>
            </div>
            <div>
              <dt className="label">Built with</dt>
              <dd className="mt-2.5">
                <TagList items={project.stack} />
              </dd>
            </div>
          </dl>
        </Reveal>
      </PageHeader>

      <Section className="lg:!py-28">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="title-section md:col-span-5">{project.personal ? "What it does" : "What I did"}</h2>
          <DashList items={project.points} className="space-y-4 text-lg leading-relaxed md:col-span-7" />
        </div>

        {project.flow && (
          <Reveal className="mt-16 rounded-2xl border border-rule-soft bg-ink-soft/70 p-6 md:mt-24 md:p-10">
            <h2 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">{project.flow.title}</h2>
            {project.flow.note && <p className="mt-2 text-paper-dim">{project.flow.note}</p>}
            <ol className="mt-8 grid gap-3 lg:auto-cols-fr lg:grid-flow-col">
              {project.flow.steps.map((step, index) => (
                <li
                  key={step.label}
                  className={`rounded-xl border p-4 ${
                    step.highlight ? "border-accent bg-accent text-ink" : "border-rule bg-ink"
                  }`}
                >
                  <span className={`block font-mono text-xs ${step.highlight ? "" : "text-paper-faint"}`}>
                    0{index + 1}
                  </span>
                  <span className="mt-2 block font-medium leading-snug">{step.label}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        )}

        {project.shots.length > 0 && (
          <div className="mt-16 md:mt-24">
            <h2 className="sr-only">Screenshots</h2>
            <Gallery shots={project.shots} phones={project.phoneShots} />
          </div>
        )}
      </Section>

      <nav aria-label="Next project">
        <Link href={`/portfolio/${next.slug}`} className="group block">
          <Section soft className="md:!py-24">
            <Eyebrow>Next project</Eyebrow>
            <span className="mt-6 flex items-center justify-between gap-6">
              <span className="title-section transition-colors duration-350 group-hover:text-accent">{next.name}</span>
              <Arrow className="size-6 shrink-0 transition-transform duration-350 ease-soft group-hover:translate-x-2 group-hover:text-accent md:size-8" />
            </span>
          </Section>
        </Link>
      </nav>
    </article>
  );
}
