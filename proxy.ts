import { type NextRequest, NextResponse } from "next/server";

import { REQUEST_ID_HEADER, resolveRequestId } from "@/lib/tracing";

const HTML_ROUTES = ["/", "/services", "/blog"];

// Every page and API request gets a request id (lib/tracing.ts): the
// caller's x-request-id when well formed, else a new one. Route handlers and
// the server error log (instrumentation.ts) read it from the request, and
// the response carries it back.
//
// A page asked for as Markdown (an agent's Accept header) is served from
// /api/markdown.

function markdownPath(request: NextRequest): URL | null {
  const accept = request.headers.get("accept") ?? "";
  if (!accept.includes("text/markdown")) {
    return null;
  }
  const { pathname } = request.nextUrl;
  if (
    !HTML_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`))
  ) {
    return null;
  }
  const url = request.nextUrl.clone();
  url.pathname = "/api/markdown";
  url.searchParams.set("path", pathname);
  return url;
}

export function proxy(request: NextRequest) {
  const requestId = resolveRequestId(request.headers.get(REQUEST_ID_HEADER));
  const headers = new Headers(request.headers);
  headers.set(REQUEST_ID_HEADER, requestId);

  const markdown = markdownPath(request);
  const response = markdown
    ? NextResponse.rewrite(markdown, { request: { headers } })
    : NextResponse.next({ request: { headers } });
  response.headers.set(REQUEST_ID_HEADER, requestId);
  return response;
}

// Not the built files or anything with a file extension
export const config = { matcher: ["/((?!_next/|.*\\.[A-Za-z0-9]+$).*)"] };
