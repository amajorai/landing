"use client";

import {
  TableOfContents,
  type TocHeading,
} from "@/components/content/TableOfContents";
import { BouncyAccordion } from "@/components/motion/bouncy-accordion";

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
    <BouncyAccordion
      className="mt-6 xl:hidden"
      classNames={{
        item: "bg-foreground/[0.04] dark:bg-white/[0.05]",
        trigger: "min-h-[46px] cursor-pointer rounded-2xl",
        title:
          "font-medium text-muted-foreground text-sm transition-colors hover:text-foreground",
        description: "text-foreground",
      }}
      items={[
        {
          id: "contents",
          title: "Contents",
          description: (
            <TableOfContents
              alwaysExpanded
              headings={headings}
              onItemClick={scrollToHeading}
            />
          ),
        },
      ]}
      radius={18}
    />
  );
}
