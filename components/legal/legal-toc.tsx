"use client";

import {
  TableOfContents,
  type TocHeading,
} from "@/components/content/TableOfContents";

function scrollToHeading(id: string) {
  const el = document.getElementById(id);
  if (!el) {
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}

/** The contents rail beside a legal page, with labels always shown. */
export function LegalToc({ headings }: { headings: TocHeading[] }) {
  return (
    <TableOfContents
      alwaysExpanded
      headings={headings}
      onItemClick={scrollToHeading}
    />
  );
}

/** Below xl the contents fold under the title instead of floating. */
export function LegalInlineToc({ headings }: { headings: TocHeading[] }) {
  return (
    <details className="group mt-6 rounded-2xl bg-foreground/[0.04] px-4 py-3 text-sm xl:hidden dark:bg-white/[0.05]">
      <summary className="cursor-pointer list-none font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
        <span className="mr-2 inline-block transition-transform group-open:rotate-90">
          ›
        </span>
        Contents
      </summary>
      <div className="mt-3">
        <TableOfContents
          alwaysExpanded
          headings={headings}
          onItemClick={scrollToHeading}
        />
      </div>
    </details>
  );
}
