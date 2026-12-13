"use client";

import { DownloadButton } from "@/components/download-button/download-button";
import {
  startNativeDownload,
  streamDownload,
} from "@/components/download-button/save-file";
import { cn } from "@/lib/utils";

/**
 * One brand kit file. PNG and zip files are served from this site with a
 * Content-Length and no compression, so they stream with real progress. SVG
 * files are served compressed (Content-Encoding: br), so their bytes cannot be
 * counted: the browser downloads them itself and the button says "Download
 * started".
 */
export function FileDownload({
  href,
  label,
  busyLabel = "Downloading",
  width = 116,
  className,
}: {
  href: string;
  /** Idle text, e.g. "PNG" or "Download everything". */
  label: string;
  /** Text next to the percentage while it downloads. */
  busyLabel?: string;
  /** Pill width in px. */
  width?: number;
  className?: string;
}) {
  const filename = href.split("/").pop();
  const compressed = href.endsWith(".svg");

  return (
    <DownloadButton
      className={cn("max-w-full", className)}
      labels={{ download: label, downloading: busyLabel }}
      onDownload={(report) =>
        compressed
          ? startNativeDownload(href, filename)
          : streamDownload(href, report, { filename })
      }
      width={width}
    />
  );
}
