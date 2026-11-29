import type { ReactNode } from "react";

import { SplitWords } from "./motion";
import { AmbientGradient, Container } from "./ui";

type Props = { label: ReactNode; aside?: ReactNode; title: string; children?: ReactNode };

export function PageHeader({ label, aside, title, children }: Props) {
  return (
    <header className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      <AmbientGradient />
      <Container className="relative">
        <div className="label flex items-center justify-between gap-6">
          <div>{label}</div>
          {aside && <p className="hidden md:block">{aside}</p>}
        </div>
        <SplitWords as="h1" text={title} className="title-page mt-14 max-w-[17ch] md:mt-20" />
        {children}
      </Container>
    </header>
  );
}
