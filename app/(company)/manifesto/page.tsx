import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  AgencyCell,
  AgencyCta,
  AgencyHero,
  AgencySection,
  CellLabel,
} from "@/components/company/agency-kit";
import { Button } from "@/components/ui/button";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const result = getPage("manifesto");
  return result ? generatePageMetadata(result.page) : { title: "Manifesto" };
}

const REAL_AGENTS = [
  "Run all the time, not only when called",
  "Act before being asked",
  "Work across any model and tool",
  "Finish the job without hand-holding",
];

const BELIEFS: { title: string; line: string }[] = [
  {
    title: "Privacy is a right, not a feature",
    line: "Your data stays on your device by default. When you delete it, it is gone.",
  },
  {
    title: "Orchestration beats reinvention",
    line: "Not another model. The layer that makes every model better.",
  },
  {
    title: "You deserve choice",
    line: "Local, cloud or your own keys. Switch any time. Never locked in.",
  },
  {
    title: "Transparency builds trust",
    line: "We publish who processes your data and how it works. No “trust us”.",
  },
  {
    title: "Local-first, always",
    line: "Your data lives with you. Self-hostable and open.",
  },
  {
    title: "Open beats closed",
    line: "Every major provider and open standards. No walled gardens.",
  },
  {
    title: "Reliability beats speed",
    line: "AI helps us build, it never replaces judgment. Reviewed, tested, written down.",
  },
  {
    title: "The best AI disappears",
    line: "Like electricity: always on, noticed only when it stops.",
  },
  {
    title: "Users over shareholders",
    line: "No dark patterns, no surprise price hikes, no selling your data.",
  },
];

const NEVER = [
  "Train AI on your private conversations",
  "Sell your data",
  "Lock you in",
  "Hide how we handle your information",
];

const ALWAYS = [
  "Keep your data local by default",
  "Let you export everything you make",
  "Let you use any AI provider",
  "Respect your time",
];

function Commitments({ items, ok }: { items: string[]; ok: boolean }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li className="flex items-center gap-3 text-sm" key={item}>
          <span
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-full",
              ok
                ? "bg-green-500/15 text-green-600 dark:text-green-400"
                : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
            )}
          >
            {ok ? (
              <Check className="size-3.5" strokeWidth={3} />
            ) : (
              <X className="size-3.5" strokeWidth={3} />
            )}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ManifestoPage() {
  return (
    <>
      <AgencyHero
        lead="A Major exists because the status quo is broken. This is what we stand for, and what you can hold us to."
        line1="AI should work for you."
        line2="Your data belongs to you. Your tools are your choice."
        strip={[
          {
            label: "Your data",
            value: "Local by default",
            note: "Deleted means gone",
            lit: true,
          },
          {
            label: "Your tools",
            value: "Any AI provider",
            note: "Local, cloud or your own keys",
          },
          {
            label: "Your work",
            value: "Export everything",
            note: "No lock-in",
          },
        ]}
      />

      <AgencySection
        cols={2}
        intro="Every week brings a new model and a new “agent”. Real use at scale is still low. Two things block it."
        title="What is broken"
      >
        <AgencyCell>
          <CellLabel>01</CellLabel>
          <p className="font-medium text-xl tracking-tighter">
            Security kills adoption
          </p>
          <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
            Every AI tool asks for the same deal: send us your data and trust
            us. Security teams have spent decades saying no to that. They are
            right.
          </p>
        </AgencyCell>
        <AgencyCell>
          <CellLabel>02</CellLabel>
          <p className="font-medium text-xl tracking-tighter">
            Agents that aren&apos;t agents
          </p>
          <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
            Most are chatbots with API access. A real agent should:
          </p>
          <ul className="mt-4 grid gap-2">
            {REAL_AGENTS.map((item) => (
              <li className="flex items-center gap-2 text-sm" key={item}>
                <Check
                  className="size-3.5 shrink-0 text-green-600 dark:text-green-400"
                  strokeWidth={3}
                />
                {item}
              </li>
            ))}
          </ul>
        </AgencyCell>
      </AgencySection>

      <AgencySection cols={3} title="What we believe">
        {BELIEFS.map((belief, i) => (
          <AgencyCell key={belief.title}>
            <CellLabel>{String(i + 1).padStart(2, "0")}</CellLabel>
            <p className="font-medium text-lg leading-snug tracking-tighter">
              {belief.title}
            </p>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {belief.line}
            </p>
          </AgencyCell>
        ))}
      </AgencySection>

      <AgencySection cols={2} title="Our commitments">
        <AgencyCell>
          <CellLabel>We will never</CellLabel>
          <Commitments items={NEVER} ok={false} />
        </AgencyCell>
        <AgencyCell>
          <CellLabel>We will always</CellLabel>
          <Commitments items={ALWAYS} ok />
        </AgencyCell>
      </AgencySection>

      <AgencyCta
        body="As we grow there will be pressure to add tracking and keep data “just in case”. We won't. If we ever break these principles, call us out."
        title="Hold us to it."
      >
        <Button asChild className="!py-0 !h-9 rounded-full px-4" size="lg">
          <a href="mailto:contact@amajor.ai">Tell us</a>
        </Button>
        <Link
          className="text-muted-foreground text-sm transition-colors hover:text-foreground"
          href="/about"
        >
          About us
        </Link>
      </AgencyCta>
    </>
  );
}
