"use client";

import { List } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { TocHeading } from "@/components/content/TableOfContents";
import { TableOfContents } from "@/components/content/TableOfContents";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";

export function PageToc({ headings }: { headings: TocHeading[] }) {
  const [open, setOpen] = useState(false);
  // Phones get the same bottom drawer as search: as tall as its list, at most
  // half the screen. Wider screens keep the panel on the right edge.
  const isMobile = useIsMobile();
  const pendingId = useRef<string | null>(null);

  useEffect(() => {
    if (!open && pendingId.current) {
      const id = pendingId.current;
      pendingId.current = null;
      window.history.replaceState(null, "", `#${id}`);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) {
          return;
        }
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: "smooth" });
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [open]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <>
      {/* Desktop sidebar — fixed right, xl+ only */}
      <div className="fixed top-0 right-6 hidden h-screen w-64 items-center xl:flex">
        <TableOfContents headings={headings} />
      </div>

      {/* Mobile — button bottom-right above nav bar */}
      <div className="fixed right-4 bottom-20 z-[200] xl:hidden">
        <Drawer
          direction={isMobile ? "bottom" : "right"}
          onOpenChange={setOpen}
          open={open}
        >
          <DrawerTrigger asChild>
            <button
              className="rounded-full bg-transparent p-4 shadow-xs backdrop-blur-sm"
              type="button"
            >
              <List className="h-6 w-6" />
              <span className="sr-only">Page sections</span>
            </button>
          </DrawerTrigger>
          {/* Above the button and the site's docks; only the list scrolls */}
          <DrawerContent className="z-[240]" overlayClassName="z-[240]">
            <DrawerHeader>
              <DrawerTitle>Contents</DrawerTitle>
            </DrawerHeader>
            <DrawerBody className="px-4 pb-4">
              <TableOfContents
                alwaysExpanded
                className="max-h-none overflow-visible"
                headings={headings}
                onItemClick={(id) => {
                  pendingId.current = id;
                  setOpen(false);
                }}
              />
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
}
