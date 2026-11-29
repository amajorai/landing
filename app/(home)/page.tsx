// import { Check } from "lucide-react";
import Link from "next/link";
// import { GridScan } from "@/components/GridScan";
import { HomeHeroCta } from "@/components/home-hero-cta";
import PixelBlast from "@/components/PixelBlast";
// import Prism from "@/components/reactbits/prism";
// import SilkDynamic from "@/components/silk-dynamic";
// import { TriggerResize } from "@/components/trigger-resize";
import { CrossMark } from "@/components/ui/cross-mark";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import {
  ALCHEMY_EARLY_ACCESS_URL,
  ALCHEMY_PITCH,
  ALCHEMY_STATUS,
  ALCHEMY_TAGLINE,
} from "@/lib/alchemy";
import {
  BACKSTAGE_PITCH,
  BACKSTAGE_STATUS,
  BACKSTAGE_TAGLINE,
} from "@/lib/backstage";
import { generateMetadata } from "@/lib/metadata";
import { RYU_PITCH, RYU_STATUS } from "@/lib/ryu";

export const metadata = generateMetadata({
  title: "The foundation for AI agents",
  description:
    "A Major is a company building the foundation for AI agents, a software company for the agent era. We build Ryu, Backstage and Alchemy, now in beta.",
  url: "/",
});

export default function RootPage() {
  return (
    <main className="relative flex min-h-screen flex-col justify-center">
      {/* Page background: dithered pixel field */}
      <div aria-hidden className="fixed inset-0 z-0 opacity-10">
        <PixelBlast
          color="#B497CF"
          edgeFade={0.5}
          enableRipples
          patternDensity={1}
          patternScale={2}
          pixelSize={3}
          rippleIntensityScale={1}
          rippleSpeed={0.3}
          rippleThickness={0.1}
          speed={0.5}
          transparent
          variant="square"
        />
      </div>
      {/* Hero */}
      <FadeIn className="relative z-10 mx-auto flex min-h-[50vh] w-full max-w-5xl flex-col justify-center px-6 py-24 sm:block sm:min-h-0 sm:pt-28 sm:pb-14">
        <PageHeader
          line1="The foundation for AI agents"
          line2="A software company for the agent era"
        />
        <HomeHeroCta />
      </FadeIn>

      {/* Product panels */}
      <FadeIn
        className="relative z-10 mx-auto w-full max-w-5xl pb-14"
        delay={0.25}
        duration={0.5}
      >
        <div className="relative grid grid-cols-1 border-border border-t border-l border-dashed sm:grid-cols-2">
          <CrossMark
            style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
          />
          <CrossMark
            style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
          />
          <CrossMark
            style={{ bottom: 0, left: 0, transform: "translate(-50%, 50%)" }}
          />
          <CrossMark
            style={{ bottom: 0, right: 0, transform: "translate(50%, 50%)" }}
          />

          {/* Ryu panel */}
          <Link
            className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10"
            href="/products/ryu"
          >
            <DotGridBackground
              className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
              dotRadius={1}
              spacing={28}
            />
            <div className="relative z-10">
              <span className="mb-4 inline-flex items-center gap-1.5 px-0 py-1 font-medium text-[10px] text-muted-foreground uppercase tracking-wider">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-amber-400" />
                </span>
                {RYU_STATUS}
              </span>
              <PageHeader
                as="div"
                line1="Ryu"
                line2="A managed platform for AI agents"
                size="xl"
                tag={
                  <img
                    alt="Ryu"
                    className="h-5 w-5 object-contain"
                    src="/logos/ryu.png"
                  />
                }
              />
              <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                {RYU_PITCH}
              </p>
            </div>
          </Link>

          {/* Backstage panel */}
          <Link
            className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10"
            href="/products/backstage"
          >
            <DotGridBackground
              className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
              dotRadius={1}
              spacing={28}
            />
            <div className="relative z-10">
              <span className="mb-4 inline-flex items-center gap-1.5 px-0 py-1 font-medium text-[10px] text-muted-foreground uppercase tracking-wider">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                {BACKSTAGE_STATUS}
              </span>
              <PageHeader
                as="div"
                line1="Backstage"
                line2={BACKSTAGE_TAGLINE}
                size="xl"
                tag={
                  <img
                    alt="Backstage"
                    className="h-5 w-5 object-contain dark:invert"
                    src="/logos/backstage.png"
                  />
                }
              />
              <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                {BACKSTAGE_PITCH}
              </p>
            </div>
          </Link>

          {/* Alchemy panel (beta, early access) */}
          <div className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10 sm:col-span-2">
            <DotGridBackground
              className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
              dotRadius={1}
              spacing={28}
            />
            <div className="relative z-10">
              <span className="mb-4 inline-flex items-center gap-1.5 px-0 py-1 font-medium text-[10px] text-muted-foreground uppercase tracking-wider">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400/75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-sky-400" />
                </span>
                {ALCHEMY_STATUS}
                <span aria-hidden>·</span>
                Early access
              </span>
              <PageHeader
                as="div"
                line1="Alchemy"
                line2={ALCHEMY_TAGLINE}
                size="xl"
                tag={
                  <img
                    alt="Alchemy"
                    className="h-5 w-5 rounded-[5px] object-contain"
                    height={20}
                    src="/logos/alchemy.png"
                    width={20}
                  />
                }
              />
              <p className="mt-3 max-w-md text-muted-foreground text-sm leading-relaxed">
                {ALCHEMY_PITCH}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  className="inline-flex h-9 items-center rounded-full bg-foreground px-4 font-medium text-background text-sm transition-opacity hover:opacity-80"
                  href={ALCHEMY_EARLY_ACCESS_URL}
                >
                  Request early access
                </a>
                <Link
                  className="text-muted-foreground text-sm underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  href="/products/alchemy"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>

          {/* Products panel
          <Link
            className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10"
            href="/products"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden opacity-30 dark:block"
              style={{ zIndex: 0 }}
            >
              <GridScan style={{ width: "100%", height: "100%" }} />
              <TriggerResize />
            </div>
            <div className="relative z-10">
              <p className="mb-4 font-medium text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                Products
              </p>
              <PageHeader
                as="div"
                line1="Most AI agents didn't deliver."
                line2="We build the ones that do."
                size="xl"
              />
              <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                Industry research puts real enterprise value from agents under
                10%. We build the platform that makes delivering real value
                repeatable.
              </p>
            </div>
          </Link>
          */}

          {/* Agency + Referral panels — temporarily disabled while we focus on Ryu.
          Agency panel
          <Link
            className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10"
            href="/agency"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden dark:block"
              style={{ zIndex: 0, opacity: 0.25 }}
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
            <div className="relative z-10">
              <p className="mb-4 font-medium text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                Agency
              </p>
              <PageHeader
                as="div"
                line1="Software that just works. Experts you can talk to."
                line2="Built for humans, by humans."
                line2Tag={
                  <span className="relative flex size-5 shrink-0 items-center justify-center rounded-full bg-sky-500 dark:bg-sky-400">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-75" />
                    <Check
                      className="relative size-3 text-white"
                      strokeWidth={3}
                    />
                  </span>
                }
                size="xl"
              />
              <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                Websites, apps, and enterprise systems, with AI agents at the
                core. We handle the build so you can focus on the business.
              </p>
            </div>
          </Link>

          Referral panel
          <Link
            className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10"
            href="/referral"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden dark:block"
              style={{ zIndex: 0, opacity: 0.18 }}
            >
              <SilkDynamic
                color="#9B8EC4"
                noiseIntensity={1.2}
                rotation={0}
                scale={1.2}
                speed={3}
              />
            </div>
            <DotGridBackground
              className="text-zinc-950 opacity-[0.03] dark:text-white dark:opacity-[0.04]"
              dotRadius={1}
              spacing={28}
            />
            <div className="relative z-10">
              <p className="mb-4 font-medium text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                Referral Program
              </p>
              <PageHeader
                as="div"
                line1="Don't have a project?"
                line2="Know someone who will?"
                size="xl"
              />
              <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                Refer a client and earn 5% of the total project cost when it
                completes. Anyone can refer. We bank transfer the fee directly
                to you.
              </p>
            </div>
          </Link>
          */}

          {/* Consultancy panel — temporarily hidden */}
          {/* <Link
            className="group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10"
            href="/consultancy"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{ zIndex: 0 }}
            >
              <HyperspeedFive />
            </div>
            <div className="relative z-10">
              <p className="mb-4 font-medium text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                Consultancy
              </p>
              <p className="font-semibold text-xl tracking-tighter">
                The biggest gap in AI isn&apos;t the technology.
              </p>
              <p className="font-semibold text-xl text-muted-foreground tracking-tighter">
                It&apos;s knowing where to start.
              </p>
              <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                We build AI agents and ship AI-native software for a living. One honest 30-minute audit before you spend a dollar on the wrong thing.
              </p>
            </div>
          </Link>

          <div className="border-border border-r border-b border-dashed px-10 py-12" /> */}
        </div>
      </FadeIn>
    </main>
  );
}
