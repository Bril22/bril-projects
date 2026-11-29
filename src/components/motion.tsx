"use client";

import { ReactLenis } from "lenis/react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true, autoToggle: true, stopInertiaOnNavigate: true }} />
      {children}
    </MotionConfig>
  );
}

type RevealProps = { children: ReactNode; className?: string; delay?: number };

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.85, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const WORD: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.85, ease: EASE } },
};

const HEADINGS = { h1: motion.h1, h2: motion.h2 };

type SplitWordsProps = { text: string; as?: keyof typeof HEADINGS; className?: string };

export function SplitWords({ text, as = "h2", className }: SplitWordsProps) {
  const Heading = HEADINGS[as];
  return (
    <Heading
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.05 }}
      className={className}
    >
      {text.split(" ").map((word, index) => (
        <span key={index} aria-hidden>
          {index > 0 && " "}
          <span className="-mx-[0.08em] -my-[0.2em] inline-block overflow-hidden px-[0.08em] py-[0.2em] align-top">
            <motion.span variants={WORD} className="inline-block">
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </Heading>
  );
}

const SPRING = { stiffness: 200, damping: 18, mass: 0.6 };
const PULL = 0.2;

export function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * PULL);
    y.set((event.clientY - box.top - box.height / 2) * PULL);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="inline-block" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div style={{ x, y }}>{children}</motion.div>
    </div>
  );
}

export function ScrollFade({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, reduced ? 1 : 0]);

  return (
    <div ref={ref}>
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </div>
  );
}
