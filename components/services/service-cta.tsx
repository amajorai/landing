"use client";
import { getCalApi } from "@calcom/embed-react";
import { Button } from "@/components/ui/button";
import { StarMark } from "@/components/ui/star-mark";

interface ServiceCtaProps {
  techName: string;
  targetAudience?: "developers" | "businesses" | "both";
}

export function ServiceCta({ techName, targetAudience }: ServiceCtaProps) {
  const currentDate = new Date();
  const nextMonthDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1
  );
  const currentMonth = currentDate.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
  const nextMonth = nextMonthDate.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
  const spots = process.env.NEXT_PUBLIC_SPOTS_REMAINING ?? "1";

  const handleBookCall = async () => {
    const cal = await getCalApi({ namespace: "amajor" });
    cal("modal", {
      calLink: "jiaweing/amajor",
      config: { layout: "month_view" },
    });
  };

  return (
    <section className="relative overflow-hidden py-20" id="contact">
      <StarMark
        style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
      />
      <StarMark
        style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
      />
      <StarMark
        style={{ bottom: 0, left: 0, transform: "translate(-50%, 50%)" }}
      />
      <StarMark
        style={{ bottom: 0, right: 0, transform: "translate(50%, 50%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30 [background:radial-gradient(125%_125%_at_50%_0%,transparent_40%,var(--color-blue-600),var(--color-white)_100%)] dark:opacity-100"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance font-display text-4xl leading-[1.02] tracking-tight sm:text-[2.75rem]">
            {targetAudience === "developers"
              ? `Want to build with ${techName}?`
              : targetAudience === "businesses"
                ? `Ready to get started with ${techName}?`
                : `Ready to start your ${techName} project?`}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {targetAudience === "developers"
              ? `Talk to our engineering team about your ${techName} architecture. We'll respond within 24 hours.`
              : targetAudience === "businesses"
                ? `Tell us about your business goals. We'll scope your ${techName} project and provide a free quote within 24 hours.`
                : `Tell us what you're building with ${techName}. We'll respond within 24 hours.`}
          </p>

          <div className="mx-auto mt-6 max-w-sm">
            <div className="flex justify-center">
              <Button onClick={handleBookCall}>Apply Now</Button>
            </div>
            <div className="mt-8 flex flex-col items-center gap-2">
              <span className="inline-flex items-center justify-center gap-2 text-sm">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-green-500" />
                </span>
                <span className="font-medium text-foreground">
                  {spots} spot available in {nextMonth}
                </span>
              </span>
              <span className="inline-flex items-center justify-center gap-2 text-muted-foreground text-sm">
                <span className="font-medium text-muted-foreground/60 line-through">
                  {currentMonth} fully booked
                </span>
              </span>
              <p className="text-muted-foreground/70 text-xs">
                We limit intake each month so every project gets the focus it
                deserves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
