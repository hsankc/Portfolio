"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { Locale } from "@/types/content";

export type GalleryDocument = {
  src: string;
  thumb: string;
  title: string;
  date: string;
};

type DocumentGalleryProps = {
  items: GalleryDocument[];
  locale: Locale;
  variant: "certificate" | "club";
};

export function DocumentGallery({
  items,
  locale,
  variant,
}: DocumentGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const tr = locale === "tr";

  const close = useCallback(() => {
    if (open !== null) triggers.current[open]?.focus();
    setOpen(null);
  }, [open]);

  const step = useCallback(
    (direction: number) =>
      setOpen((current) =>
        current === null
          ? null
          : (current + direction + items.length) % items.length,
      ),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : items[open];

  return (
    <>
      {variant === "certificate" ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              ref={(element) => {
                triggers.current[index] = element;
              }}
              onClick={() => setOpen(index)}
              className="group flex h-[180px] overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/10 dark:bg-slate-950 dark:hover:border-cyan-300"
            >
              <span className="relative block w-[180px] shrink-0 overflow-hidden border-r border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-900">
                <Image
                  src={item.thumb}
                  alt=""
                  fill
                  sizes="180px"
                  className="object-contain p-3 transition duration-300 group-hover:scale-105"
                />
              </span>
              <span className="flex flex-1 flex-col justify-center p-5">
                <span className="text-xs font-bold text-blue-600 dark:text-cyan-200">
                  {item.date}
                </span>
                <span className="mt-2 text-base font-black leading-tight text-slate-950 dark:text-white">
                  {item.title}
                </span>
                <span className="mt-4 inline-flex w-fit rounded-full bg-slate-950 px-4 py-2 text-xs font-black text-white transition-colors group-hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:group-hover:bg-blue-200">
                  {tr ? "Belgeyi gör" : "View"}
                </span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              ref={(element) => {
                triggers.current[index] = element;
              }}
              onClick={() => setOpen(index)}
              className="group overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-sm transition hover:border-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/10 dark:bg-slate-950 dark:hover:border-cyan-300"
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.thumb}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </span>
              <span className="block p-4">
                <span className="block text-xs font-bold text-slate-500 dark:text-slate-400">
                  {item.date}
                </span>
                <span className="mt-2 block text-base font-black text-slate-950 dark:text-white">
                  {item.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {current && open !== null
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={current.title}
              className="fixed inset-0 z-[100] flex flex-col bg-slate-950/95 backdrop-blur-sm"
              onClick={close}
            >
              <div
                className="flex items-start justify-between gap-4 px-4 py-3 text-white sm:px-6"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="min-w-0">
                  <p className="text-sm font-black sm:text-base">
                    {current.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {current.date}
                    <span className="ml-3 text-slate-400">
                      {open + 1} / {items.length}
                    </span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={current.src}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden items-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-xs font-bold hover:bg-white/10 sm:inline-flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {tr ? "Yeni sekmede aç" : "Open in new tab"}
                  </a>
                  <button
                    ref={closeButton}
                    type="button"
                    onClick={close}
                    aria-label={tr ? "Kapat" : "Close"}
                    className="rounded-full bg-white/10 p-2.5 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div
                className="relative mx-2 mb-4 min-h-0 flex-1 sm:mx-16"
                onClick={(event) => event.stopPropagation()}
              >
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>
              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      step(-1);
                    }}
                    aria-label={tr ? "Önceki belge" : "Previous document"}
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-4"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      step(1);
                    }}
                    aria-label={tr ? "Sonraki belge" : "Next document"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-4"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
