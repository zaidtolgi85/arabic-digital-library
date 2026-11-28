"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileArchive,
  X,
} from "lucide-react";
import { chapters, type Chapter, type Section } from "@/lib/book-content";
import { buildBookHtml, downloadBookHtml } from "@/lib/book-export";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Page = {
  chapter: Chapter;
  sections: Section[];
  opener: boolean;
};

function buildPages(): Page[] {
  const pages: Page[] = [];
  for (const chapter of chapters) {
    pages.push({ chapter, sections: [], opener: true });
    let buffer: Section[] = [];
    const flush = () => {
      if (buffer.length) {
        pages.push({ chapter, sections: buffer, opener: false });
        buffer = [];
      }
    };
    for (const section of chapter.sections) {
      if (section.table || section.bullets) {
        flush();
        pages.push({ chapter, sections: [section], opener: false });
      } else {
        buffer.push(section);
        if (buffer.length === 2) flush();
      }
    }
    flush();
  }
  return pages;
}

function SectionBlock({ section }: { section: Section }) {
  return (
    <section className="mb-6 last:mb-0">
      <h3 className="font-serif text-[15px] font-semibold tracking-tight text-stone-900 dark:text-stone-100">
        {section.heading}
      </h3>
      <p className="mt-1.5 text-[13.5px] leading-[1.75] text-stone-700 dark:text-stone-300">
        {section.body}
      </p>

      {section.bullets && (
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {section.bullets.map((b) => (
            <li
              key={b}
              className="flex gap-2 text-[13.5px] leading-[1.7] text-stone-700 dark:text-stone-300"
            >
              <span className="mt-[9px] size-1 shrink-0 rounded-full bg-amber-700/70 dark:bg-amber-500/70" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {section.examples && (
        <div className="mt-2.5 divide-y divide-stone-200/80 rounded-md border border-stone-200/80 dark:divide-stone-700/60 dark:border-stone-700/60">
          {section.examples.map((ex) => (
            <div
              key={ex.ar}
              className="flex items-baseline justify-between gap-3 px-2.5 py-1.5"
            >
              <p
                dir="rtl"
                className="font-arabic text-[19px] leading-snug text-stone-900 dark:text-stone-100"
              >
                {ex.ar}
              </p>
              <p className="shrink-0 text-right text-[11.5px] leading-snug text-stone-500 dark:text-stone-400">
                <span className="italic">{ex.translit}</span>
                <br />
                {ex.en}
              </p>
            </div>
          ))}
        </div>
      )}

      {section.table && (
        <figure className="mt-2.5">
          <div className="overflow-x-auto rounded-md border border-stone-200/80 dark:border-stone-700/60">
            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="border-b border-stone-200/80 bg-stone-100/60 text-left dark:border-stone-700/60 dark:bg-stone-800/40">
                  {section.table.headers.map((h) => (
                    <th
                      key={h}
                      className="whitespace-nowrap px-2.5 py-1.5 font-medium text-stone-500 dark:text-stone-400"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/70 dark:divide-stone-700/50">
                {section.table.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={cn(
                          "px-2.5 py-1.5",
                          ci === 0
                            ? "font-arabic text-[17px] text-stone-900 dark:text-stone-100"
                            : "text-stone-700 dark:text-stone-300"
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.table.caption && (
            <figcaption className="mt-1.5 text-[11px] text-stone-500 dark:text-stone-400">
              {section.table.caption}
            </figcaption>
          )}
        </figure>
      )}
    </section>
  );
}

function PageSheet({
  page,
  pageNumber,
  side,
}: {
  page: Page;
  pageNumber: number;
  side: "left" | "right" | "single";
}) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden bg-[#fbf8f1] px-6 py-6 sm:px-8 dark:bg-[#1c1a17]",
        side === "left" &&
          "rounded-l-xl bg-gradient-to-r from-[#f3ece0] via-[#fbf8f1] to-[#fbf8f1] dark:from-[#191714] dark:via-[#1c1a17] dark:to-[#1c1a17]",
        side === "right" &&
          "rounded-r-xl bg-gradient-to-l from-[#f3ece0] via-[#fbf8f1] to-[#fbf8f1] dark:from-[#191714] dark:via-[#1c1a17] dark:to-[#1c1a17]",
        side === "single" && "rounded-xl"
      )}
    >
      <div className="mb-3 flex items-center justify-between border-b border-stone-300/60 pb-2 text-[10px] uppercase tracking-[0.14em] text-stone-400 dark:border-stone-700/60 dark:text-stone-500">
        <span className="truncate">{page.chapter.titleEn}</span>
        <span className="tabular-nums">{pageNumber}</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-width:thin]">
        {page.opener ? (
          <div className="flex h-full flex-col justify-center py-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-amber-800/80 dark:text-amber-500/80">
              Chapter {page.chapter.number}
            </p>
            <p
              dir="rtl"
              className="mt-3 font-arabic text-3xl leading-tight text-stone-900 dark:text-stone-100"
            >
              {page.chapter.titleAr}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
              {page.chapter.titleEn}
            </h2>
            <div className="my-4 h-px w-12 bg-amber-800/40 dark:bg-amber-500/40" />
            <p className="text-[13.5px] leading-[1.8] text-stone-600 dark:text-stone-400">
              {page.chapter.subtitle}
            </p>
          </div>
        ) : (
          page.sections.map((s) => <SectionBlock key={s.heading} section={s} />)
        )}
      </div>
    </div>
  );
}

function PrintBook({ pages }: { pages: Page[] }) {
  return (
    <div className="hidden print:block">
      <div className="print-page print-sheet flex flex-col items-center justify-center py-16 text-center">
        <span className="text-[10px] uppercase tracking-[0.28em] text-amber-800/80">
          A Primer
        </span>
        <p dir="rtl" className="mt-6 font-arabic text-5xl text-stone-900">
          النَّحْوُ العَرَبِيّ
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-stone-900">
          Arabic Grammar
        </h1>
        <div className="my-6 h-px w-16 bg-amber-800/40" />
        <p className="text-sm text-stone-600">
          Sounds, nouns and verbs — three chapters.
        </p>
      </div>

      {pages.map((page, i) => (
        <div key={i} className="print-page print-sheet">
          <div className="mb-3 flex items-center justify-between border-b border-stone-300/60 pb-2 text-[10px] uppercase tracking-[0.14em] text-stone-400">
            <span>{page.chapter.titleEn}</span>
            <span className="tabular-nums">{i + 1}</span>
          </div>
          {page.opener ? (
            <div className="py-10">
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-800/80">
                Chapter {page.chapter.number}
              </p>
              <p
                dir="rtl"
                className="mt-3 font-arabic text-3xl leading-tight text-stone-900"
              >
                {page.chapter.titleAr}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-stone-900">
                {page.chapter.titleEn}
              </h2>
              <div className="my-4 h-px w-12 bg-amber-800/40" />
              <p className="text-[13.5px] leading-[1.8] text-stone-600">
                {page.chapter.subtitle}
              </p>
            </div>
          ) : (
            page.sections.map((s) => <SectionBlock key={s.heading} section={s} />)
          )}
        </div>
      ))}
    </div>
  );
}

export function BookReader() {
  const pages = useMemo(buildPages, []);
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  const total = pages.length;
  const [isLeftRight, setIsLeftRight] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsLeftRight(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const step = isLeftRight ? 2 : 1;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => {
        const next = i + delta;
        if (next < 0 || next >= total) return i;
        return next;
      });
    },
    [total]
  );

  useEffect(() => {
    if (!opened) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        go(step);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        go(-step);
      }
      if (e.key === "Escape") setOpened(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened, go, step]);

  const handleDownload = useCallback(() => {
    try {
      downloadBookHtml();
      toast.success("Book downloaded", {
        description:
          "Open arabic-grammar-book.html, then use Print → Save as PDF for a PDF copy.",
      });
    } catch {
      const url = URL.createObjectURL(
        new Blob([buildBookHtml()], { type: "text/html;charset=utf-8" })
      );
      window.open(url, "_blank", "noopener,noreferrer");
      toast.info("Opened the book in a new tab", {
        description: "Use your browser's Print → Save as PDF to keep a copy.",
      });
    }
  }, []);

  if (!opened) {
    return (
      <>
        <div className="no-print flex min-h-screen items-center justify-center bg-stone-200/70 px-4 py-12 dark:bg-stone-950">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <div className="rounded-xl border border-stone-300/70 bg-[#fbf8f1] p-1.5 shadow-[0_30px_60px_-25px_rgba(60,40,10,0.45)] dark:border-stone-700/70 dark:bg-[#1c1a17]">
            <div className="flex flex-col items-center rounded-lg border border-stone-300/60 px-8 py-14 text-center dark:border-stone-700/60">
              <span className="text-[10px] uppercase tracking-[0.28em] text-amber-800/80 dark:text-amber-500/80">
                A Primer
              </span>
              <p
                dir="rtl"
                className="mt-6 font-arabic text-4xl leading-tight text-stone-900 dark:text-stone-100"
              >
                النَّحْوُ العَرَبِيّ
              </p>
              <h1 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
                Arabic Grammar
              </h1>
              <div className="my-6 h-px w-16 bg-amber-800/40 dark:bg-amber-500/40" />
              <p className="text-sm leading-6 text-stone-600 dark:text-stone-400">
                Sounds, nouns and verbs — three chapters, {pages.length} pages.
              </p>
              <Button
                onClick={() => setOpened(true)}
                className="mt-8 bg-stone-900 text-stone-50 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
              >
                <BookOpen className="size-4" />
                Open the book
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownload}
                className="mt-2 text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
              >
                <Download className="size-4" />
                Download book
              </Button>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="mt-1 text-stone-500 hover:text-stone-900 dark:text-stone-500 dark:hover:text-stone-100"
              >
                <a href="/project-source.zip" download="project-source.zip">
                  <FileArchive className="size-4" />
                  Download source (ZIP)
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
        </div>
        <PrintBook pages={pages} />
      </>
    );
  }

  const leftPage = pages[index];
  const rightPage = pages[index + 1];

  return (
    <>
      <div className="no-print min-h-screen bg-stone-200/70 px-4 py-6 dark:bg-stone-950 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <BookOpen className="size-3.5" />
            <span className="font-medium text-stone-700 dark:text-stone-300">
              Arabic Grammar
            </span>
            <span aria-hidden>·</span>
            <span className="tabular-nums">
              {index + 1}
              {rightPage ? `–${index + 2}` : ""} / {total}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
            >
              <Download className="size-4" />
              <span className="hidden sm:inline">Download book</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setOpened(false)}
              className="text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
            >
              <X className="size-4" />
              Close
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl border border-stone-300/70 bg-stone-50 p-1.5 shadow-[0_30px_60px_-30px_rgba(60,40,10,0.5)] dark:border-stone-700/70 dark:bg-stone-900">
            <div className="relative flex h-[74vh] min-h-[520px] overflow-hidden rounded-lg">
              <div className="absolute inset-y-0 left-1/2 z-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-stone-400/50 to-transparent md:block dark:via-stone-600/50" />
              <div className="absolute inset-y-0 left-1/2 z-10 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-black/[0.06] via-black/[0.02] to-black/[0.06] md:block dark:from-black/30 dark:via-black/10 dark:to-black/30" />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={
                    reduce ? { opacity: 0 } : { opacity: 0, rotateY: -4, x: 16 }
                  }
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={
                    reduce ? { opacity: 0 } : { opacity: 0, rotateY: 4, x: -16 }
                  }
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="grid h-full w-full grid-cols-1 md:grid-cols-2"
                  style={{ transformOrigin: "center" }}
                >
                  <div className="hidden min-h-0 md:block">
                    <PageSheet
                      page={leftPage}
                      pageNumber={index + 1}
                      side="left"
                    />
                  </div>
                  <div className="min-h-0 md:hidden">
                    <PageSheet
                      page={leftPage}
                      pageNumber={index + 1}
                      side="single"
                    />
                  </div>
                  {rightPage && (
                    <div className="hidden min-h-0 md:block">
                      <PageSheet
                        page={rightPage}
                        pageNumber={index + 2}
                        side="right"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => go(-step)}
            disabled={index === 0}
            className="border-stone-300 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            <ChevronLeft className="size-4" />
            Back
          </Button>
          <p className="text-[11px] text-stone-500 dark:text-stone-400">
            Use arrow keys to turn pages
          </p>
          <Button
            size="sm"
            onClick={() => go(step)}
            disabled={index + step >= total}
            className="bg-stone-900 text-stone-50 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
          >
            Next
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
      </div>
      <PrintBook pages={pages} />
    </>
  );
}
