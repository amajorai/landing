"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** A colour card. Clicking copies its value. */
export function Swatch({
  name,
  value,
  note,
  style,
  dark = false,
  className,
}: {
  name: string;
  value: string;
  note?: string;
  style: React.CSSProperties;
  /** Light text on the swatch. */
  dark?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      aria-label={`Copy ${name} ${value}`}
      className={cn(
        "group flex min-h-44 flex-col justify-between rounded-3xl p-5 text-left transition-transform active:scale-[0.98]",
        dark ? "text-white" : "text-zinc-950",
        className
      )}
      onClick={copy}
      style={style}
      type="button"
    >
      <span className="flex items-center justify-between">
        <span className="font-medium">{name}</span>
        <span
          className={cn(
            "flex size-7 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
            dark ? "bg-white/15" : "bg-black/10",
            copied && "opacity-100"
          )}
        >
          {copied ? (
            <Check className="size-3.5" />
          ) : (
            <Copy className="size-3.5" />
          )}
        </span>
      </span>
      <span>
        <span className="block text-sm opacity-80">
          {copied ? "Copied" : value}
        </span>
        {note ? (
          <span className="mt-1 block text-xs opacity-60">{note}</span>
        ) : null}
      </span>
    </button>
  );
}
