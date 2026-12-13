import { Fragment } from "react";
import { CrossMark } from "@/components/ui/cross-mark";
import { cn } from "@/lib/utils";

type Edge = "top" | "bottom";

/*
 * The only corner marks on the site. They sit where a horizontal line of the
 * page frame meets the frame's two sides, and nowhere else: never between
 * sections, never inside one. The frame draws them (PageContainer, the page
 * hero's first line, home's product grid); sections draw none.
 *
 * A mark is whole or absent. Each one hangs 12px outside the frame, so it only
 * shows once the screen leaves at least 16px of clear gutter beyond it.
 */
const FRAME = {
  // The 896px page column. Its right and bottom lines lie just outside the
  // host, so the marks move out by that one pixel to sit on them.
  page: "-right-px -bottom-px lg:block",
  // Home's 1024px product grid. Its cells draw the right and bottom lines.
  home: "min-[1100px]:block",
} as const;

const SHIFT_Y: Record<Edge, string> = { top: "-50%", bottom: "50%" };

export function FrameMarks({
  edges = ["top", "bottom"],
  frame = "page",
}: {
  /** Which lines of the host carry a pair. The host must be positioned. */
  edges?: Edge[];
  frame?: keyof typeof FRAME;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-20 hidden border-0",
        FRAME[frame]
      )}
    >
      {edges.map((edge) => (
        <Fragment key={edge}>
          <CrossMark
            style={{
              [edge]: 0,
              left: 0,
              transform: `translate(-50%, ${SHIFT_Y[edge]})`,
            }}
          />
          <CrossMark
            style={{
              [edge]: 0,
              right: 0,
              transform: `translate(50%, ${SHIFT_Y[edge]})`,
            }}
          />
        </Fragment>
      ))}
    </div>
  );
}
