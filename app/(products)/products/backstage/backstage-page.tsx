"use client";

import {
  Bot,
  Check,
  Download,
  ExternalLink,
  GitFork,
  ImageIcon,
  Layers,
  Wand2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ProductLogo } from "@/components/product-logo";
import { StatusPill } from "@/components/status-pill";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { StarMark } from "@/components/ui/star-mark";
import {
  BACKSTAGE_DOWNLOAD_URL,
  BACKSTAGE_PITCH,
  BACKSTAGE_REPO_URL,
  BACKSTAGE_STATUS_KIND,
  BACKSTAGE_TAGLINE,
} from "@/lib/backstage";

// ── Feature cards ─────────────────────────────────────────────────────────────

function RecordVisual() {
  const sources = ["Screen", "Camera", "Mic"];
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((p) => (p + 1) % 60), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4 py-4">
      <div className="flex items-center gap-2 rounded-full bg-foreground/[0.06] px-3 py-1.5 text-xs">
        <span className="size-2 animate-pulse rounded-full bg-red-500" />
        <span className="font-medium tabular-nums">
          0:{seconds.toString().padStart(2, "0")}
        </span>
      </div>
      <div className="flex gap-1">
        {sources.map((source) => (
          <span
            className="rounded bg-muted/30 px-2 py-0.5 text-[10px] text-muted-foreground"
            key={source}
          >
            {source}
          </span>
        ))}
      </div>
    </div>
  );
}

function TimelineVisual() {
  const [at, setAt] = useState(0);
  const total = 40;

  useEffect(() => {
    const id = setInterval(() => setAt((p) => (p + 1) % total), 120);
    return () => clearInterval(id);
  }, []);

  // Clips on the timeline, as fractions of its width. The gap is a cut silence.
  const clips = [
    [0, 0.34],
    [0.4, 0.72],
    [0.76, 1],
  ];
  const zoomed = at / total > 0.4 && at / total < 0.72;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 py-4">
      <div className="relative h-14 w-28 overflow-hidden rounded bg-muted/30">
        <div
          className="absolute inset-2 rounded-sm bg-foreground/15 transition-transform duration-500"
          style={{ transform: zoomed ? "scale(1.6)" : "scale(1)" }}
        />
      </div>
      <div className="relative h-3 w-full">
        {clips.map(([from, to]) => (
          <div
            className="absolute inset-y-0 rounded-sm bg-foreground/15"
            key={from}
            style={{ left: `${from * 100}%`, width: `${(to - from) * 100}%` }}
          />
        ))}
        <div
          className="absolute inset-y-[-3px] w-px bg-foreground"
          style={{ left: `${(at / total) * 100}%` }}
        />
      </div>
      <p className="text-[10px] text-muted-foreground">
        {zoomed ? "Zoom on click" : "Silence cut"}
      </p>
    </div>
  );
}

function LayerEditorVisual() {
  const [active, setActive] = useState(0);
  const layers = ["Title", "Cut-out", "Frame", "Background"];

  useEffect(() => {
    const id = setInterval(
      () => setActive((p) => (p + 1) % layers.length),
      900
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col justify-center gap-1 px-4 py-4">
      {layers.map((layer, i) => (
        <div
          className={`flex items-center gap-2 rounded px-3 py-1.5 text-xs transition-all duration-300 ${
            i === active
              ? "bg-foreground/10 font-medium text-foreground"
              : "text-muted-foreground/60"
          }`}
          key={layer}
        >
          <Layers className="h-3 w-3 shrink-0" />
          {layer}
        </div>
      ))}
    </div>
  );
}

function CutOutVisual() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 0;
        return p + 2;
      });
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-4">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full bg-muted/30" />
        <div
          className="absolute inset-0 rounded-full bg-foreground/10 transition-all duration-100"
          style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Wand2 className="h-6 w-6 text-muted-foreground" />
        </div>
      </div>
      <div className="w-full">
        <div className="mb-1 flex justify-between text-[10px] text-muted-foreground">
          <span>On this computer</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-muted/30">
          <div
            className="h-full rounded-full bg-foreground/60 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function AgentVisual() {
  const steps = [
    "Record the screen",
    "Cut the silences",
    "Add captions",
    "Export MP4",
  ];
  const [done, setDone] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setDone((p) => (p + 1) % (steps.length + 1)),
      800
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col justify-center gap-1.5 px-5 py-4">
      {steps.map((step, i) => (
        <div
          className={`flex items-center gap-2 text-xs transition-colors duration-300 ${
            i < done ? "text-foreground" : "text-muted-foreground/50"
          }`}
          key={step}
        >
          {i < done ? (
            <Check className="h-3 w-3 shrink-0" />
          ) : (
            <Bot className="h-3 w-3 shrink-0" />
          )}
          {step}
        </div>
      ))}
    </div>
  );
}

function ExportVisual() {
  const formats = ["MP4", "GIF", "WebM", "PNG", "PDF", "SVG"];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((p) => (p + 1) % formats.length),
      700
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4 py-4">
      <ImageIcon className="h-6 w-6 text-muted-foreground/50" />
      <div className="flex flex-wrap justify-center gap-1">
        {formats.map((fmt, i) => (
          <span
            className={`rounded px-2 py-0.5 font-medium text-[10px] transition-all duration-300 ${
              i === active
                ? "bg-foreground text-background"
                : "bg-muted/30 text-muted-foreground"
            }`}
            key={fmt}
          >
            {fmt}
          </span>
        ))}
      </div>
    </div>
  );
}

const FEATURES = [
  {
    title: "Record your screen",
    description:
      "The whole screen, a window or a region, with your camera in a bubble and your mic. Every click is tracked for zooms later.",
    visual: <RecordVisual />,
  },
  {
    title: "Edit the video",
    description:
      "Zooms follow your clicks. Split, trim and change speed, cut the silences and add captions in 25 languages without uploading anything.",
    visual: <TimelineVisual />,
  },
  {
    title: "Design the image",
    description:
      "Grab a frame from your video or start from a template, then build it on layers you can group, lock and align.",
    visual: <LayerEditorVisual />,
  },
  {
    title: "Cut-outs on your device",
    description:
      "Remove the background from a photo or a frame without sending it anywhere.",
    visual: <CutOutVisual />,
  },
  {
    title: "Hand it to an agent",
    description:
      "Claude Code, the Claude Agent SDK or Ryu can record, edit and export for you over a local, token-protected connection.",
    visual: <AgentVisual />,
  },
  {
    title: "Export what you need",
    description:
      "Video as MP4, GIF or WebM. Images as PNG, JPEG, WebP, PDF or SVG, up to 3x.",
    visual: <ExportVisual />,
  },
];

function BackstageSection() {
  return (
    <section className="relative border-border border-t border-dashed">
      <StarMark
        style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
      />
      <StarMark
        style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
      />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <p className="mb-8 font-medium text-muted-foreground text-sm uppercase tracking-wider">
          Features
        </p>
        <div className="grid grid-cols-1 gap-px border border-border border-dashed sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              className="flex flex-col border-border border-dashed bg-background"
              key={feature.title}
            >
              <div className="h-36 border-border border-b border-dashed">
                {feature.visual}
              </div>
              <div className="flex flex-col gap-1 p-5">
                <p className="font-medium text-sm">{feature.title}</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BackstagePage() {
  return (
    <>
      <div className="relative overflow-hidden">
        <DotGridBackground
          className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
          dotRadius={1}
          spacing={28}
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-24 pb-16 lg:pt-28">
          <StarMark
            style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
          />
          <StarMark
            style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
          />

          <FadeIn>
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Link className="hover:text-foreground" href="/products">
                  Products
                </Link>
                <span>/</span>
                <span>Backstage</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ProductLogo
                  alt="Backstage"
                  className="h-10 w-10 rounded-lg"
                  product="backstage"
                  size={40}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-semibold text-3xl tracking-tighter">
                      Backstage
                    </h1>
                    <StatusPill status={BACKSTAGE_STATUS_KIND} />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {BACKSTAGE_TAGLINE}
                  </p>
                </div>
              </div>

              <p className="max-w-2xl text-muted-foreground leading-relaxed">
                {BACKSTAGE_PITCH}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-80"
                  href={BACKSTAGE_DOWNLOAD_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download free
                </a>
                <a
                  className="inline-flex items-center gap-2 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground"
                  href={BACKSTAGE_REPO_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <GitFork className="h-3.5 w-3.5" />
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="text-muted-foreground text-sm">
                Free and open source · Mac, Windows and Linux
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn>
        <BackstageSection />
      </FadeIn>

      <FadeIn>
        <section className="relative overflow-hidden py-20" id="get-started">
          <StarMark
            style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
          />
          <StarMark
            style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
          />
          <StarMark
            style={{ bottom: 0, left: 0, transform: "translate(-50%, 50%)" }}
          />
          <StarMark
            style={{ bottom: 0, right: 0, transform: "translate(50%, 50%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-30 [background:radial-gradient(125%_125%_at_50%_0%,transparent_40%,var(--color-red-600),var(--color-white)_100%)] dark:opacity-100"
          />
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <h2 className="font-medium text-2xl tracking-tighter">
              Make the next one backstage.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Free to use, with a small badge on exports. Pay once to take it
              off, no subscription.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-80"
                href={BACKSTAGE_DOWNLOAD_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Download className="h-3.5 w-3.5" />
                Download Backstage
              </a>
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
}
