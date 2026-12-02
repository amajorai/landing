import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import {
  Chapter,
  CompanyCta,
  CompanyHero,
  CompanyPage,
  Tile,
} from "@/components/company/kit";
import { FadeIn } from "@/components/ui/fade-in";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const result = getPage("manifesto");
  return result ? generatePageMetadata(result.page) : { title: "Manifesto" };
}

const REAL_AGENTS = [
  "Run continuously, not only when summoned",
  "Anticipate needs before being asked",
  "Work across models, tools and integrations",
  "Execute without hand-holding",
  "Get work done, not just generate replies",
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
    line: "Local, cloud, your own keys. Switch any time. Never locked in.",
  },
  {
    title: "Transparency builds trust",
    line: "We publish our subprocessors and explain our architecture. No “trust us”.",
  },
  {
    title: "Local-first is non-negotiable",
    line: "Your data lives with you. Self-hostable, open, built in Rust.",
  },
  {
    title: "Open beats closed",
    line: "Every major provider, MCP, plugins, open standards. No walled gardens.",
  },
  {
    title: "Reliability beats speed",
    line: "AI is an amplifier, not a replacement. Reviewed, tested, documented.",
  },
  {
    title: "The best AI disappears",
    line: "Like electricity or Wi-Fi: ambient, everywhere, noticed only when it stops.",
  },
  {
    title: "Users over shareholders",
    line: "No dark patterns, no surprise price hikes, no selling your data.",
  },
];

const NEVER = [
  "Train AI models on your private conversations",
  "Sell your data to third parties",
  "Lock you into our platform",
  "Hide how we process your information",
  "Make you choose between privacy and functionality",
];

const ALWAYS = [
  "Store your data locally by default",
  "Give you full control over what leaves your device",
  "Let you export everything you create",
  "Let you use any AI provider you want",
  "Be open about our subprocessors and architecture",
  "Respect your intelligence and your time",
];

export default function ManifestoPage() {
  return (
    <CompanyPage>
      <CompanyHero
        lead="A Major exists because the status quo is broken. This is what we stand for, and what you can hold us to."
        title={
          <>
            AI should work for you.
            <span className="mt-2 block text-[0.62em] text-muted-foreground italic leading-[1.02]">
              Your data belongs to you. Your tools are your choice.
            </span>
          </>
        }
      />

      <Chapter
        index={1}
        intro="Every week brings a new model, a new wrapper, a new “agent”. Real adoption at scale is still low. Two things block it."
        title="What is broken"
      >
        <div className="grid gap-3 md:grid-cols-2">
          <Tile kicker="01" title="Security kills adoption">
            Every AI tool asks for the same bargain: send us your data and trust
            us. Security teams have spent decades saying no to that. They are
            right.
          </Tile>
          <div className="flex flex-col rounded-3xl bg-foreground/[0.04] p-6 dark:bg-white/[0.05]">
            <div className="mb-5 font-display text-3xl text-muted-foreground/70 italic">
              02
            </div>
            <h3 className="font-medium text-lg tracking-tight">
              Agents that aren&apos;t agents
            </h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              Most are chatbots with API access. Real agents should:
            </p>
            <ul className="mt-4 grid gap-2">
              {REAL_AGENTS.map((item) => (
                <li
                  className="flex items-start gap-3 rounded-2xl bg-background px-3 py-2.5 text-sm"
                  key={item}
                >
                  <span className="am-accent mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full">
                    <Check className="size-2.5 text-zinc-950" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <FadeIn>
          <p className="mt-8 max-w-2xl text-balance font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            That is why A Major exists, and why{" "}
            <span className="italic">Ryu</span> is our flagship.
          </p>
        </FadeIn>
      </Chapter>

      <Chapter index={2} title="Nine beliefs">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BELIEFS.map((belief, i) => (
            <FadeIn delay={(i % 3) * 0.05} key={belief.title}>
              <li className="flex h-full flex-col rounded-3xl bg-foreground/[0.04] p-6 dark:bg-white/[0.05]">
                <span className="font-display text-5xl text-muted-foreground/40 italic leading-none">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-medium text-lg leading-snug tracking-tight">
                  {belief.title}
                </h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                  {belief.line}
                </p>
              </li>
            </FadeIn>
          ))}
        </ol>
      </Chapter>

      <Chapter index={3} title="Our commitments">
        <div className="grid gap-3 md:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-3xl bg-foreground p-6 text-background sm:p-8">
              <h3 className="font-display text-4xl italic">We will never</h3>
              <ul className="mt-6 grid gap-3">
                {NEVER.map((item) => (
                  <li className="flex items-start gap-3 text-sm" key={item}>
                    <X className="mt-0.5 size-4 shrink-0 text-background/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="h-full rounded-3xl bg-foreground/[0.04] p-6 sm:p-8 dark:bg-white/[0.05]">
              <h3 className="font-display text-4xl italic">We will always</h3>
              <ul className="mt-6 grid gap-3">
                {ALWAYS.map((item) => (
                  <li className="flex items-start gap-3 text-sm" key={item}>
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Chapter>

      <Chapter
        index={4}
        intro="As we grow we will face pressure to add tracking, to keep data “just in case”, to profit at your expense. We won't."
        title="Hold us to it"
      >
        <FadeIn>
          <blockquote className="rounded-3xl bg-foreground/[0.04] p-6 sm:p-10 dark:bg-white/[0.05]">
            <p className="text-balance font-display text-3xl leading-tight tracking-tight sm:text-5xl">
              If we ever break these principles,{" "}
              <span className="italic">call us out.</span>
            </p>
            <p className="mt-5 max-w-lg text-muted-foreground text-sm leading-relaxed">
              We will admit it, fix it fast and tell you what happened. Trust is
              earned, not owed.
            </p>
          </blockquote>
        </FadeIn>
      </Chapter>

      <CompanyCta
        body="Not another model. Not another wrapper. Not another walled garden."
        links={[
          { label: "About us", href: "/about" },
          { label: "Meet Ryu", href: "/products/ryu" },
        ]}
        primary={{ label: "Tell us", href: "mailto:contact@amajor.ai" }}
        title="The foundation for AI agents."
      />
    </CompanyPage>
  );
}
