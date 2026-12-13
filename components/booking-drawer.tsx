"use client";

import Cal from "@calcom/embed-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { focusDrawer } from "@/components/ui/credenza";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  BOOKING_EVENT,
  type BookingEventDetail,
  DEFAULT_CAL_LINK,
} from "@/lib/booking";

/**
 * The booking calendar on phones: every "Book" button calls openBooking(),
 * which on a phone opens this bottom drawer with the Cal.com calendar inside
 * instead of the full-screen Cal.com modal.
 */
export function BookingDrawer() {
  const { resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [calLink, setCalLink] = useState(DEFAULT_CAL_LINK);
  // The calendar loads on the first booking, then stays for the next one
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onBook = (event: Event) => {
      const detail = (event as CustomEvent<BookingEventDetail>).detail;
      setCalLink(detail?.calLink ?? DEFAULT_CAL_LINK);
      setLoaded(true);
      window.clearTimeout(timer);
      // Let a drawer that is closing (like search) finish first
      const busy = document.querySelector("[data-vaul-drawer]") !== null;
      timer = window.setTimeout(() => setOpen(true), busy ? 400 : 0);
    };
    window.addEventListener(BOOKING_EVENT, onBook);
    return () => {
      window.removeEventListener(BOOKING_EVENT, onBook);
      window.clearTimeout(timer);
    };
  }, []);

  const theme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <Drawer onOpenChange={setOpen} open={open}>
      <DrawerContent
        className="z-[240] h-[50dvh] outline-none"
        onOpenAutoFocus={focusDrawer}
        overlayClassName="z-[240]"
      >
        <DrawerHeader className="pb-2">
          <DrawerTitle>Book a call</DrawerTitle>
          <DrawerDescription className="sr-only">
            Pick a time on the calendar to book a call with A Major.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="px-3 pb-2" data-vaul-no-drag="">
          {loaded ? (
            <Cal
              calLink={calLink}
              config={{ layout: "month_view", theme }}
              key={`${calLink}-${theme}`}
              namespace="amajor-drawer"
              style={{ width: "100%" }}
            />
          ) : null}
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
