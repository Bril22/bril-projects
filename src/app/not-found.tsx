import { PageHeader } from "@/components/PageHeader";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHeader label="404" title="Page not found.">
      <p className="text-lead mb-8 mt-10">This page may have moved.</p>
      <ButtonLink href="/portfolio">See my work</ButtonLink>
    </PageHeader>
  );
}
