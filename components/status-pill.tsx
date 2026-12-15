import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isThirdParty, linkTarget } from "@/lib/links";
import { type ProductStatus, STATUS_LABEL } from "@/lib/status";
import { cn } from "@/lib/utils";

// Fill, dot and text tone per status. No border: the tinted fill carries it.
// A status without a ring has a still dot.
const TONE: Record<
  ProductStatus,
  { fill: string; text: string; dot: string; ring?: string }
> = {
  major: {
    fill: "bg-violet-500/12 dark:bg-violet-400/14",
    text: "text-violet-900 dark:text-violet-200",
    dot: "bg-violet-500 dark:bg-violet-400",
    ring: "bg-violet-500/50 dark:bg-violet-400/50",
  },
  new: {
    fill: "bg-emerald-500/12 dark:bg-emerald-400/14",
    text: "text-emerald-800 dark:text-emerald-200",
    dot: "bg-emerald-500 dark:bg-emerald-400",
    ring: "bg-emerald-500/50 dark:bg-emerald-400/50",
  },
  preview: {
    fill: "bg-amber-500/14 dark:bg-amber-400/14",
    text: "text-amber-900 dark:text-amber-200",
    dot: "bg-amber-500 dark:bg-amber-400",
    ring: "bg-amber-500/50 dark:bg-amber-400/50",
  },
  beta: {
    fill: "bg-sky-500/12 dark:bg-sky-400/14",
    text: "text-sky-900 dark:text-sky-200",
    dot: "bg-sky-500 dark:bg-sky-400",
    ring: "bg-sky-500/50 dark:bg-sky-400/50",
  },
};

interface StatusPillProps {
  status: ProductStatus;
  /** Optional second part, for example "Early access". */
  note?: string;
  size?: "sm" | "md";
  className?: string;
}

/** The site's one status treatment: a tinted pill with a live dot. */
export function StatusPill({
  status,
  note,
  size = "sm",
  className,
}: StatusPillProps) {
  const tone = TONE[status];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full font-medium leading-none tracking-normal",
        size === "sm" ? "h-6 px-2.5 text-xs" : "h-7 px-3 text-[13px]",
        tone.fill,
        tone.text,
        className
      )}
    >
      <span aria-hidden className="relative flex size-2">
        {tone.ring ? (
          <span
            className={cn(
              "absolute inline-flex size-full animate-ping rounded-full motion-reduce:animate-none",
              tone.ring
            )}
          />
        ) : null}
        <span
          className={cn("relative inline-flex size-2 rounded-full", tone.dot)}
        />
      </span>
      {STATUS_LABEL[status]}
      {note ? (
        <>
          <span
            aria-hidden
            className="size-1 rounded-full bg-current opacity-40"
          />
          <span className="opacity-80">{note}</span>
        </>
      ) : null}
    </span>
  );
}

export interface PillLink {
  href: string;
  label: string;
}

/**
 * Same size as the status pill, but a plain link: for a live product that
 * needs no status, it says where the product is.
 */
export function LinkPill({
  href,
  label,
  className,
}: PillLink & { className?: string }) {
  return (
    <a
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-zinc-500/12 px-2.5 font-medium text-xs text-zinc-700 leading-none tracking-normal outline-none transition-colors hover:bg-zinc-500/20 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring dark:bg-zinc-400/14 dark:text-zinc-300 dark:hover:bg-zinc-400/22",
        className
      )}
      href={href}
      {...linkTarget(href)}
    >
      {label}
      {isThirdParty(href) ? (
        <ArrowUpRight aria-hidden className="size-3" />
      ) : (
        <ArrowRight aria-hidden className="size-3" />
      )}
    </a>
  );
}
