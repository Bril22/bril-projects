"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

import type { Shot } from "@/content/projects";

type Props = { shots: Shot[]; phones?: boolean };

const MIN_RATIO = 16 / 9;

export function Gallery({ shots, phones }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const shot = shots[current];

  const open = (index: number) => {
    setCurrent(index);
    setIsOpen(true);
    dialog.current?.showModal();
  };

  const move = (step: number) => setCurrent((index) => (index + step + shots.length) % shots.length);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };

  return (
    <>
      <ul
        className={
          phones
            ? "grid max-w-4xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-8"
            : "grid gap-x-10 gap-y-14 md:grid-cols-2"
        }
      >
        {shots.map((item, index) => {
          const large = !phones && (index === 0 || (index === shots.length - 1 && shots.length % 2 === 0));
          return (
            <li key={item.image.src} className={large ? "md:col-span-2" : undefined}>
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={`Enlarge: ${item.caption}`}
                style={{
                  aspectRatio: phones
                    ? item.image.width / item.image.height
                    : Math.max(item.image.width / item.image.height, MIN_RATIO),
                }}
                className={`relative block w-full cursor-zoom-in overflow-hidden border border-rule-soft bg-ink-soft ${
                  phones ? "rounded-3xl" : "rounded-xl"
                }`}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={
                    phones
                      ? "(min-width: 960px) 280px, (min-width: 640px) 33vw, 50vw"
                      : large
                        ? "(min-width: 1400px) 1320px, 95vw"
                        : "(min-width: 1400px) 640px, (min-width: 768px) 47vw, 95vw"
                  }
                  placeholder="blur"
                  className="object-cover object-top"
                />
              </button>
              <p className="mt-4 text-paper-dim">{item.caption}</p>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        onKeyDown={onKeyDown}
        onClose={() => setIsOpen(false)}
        aria-label="Project images"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-paper open:flex open:flex-col"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p aria-live="polite" className="text-sm sm:text-base">
            {shot.caption}
            <span className="ml-3 whitespace-nowrap text-paper-faint">
              {current + 1} of {shots.length}
            </span>
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-11 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-350 hover:bg-accent"
          >
            Close
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          {isOpen && (
            <Image
              key={shot.image.src}
              src={shot.image}
              alt={shot.caption}
              fill
              sizes="100vw"
              placeholder="blur"
              className="object-contain"
            />
          )}
        </div>
        {shots.length > 1 && (
          <div className="flex justify-center gap-3 px-4 py-4">
            {[
              { label: "Previous", step: -1 },
              { label: "Next", step: 1 },
            ].map(({ label, step }) => (
              <button
                key={label}
                type="button"
                onClick={() => move(step)}
                className="min-h-11 min-w-28 rounded-full border border-rule px-5 text-sm transition-colors duration-350 hover:border-accent hover:text-accent"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
