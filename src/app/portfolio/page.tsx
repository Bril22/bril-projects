import type { Metadata } from "next";

import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection, SectionIntro } from "@/components/sections";
import { Section } from "@/components/ui";
import { WorkGrid } from "@/components/WorkGrid";
import { PROJECTS } from "@/content/projects";
import { ALSO_NOTABLE } from "@/content/site";

const description = "My own products and projects for companies. Open one to see what I worked on.";

export const metadata: Metadata = { title: "Work", description };

export default function PortfolioPage() {
  return (
    <>
      <PageHeader label="Work" aside={`${PROJECTS.length} projects`} title="Selected work, and my part in it.">
        <Reveal className="mt-10 md:mt-14">
          <p className="text-lead max-w-[54ch]">{description}</p>
        </Reveal>
      </PageHeader>

      <WorkGrid />

      <Section soft>
        <SectionIntro eyebrow="Also notable" title="Other things I’ve worked on." />
        <Reveal className="mt-12">
          <ul className="grid gap-x-10 border-t border-rule-soft md:grid-cols-2">
            {ALSO_NOTABLE.map(({ title, text }) => (
              <li
                key={title}
                className="flex flex-col gap-1 border-b border-rule-soft py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-display text-xl">{title}</span>
                <span className="text-sm text-paper-dim sm:text-right">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <CtaSection />
    </>
  );
}
