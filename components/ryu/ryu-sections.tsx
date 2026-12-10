"use client";

import type { LucideIcon } from "lucide-react";
import {
  AtSign,
  Check,
  Cloud,
  Code2,
  ExternalLink,
  HardDrive,
  Laptop,
  MessageCircle,
  Moon,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CrossMark } from "@/components/ui/cross-mark";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { StarMark } from "@/components/ui/star-mark";
import { RYU_DOWNLOAD_URL, RYU_URL } from "@/lib/ryu";

function Stars() {
  return (
    <>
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
    </>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6 px-6">
      <FadeIn duration={0.4}>
        <h2 className="font-medium text-2xl tracking-tighter">{title}</h2>
        {description && (
          <p className="mt-2 max-w-xl text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        )}
      </FadeIn>
    </div>
  );
}

// ── Get started ──────────────────────────────────────────────────────────────

const STEPS = [
  {
    step: "1",
    title: "Install Ryu",
    description:
      "Get the app, or run it with Docker on your own server. It comes with a local model, so you need no API key to start.",
    tags: ["Mac, Windows, Linux", "Docker", "Local model"],
  },
  {
    step: "2",
    title: "Pick your agent",
    description:
      "Claude Code, Codex, Gemini CLI or your own, on a local model, your own keys or a Ryu plan.",
    tags: ["Any agent", "Any model"],
  },
  {
    step: "3",
    title: "Set its limits",
    description:
      "Turn on the firewall, set a budget and keep the audit log. Sending, posting and merging wait for you.",
    tags: ["Firewall", "Budgets", "Audit"],
  },
  {
    step: "4",
    title: "Let it work",
    description:
      "Message it from your chat apps or put it on a schedule, on your computer, your server or Ryu Cloud.",
    tags: ["Chat apps", "Schedules"],
  },
];

export function RyuGetStarted() {
  return (
    <section
      className="relative scroll-mt-24 overflow-hidden pt-10 md:pt-14"
      id="get-started"
    >
      <SectionHeading
        description="From install to an agent doing real work, in four steps."
        title="How it works"
      />
      <FadeIn duration={0.4}>
        <div className="relative grid grid-cols-1 border-border border-y border-dashed sm:grid-cols-2 lg:grid-cols-4">
          <Stars />
          {["25%", "50%", "75%"].map((left) => (
            <CrossMark
              className="hidden lg:block"
              key={left}
              style={{ bottom: 0, left, transform: "translate(-50%, 50%)" }}
            />
          ))}
          {STEPS.map((step, index) => (
            <div
              className={[
                "flex flex-col space-y-3 border-border border-r border-b border-dashed p-6 lg:border-b-0",
                index === STEPS.length - 1 ? "lg:border-r-0" : "",
              ].join(" ")}
              key={step.step}
            >
              <span className="font-medium text-muted-foreground/50 text-xs tabular-nums">
                {step.step}
              </span>
              <h3 className="font-medium text-base">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {step.tags.map((tag) => (
                  <span
                    className="rounded bg-muted/30 px-1.5 py-0.5 text-[10px] text-muted-foreground/70"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

// ── Platform ─────────────────────────────────────────────────────────────────

const PLATFORM: {
  name: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    name: "Ryu Desktop",
    description:
      "The app on your computer. Run coding agents on a folder or branch and review the diff.",
    icon: Laptop,
  },
  {
    name: "Ryu Core",
    description:
      "Runs your agents and models. Open source, with a local model built in.",
    icon: HardDrive,
  },
  {
    name: "Ryu Gateway",
    description:
      "Firewall, sensitive data rules, budgets, key vault and audit for every model call. Open source.",
    icon: ShieldCheck,
  },
  {
    name: "Ryu Cloud",
    description:
      "Managed nodes in the EU or Singapore, so scheduled runs keep going while your devices sleep.",
    icon: Cloud,
  },
  {
    name: "Self-hosted",
    description: "Run Core and Gateway with Docker on your own server.",
    icon: Server,
  },
  {
    name: "Chat apps",
    description:
      "Message your agents from Telegram, Slack, Discord, WhatsApp or iMessage.",
    icon: MessageCircle,
  },
];

export function RyuPlatform() {
  return (
    <section
      className="relative scroll-mt-24 overflow-hidden pt-10 md:pt-14"
      id="platform"
    >
      <SectionHeading
        description="The agent, the model and where it runs are separate choices."
        title="How it fits together"
      />
      <FadeIn duration={0.4}>
        <div className="relative grid grid-cols-1 border-border border-t border-l border-dashed sm:grid-cols-2 md:grid-cols-3">
          <Stars />
          {PLATFORM.map((item) => {
            const Icon = item.icon;
            return (
              <div
                className="group flex flex-col gap-2 border-border border-r border-b border-dashed p-6 transition-colors hover:bg-muted/20"
                key={item.name}
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-md border border-border/50 bg-muted/20">
                    <Icon className="size-3.5 text-muted-foreground transition-colors group-hover:text-amber-500" />
                  </span>
                  <h3 className="font-medium text-sm">{item.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}

// ── Who it's for ─────────────────────────────────────────────────────────────

const AUDIENCES: {
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  examples: string[];
}[] = [
  {
    label: "Code",
    title: "Coding agents from your desktop",
    description:
      "Point an agent at a folder or a branch, let it work in its own worktree, review the diff, then apply it or open a PR.",
    icon: Code2,
    examples: ["Worktrees", "Diff review", "Pull requests"],
  },
  {
    label: "Teams",
    title: "Ask several agents at once",
    description:
      "@mention the agents you want in one chat and compare what each one comes back with.",
    icon: AtSign,
    examples: ["@mentions", "Chat apps"],
  },
  {
    label: "Schedules",
    title: "Runs while your devices sleep",
    description:
      "Scheduled and event-driven runs keep going on a cloud node, with retries for each step.",
    icon: Moon,
    examples: ["Schedules", "Events", "Retries"],
  },
];

export function RyuWhoFor() {
  return (
    <section className="scroll-mt-24 pt-10 md:pt-14" id="who-is-this-for">
      <SectionHeading
        description="A few of the jobs people hand to Ryu."
        title="What you can do with it"
      />
      <FadeIn duration={0.4}>
        <div className="relative grid grid-cols-1 border-border border-t border-l border-dashed md:grid-cols-3">
          <Stars />
          {AUDIENCES.map((audience) => {
            const Icon = audience.icon;
            return (
              <div
                className="group relative flex flex-col overflow-hidden border-border border-r border-b border-dashed p-8 transition-colors hover:bg-muted/20 md:p-10"
                key={audience.label}
                style={{ minHeight: "260px" }}
              >
                <div className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0 text-muted-foreground" />
                  <span className="text-muted-foreground text-xs uppercase tracking-widest">
                    {audience.label}
                  </span>
                </div>
                <h3 className="mt-4 font-medium text-base leading-snug tracking-tight">
                  {audience.title}
                </h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                  {audience.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {audience.examples.map((example) => (
                    <span
                      className="rounded-full border border-border/50 px-2 py-0.5 text-[10px] text-muted-foreground/80"
                      key={example}
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}

// ── Why Ryu ──────────────────────────────────────────────────────────────────

const PERKS = [
  "Any agent, any model",
  "Free local model, no API key needed",
  "Approval before sending, posting or merging",
  "Budgets with hard stops",
  "Firewall for prompt injection",
  "Sensitive data blocked or redacted",
  "Audit log on by default",
  "Open-source Core and Gateway",
];

const PERK_H = 52;
const PERK_VISIBLE = 5;

function AutoScrollPerks() {
  const posRef = useRef(0);
  const [pos, setPos] = useState(0);
  const [transitioning, setTransitioning] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setTransitioning(true);
      posRef.current += PERK_H;
      if (posRef.current >= PERKS.length * PERK_H) {
        setTimeout(() => {
          setTransitioning(false);
          posRef.current = 0;
          setPos(0);
        }, 500);
      } else {
        setPos(posRef.current);
      }
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="overflow-hidden" style={{ height: PERK_H * PERK_VISIBLE }}>
      <div
        style={{
          transform: `translateY(-${pos}px)`,
          transition: transitioning
            ? "transform 0.5s cubic-bezier(0.4,0,0.2,1)"
            : "none",
        }}
      >
        {[...PERKS, ...PERKS].map((item, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: list is duplicated for looping
          <div className="pb-2" key={i} style={{ height: PERK_H }}>
            <div className="flex h-full items-center gap-3 rounded-lg border border-border/40 bg-muted/10 px-4">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15">
                <Check className="size-3 text-amber-500" strokeWidth={3} />
              </span>
              <p className="text-sm">{item}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RyuWhy() {
  return (
    <section
      className="relative scroll-mt-24 overflow-hidden pt-10 md:pt-14"
      id="why-ryu"
    >
      <DotGridBackground
        className="text-zinc-950 opacity-[0.04] dark:text-white dark:opacity-[0.07]"
        fade="none"
        spacing={48}
        variant="grid"
      />
      <div className="mx-auto mb-6 max-w-5xl px-6">
        <div className="relative z-10 max-w-xl space-y-3">
          <h2 className="font-medium text-2xl tracking-tighter">Why Ryu</h2>
          <p className="text-muted-foreground">
            An agent that can act for you can also send the wrong email or spend
            too much. Ryu puts limits around it: risky actions wait for you,
            budgets stop the spend, and every model call is logged.
          </p>
        </div>
      </div>

      <div className="relative grid grid-cols-1 border-border border-y border-dashed md:grid-cols-2">
        <Stars />
        <div className="border-border border-b border-dashed md:border-r md:border-b-0">
          <div className="grid grid-cols-2">
            {[
              ["Without Ryu", "Keys in every tool, no limits, no record"],
              ["With Ryu", "Approvals, budgets and an audit log"],
            ].map(([label, text], i) => (
              <div
                className={`space-y-2 border-border border-b border-dashed p-6 ${i === 0 ? "border-r" : ""}`}
                key={label}
              >
                <p
                  className={`font-medium text-xs uppercase tracking-widest ${i === 0 ? "text-muted-foreground/50 line-through" : "text-amber-500"}`}
                >
                  {label}
                </p>
                <p className="text-muted-foreground text-sm">{text}</p>
              </div>
            ))}
          </div>
          <div className="p-6">
            <blockquote className="space-y-3 border-amber-400/60 border-l-4 pl-4">
              <p className="text-muted-foreground text-sm">
                Most AI agents didn&apos;t deliver. We build the ones that do.
              </p>
            </blockquote>
            <cite className="mt-3 block pl-4 font-medium text-sm not-italic">
              A Major
            </cite>
          </div>
        </div>

        <div className="p-6">
          <p className="mb-3 text-muted-foreground text-xs uppercase tracking-widest">
            What you get
          </p>
          <AutoScrollPerks />
        </div>
      </div>
    </section>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────────

const FAQ = [
  {
    id: "what",
    question: "What is Ryu?",
    answer:
      "Ryu gives you AI agents that do real work. You message them from the chat apps you already use, they use your apps and remember what they learn, and they keep going on a schedule. You choose where they run and what they may do.",
  },
  {
    id: "key",
    question: "Do I need an API key?",
    answer:
      "No. Ryu Core downloads a local model, so you can start without one. Add your own keys when you want a bigger model.",
  },
  {
    id: "models",
    question: "Which models and agents can I use?",
    answer:
      "Models from OpenAI, Anthropic, Gemini and Ollama, or a Ryu plan. Agents like Claude Code, Codex, Gemini CLI, or your own.",
  },
  {
    id: "control",
    question: "How do I stay in control?",
    answer:
      "Sending, posting and merging wait for your approval. Budgets per agent, user, team or key stop the spend, and every model call goes through the Gateway's firewall and audit log.",
  },
  {
    id: "open",
    question: "Is Ryu open source?",
    answer:
      "Ryu Core and Ryu Gateway are open source and you can host them yourself. The desktop app is source-available.",
  },
  {
    id: "cost",
    question: "What does it cost?",
    answer:
      "On your own computer, every feature is free for 7 days and local chat stays free after. Managed nodes come with the Teams and Business plans.",
  },
  {
    id: "start",
    question: "How do I get started?",
    answer: "Download Ryu from ryuhq.com, pick your agent and set its limits.",
  },
];

export function RyuFaq() {
  return (
    <section className="scroll-mt-24 pt-10 md:pt-14" id="faq">
      <div className="mx-auto mb-2 max-w-5xl px-6">
        <h2 className="font-medium text-2xl tracking-tighter">
          Questions about Ryu
        </h2>
      </div>
      <div className="mx-auto mb-6 max-w-5xl px-6">
        <p className="text-muted-foreground text-sm">
          Something else?{" "}
          <a
            className="font-medium text-primary hover:underline"
            href="mailto:contact@amajor.ai"
          >
            Email us at contact@amajor.ai
          </a>
          .
        </p>
      </div>
      <div className="relative border-border border-y border-dashed">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <Accordion className="w-full" collapsible type="single">
            {FAQ.map((item) => (
              <div className="group" key={item.id}>
                <AccordionItem
                  className="peer border-none px-0 py-1"
                  value={item.id}
                >
                  <AccordionTrigger className="cursor-pointer font-semibold text-base hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground text-sm">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <hr className="border-dashed group-last:hidden peer-data-[state=open]:opacity-0" />
              </div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

// ── CTA ──────────────────────────────────────────────────────────────────────

export function RyuCta() {
  return (
    <section
      className="relative scroll-mt-24 overflow-hidden py-20"
      id="contact"
    >
      <Stars />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30 [background:radial-gradient(125%_125%_at_50%_0%,transparent_40%,var(--color-amber-500),var(--color-white)_100%)] dark:opacity-100"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <h2 className="font-medium text-2xl tracking-tighter">
          Put your first agent to work.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Download Ryu, pick your agent and set its limits.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Button asChild className="rounded-full">
            <a
              href={RYU_DOWNLOAD_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Download Ryu
              <ExternalLink className="ml-1 h-3.5 w-3.5" />
            </a>
          </Button>
          <a
            className="font-medium text-muted-foreground text-sm transition-colors hover:text-foreground"
            href={RYU_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            Visit ryuhq.com →
          </a>
        </div>
      </div>
    </section>
  );
}
