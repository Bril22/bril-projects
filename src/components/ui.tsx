import Link from "next/link";
import type { ReactNode } from "react";

import { SITE, SOCIALS } from "@/content/site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-6 md:px-10 ${className}`}>{children}</div>;
}

type SectionProps = { children: ReactNode; id?: string; soft?: boolean; className?: string };

export function Section({ children, id, soft, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative border-t border-rule-soft py-24 md:py-32 lg:py-40 ${soft ? "bg-ink-soft/40" : ""} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, number }: { children: ReactNode; number?: string }) {
  return (
    <p className="label flex items-center gap-3">
      {number && <span className="font-mono text-accent">{number}</span>}
      <span aria-hidden className="h-px w-6 bg-rule" />
      {children}
    </p>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 ${className}`}>
      <path
        d="M1 8h13M9 3l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BUTTON = "group/button inline-flex min-h-11 items-center gap-3 rounded-full px-6 text-sm font-medium transition-colors duration-350 ease-soft";

const BUTTON_VARIANTS = {
  solid: `${BUTTON} bg-paper text-ink hover:bg-accent`,
  outline: `${BUTTON} border border-rule text-paper hover:border-accent hover:text-accent`,
};

type ButtonProps = { children: ReactNode; variant?: keyof typeof BUTTON_VARIANTS };

function ButtonContent({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Arrow className="transition-transform duration-350 ease-soft group-hover/button:translate-x-1" />
    </>
  );
}

export function ButtonLink({ children, href, variant = "solid" }: ButtonProps & { href: string }) {
  return (
    <Link href={href} className={BUTTON_VARIANTS[variant]}>
      <ButtonContent>{children}</ButtonContent>
    </Link>
  );
}

export function SubmitButton({ children, variant = "solid" }: ButtonProps) {
  return (
    <button type="submit" className={BUTTON_VARIANTS[variant]}>
      <ButtonContent>{children}</ButtonContent>
    </button>
  );
}

export function TagList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="rounded-full border border-rule-soft px-3 py-1 text-xs text-paper-dim">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function DashList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`text-paper-dim ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-block break-all border-b border-paper/40 pb-0.5 font-display text-xl transition-colors duration-350 hover:border-accent hover:text-accent md:text-2xl"
    >
      {children}
    </a>
  );
}

export function EmailLink() {
  return <TextLink href={`mailto:${SITE.email}`}>{SITE.email}</TextLink>;
}

const glow = (color: string) => ({
  backgroundImage: `radial-gradient(closest-side, color-mix(in oklab, var(--color-${color}) 20%, transparent), transparent)`,
});

export function AmbientGradient() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-drift absolute -top-1/4 left-1/4 size-[110vh]" style={glow("accent")} />
      <div
        className="animate-drift absolute -left-1/4 top-1/4 size-[100vh] [animation-delay:-9s]"
        style={glow("blush")}
      />
      <div
        className="animate-drift absolute -bottom-1/3 -right-[10%] size-[110vh] [animation-delay:-18s]"
        style={glow("signal")}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}

const ICONS: Record<(typeof SOCIALS)[number]["icon"], ReactNode> = {
  linkedin: (
    <path
      fill="currentColor"
      d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 16a4 4 0 1 0 0-8a4 4 0 0 0 0 8" />
      <path d="M3 16V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z" />
      <path d="m17.5 6.51l.01-.011" />
    </g>
  ),
  github: (
    <path
      transform="translate(-3 -3)"
      fill="currentColor"
      d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"
    />
  ),
  email: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m20 7-6.6 5a2.4 2.4 0 0 1-2.8 0L4 7" />
    </g>
  ),
};

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {SOCIALS.map(({ label, icon, href }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full border border-rule transition-colors duration-350 hover:border-accent hover:text-accent"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-4.5">
              {ICONS[icon]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
