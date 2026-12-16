"use client";

import { useTheme } from "next-themes";
import { type ReactNode, useEffect, useRef, useState } from "react";

// Zinc palette of the site, as hex because mermaid cannot parse oklch()
const PALETTES = {
  light: {
    background: "#ffffff",
    node: "#f4f4f5",
    border: "#d4d4d8",
    text: "#09090b",
    muted: "#71717a",
    line: "#a1a1aa",
  },
  dark: {
    background: "#09090b",
    node: "#18181b",
    border: "#3f3f46",
    text: "#fafafa",
    muted: "#a1a1aa",
    line: "#71717a",
  },
} as const;

const FONT =
  "'Allo Ext', var(--font-allo), ui-sans-serif, system-ui, sans-serif";

// mermaid's SVG carries a <style> block and, in flowcharts, HTML labels
// inside <foreignObject>; both must survive sanitizing
const SANITIZE = {
  USE_PROFILES: { svg: true, svgFilters: true, html: true },
  ADD_TAGS: ["foreignobject"],
  // Without this the labels are dropped and the boxes come out empty
  HTML_INTEGRATION_POINTS: { foreignobject: true },
};

let counter = 0;

// mermaid keeps global state and breaks when two renders overlap (theme
// change, React strict mode), so renders run one after another
let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

type Status = "loading" | "ready" | "failed";

/**
 * Renders a mermaid diagram in the browser. Reserves vertical space while the
 * library loads, and calls `fallback` (the plain code block) if the diagram
 * does not parse or render, so readers never see an error box.
 */
export function MermaidDiagram({ fallback }: { fallback: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const [status, setStatus] = useState<Status>("loading");
  const [svg, setSvg] = useState("");
  const sourceRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(6);
  const idRef = useRef(`mermaid-${++counter}`);

  useEffect(() => {
    if (!resolvedTheme) {
      return;
    }
    let cancelled = false;
    const p = PALETTES[theme];
    const id = `${idRef.current}-${theme}-${++counter}`;

    // The plain code block is rendered (hidden) so the source text can be read
    // from the DOM exactly as the server highlighted it
    const code = (
      sourceRef.current?.querySelector("pre code")?.textContent ?? ""
    )
      .replaceAll("\r\n", "\n")
      .trim();
    if (!code) {
      setStatus("failed");
      return;
    }
    setLineCount(code.split("\n").length);
    enqueue(async () => {
      if (cancelled) {
        return;
      }
      try {
        const [{ default: mermaid }, { default: DOMPurify }] =
          await Promise.all([import("mermaid"), import("dompurify")]);
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          suppressErrorRendering: true,
          theme: "base",
          fontFamily: FONT,
          flowchart: { useMaxWidth: true },
          sequence: { useMaxWidth: true },
          themeVariables: {
            darkMode: theme === "dark",
            background: p.background,
            fontFamily: FONT,
            primaryColor: p.node,
            primaryTextColor: p.text,
            primaryBorderColor: p.border,
            secondaryColor: p.node,
            secondaryTextColor: p.text,
            secondaryBorderColor: p.border,
            tertiaryColor: p.background,
            tertiaryTextColor: p.text,
            tertiaryBorderColor: p.border,
            lineColor: p.line,
            textColor: p.text,
            mainBkg: p.node,
            nodeBorder: p.border,
            clusterBkg: p.background,
            clusterBorder: p.border,
            titleColor: p.text,
            edgeLabelBackground: p.background,
            noteBkgColor: p.node,
            noteTextColor: p.text,
            noteBorderColor: p.border,
            actorBkg: p.node,
            actorBorder: p.border,
            actorTextColor: p.text,
            actorLineColor: p.line,
            signalColor: p.line,
            signalTextColor: p.text,
            labelBoxBkgColor: p.node,
            labelBoxBorderColor: p.border,
            labelTextColor: p.text,
            loopTextColor: p.text,
            cScale0: p.node,
            cScale1: p.border,
            cScale2: p.line,
            cScaleLabel0: p.text,
            cScaleLabel1: p.text,
            cScaleLabel2: p.text,
          },
        });
        await mermaid.parse(code);
        const result = await mermaid.render(id, code);
        if (cancelled) {
          return;
        }
        setSvg(DOMPurify.sanitize(result.svg, SANITIZE));
        setStatus("ready");
      } catch (error) {
        console.warn("Mermaid diagram could not be rendered", error);
        if (!cancelled) {
          setStatus("failed");
        }
      } finally {
        // mermaid leaves a scratch element in <body> when a render fails
        document.getElementById(`d${id}`)?.remove();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [theme, resolvedTheme]);

  // Taller diagrams have more lines of source, so reserve more space
  const reserved = Math.min(480, 120 + lineCount * 22);

  return (
    <>
      <div hidden={status !== "failed"} ref={sourceRef}>
        {fallback}
      </div>
      {status === "failed" ? null : (
        <figure
          aria-label="Diagram"
          className="my-6 w-full overflow-x-auto rounded-lg border bg-background p-4 transition-opacity duration-300 [&>div]:w-full [&_svg]:mx-auto"
          role="img"
          style={{ minHeight: status === "ready" ? undefined : reserved }}
        >
          {status === "ready" ? (
            // biome-ignore lint/security/noDangerouslySetInnerHtml: mermaid svg, sanitized with DOMPurify
            <div dangerouslySetInnerHTML={{ __html: svg }} />
          ) : (
            <div className="w-full animate-pulse rounded-md bg-muted" />
          )}
        </figure>
      )}
    </>
  );
}
