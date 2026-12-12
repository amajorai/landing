import { Check } from "lucide-react";
import type { ReactNode } from "react";
import Prism from "@/components/reactbits/prism";
import { CornerMark } from "@/components/ui/corner-mark";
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

export interface StripCell {
  label: string;
  value: string;
  note?: string;
  /** The green, ticked cell the agency page uses for its open slot. */
  lit?: boolean;
}

/**
 * The agency page's ticket strip under the hero: three dashed cells with
 * corner ticks and perforation notches on the dividers.
 */
function HeroStrip({
  cells,
  footnote,
}: {
  cells: StripCell[];
  footnote?: ReactNode;
}) {
  return (
    <FadeIn delay={0.5} duration={0.5}>
      <div className="relative border-border border-t border-dashed">
        <CornerMark corner="tl" size={10} />
        <CornerMark corner="tr" size={10} />
        <div className="relative grid grid-cols-3">
          <CornerMark corner="bl" size={10} />
          <CornerMark corner="br" size={10} />
          {[33.333, 66.667].map((at) => (
            <span aria-hidden className="contents" key={at}>
              <span
                className="absolute -top-[7px] z-10 size-3.5 rounded-full border border-border border-dashed bg-background"
                style={{ left: `calc(${at}% - 7px)` }}
              />
              <span
                className="absolute -bottom-[7px] z-10 size-3.5 rounded-full border border-border border-dashed bg-background"
                style={{ left: `calc(${at}% - 7px)` }}
              />
            </span>
          ))}
          {cells.map((cell, i) => (
            <div
              className={cn(
                "flex min-w-0 flex-col gap-2 border-border border-dashed p-4 sm:p-5",
                i < cells.length - 1 && "border-r",
                footnote && "border-b",
                !cell.lit && "bg-muted/40 dark:bg-muted/10"
              )}
              key={cell.label}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "truncate font-medium text-[9px] uppercase tracking-widest",
                    cell.lit
                      ? "text-green-600 dark:text-green-400"
                      : "text-muted-foreground/60"
                  )}
                >
                  {cell.label}
                </span>
                {cell.lit ? (
                  <Check
                    className="size-3.5 shrink-0 text-green-600 dark:text-green-400"
                    strokeWidth={3}
                  />
                ) : null}
              </div>
              <p className="text-balance font-medium text-base leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-lg">
                {cell.value}
              </p>
              {cell.note ? (
                <span className="text-[10px] text-muted-foreground/60 leading-snug">
                  {cell.note}
                </span>
              ) : null}
            </div>
          ))}
        </div>
        {footnote ? (
          <div className="flex items-center justify-center gap-2 px-6 py-4 text-center font-medium text-sm">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green-500" />
            </span>
            {footnote}
          </div>
        ) : null}
      </div>
    </FadeIn>
  );
}

export function AgencyHero({
  line1,
  line2,
  lead,
  actions,
  strip,
  footnote,
}: {
  line1: string;
  line2: string;
  lead: string;
  actions?: ReactNode;
  strip?: StripCell[];
  footnote?: ReactNode;
}) {
  return (
    <section className="relative border-border border-b border-dashed pt-6 lg:pt-20">
      <BottomStars />
      <div className="relative overflow-hidden">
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
      </div>
      {strip ? <HeroStrip cells={strip} footnote={footnote} /> : null}
    </section>
  );
}

const COLS = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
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
