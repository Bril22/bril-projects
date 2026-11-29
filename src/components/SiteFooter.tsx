import Link from "next/link";

import { NAV, SITE } from "@/content/site";
import { Container, EmailLink, SocialLinks } from "./ui";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-rule-soft">
      <Container className="py-20 md:py-28">
        <div className="grid gap-16 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <p className="label">Let’s work together</p>
            <p className="mt-6 font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.022em]">
              Have an idea?
              <br />
              <span className="italic text-paper-dim">Let’s build it.</span>
            </p>
            <div className="mt-10">
              <EmailLink />
            </div>
          </div>

          <div className="flex flex-col gap-10 border-rule-soft md:col-span-5 md:border-l md:pl-10">
            <nav aria-label="Footer">
              <p className="label mb-3">Navigate</p>
              <ul>
                {NAV.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block py-1 underline decoration-paper/30 underline-offset-4 transition-colors duration-350 hover:text-accent"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="label mb-4">Elsewhere</p>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-rule-soft pt-8 text-sm text-paper-faint md:flex-row md:justify-between">
          <p>
            {SITE.studio}, by {SITE.name}. Based in {SITE.location}.
          </p>
          <p>{SITE.domain}</p>
        </div>
      </Container>
    </footer>
  );
}
