import type { ReactNode } from "react";
import Prism from "@/components/reactbits/prism";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import { StarMark } from "@/components/ui/star-mark";
import { cn } from "@/lib/utils";

/*
 * The /agency page's build, shared by /about and /manifesto: a dashed frame,
 * a two-line title, plain sections with a heading over a dashed grid of cells,
 * and star marks on the corners.
 */

function BottomStars() {
  return (
    <>
      <StarMark
        style={{ bottom: 0, left: 0, transform: "translate(-50%, 50%)" }}
      />
      <StarMark
        style={{ bottom: 0, right: 0, transform: "translate(50%, 50%)" }}
      />
    </>
  );
}

export function AgencyHero({
  line1,
  line2,
  lead,
  actions,
}: {
  line1: string;
  line2: string;
  lead: string;
  actions?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-border border-b border-dashed pt-6 lg:pt-20">
      <BottomStars />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{ zIndex: 0, opacity: 0.35 }}
      >
        <Prism
          animationType="rotate"
          bloom={0.8}
          colorFrequency={1.2}
          glow={0.8}
          noise={0.15}
          scale={3.8}
          timeScale={0.3}
          transparent
        />
      </div>
      <DotGridBackground
        className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
        dotRadius={1}
        spacing={28}
      />
      <div className="relative z-10 px-6 py-20 lg:py-14">
        <FadeIn direction="down" duration={0.6}>
          <PageHeader line1={line1} line2={line2} />
        </FadeIn>
        <FadeIn delay={0.3} duration={0.5}>
          <p className="mt-4 max-w-2xl text-muted-foreground text-sm leading-relaxed">
            {lead}
          </p>
        </FadeIn>
        {actions ? (
          <FadeIn delay={0.4} duration={0.5}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {actions}
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}

const COLS = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
} as const;

/** A heading over a dashed grid. Cells draw their own right and bottom lines. */
export function AgencySection({
  title,
  intro,
  cols = 1,
  children,
  id,
}: {
  title: string;
  intro?: string;
  cols?: keyof typeof COLS;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="relative scroll-mt-24 pt-10 md:pt-14" id={id}>
      <BottomStars />
      <div className="px-6">
        <FadeIn duration={0.4}>
          <h2 className="font-medium text-2xl tracking-tighter">{title}</h2>
          {intro ? (
            <p className="mt-2 max-w-xl text-muted-foreground text-sm leading-relaxed">
              {intro}
            </p>
          ) : null}
        </FadeIn>
      </div>
      <FadeIn delay={0.15} duration={0.5}>
        <div
          className={cn(
            "mt-6 grid grid-cols-1 overflow-hidden border-border border-y border-dashed",
            COLS[cols]
          )}
        >
          {children}
        </div>
      </FadeIn>
    </section>
  );
}

/**
 * One cell. The -mr-px/-mb-px pull tucks each cell's outer lines under the
 * grid's clipped edge, so every grid shape keeps single dashed lines.
 */
export function AgencyCell({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "-mr-px -mb-px border-border border-r border-b border-dashed p-6 md:p-10",
        wide && "sm:col-span-full",
        className
      )}
    >
      {children}
    </div>
  );
}

/** The agency page's closing call to action, on its blue horizon glow. */
export function AgencyCta({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30 [background:radial-gradient(125%_125%_at_50%_0%,transparent_40%,var(--color-blue-600),var(--color-white)_100%)] dark:opacity-100"
      />
      <FadeIn className="relative z-10 px-6 text-center">
        <h2 className="font-medium text-2xl tracking-tighter">{title}</h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">{body}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {children}
        </div>
      </FadeIn>
    </section>
  );
}

/** The small uppercase label the agency page puts over a cell. */
export function CellLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[9px] text-muted-foreground/60 uppercase tracking-widest">
      {children}
    </p>
  );
}
