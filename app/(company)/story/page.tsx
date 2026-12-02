import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { KeyStaff } from "@/components/company/key-staff";
import {
  Chapter,
  CompanyCta,
  CompanyHero,
  CompanyPage,
  StatRow,
} from "@/components/company/kit";
import { FadeIn } from "@/components/ui/fade-in";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const result = getPage("story");
  return result ? generatePageMetadata(result.page) : { title: "Brand Story" };
}

const ORIGIN = [
  {
    step: "The name",
    line: "It came first: a foundation for AI agents.",
  },
  {
    step: "Ryu",
    line: "The flagship that name pointed at. A runtime that wraps any agent engine with security, routing, memory and tools.",
  },
  {
    step: "Two arms",
    line: "Agent-native products, and A Major Agency building custom software for Singapore SMBs and funded startups.",
  },
];

const METAPHOR: { music: string; ai: string }[] = [
  {
    music: "A key is the tonal foundation",
    ai: "A Major is the foundation our products run on",
  },
  {
    music: "Every note resolves to the tonal centre",
    ai: "Every product resolves to one philosophy",
  },
  {
    music: "Other instruments play in the key",
    ai: "Ryu and what comes next share one foundation",
  },
  {
    music: "The key makes no sound itself",
    ai: "We don't build LLMs. We orchestrate and compose",
  },
  {
    music: "A composition needs a key to hold together",
    ai: "Agents need a foundation, or it is just noise",
  },
  {
    music: "It works across genres",
    ai: "It runs anywhere, for every product and client",
  },
];

const ARMS = [
  {
    label: "What",
    products: "Agent-native products, led by Ryu",
    agency: "Custom software services",
  },
  {
    label: "For",
    products: "Anyone building or running agents",
    agency: "Singapore SMBs and funded startups",
  },
  {
    label: "Line",
    products: "Most AI agents didn't deliver. We build the ones that do.",
    agency: "Software that just works. Experts you can talk to.",
  },
  {
    label: "Role",
    products: "The reason A Major exists",
    agency: "The runway that funds it",
  },
];

const BELIEFS = [
  "Privacy is a right",
  "Anticipation beats reaction",
  "Choice matters, no lock-in",
  "Transparency builds trust",
  "Local-first",
  "Open ecosystems",
  "Users come first",
  "Ubiquitous computing is the endgame",
];

export default function StoryPage() {
  return (
    <CompanyPage>
      <CompanyHero
        accent="Every agent needs a foundation."
        art={<KeyStaff />}
        lead="In music theory, A major is the key that defines the structure. It makes no sound itself. It makes sure everything resolves together."
        title="Every composition needs a key."
      />

      <Chapter index={1} title="The name">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <FadeIn>
            <div className="h-full rounded-3xl bg-foreground/[0.04] p-6 sm:p-8 dark:bg-white/[0.05]">
              <p className="text-balance font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                That is what A Major builds for the agent era:{" "}
                <span className="italic">the key everything plays in.</span>
              </p>
              <div className="mt-8 md:hidden">
                <KeyStaff compact />
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-foreground p-6 text-background sm:p-8">
              <p className="text-background/60 text-sm">Say the domain</p>
              <p className="mt-6 font-display text-5xl leading-none tracking-tight">
                amajor<span className="italic">.ai</span>
              </p>
              <p className="mt-4 text-background/70 text-sm leading-relaxed">
                Reads as “a major AI”. Typing the URL already says what we do.
              </p>
            </div>
          </FadeIn>
        </div>
      </Chapter>

      <Chapter index={2} title="The origin">
        <ol className="grid gap-3 md:grid-cols-3">
          {ORIGIN.map((item, i) => (
            <FadeIn delay={i * 0.06} key={item.step}>
              <li className="relative flex h-full flex-col rounded-3xl bg-foreground/[0.04] p-6 dark:bg-white/[0.05]">
                <span className="am-accent flex size-9 items-center justify-center rounded-full font-medium text-sm text-zinc-950">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-medium text-lg tracking-tight">
                  {item.step}
                </h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                  {item.line}
                </p>
                {i < ORIGIN.length - 1 ? (
                  <ArrowRight className="absolute top-7 right-6 hidden size-4 text-muted-foreground/50 md:block" />
                ) : null}
              </li>
            </FadeIn>
          ))}
        </ol>
        <FadeIn>
          <p className="mt-8 text-balance font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            The agency is the runway.{" "}
            <span className="italic">The products are the reason.</span>
          </p>
        </FadeIn>
      </Chapter>

      <Chapter
        index={3}
        intro="Read across. Each line of the music has its twin in what we build."
        title="The metaphor"
      >
        <div className="overflow-hidden rounded-3xl bg-foreground/[0.04] dark:bg-white/[0.05]">
          <div className="grid grid-cols-2 gap-3 px-5 pt-5 pb-2 text-muted-foreground text-xs sm:px-6">
            <span>In music</span>
            <span>At A Major</span>
          </div>
          <ul className="grid gap-1.5 p-2">
            {METAPHOR.map((row) => (
              <li
                className="grid grid-cols-2 gap-3 rounded-2xl bg-background px-3 py-3.5 text-sm sm:px-4"
                key={row.music}
              >
                <span className="text-muted-foreground">{row.music}</span>
                <span className="font-medium">{row.ai}</span>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      <Chapter index={4} title="The two arms">
        <div className="grid gap-3 md:grid-cols-2">
          {(["products", "agency"] as const).map((arm) => (
            <FadeIn delay={arm === "agency" ? 0.08 : 0} key={arm}>
              <div
                className={
                  arm === "products"
                    ? "h-full rounded-3xl bg-foreground p-6 text-background sm:p-8"
                    : "h-full rounded-3xl bg-foreground/[0.04] p-6 sm:p-8 dark:bg-white/[0.05]"
                }
              >
                <h3 className="font-display text-4xl italic">
                  {arm === "products" ? "Products" : "A Major Agency"}
                </h3>
                <dl className="mt-6 grid gap-4">
                  {ARMS.map((row) => (
                    <div key={row.label}>
                      <dt
                        className={
                          arm === "products"
                            ? "text-background/50 text-xs"
                            : "text-muted-foreground text-xs"
                        }
                      >
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed">
                        {row[arm]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeIn>
          ))}
        </div>
      </Chapter>

      <Chapter
        index={5}
        intro="Not aspirations. Every feature, partnership and trade-off passes through them."
        title="The belief"
      >
        <ul className="flex flex-wrap gap-2">
          {BELIEFS.map((belief, i) => (
            <li
              className="flex items-center gap-2.5 rounded-full bg-foreground/[0.05] py-2 pr-4 pl-2 text-sm dark:bg-white/[0.06]"
              key={belief}
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-background font-display text-sm italic">
                {i + 1}
              </span>
              {belief}
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter
        index={6}
        intro="Everyone talks about what AI can build. Few talk about what keeps breaking."
        title="The standard"
      >
        <StatRow
          footnote="The 2025 DORA report found AI acts as an amplifier: it magnifies a team's existing strengths and weaknesses."
          stats={[
            { value: "41%", label: "of all code in 2025 was AI-generated" },
            {
              value: "1.7×",
              label: "more issues in AI-assisted pull requests",
            },
            { value: "+30%", label: "higher change failure rates" },
          ]}
        />
        <FadeIn>
          <p className="mt-8 text-balance font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            In a world where anyone can ship fast,{" "}
            <span className="italic">we ship reliably.</span>
          </p>
        </FadeIn>
      </Chapter>

      <CompanyCta
        links={[
          { label: "About us", href: "/about" },
          { label: "Brand kit", href: "/brand" },
        ]}
        primary={{ label: "Contact us", href: "mailto:contact@amajor.ai" }}
        title="Play in our key."
      />
    </CompanyPage>
  );
}
