import type { Metadata } from "next";

import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection, SectionIntro, ServicesGrid } from "@/components/sections";
import { ButtonLink, Eyebrow, Section } from "@/components/ui";
import { ENGAGEMENTS, PROCESS, SITE } from "@/content/site";

const description =
  "I take on websites, web apps, business platforms, SaaS, booking systems, AI features and mobile apps. The same person designs and builds everything, so nothing gets lost in between.";

export const metadata: Metadata = { title: "Studio", description };

export default function ServicesPage() {
  return (
    <>
      <PageHeader label="The studio" aside="Engineer-led, design-conscious" title="A studio of one for ambitious products.">
        <Reveal className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <p className="text-lead max-w-[58ch] md:col-span-7">{description}</p>
          <div className="self-start rounded-2xl border border-rule-soft bg-ink-soft/70 p-6 md:col-span-4 md:col-start-9 md:p-8">
            <h2 className="label">Start with a call</h2>
            <p className="mb-6 mt-4 leading-relaxed text-paper-dim">
              30 minutes, with no obligation. I’ll listen, ask questions and tell you if I’m the right fit.
            </p>
            <ButtonLink href={`mailto:${SITE.email}?subject=Intro%20call`}>Ask for a call</ButtonLink>
          </div>
        </Reveal>
      </PageHeader>

      <Section soft>
        <SectionIntro
          eyebrow="Capabilities"
          number="01"
          title={
            <>
              What I <em className="text-paper-dim">build</em>.
            </>
          }
          text="Based on my work in learning, energy, property and finance."
        />
        <ServicesGrid />
      </Section>

      <Section>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow number="02">Process</Eyebrow>
            <Reveal>
              <h2 className="title-section mt-6">How we’d work together.</h2>
            </Reveal>
          </div>
          <ol className="border-t border-rule-soft md:col-span-8">
            {PROCESS.map(({ title, text }, index) => (
              <li key={title} className="border-b border-rule-soft">
                <Reveal className="grid gap-x-6 gap-y-3 py-8 sm:grid-cols-[3rem_10rem_1fr] sm:items-baseline md:py-10">
                  <span aria-hidden className="font-mono text-xs text-paper-faint">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">{title}</h3>
                  <p className="max-w-[46ch] leading-relaxed text-paper-dim">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section soft>
        <SectionIntro eyebrow="Ways to work" number="03" title="Pick what fits you." />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {ENGAGEMENTS.map(({ title, text }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.06} className="h-full rounded-2xl border border-rule-soft bg-ink p-8">
                <h3 className="font-display text-2xl tracking-[-0.02em]">{title}</h3>
                <p className="mt-4 leading-relaxed text-paper-dim">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection />
    </>
  );
}
