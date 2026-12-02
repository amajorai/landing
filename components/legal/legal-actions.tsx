"use client";

import { Check, ChevronDown, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const pill =
  "inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground/[0.06] px-3 font-medium text-sm transition-colors hover:bg-foreground/[0.1] dark:bg-white/[0.08] dark:hover:bg-white/[0.12]";

/** "Copy Markdown" and "Open" for a legal page, as on ryuhq.com. */
export function LegalActions({
  title,
  markdown,
  url,
}: {
  title: string;
  markdown: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);
  const prompt = `Read A Major's ${title} at ${url} and answer my questions about it in plain language.`;

  const copy = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const openMarkdown = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    window.open(href, "_blank", "noopener,noreferrer");
    window.setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  const openIn = (base: string) =>
    window.open(
      `${base}${encodeURIComponent(prompt)}`,
      "_blank",
      "noopener,noreferrer"
    );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className={pill} onClick={copy} type="button">
        {copied ? (
          <Check className="size-3.5" />
        ) : (
          <Copy className="size-3.5" />
        )}
        {copied ? "Copied" : "Copy Markdown"}
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className={pill} type="button">
            Open
            <ChevronDown className="size-3.5 opacity-60" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52">
          <DropdownMenuItem onClick={openMarkdown}>
            <ExternalLink className="mr-2 size-4" />
            Open Markdown
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openIn("https://chatgpt.com/?q=")}>
            <ExternalLink className="mr-2 size-4" />
            Open in ChatGPT
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => openIn("https://claude.ai/new?q=")}>
            <ExternalLink className="mr-2 size-4" />
            Open in Claude
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
