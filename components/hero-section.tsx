"use client";
import { getCalApi } from "@calcom/embed-react";
import { Check } from "lucide-react";
import Prism from "@/components/reactbits/prism";
import { Button } from "@/components/ui/button";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import { StarMark } from "@/components/ui/star-mark";

export default function HeroSection() {
  const handleBookCall = async () => {
    const cal = await getCalApi({ namespace: "amajor" });
    cal("modal", {
      calLink: "jiaweing/amajor",
      config: { layout: "month_view" },
    });
  };

  return (
    <>
      <main className="relative pt-6 lg:pt-20">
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
        <section className="relative overflow-hidden bg-white dark:bg-transparent">
          {/* Prism WebGL background - only behind text area, dark mode only */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 hidden dark:block"
            style={{ zIndex: 0, opacity: 0.35, bottom: "auto", height: "100%" }}
          >
            <Prism
              animationType="rotate"
              bloom={0.8}
              colorFrequency={1.2}
              glow={0.8}
              noise={0.15}
              scale={3.8}
              timeScale={0.3}
              transparent={true}
            />
          </div>
          <DotGridBackground
            className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
            dotRadius={1}
            spacing={28}
          />
          <div className="relative mx-auto max-w-5xl px-6 py-20 lg:py-14">
            <div className="relative z-10 mx-auto">
              <FadeIn direction="down" duration={0.6}>
                <PageHeader
                  line1="Software that just works. Experts you can talk to."
                  line2="Built for humans, by humans."
                  line2Tag={
                    <span className="relative flex size-5 items-center justify-center rounded-full bg-sky-500 dark:bg-sky-400">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-75" />
                      <Check
                        className="relative size-3 text-white"
                        strokeWidth={3}
                      />
                    </span>
                  }
                />
              </FadeIn>

              <FadeIn delay={0.3} duration={0.5}>
                <p className="mt-4 max-w-2xl text-muted-foreground text-sm leading-relaxed">
                  Websites, apps, and enterprise systems, with AI agents at the
                  core. We handle the build so you can focus on the business.
                </p>
              </FadeIn>

              <FadeIn delay={0.4} duration={0.5}>
                <div className="mt-8 flex items-center gap-4">
                  <Button
                    className="!py-0 !h-9 rounded-full px-4"
                    onClick={handleBookCall}
                    size="lg"
                  >
                    <span className="btn-label">Apply Now</span>
                  </Button>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
