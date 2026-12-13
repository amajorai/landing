"use client";

import { getCalApi } from "@calcom/embed-react";

export const DEFAULT_CAL_LINK = "jiaweing/amajor";

/** Window event the phone booking drawer listens for (components/booking-drawer). */
export const BOOKING_EVENT = "amajor:book";

export interface BookingEventDetail {
  calLink: string;
}

/**
 * Opens the booking calendar. On phones it slides up as a bottom drawer; on
 * desktop and iPad it is the Cal.com modal, as before.
 */
export async function openBooking({
  calLink = DEFAULT_CAL_LINK,
  namespace = "amajor",
  theme,
}: {
  calLink?: string;
  namespace?: string;
  theme?: "dark" | "light";
} = {}) {
  if (window.matchMedia("(max-width: 767px)").matches) {
    window.dispatchEvent(
      new CustomEvent<BookingEventDetail>(BOOKING_EVENT, {
        detail: { calLink },
      })
    );
    return;
  }
  const cal = await getCalApi({ namespace });
  cal("modal", {
    calLink,
    config: theme ? { layout: "month_view", theme } : { layout: "month_view" },
  });
}
