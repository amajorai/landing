"use client";

import type { ReactNode } from "react";
import { BouncyAccordion } from "@/components/motion/bouncy-accordion";

export type FaqEntry = {
  id: string;
  question: ReactNode;
  answer: ReactNode;
};

/** Every FAQ on the site: beui's bouncy accordion in the site's own fills. */
export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  return (
    <BouncyAccordion
      classNames={{
        item: "bg-foreground/[0.04] dark:bg-white/[0.05]",
        trigger: "cursor-pointer gap-6 rounded-2xl py-3.5",
        title: "whitespace-normal! font-semibold leading-snug",
        description: "leading-relaxed",
      }}
      items={items.map((item) => ({
        id: item.id,
        title: item.question,
        description: item.answer,
      }))}
      radius={18}
    />
  );
}
