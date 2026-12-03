"use client";

import { Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// The key of A major on a treble staff: three sharps (F, C, G) and the
// tonic triad A, C sharp, E. Pressing play sounds the notes one by one, then
// together, and lights each note head as it sounds.

const LINE_GAP = 14;
const TOP = 40; // y of the top line (F5)
const lineY = (i: number) => TOP + i * LINE_GAP; // 0 = F5 ... 4 = E4

// Half-step positions from the top line, for notes and sharps.
const posY = (stepsBelowF5: number) => TOP + (stepsBelowF5 * LINE_GAP) / 2;

const SHARPS = [
  { x: 70, y: posY(0) }, // F sharp, top line
  { x: 86, y: posY(3) }, // C sharp, third space
  { x: 102, y: posY(-1) }, // G sharp, above the top line
];

const NOTES = [
  { name: "A", y: posY(5), freq: 440, color: "oklch(0.831 0.139 72)" },
  { name: "C♯", y: posY(3), freq: 554.37, color: "oklch(0.699 0.226 351.9)" },
  { name: "E", y: posY(1), freq: 659.25, color: "oklch(0.878 0.138 202.9)" },
];

function SharpGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g className="fill-current" transform={`translate(${x} ${y})`}>
      <rect height="22" width="1.6" x="-3.5" y="-11" />
      <rect height="22" width="1.6" x="2" y="-12.5" />
      <path d="M-6 -3 L6 -6.5 L6 -3.5 L-6 0 Z" />
      <path d="M-6 4.5 L6 1 L6 4 L-6 7.5 Z" />
    </g>
  );
}

function playTone(ctx: AudioContext, freq: number, at: number, length: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.16, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

export function KeyStaff({
  className,
  compact = false,
  tone = "auto",
}: {
  className?: string;
  /** Hide the caption under the button. */
  compact?: boolean;
  /** "ink" keeps the staff black on a light plate in both themes. */
  tone?: "auto" | "ink";
}) {
  const [lit, setLit] = useState<boolean[]>([false, false, false]);
  const ctxRef = useRef<AudioContext | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      for (const t of timers.current) {
        window.clearTimeout(t);
      }
      ctxRef.current?.close().catch(() => undefined);
    },
    []
  );

  const play = useCallback(() => {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) {
      return;
    }
    ctxRef.current ??= new Ctor();
    const ctx = ctxRef.current;
    ctx.resume().catch(() => undefined);
    for (const t of timers.current) {
      window.clearTimeout(t);
    }
    timers.current = [];
    setLit([false, false, false]);

    const now = ctx.currentTime + 0.03;
    const step = 0.32;
    NOTES.forEach((note, i) => {
      playTone(ctx, note.freq, now + i * step, 0.9);
      timers.current.push(
        window.setTimeout(
          () => setLit((prev) => prev.map((v, j) => (j === i ? true : v))),
          i * step * 1000
        )
      );
    });
    const chordAt = NOTES.length * step + 0.12;
    for (const note of NOTES) {
      playTone(ctx, note.freq, now + chordAt, 1.8);
    }
    timers.current.push(
      window.setTimeout(
        () => setLit([false, false, false]),
        (chordAt + 1.9) * 1000
      )
    );
  }, []);

  const playing = lit.some(Boolean);

  return (
    <div className={cn("flex flex-col items-start gap-4", className)}>
      <svg
        aria-label="The key of A major on a staff: three sharps, then the notes A, C sharp and E"
        className={cn(
          "h-auto w-full max-w-[360px]",
          tone === "ink" ? "text-zinc-950" : "text-foreground"
        )}
        role="img"
        viewBox="0 0 360 140"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            className="stroke-current opacity-25"
            key={i}
            strokeWidth="1.2"
            x1="8"
            x2="352"
            y1={lineY(i)}
            y2={lineY(i)}
          />
        ))}
        <image
          className={tone === "ink" ? undefined : "dark:invert"}
          height="44"
          href="/logos/amajor-submark.svg"
          width="44"
          x="14"
          y={TOP + 6}
        />
        {SHARPS.map((s) => (
          <SharpGlyph key={`${s.x}`} x={s.x} y={s.y} />
        ))}
        {NOTES.map((note, i) => (
          <g key={note.name}>
            <ellipse
              cx={190 + i * 52}
              cy={note.y}
              fill={lit[i] ? note.color : "transparent"}
              rx="9.5"
              ry="6.6"
              stroke={lit[i] ? note.color : "currentColor"}
              strokeWidth="2.4"
              style={{ transition: "fill 180ms ease, stroke 180ms ease" }}
              transform={`rotate(-18 ${190 + i * 52} ${note.y})`}
            />
            <text
              className="fill-current text-[11px] opacity-50"
              textAnchor="middle"
              x={190 + i * 52}
              y="128"
            >
              {note.name}
            </text>
          </g>
        ))}
      </svg>
      <button
        aria-label="Play the A major chord"
        className="am-accent group inline-flex h-10 items-center gap-2 rounded-full px-4 font-medium text-sm text-zinc-950 transition-transform active:scale-[0.97]"
        onClick={play}
        type="button"
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-zinc-950 text-white">
          <Play className="size-3 translate-x-[1px] fill-current" />
        </span>
        {playing ? "Playing A major" : "Hear the key"}
      </button>
      {compact ? null : (
        <p
          className={cn(
            "max-w-xs text-xs leading-relaxed",
            tone === "ink" ? "text-zinc-950/70" : "text-muted-foreground"
          )}
        >
          Three sharps, one chord. Every instrument tunes to it.
        </p>
      )}
    </div>
  );
}
