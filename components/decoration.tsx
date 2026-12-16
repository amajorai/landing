"use client";

import { Component, type ComponentType, type ReactNode } from "react";

import { reportClientError } from "@/lib/error-report";
import { newErrorId } from "@/lib/tracing";

/**
 * Draws its children, or nothing when they fail. React would otherwise
 * replace the whole page with the error screen.
 */
class DecorationBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: unknown) {
    reportClientError({ error, errorId: newErrorId(), kind: "error" });
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Wraps a background that is only for looks. A browser can refuse to start
 * WebGL (graphics driver restarting, blocked, too many open tabs), and the
 * page must still work without the background (#63).
 */
export function decoration<Props extends object>(
  Background: ComponentType<Props>
) {
  return function Decoration(props: Props) {
    return (
      <DecorationBoundary>
        <Background {...props} />
      </DecorationBoundary>
    );
  };
}
