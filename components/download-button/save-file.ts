// Real-progress downloads for the Download Button.
//
// streamDownload reads a same-origin or CORS-readable file with fetch and a
// ReadableStream, reports the true fraction of bytes received, then saves it.
// When the size is unknown, the body is compressed (byte counts would not
// match), the file is over the size cap, or the fetch is refused (CORS), it
// hands the file to the browser's own download instead and returns "handoff",
// so the button shows "Download started" and never a made-up percentage.

export type Handoff = "handoff";

/** Files above this size go to the browser's own download. */
export const STREAM_LIMIT_BYTES = 200 * 1024 * 1024;

/** Starts the browser's own download of url. Call it inside the click for cross-origin files. */
export function startNativeDownload(url: string, filename?: string): Handoff {
  const link = document.createElement("a");
  link.href = url;
  if (filename) {
    link.download = filename;
  }
  link.rel = "noopener";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  return "handoff";
}

/** Saves a Blob that is already in memory under filename. */
export function saveBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser time to start reading the blob before it is freed.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

const FILENAME_STAR = /filename\*\s*=\s*UTF-8''([^;]+)/i;
const FILENAME_PLAIN = /filename\s*=\s*"?([^";]+)"?/i;

function filenameFrom(response: Response, url: string): string {
  const disposition = response.headers.get("content-disposition") ?? "";
  const star = FILENAME_STAR.exec(disposition);
  if (star) {
    try {
      return decodeURIComponent(star[1].trim());
    } catch {
      // fall through to the plain name
    }
  }
  const plain = FILENAME_PLAIN.exec(disposition);
  if (plain) {
    return plain[1].trim();
  }
  const last = new URL(url, location.href).pathname
    .split("/")
    .filter(Boolean)
    .pop();
  return last ? decodeURIComponent(last) : "download";
}

function isSameOrigin(url: string): boolean {
  return new URL(url, location.href).origin === location.origin;
}

export interface StreamOptions {
  /** Name to save under. Defaults to the server's name, then the URL's last part. */
  filename?: string;
  /** Size cap for streaming; bigger files go to the browser's own download. */
  limitBytes?: number;
  /** fetch init, e.g. credentials or headers for an authenticated export. */
  init?: RequestInit;
}

/**
 * Downloads url with real progress. Resolves when the file is saved, or with
 * "handoff" when the browser's own download took over. Rejects when the
 * server answers with an error, so the button goes back to Download.
 */
// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: kit code kept as shipped; each branch is one fallback case.
export async function streamDownload(
  url: string,
  report: (progress: number) => void,
  { filename, limitBytes = STREAM_LIMIT_BYTES, init }: StreamOptions = {}
): Promise<Handoff | undefined> {
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch (error) {
    // Refused by CORS or the network: let the browser fetch it itself.
    if (!(isSameOrigin(url) || init)) {
      return startNativeDownload(url, filename);
    }
    throw error;
  }
  if (!response.ok) {
    throw new Error(`Download failed: ${response.status}`);
  }
  const total = Number(response.headers.get("content-length"));
  const encoding = (
    response.headers.get("content-encoding") ?? "identity"
  ).toLowerCase();
  const measurable =
    Number.isFinite(total) && total > 0 && encoding === "identity";
  if (!(response.body && measurable) || total > limitBytes) {
    if (init) {
      // An authenticated export cannot be re-fetched by a plain link; save what we got.
      const blob = await response.blob();
      saveBlob(blob, filename ?? filenameFrom(response, url));
      return undefined;
    }
    // biome-ignore lint/complexity/noVoid: the cancel runs in the background on purpose.
    void response.body?.cancel();
    return startNativeDownload(url, filename);
  }

  const reader = response.body.getReader();
  const chunks: BlobPart[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    chunks.push(value);
    received += value.byteLength;
    report(received / total);
  }
  const type =
    response.headers.get("content-type") ?? "application/octet-stream";
  saveBlob(new Blob(chunks, { type }), filename ?? filenameFrom(response, url));
  return undefined;
}
