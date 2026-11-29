import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion";
import { PageHeader } from "@/components/PageHeader";
import { EmailLink, Eyebrow, SocialLinks, TextLink } from "@/components/ui";
import { SITE } from "@/content/site";

const description = "Tell me what you’re building, who it’s for and where you need help.";

export const metadata: Metadata = { title: "Contact", description };

export default function ContactPage() {
  return (
    <PageHeader label="Contact" aside={SITE.location} title="Let’s talk about what you’re building.">
      <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-10 lg:col-span-5">
          <p className="text-lead max-w-[42ch]">{description}</p>
          <div className="space-y-4">
            <Eyebrow>Email</Eyebrow>
            <EmailLink />
          </div>
          <div className="space-y-4">
            <Eyebrow>WhatsApp</Eyebrow>
            <TextLink href={SITE.whatsapp.href}>{SITE.whatsapp.label}</TextLink>
          </div>
          <div className="space-y-4">
            <Eyebrow>Elsewhere</Eyebrow>
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={0.06} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </PageHeader>
  );
}
