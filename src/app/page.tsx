import { Magnetic, Reveal, ScrollFade, SplitWords } from "@/components/motion";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaSection, SectionIntro, ServicesGrid, SkillsSection } from "@/components/sections";
import { AmbientGradient, ButtonLink, Container, Eyebrow, Section } from "@/components/ui";
import { PROJECTS } from "@/content/projects";
import { COMPANIES, COUNTRIES, ROLES, SITE } from "@/content/site";

const personalCount = PROJECTS.filter((project) => project.personal).length;

const STATS = [
  { value: PROJECTS.length - personalCount, label: "Projects for companies" },
  { value: personalCount, label: "Personal projects" },
  { value: COUNTRIES.length, label: "Countries where I’ve worked with teams" },
];

function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-16 pt-28 md:pb-24">
      <AmbientGradient />
      <Container className="relative">
        <ScrollFade>
          <div className="label flex items-baseline justify-between gap-6">
            <p>{SITE.studio}</p>
            <p className="hidden md:block">{SITE.location}</p>
          </div>
          <h1 className="animate-rise mt-10 font-display text-[clamp(3.25rem,10vw,9rem)] leading-[0.95] tracking-[-0.03em]">
            Brilian
            <br />
            <span className="mr-[0.1em] italic text-paper-dim">Natanael</span> Zega.
          </h1>
          <ul className="animate-rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-paper-dim [animation-delay:150ms] md:mt-10 md:text-lg">
            {ROLES.map((role, index) => (
              <li key={role} className={index === 0 ? "text-paper" : "flex items-center gap-6"}>
                {index > 0 && <span aria-hidden className="size-1 rounded-full bg-paper-faint max-sm:hidden" />}
                {role}
              </li>
            ))}
          </ul>
        </ScrollFade>

        <div className="animate-rise mt-12 grid gap-8 [animation-delay:250ms] md:grid-cols-12">
          <p className="text-lead max-w-[58ch] md:col-span-7">{SITE.intro}</p>
          <div className="flex flex-wrap items-start gap-3 md:col-span-4 md:col-start-9 md:flex-col">
            <Magnetic>
              <ButtonLink href="/portfolio">See selected work</ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/services" variant="outline">
                Hire the studio
              </ButtonLink>
            </Magnetic>
          </div>
        </div>

        <dl className="animate-rise mt-14 grid grid-cols-3 gap-6 border-t border-rule-soft pt-8 [animation-delay:400ms]">
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[22ch] text-sm text-paper-dim">{label}</dt>
              <dd className="font-display text-4xl md:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
      <div
        aria-hidden
        className="label absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 max-md:hidden"
      >
        Scroll
        <span className="h-7 w-px bg-linear-to-b from-paper-faint to-transparent" />
      </div>
    </section>
  );
}

function Companies() {
  return (
    <section aria-labelledby="companies" className="overflow-hidden border-t border-rule-soft py-14 md:py-20">
      <Container className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
        <h2 id="companies">
          <span className="label">Teams I’ve worked with</span>
        </h2>
        <p className="text-sm text-paper-faint">{COUNTRIES.join(" · ")}</p>
      </Container>
      <div className="group mt-8 flex [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:mt-10">
        {[0, 1, 2].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0}
            className="animate-marquee flex shrink-0 group-hover:[animation-play-state:paused] items-center font-display text-3xl text-paper-dim md:text-5xl"
          >
            {COMPANIES.map(({ name }) => (
              <li key={name} className="flex items-center whitespace-nowrap">
                {name}
                <span aria-hidden className="mx-8 size-1.5 rounded-full bg-accent md:mx-14" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Companies />

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <Eyebrow number="01">What I do</Eyebrow>
            <Reveal className="mt-6">
              <p className="max-w-[30ch] leading-relaxed text-paper-dim">
                A studio of one, led by an engineer who cares about design.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <SplitWords text={SITE.headline} className="title-section" />
            <Reveal delay={0.06} className="mt-8">
              <p className="text-lead max-w-[60ch]">
                I work on the whole product: the interface, the API, the database and the launch. One person is
                responsible for all of it, so you always know who to ask.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section soft>
        <SectionIntro
          eyebrow="The studio"
          number="02"
          title="An end-to-end studio for ambitious products."
          text="I take on websites, web apps, business platforms, SaaS, booking systems, AI features and mobile apps."
        />
        <ServicesGrid />
        <Reveal className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/services" variant="outline">
            See how we’d work together
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Start a project
          </ButtonLink>
        </Reveal>
      </Section>

      <Section id="work">
        <SectionIntro
          eyebrow="Selected work"
          number="03"
          title={
            <>
              A few <em className="mr-[0.08em] text-paper-dim">selected</em> builds.
            </>
          }
          text="My own products and work for companies. Open one to see what I worked on."
        />
        <ul className="mt-14 grid gap-x-10 gap-y-20 md:mt-20 md:grid-cols-2 md:pb-20">
          {PROJECTS.slice(0, 6).map((project) => (
            <li key={project.slug} className="md:even:translate-y-20">
              <Reveal>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href="/portfolio" variant="outline">
            See all {PROJECTS.length} projects
          </ButtonLink>
        </Reveal>
      </Section>

      <SkillsSection number="04" />
      <CtaSection />
    </>
  );
}
