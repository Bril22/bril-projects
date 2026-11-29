"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { NAV, SITE } from "@/content/site";
import { EASE } from "./motion";

const isActive = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export function SiteNav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 24);
    setHidden(current > previous && current > 120);
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Always on: React re-renders during popstate, which would remove a listener tied to `open`.
  useEffect(() => {
    const onPopState = () => setOpenOn(null);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 border-b transition duration-500 ease-soft ${
          hidden && !open ? "-translate-y-full" : ""
        } ${scrolled ? "border-rule-soft bg-ink/80 backdrop-blur-xl" : "border-transparent"}`}
      >
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label={`${SITE.studio}, home`} className="group flex items-baseline gap-2">
            <span className="font-display text-xl tracking-tight">Bril</span>
            <span className="label transition-colors duration-350 group-hover:text-accent">Studio</span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map(({ href, label }) => {
                const active = isActive(href, pathname);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block px-4 py-2 text-sm transition-colors duration-350 ${
                        active ? "text-paper" : "text-paper-dim hover:text-paper"
                      }`}
                    >
                      {label}
                      {active && (
                        <motion.span
                          layoutId="nav-dot"
                          layoutDependency={pathname}
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute inset-x-0 bottom-0 mx-auto size-1 rounded-full bg-accent"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="hidden min-h-10 items-center gap-2 rounded-full border border-rule px-4 text-sm transition-colors duration-350 hover:border-accent hover:text-accent lg:inline-flex lg:justify-self-end"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {SITE.availability}
          </Link>

          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex size-11 items-center justify-center rounded-full border border-rule md:hidden"
          >
            <span
              className={`absolute h-px w-4 bg-current transition-transform duration-350 ${
                open ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-current transition-transform duration-350 ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpenOn(null)}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink/85 px-4 pb-6 pt-24 backdrop-blur-md md:hidden"
          >
            <motion.nav
              aria-label="Mobile"
              initial={{ y: -16 }}
              animate={{ y: 0 }}
              exit={{ y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="rounded-3xl border border-rule bg-ink-soft p-6"
            >
              <ul>
                {NAV.map(({ href, label }, index) => {
                  const active = isActive(href, pathname);
                  return (
                    <li key={href} className="border-b border-rule-soft">
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className="flex items-baseline justify-between py-3.5"
                      >
                        <span className={`font-display text-3xl ${active ? "text-accent" : ""}`}>{label}</span>
                        <span aria-hidden className="font-mono text-xs text-paper-faint">
                          0{index + 1}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 text-sm text-paper-dim">{SITE.availability}</p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
