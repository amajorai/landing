import Link from "next/link";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

// Shared building blocks for the company pages (About, Manifesto, Story)
// and /brand. Hierarchy comes from fills, type size and colour, never from
// rules or borders between blocks. Headings use the site's sans; only /brand
// sets its titles in the display serif, through `display`.

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Big headline with a short lead and optional art on the right. */
export function CompanyHero({
  title,
  accent,
  lead,
  meta,
  art,
  display = false,
}: {
  title: ReactNode;
  /** Second headline line, muted. */
  accent?: ReactNode;
  /** Display serif titles, only for /brand. */
  display?: boolean;
  lead: ReactNode;
  meta?: string[];
  art?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden px-6 pt-24 pb-14 sm:px-10 lg:pt-32">
      <div className="relative grid items-end gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <FadeIn>
          <h1
            className={cn(
              "text-balance",
              display
                ? "font-display text-[3.4rem] leading-[0.95] tracking-tight sm:text-7xl"
                : "font-medium text-5xl leading-[1.02] tracking-tighter sm:text-6xl"
            )}
          >
            {title}
            {accent ? (
              <span
                className={cn(
                  "mt-2 block text-muted-foreground",
                  display
                    ? "text-[0.62em] italic leading-[1.02]"
                    : "text-[0.55em] leading-[1.1]"
                )}
              >
                {accent}
              </span>
            ) : null}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            {lead}
          </p>
          {meta?.length ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {meta.map((item) => (
                <li
                  className="rounded-full bg-foreground/[0.06] px-3 py-1 font-medium text-foreground/80 text-xs dark:bg-white/[0.08]"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </FadeIn>
        {art ? (
          <FadeIn className="hidden md:block" delay={0.15}>
            {art}
          </FadeIn>
        ) : null}
      </div>
    </header>
  );
}

/** A numbered chapter. */
export function Chapter({
  index,
  title,
  intro,
  id,
  children,
  className,
  display = false,
}: {
  index: number;
  title: string;
  /** Display serif title with a roman numeral, only for /brand. */
  display?: boolean;
  intro?: ReactNode;
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("scroll-mt-24 px-6 py-14 sm:px-10", className)}
      id={id}
    >
      <FadeIn>
        {display ? (
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl text-muted-foreground/50 italic sm:text-5xl">
              {ROMAN[index - 1] ?? index}.
            </span>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
              {title}
            </h2>
          </div>
        ) : (
          <div className="flex items-baseline gap-3">
            <span className="font-medium text-3xl text-muted-foreground/40 tabular-nums tracking-tighter sm:text-4xl">
              {String(index).padStart(2, "0")}
            </span>
            <h2 className="font-medium text-3xl tracking-tighter sm:text-4xl">
              {title}
            </h2>
          </div>
        )}
        {intro ? (
          <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
            {intro}
          </p>
        ) : null}
      </FadeIn>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** A filled card. `tone="ink"` inverts it for emphasis. */
export function Tile({
  title,
  children,
  kicker,
  tone = "soft",
  className,
}: {
  title: ReactNode;
  children?: ReactNode;
  kicker?: ReactNode;
  tone?: "soft" | "ink";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-3xl p-6",
        tone === "ink"
          ? "bg-foreground text-background"
          : "bg-foreground/[0.04] dark:bg-white/[0.05]",
        className
      )}
    >
      {kicker ? (
        <div
          className={cn(
            "mb-5 font-medium text-sm",
            tone === "ink" ? "text-background/60" : "text-muted-foreground/70"
          )}
        >
          {kicker}
        </div>
      ) : null}
      <h3 className="font-medium text-lg tracking-tight">{title}</h3>
      {children ? (
        <div
          className={cn(
            "mt-2 text-sm leading-relaxed",
            tone === "ink" ? "text-background/70" : "text-muted-foreground"
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

/**
 * The brand's surfaces. The same fills hold the logos and swatches on /brand,
 * so the company pages read as pages of the same book.
 */
export const SURFACES = {
  ink: "bg-zinc-950 text-white dark:bg-black",
  paper: "bg-white text-zinc-950 dark:bg-zinc-100",
  dither: "bg-[#B497CF] text-zinc-950",
  accent: "am-accent am-accent-cta text-zinc-950",
} as const;

export type Surface = keyof typeof SURFACES;

/**
 * A plate, like the asset cards on /brand: one object on a coloured surface,
 * with a short caption under it.
 */
export function Plate({
  surface,
  art,
  title,
  note,
  aside,
  footer,
  aspect = "aspect-[16/10]",
  delay = 0,
  className,
  artClassName,
}: {
  surface: Surface | string;
  art: ReactNode;
  title: ReactNode;
  note?: ReactNode;
  /** Sits to the right of the title, such as a status pill. */
  aside?: ReactNode;
  footer?: ReactNode;
  aspect?: string;
  delay?: number;
  className?: string;
  artClassName?: string;
}) {
  const fill = surface in SURFACES ? SURFACES[surface as Surface] : surface;
  return (
    <FadeIn className="h-full" delay={delay}>
      <div
        className={cn(
          "flex h-full flex-col rounded-3xl bg-foreground/[0.04] p-3 dark:bg-white/[0.05]",
          className
        )}
      >
        <div
          className={cn(
            "relative flex items-center justify-center overflow-hidden rounded-[1.25rem] p-6",
            aspect,
            fill,
            artClassName
          )}
        >
          {art}
        </div>
        <div className="flex grow flex-col px-3 pt-4 pb-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="font-medium text-sm">{title}</p>
            {aside}
          </div>
          {note ? (
            <div className="mt-1 text-muted-foreground text-sm leading-relaxed">
              {note}
            </div>
          ) : null}
          {footer ? <div className="mt-auto pt-4">{footer}</div> : null}
        </div>
      </div>
    </FadeIn>
  );
}

/** A big line of type set on a plate. */
export function PlateWord({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-balance text-center font-medium text-[2.2rem] leading-[1.02] tracking-tighter sm:text-[2.6rem]",
        className
      )}
    >
      {children}
    </p>
  );
}

/** A row of large numbers with short labels. */
export function StatRow({
  stats,
  footnote,
}: {
  stats: { value: string; label: string }[];
  footnote?: ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-foreground p-6 text-background sm:p-8">
      <div className="grid gap-8 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="font-medium text-6xl leading-none tracking-tighter">
              {stat.value}
            </div>
            <p className="mt-3 max-w-[16rem] text-background/70 text-sm leading-relaxed">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      {footnote ? (
        <p className="mt-8 text-background/50 text-xs leading-relaxed">
          {footnote}
        </p>
      ) : null}
    </div>
  );
}

/** Closing call to action on a drifting accent fill. */
export function CompanyCta({
  title,
  body,
  primary,
  links,
}: {
  title: ReactNode;
  body?: ReactNode;
  primary: { label: string; href: string };
  links?: { label: string; href: string }[];
}) {
  return (
    <section className="px-6 pt-6 pb-16 sm:px-10">
      <FadeIn>
        <div className="am-accent am-accent-cta relative overflow-hidden rounded-[2rem] px-6 py-14 text-center text-zinc-950 sm:px-12">
          <h2 className="mx-auto max-w-xl text-balance font-medium text-4xl leading-[1.05] tracking-tighter sm:text-5xl">
            {title}
          </h2>
          {body ? (
            <p className="mx-auto mt-4 max-w-md text-zinc-950/70 leading-relaxed">
              {body}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              className="inline-flex h-10 items-center rounded-full bg-zinc-950 px-5 font-medium text-sm text-white transition-opacity hover:opacity-85"
              href={primary.href}
            >
              {primary.label}
            </a>
            {links?.map((link) => (
              <Link
                className="inline-flex h-10 items-center rounded-full bg-white/55 px-5 font-medium text-sm text-zinc-950 transition-colors hover:bg-white/80"
                href={link.href as never}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

/** Wrapper for one company page: no dividers between its sections. */
export function CompanyPage({ children }: { children: ReactNode }) {
  return <main className="relative">{children}</main>;
}
