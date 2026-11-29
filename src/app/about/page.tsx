import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { CtaSection, SectionIntro, SkillsSection } from "@/components/sections";
import { ButtonLink, Eyebrow, Section, SocialLinks } from "@/components/ui";
import { PROJECTS } from "@/content/projects";
import { COMPANIES, COURSES, EDUCATION, FREELANCE, SITE } from "@/content/site";

export const metadata: Metadata = { title: "About", description: SITE.intro };

const FACTS = [
  { label: "Based in", value: SITE.location },
  { label: "Role", value: SITE.role },
  { label: "Studio", value: SITE.studio },
  { label: "Currently", value: SITE.availability },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About" aside={SITE.location} title="A software engineer who builds like a studio.">
        <Reveal className="mt-10 grid gap-12 md:mt-16 md:grid-cols-12">
          <div className="text-lead max-w-[60ch] space-y-6 md:col-span-7">
            <p>
              I’m {SITE.name}, a full-stack software engineer. I work on the whole product: the interface, the API,
              the database and deployment.
            </p>
            <p>
              Most of my work is in Next.js, React and NestJS. I use Claude Code and Cursor every day for coding,
              refactoring and testing.
            </p>
            <p>
              I also take on projects as a one-person studio, from websites and web apps to business platforms and AI
              features.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <ButtonLink href="/portfolio">See selected work</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact me
              </ButtonLink>
            </div>
          </div>
          <div className="self-start rounded-2xl border border-rule-soft bg-ink-soft/70 p-6 md:col-span-5 md:p-8 lg:col-span-4 lg:col-start-9">
            <h2 className="label">At a glance</h2>
            <dl className="mb-8 mt-6 space-y-5">
              {FACTS.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-paper-faint">{label}</dt>
                  <dd className="mt-0.5">{value}</dd>
                </div>
              ))}
            </dl>
            <SocialLinks />
          </div>
        </Reveal>
      </PageHeader>

      <Section>
        <SectionIntro
          eyebrow="Experience"
          number="01"
          title={
            <>
              Where I’ve <em className="text-paper-dim">worked</em>.
            </>
          }
          text="Teams in South Korea, Singapore, Australia and Indonesia."
        />
        <ul className="mt-14 border-t border-rule-soft md:mt-20">
          {[...COMPANIES, FREELANCE].map(({ name, role, location, text }) => {
            const projects = PROJECTS.filter((project) => project.owner === name);
            return (
              <li key={name} className="border-b border-rule-soft">
                <Reveal className="grid gap-x-10 gap-y-5 py-10 md:grid-cols-12 md:py-12">
                  <div className="md:col-span-5">
                    <h3 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">{name}</h3>
                    <p className="mt-2 text-sm text-paper-faint">
                      {role}
                      <br />
                      {location}
                    </p>
                  </div>
                  <div className="md:col-span-7">
                    <p className="max-w-[60ch] leading-relaxed text-paper-dim">{text}</p>
                    {projects.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {projects.map((project) => (
                          <li key={project.slug}>
                            <Link
                              href={`/portfolio/${project.slug}`}
                              className="inline-flex min-h-11 items-center rounded-full border border-rule px-4 text-sm transition-colors duration-350 hover:border-accent hover:text-accent"
                            >
                              {project.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <SkillsSection number="02" />

      <Section>
        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          <div>
            <Eyebrow number="03">Education</Eyebrow>
            <Reveal className="mt-10">
              <h2 className="font-display text-2xl leading-tight tracking-[-0.02em] md:text-3xl">{EDUCATION.school}</h2>
              <p className="mt-2">{EDUCATION.degree}</p>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-paper-dim">{EDUCATION.note}</p>
            </Reveal>
          </div>
          <div className="border-rule-soft md:border-l md:pl-12">
            <Eyebrow number="04">Courses</Eyebrow>
            <ul className="mt-10 space-y-10">
              {COURSES.map(({ title, issuer, note }) => (
                <li key={title}>
                  <Reveal>
                    <h2 className="font-display text-2xl leading-tight tracking-[-0.02em] md:text-3xl">{title}</h2>
                    <p className="mt-2">{issuer}</p>
                    <p className="mt-4 max-w-[52ch] leading-relaxed text-paper-dim">{note}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
