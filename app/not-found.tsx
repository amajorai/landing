"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ErrorReference, useErrorId } from "@/components/error-reference";
import { Glitchy404 } from "@/components/glitchy-404-1";
import { Button } from "@/components/ui/button";
import { reportClientError } from "@/lib/error-report";

export default function NotFound() {
  const errorId = useErrorId();

  // Logged as a missing page (not an error), with the page that linked here
  useEffect(() => {
    if (errorId) {
      reportClientError({
        errorId,
        kind: "not_found",
        message: `Page not found: ${window.location.pathname}`,
      });
    }
  }, [errorId]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="sr-only">Page not found</h1>
      <Glitchy404 />
      <p className="text-muted-foreground">
        This page does not exist or has moved.
      </p>
      <Button asChild className="!py-0 !h-9 mt-6 rounded-full px-4" size="lg">
        <Link href="/">
          <span className="btn-label">Back to home</span>
        </Link>
      </Button>
      <div className="mt-6">
        <ErrorReference errorId={errorId} />
      </div>
    </div>
  );
}
