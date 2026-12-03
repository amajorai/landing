import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import {
  Chapter,
  CompanyCta,
  CompanyHero,
  CompanyPage,
  Plate,
  PlateWord,
  SURFACES,
  type Surface,
} from "@/components/company/kit";
import { FadeIn } from "@/components/ui/fade-in";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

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

// Nine beliefs on the brand's three surfaces, each colour once per row and
// once per column.
const BELIEF_SURFACES: Surface[] = [
  "ink",
  "dither",
  "paper",
  "paper",
  "ink",
  "dither",
  "dither",
  "paper",
  "ink",
];

function CommitmentList({ items, ok }: { items: string[]; ok: boolean }) {
  return (
    <ul className="grid gap-2">
      {items.map((item, i) => (
        <FadeIn delay={i * 0.04} key={item}>
          <li className="flex items-center gap-4 rounded-3xl bg-foreground/[0.04] p-4 text-sm leading-relaxed dark:bg-white/[0.05]">
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full",
                ok
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
              )}
            >
              {ok ? <Check className="size-4" /> : <X className="size-4" />}
            </span>
            {item}
          </li>
        </FadeIn>
      ))}
    </ul>
  );
}

export default function ManifestoPage() {
  return (
    <CompanyPage>
      <CompanyHero
        art={
          <div className="grid grid-cols-2 gap-3">
            <div className="flex size-28 items-center justify-center rounded-[1.75rem] bg-zinc-950 text-white dark:bg-zinc-900">
              <X className="size-10" strokeWidth={1.5} />
            </div>
            <div className="flex size-28 items-center justify-center rounded-[1.75rem] bg-[#B497CF] text-zinc-950">
              <Check className="size-10" strokeWidth={1.5} />
            </div>
            <div className="flex size-28 items-center justify-center rounded-[1.75rem] bg-zinc-100 font-display text-5xl text-zinc-950 italic dark:bg-zinc-800 dark:text-white">
              9
            </div>
            <div className="am-accent size-28 rounded-[1.75rem]" />
          </div>
        }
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
          <Plate
            art={
              <PlateWord className="text-4xl sm:text-5xl">
                “Send us your data and <span className="italic">trust us.</span>
                ”
              </PlateWord>
            }
            note="Every AI tool asks for the same bargain. Security teams have spent decades saying no to that. They are right."
            surface="ink"
            title="01 · Security kills adoption"
          />
          <Plate
            art={
              <ul className="grid w-full max-w-sm gap-1.5">
                {REAL_AGENTS.map((item) => (
                  <li
                    className="flex items-center gap-3 rounded-2xl bg-white/70 px-3 py-2 text-left text-sm text-zinc-950"
                    key={item}
                  >
                    <Check className="size-4 shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            }
            artClassName="p-4 sm:p-6"
            aspect="min-h-[18rem] md:aspect-[16/10]"
            delay={0.06}
            note="Most are chatbots with API access. Real agents should do what this list says."
            surface="dither"
            title="02 · Agents that aren’t agents"
          />
        </div>
        <FadeIn>
          <p className="mt-8 max-w-2xl text-balance font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            That is why A Major exists, and why{" "}
            <span className="italic">Ryu</span> is our flagship.
          </p>
        </FadeIn>
      </Chapter>

      <Chapter index={2} title="Nine beliefs">
        <ol className="grid gap-3 rounded-[2rem] bg-foreground/[0.04] p-3 sm:grid-cols-2 lg:grid-cols-3 dark:bg-white/[0.05]">
          {BELIEFS.map((belief, i) => (
            <FadeIn
              className="h-full"
              delay={(i % 3) * 0.05}
              key={belief.title}
            >
              <li
                className={cn(
                  "flex h-full min-h-64 flex-col justify-between rounded-3xl p-6",
                  SURFACES[BELIEF_SURFACES[i]]
                )}
              >
                <span className="font-display text-6xl italic leading-none opacity-40">
                  {i + 1}
                </span>
                <div className="mt-10">
                  <h3 className="text-balance font-display text-3xl leading-[1.05] tracking-tight">
                    {belief.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-70">
                    {belief.line}
                  </p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </Chapter>

      <Chapter index={3} title="Our commitments">
        <div className="grid gap-8 md:grid-cols-2 md:gap-3">
          <div>
            <h3 className="mb-4 px-1 font-display text-4xl italic">
              We will never
            </h3>
            <CommitmentList items={NEVER} ok={false} />
          </div>
          <div>
            <h3 className="mb-4 px-1 font-display text-4xl italic">
              We will always
            </h3>
            <CommitmentList items={ALWAYS} ok />
          </div>
        </div>
      </Chapter>

      <Chapter
        index={4}
        intro="As we grow we will face pressure to add tracking, to keep data “just in case”, to profit at your expense. We won't."
        title="Hold us to it"
      >
        <FadeIn>
          <blockquote className="rounded-3xl bg-[#B497CF] p-8 text-zinc-950 sm:p-12">
            <p className="max-w-3xl text-balance font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl">
              If we ever break these principles,{" "}
              <span className="italic">call us out.</span>
            </p>
            <p className="mt-6 max-w-lg text-sm text-zinc-950/70 leading-relaxed">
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
