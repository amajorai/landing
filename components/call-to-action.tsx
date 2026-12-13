"use client";
import { getCalApi } from "@calcom/embed-react";
import { Button } from "@/components/ui/button";
import { StarMark } from "@/components/ui/star-mark";

export default function CallToAction() {
  const handleBookCall = async () => {
    const cal = await getCalApi({ namespace: "amajor" });
    cal("modal", {
      calLink: "jiaweing/amajor",
      config: { layout: "month_view" },
    });
  };

  return (
    <section
      className="relative scroll-mt-24 overflow-hidden py-20"
      id="contact"
    >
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
          <h2 className="font-medium text-2xl tracking-tighter">
            Ready to build something that works?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us what you&apos;re building. We&apos;ll respond within 24
            hours.
          </p>

          <div className="mx-auto mt-6 max-w-sm">
            <div className="flex justify-center">
              <Button onClick={handleBookCall}>Apply Now</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
