import type { ReactNode } from "react";

import { SERVICES, SITE, SKILLS } from "@/content/site";
import { Magnetic, Reveal, SplitWords } from "./motion";
import { ButtonLink, DashList, EmailLink, Eyebrow, Section, TagList } from "./ui";

type SectionIntroProps = { eyebrow: string; number?: string; title: ReactNode; text?: string };

export function SectionIntro({ eyebrow, number, title, text }: SectionIntroProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="max-w-[46rem]">
        <Eyebrow number={number}>{eyebrow}</Eyebrow>
        {typeof title === "string" ? (
          <SplitWords text={title} className="title-section mt-6" />
        ) : (
          <Reveal>
            <h2 className="title-section mt-6">{title}</h2>
          </Reveal>
        )}
      </div>
      {text && (
        <Reveal delay={0.06} className="md:max-w-[36ch]">
          <p className="text-lead">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

type Cell = { title: string; content: ReactNode };

function CellGrid({ cells }: { cells: Cell[] }) {
  return (
    <Reveal className="mt-14 md:mt-20">
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-rule-soft bg-rule-soft md:grid-cols-2 lg:grid-cols-3">
        {cells.map(({ title, content }, index) => (
          <li
            key={title}
            className="bg-ink bg-linear-to-br from-transparent to-transparent p-8 transition-colors duration-500 hover:from-accent/10 md:p-10"
          >
            <div aria-hidden className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-paper-faint">0{index + 1}</span>
              <span className="h-px w-12 bg-rule" />
            </div>
            <h3 className="mt-7 font-display text-2xl leading-tight tracking-[-0.02em]">{title}</h3>
            {content}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export function ServicesGrid() {
  return (
    <CellGrid
      cells={SERVICES.map(({ title, text, points }) => ({
        title,
        content: (
          <>
            <p className="mt-4 leading-relaxed text-paper-dim">{text}</p>
            <DashList items={points} className="mt-6 space-y-2 text-sm" />
          </>
        ),
      }))}
    />
  );
}

export function SkillsSection({ number }: { number?: string }) {
  return (
    <Section soft>
      <SectionIntro
        eyebrow="Stack"
        number={number}
        title={
          <>
            The tools I <em className="text-paper-dim">use</em>.
          </>
        }
        text="I choose well-known tools first, and newer ones when they clearly help."
      />
      <CellGrid
        cells={SKILLS.map(({ title, items }) => ({ title, content: <TagList items={items} className="mt-5" /> }))}
      />
    </Section>
  );
}

export function CtaSection() {
  return (
    <Section>
      <Eyebrow>Get in touch</Eyebrow>
      <SplitWords text="Have an idea worth shipping? Let’s talk." className="title-page mt-6 max-w-[18ch]" />
      <Reveal className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
        <p className="text-lead max-w-[52ch] md:col-span-7">
          A new product, a rebuild or an AI feature: tell me what you need, and I’ll suggest a first step.
        </p>
        <div className="flex flex-col gap-6 border-rule-soft md:col-span-5 md:border-l md:pl-10">
          <div>
            <p className="label mb-2">Email</p>
            <EmailLink />
          </div>
          <div>
            <p className="label mb-2">Currently</p>
            <p className="text-paper-dim">{SITE.availability}</p>
          </div>
          <Magnetic>
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
          </Magnetic>
        </div>
      </Reveal>
    </Section>
  );
}
