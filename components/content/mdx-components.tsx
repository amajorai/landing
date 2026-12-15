import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import * as React from "react";
import { Frame } from "@/components/ui/frame";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { externalLinkHost } from "@/lib/favicon-urls";
import { linkTarget } from "@/lib/links";
import { cn } from "@/lib/utils";
import { LinkFavicon } from "./link-favicon";
import { CodeBlock, Heading } from "./mdx-client";

export function Callout({
  icon,
  children,
}: {
  icon?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-4 flex items-start gap-3 rounded-md bg-gray-50 p-4 leading-relaxed dark:bg-gray-800/60">
      {icon && <span className="text-base">{icon}</span>}
      <div className="flex-1 text-muted-foreground [&>*:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}

/** True when the link wraps only an image or inline code, which get no icon */
function linkHasOnlyMedia(children: React.ReactNode) {
  const items = Array.isArray(children) ? children : [children];
  const parts = items.filter((c) => !(typeof c === "string" && !c.trim()));
  return (
    parts.length > 0 &&
    parts.every(
      (c) =>
        React.isValidElement(c) &&
        (c.type === "img" ||
          c.type === "code" ||
          c.type === ImageComponent ||
          c.type === InlineCode)
    )
  );
}

function Anchor({ href = "", children, ...props }: React.ComponentProps<"a">) {
  const className =
    "text-foreground underline underline-offset-2 transition-opacity hover:opacity-70";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link className={className} href={href as any} {...props}>
        {children}
      </Link>
    );
  }
  const host = linkHasOnlyMedia(children) ? null : externalLinkHost(href);
  return (
    <a
      className={className}
      href={href}
      {...linkTarget(href)}
      {...props}
    >
      {host && <LinkFavicon host={host} />}
      {children}
    </a>
  );
}

function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  // Fenced blocks are styled by `pre`; only inline code gets the pill.
  return className ? (
    <code className={className} {...props} />
  ) : (
    <code
      className="rounded-sm bg-muted px-1 py-0.5 font-code text-foreground text-sm"
      {...props}
    />
  );
}

function ImageComponent({ alt, src, ...props }: React.ComponentProps<"img">) {
  return (
    // biome-ignore lint/performance/noImgElement: MDX images may be remote or SVG
    <img
      alt={alt ?? ""}
      className="my-6 h-auto w-full rounded-lg"
      loading="lazy"
      // Local images are compiled to static imports ({ src, width, height })
      src={typeof src === "string" ? src : (src as { src?: string })?.src}
      {...props}
    />
  );
}

export const mdxComponents: MDXComponents = {
  h1: (props) => <Heading as="h1" {...props} />,
  h2: (props) => <Heading as="h2" {...props} />,
  h3: (props) => <Heading as="h3" {...props} />,
  p: ({ className, ...props }) => (
    <p
      className={cn("mb-4 text-muted-foreground leading-7", className)}
      {...props}
    />
  ),
  a: Anchor,
  strong: (props) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  // Allo ships no italic, so emphasis is a heavier upright weight; a browser
  // would otherwise fake a slant.
  em: (props) => <em className="font-medium not-italic" {...props} />,
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        "my-4 ml-1 list-disc space-y-1",
        className?.includes("contains-task-list") && "ml-0 list-none",
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn("my-4 ml-1 list-decimal space-y-1", className)}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li
      className={cn(
        "mt-2 text-muted-foreground",
        className?.includes("task-list-item") &&
          "flex items-center gap-2 text-foreground",
        className
      )}
      {...props}
    />
  ),
  input: (props) => <input className="h-4 w-4" readOnly {...props} />,
  blockquote: (props) => (
    <blockquote className="my-4 border-primary border-l-4 pl-4" {...props} />
  ),
  hr: () => <hr className="my-8 border-border border-dashed" />,
  code: InlineCode,
  pre: CodeBlock,
  img: ImageComponent,
  // The frame is the one rounded box. It has no padding, so the dashed row
  // lines run from edge to edge of it.
  // On a phone a wide table scrolls sideways inside the frame, never the page.
  // Every column keeps at least 8rem, so text wraps a little instead of being
  // squeezed into a tall, thin column, and the edge fades while more columns
  // sit off to the side.
  table: ({ children }) => (
    <Frame className="my-4 w-full min-w-0 overflow-hidden p-0">
      <Table
        className="!mt-1.5 mb-1"
        containerClassName="scroll-fade-effect-x overscroll-x-contain [--mask-width:40px]"
      >
        {children}
      </Table>
    </Frame>
  ),
  thead: (props) => <TableHeader {...props} />,
  tbody: (props) => <TableBody {...props} />,
  tr: (props) => <TableRow {...props} />,
  // The min width sits on an inner block, which every browser honours inside
  // a table cell (min-width on the cell itself is not reliable).
  th: ({ style: _style, children, ...props }) => (
    <TableHead
      className="whitespace-normal break-words py-2 leading-snug"
      {...props}
    >
      <div className="min-w-32">{children}</div>
    </TableHead>
  ),
  td: ({ style: _style, children, ...props }) => (
    <TableCell
      className="whitespace-normal break-words leading-snug"
      {...props}
    >
      <div className="min-w-32">{children}</div>
    </TableCell>
  ),
  Callout,
};
