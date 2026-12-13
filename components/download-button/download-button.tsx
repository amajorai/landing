/**
 * Download Button, adapted from beUI (https://beui.dev/micro-interactions/download-button).
 *
 * MIT License
 *
 * Copyright (c) 2026 Saurabh Chauhan
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * Changes from the original:
 * - onDownload is required, so the demo fill can never ship.
 * - onDownload may return (or resolve to) "handoff" when the browser's own
 *   download took over: the button goes straight to the done state, named
 *   "Download started", with no made-up progress.
 * - The finish jumps the fill to full instead of sweeping, so no fill moves
 *   without a real report behind it.
 * - Sound and the i18n provider are removed (sound stays off); labels stay
 *   overridable through the labels prop.
 * - width, icon, fillClassName and checkClassName props, so
 *   each site can map the colours to its own theme tokens and fit its copy.
 * - The progressbar and the live region sit outside the button (a button's
 *   children are presentational to screen readers).
 */
"use client";

import { type ClassValue, clsx } from "clsx";
import {
  AnimatePresence,
  type AnimationPlaybackControls,
  animate,
  type HTMLMotionProps,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import {
  EASE_IN,
  EASE_OUT,
  SPRING_GLIDE,
  SPRING_PRESS,
  SPRING_SWAP,
} from "./ease";
import { TextMorph } from "./text-morph";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const downloadButtonMessages = {
  download: "Download",
  downloading: "Downloading",
  downloaded: "Downloaded",
  started: "Download started",
  progress: "Download progress",
};

export type DownloadButtonMessages = typeof downloadButtonMessages;

/** What onDownload returns: nothing when the file was saved, "handoff" when the browser's own download took over. */
// biome-ignore lint/suspicious/noConfusingVoidType: lets onDownload be a plain function that returns nothing.
export type DownloadOutcome = undefined | void | "handoff";

type Phase = "idle" | "downloading" | "done";

export interface DownloadButtonProps
  extends Omit<HTMLMotionProps<"button">, "children" | "onChange"> {
  /**
   * Runs the download. Call `report` with real progress from 0 to 1 as bytes
   * arrive, and return a promise that settles when the file is saved. Return
   * (or resolve to) "handoff" when the browser's own download took over: the
   * button then goes straight to done, named "Download started". Reject to go
   * back to idle.
   */
  onDownload: (
    report: (progress: number) => void
  ) => DownloadOutcome | Promise<DownloadOutcome>;
  /** Override any built-in string. `download` is the idle label. */
  labels?: Partial<DownloadButtonMessages>;
  /** Pill width in px. The done badge is always 40. */
  width?: number;
  /** Extra classes for the fill layer (its background and text colour). */
  fillClassName?: string;
  /** Extra classes for the done check (its text colour should match the fill's ink). */
  checkClassName?: string;
  /** Optional element shown before the label instead of the tray icon. */
  icon?: ReactNode;
}

// The pill, and the round badge it folds into when the download is done.
const WIDE = 192;
const ROUND = 40;
// The badge holds this long before it opens back into the button.
const DONE_MS = 1300;
// One stripe period, in px: the stripe layer slides this far per loop.
const STRIPE = 16;

const EXIT = { duration: 0.14, ease: EASE_OUT } as const;
const FADE = { duration: 0.16, ease: EASE_OUT } as const;
// The check pops in a beat after the pill has folded.
const DRAW = { duration: 0.32, ease: EASE_OUT, delay: 0.22 } as const;
const POP = { ...SPRING_PRESS, delay: 0.18 } as const;
// While it works, an arrow keeps dropping into the tray.
const DROP = {
  duration: 0.9,
  ease: EASE_IN,
  repeat: Number.POSITIVE_INFINITY,
} as const;
// The stripes drift evenly; easing would make them pulse.
const DRIFT = {
  duration: 0.7,
  ease: "linear",
  repeat: Number.POSITIVE_INFINITY,
} as const;

function isPromise(value: unknown): value is Promise<DownloadOutcome> {
  return typeof (value as Promise<unknown> | null)?.then === "function";
}

/**
 * A download where the whole button is the progress bar. Colour sweeps
 * across the pill with a bright leading edge and drifting stripes, and the
 * label and icon turn to the fill's ink exactly where the fill passes. When
 * it is done the pill folds into a round badge where a check pops in, then
 * opens back into the button as the colour drains away.
 */
// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: kit code kept as shipped (beUI component).
export function DownloadButton({
  onDownload,
  labels,
  width = WIDE,
  fillClassName,
  checkClassName,
  icon,
  className,
  onClick,
  ...rest
}: DownloadButtonProps) {
  const t = (key: keyof DownloadButtonMessages) =>
    labels?.[key] ?? downloadButtonMessages[key];
  const reduce = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<Phase>("idle");
  const [handoff, setHandoff] = useState(false);
  const [percent, setPercent] = useState(0);

  // Progress drives one value; a critically damped spring smooths uneven
  // reports into a steady sweep, and the clip and the edge both read it.
  const target = useMotionValue(0);
  const smooth = useSpring(target, SPRING_GLIDE);
  const progress = reduce ? target : smooth;
  const right = useTransform(progress, (value) => `${(1 - value) * 100}%`);
  const clip = useMotionTemplate`inset(0 ${right} 0 0)`;
  // The leading edge rides the fill: a full-width layer whose right edge
  // sits at the progress, moved by transform only.
  const edgeX = useTransform(progress, (value) => `${(value - 1) * 100}%`);
  const fillOpacity = useMotionValue(0);
  const drainRef = useRef<AnimationPlaybackControls | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const report = (value: number) => {
    if (!(mounted.current && Number.isFinite(value))) {
      return;
    }
    const clamped = Math.min(1, Math.max(0, value));
    target.set(clamped);
    setPercent(Math.round(clamped * 100));
  };

  const reset = () => {
    target.jump(0);
    smooth.jump(0);
    setPercent(0);
  };

  const finish = (byBrowser: boolean) => {
    if (!mounted.current) {
      return;
    }
    // Jump, never sweep: the fill only ever moves for a real report.
    target.jump(1);
    smooth.jump(1);
    setPercent(100);
    fillOpacity.set(1);
    setHandoff(byBrowser);
    setPhase("done");
  };

  const fail = () => {
    if (!mounted.current) {
      return;
    }
    fillOpacity.set(0);
    reset();
    setPhase("idle");
  };

  // Done: hold the badge, then open back into the button as the colour
  // drains, and reset the fill under it once it is gone.
  useEffect(() => {
    if (phase !== "done") {
      return;
    }
    const id = setTimeout(() => {
      setPhase("idle");
      const drain = animate(fillOpacity, 0, { duration: 0.3, ease: EASE_OUT });
      drainRef.current = drain;
      drain.then(() => {
        if (drainRef.current !== drain) {
          return;
        }
        drainRef.current = null;
        target.jump(0);
        smooth.jump(0);
        setPercent(0);
      });
    }, DONE_MS);
    return () => clearTimeout(id);
  }, [phase, fillOpacity, target, smooth]);

  const start = async () => {
    // A press during the drain stops it, so it cannot pull the new fill to 0.
    drainRef.current?.stop();
    drainRef.current = null;
    reset();
    let result: DownloadOutcome | Promise<DownloadOutcome>;
    try {
      // Called inside the click, so a native download keeps the user's gesture.
      result = onDownload(report);
    } catch {
      fail();
      return;
    }
    if (!isPromise(result)) {
      finish(result === "handoff");
      return;
    }
    fillOpacity.set(1);
    setPhase("downloading");
    try {
      const outcome = await result;
      finish(outcome === "handoff");
    } catch {
      fail();
    }
  };

  const instant = { duration: 0 };
  const done = phase === "done";
  const doneLabel = handoff ? t("started") : t("downloaded");
  let label = doneLabel;
  if (phase === "idle") {
    label = t("download");
  } else if (phase === "downloading") {
    label = t("downloading");
  }

  // The content is drawn twice, identically: in ink on the button, and in
  // the fill's ink on the fill, clipped to the progress. Where the fill has
  // reached, you see the second copy.
  // biome-ignore lint/complexity/noExcessiveCognitiveComplexity: kit code kept as shipped (beUI component).
  const content = (onFill: boolean) => (
    <motion.span
      animate={{ opacity: done ? 0 : 1, scale: done && !reduce ? 0.9 : 1 }}
      aria-hidden={onFill || undefined}
      className="flex items-center justify-center gap-2 whitespace-nowrap"
      initial={false}
      transition={done ? FADE : { ...FADE, delay: 0.12 }}
    >
      {icon ?? (
        <svg
          aria-hidden="true"
          className="size-4 shrink-0 overflow-hidden"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          <motion.g
            animate={
              phase === "downloading" && !reduce
                ? { y: [-12, 0, 3], opacity: [0, 1, 0] }
                : { y: 0, opacity: 1 }
            }
            initial={false}
            transition={
              phase === "downloading" && !reduce
                ? { ...DROP, times: [0, 0.6, 1] }
                : SPRING_PRESS
            }
          >
            <path d="M12 3v11" />
            <path d="M7.5 9.5L12 14l4.5-4.5" />
          </motion.g>
        </svg>
      )}
      <span className="inline-flex items-center gap-1">
        <TextMorph>{label}</TextMorph>
        {phase === "downloading" ? (
          // A fixed slot, so the label never shifts as the number grows.
          <motion.span
            animate={{ opacity: 1 }}
            className="inline-block w-[4ch] text-left tabular-nums"
            initial={{ opacity: 0 }}
            transition={FADE}
          >
            {percent}%
          </motion.span>
        ) : null}
      </span>
    </motion.span>
  );

  return (
    <>
      <motion.button
        animate={{ width: done ? ROUND : width }}
        aria-busy={phase === "downloading" || undefined}
        aria-label={done ? doneLabel : undefined}
        className={cn(
          "relative isolate inline-flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background font-medium text-foreground text-sm transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
          "disabled:pointer-events-none disabled:opacity-50",
          phase === "idle" && "hover:bg-muted/60",
          className
        )}
        initial={false}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || phase !== "idle") {
            return;
          }
          // biome-ignore lint/complexity/noVoid: start handles its own errors.
          void start();
        }}
        // Folds into a round badge when done, and opens back out after.
        title={done ? doneLabel : undefined}
        transition={{
          width: reduce ? instant : SPRING_SWAP,
          scale: SPRING_PRESS,
        }}
        type="button"
        whileTap={reduce || phase !== "idle" ? undefined : { scale: 0.96 }}
        {...rest}
      >
        {content(false)}

        {/* The fill, clipped to the progress, with the second copy of the content on it. */}
        <motion.span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 flex items-center justify-center overflow-hidden bg-primary text-primary-foreground",
            fillClassName
          )}
          style={{ clipPath: clip, opacity: fillOpacity }}
        >
          {/* Fine stripes drifting through the fill while it works. The layer
              is always in the tree, so the page the server sends matches the
              one the browser builds; with reduced motion it stays hidden. */}
          <motion.span
            animate={
              phase === "downloading" && !reduce
                ? { x: [0, -STRIPE], opacity: 1 }
                : { x: 0, opacity: 0 }
            }
            className="absolute inset-y-0 -right-4 -left-4"
            initial={false}
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, transparent 0 6px, color-mix(in oklab, currentColor 12%, transparent) 6px 8px)",
            }}
            transition={
              phase === "downloading" && !reduce
                ? { x: DRIFT, opacity: FADE }
                : FADE
            }
          />
          {/* The bright leading edge, riding the front of the fill. */}
          <motion.span className="absolute inset-0" style={{ x: edgeX }}>
            <motion.span
              animate={{ opacity: phase === "downloading" ? 1 : 0 }}
              className="absolute inset-y-0 right-0 w-10 bg-gradient-to-r from-transparent to-white/30"
              initial={false}
              transition={FADE}
            />
          </motion.span>
          <span className="relative">{content(true)}</span>
        </motion.span>

        {/* The badge's check, popping in once the pill has folded. */}
        <AnimatePresence>
          {done ? (
            <motion.svg
              animate={{ scale: 1, opacity: 1 }}
              aria-hidden="true"
              className={cn(
                "absolute size-5 text-primary-foreground",
                checkClassName
              )}
              exit={{ scale: reduce ? 1 : 0.6, opacity: 0, transition: EXIT }}
              fill="none"
              initial={{ scale: reduce ? 1 : 0.4, opacity: 0 }}
              key="check"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.75}
              transition={{
                scale: reduce ? instant : POP,
                opacity: { ...FADE, delay: reduce ? 0 : 0.16 },
              }}
              viewBox="0 0 24 24"
            >
              <motion.path
                animate={{ pathLength: 1 }}
                d="M4.5 12.5l5 5L19.5 7"
                initial={{ pathLength: reduce ? 1 : 0 }}
                transition={reduce ? instant : DRAW}
              />
            </motion.svg>
          ) : null}
        </AnimatePresence>
      </motion.button>
      {phase === "downloading" ? (
        <span
          aria-label={t("progress")}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={percent}
          className="sr-only"
          role="progressbar"
        />
      ) : null}
      <span aria-live="polite" className="sr-only">
        {done ? doneLabel : ""}
      </span>
    </>
  );
}
