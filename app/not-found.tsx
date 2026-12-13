"use client";

import Link from "next/link";
import { Glitchy404 } from "@/components/glitchy-404-1";
import { Button } from "@/components/ui/button";

export default function NotFound() {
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
    </div>
  );
}
