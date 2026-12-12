import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AgencyCell,
  AgencyCta,
  AgencyHero,
  AgencySection,
  CellLabel,
} from "@/components/company/agency-kit";
import { KeyStaff } from "@/components/company/key-staff";
import { Button } from "@/components/ui/button";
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
    line: "Agent-native products, and A\u00a0Major Agency building custom software for Singapore SMBs and funded startups.",
  },
];

const METAPHOR: { music: string; ai: string }[] = [
  {
    music: "A key is the tonal foundation",
    ai: "A\u00a0Major is the foundation our products run on",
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
    products: "The reason A\u00a0Major exists",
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

const STATS = [
  { value: "41%", label: "of all code in 2025 was AI-generated" },
  { value: "1.7×", label: "more issues in AI-assisted pull requests" },
  { value: "+30%", label: "higher change failure rates" },
];

export default function StoryPage() {
  return (
    <>
      <AgencyHero
        lead="In music theory, A major is the key that defines the structure. It makes no sound itself. It makes sure everything resolves together."
        line1="Every composition needs a key."
        line2="Every agent needs a foundation."
        strip={[
          {
            label: "The name",
            value: "amajor.ai",
            note: "Reads as “a major AI”",
            lit: true,
          },
          {
            label: "The flagship",
            value: "Ryu",
            note: "The runtime the name pointed at",
          },
          {
            label: "Two arms",
            value: "Products and agency",
            note: "The agency is the runway",
          },
        ]}
      />

      <AgencySection cols={2} title="The name">
        <AgencyCell className="flex flex-col">
          <CellLabel>A foundation, not a sound</CellLabel>
          <p className="text-balance font-medium text-3xl leading-tight tracking-tighter sm:text-4xl">
            The key everything plays in.
          </p>
          <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
            {"That is what A Major builds for the agent era."}
          </p>
          <KeyStaff className="mt-auto pt-8" compact />
        </AgencyCell>
        <AgencyCell className="flex flex-col">
          <CellLabel>Say the domain</CellLabel>
          <p className="font-medium text-5xl tracking-tighter sm:text-6xl">
            amajor.ai
          </p>
          <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
            Reads as “a major AI”. Typing the URL already says what we do.
          </p>
        </AgencyCell>
      </AgencySection>

      <AgencySection cols={3} title="The origin">
        {ORIGIN.map((item, i) => (
          <AgencyCell className="flex flex-col" key={item.step}>
            <CellLabel>{`Step ${i + 1}`}</CellLabel>
            <div className="flex items-center gap-3">
              {item.step === "Ryu" ? (
                <Image
                  alt="Ryu logo"
                  className="size-9 rounded-xl object-contain"
                  height={36}
                  src="/brand/ryu-logo.png"
                  unoptimized
                  width={36}
                />
              ) : null}
              <p className="font-medium text-xl tracking-tighter">
                {item.step}
              </p>
            </div>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {item.line}
            </p>
          </AgencyCell>
        ))}
        <AgencyCell className="bg-muted/40 dark:bg-muted/10" wide>
          <p className="text-balance font-medium text-2xl leading-tight tracking-tighter sm:text-3xl">
            The agency is the runway. The products are the reason.
          </p>
        </AgencyCell>
      </AgencySection>

      <AgencySection
        intro="Read across. Each line of the music has its twin in what we build."
        title="The metaphor"
      >
        <AgencyCell className="grid grid-cols-2 gap-6 bg-muted/40 py-4 md:py-5 dark:bg-muted/10">
          <p className="text-[9px] text-muted-foreground/60 uppercase tracking-widest">
            In music
          </p>
          <p className="text-[9px] text-muted-foreground/60 uppercase tracking-widest">
            {"At A Major"}
          </p>
        </AgencyCell>
        {METAPHOR.map((row) => (
          <AgencyCell
            className="grid grid-cols-2 items-center gap-6 py-5 md:py-6"
            key={row.music}
          >
            <p className="text-balance font-medium text-lg text-muted-foreground leading-tight tracking-tighter sm:text-2xl">
              {row.music}
            </p>
            <p className="font-medium text-sm leading-snug">{row.ai}</p>
          </AgencyCell>
        ))}
      </AgencySection>

      <AgencySection cols={2} title="The two arms">
        {(["products", "agency"] as const).map((arm) => (
          <AgencyCell key={arm}>
            <CellLabel>
              {arm === "products" ? "The reason" : "The runway"}
            </CellLabel>
            <p className="font-medium text-3xl tracking-tighter">
              {arm === "products" ? "Products" : "A Major Agency"}
            </p>
            <dl className="mt-6 grid gap-4">
              {ARMS.map((row) => (
                <div key={row.label}>
                  <dt className="text-[9px] text-muted-foreground/60 uppercase tracking-widest">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed">{row[arm]}</dd>
                </div>
              ))}
            </dl>
          </AgencyCell>
        ))}
      </AgencySection>

      <AgencySection
        cols={4}
        intro="Not aspirations. Every feature, partnership and trade-off passes through them."
        title="The belief"
      >
        {BELIEFS.map((belief, i) => (
          <AgencyCell
            className="flex min-h-40 flex-col justify-between md:p-6"
            key={belief}
          >
            <span className="font-medium text-3xl text-muted-foreground/40 leading-none tracking-tighter">
              {i + 1}
            </span>
            <span className="mt-6 text-balance font-medium text-xl leading-[1.1] tracking-tighter">
              {belief}
            </span>
          </AgencyCell>
        ))}
      </AgencySection>

      <AgencySection
        cols={3}
        intro="Everyone talks about what AI can build. Few talk about what keeps breaking."
        title="The standard"
      >
        {STATS.map((stat) => (
          <AgencyCell key={stat.value}>
            <p className="font-medium text-5xl tracking-tighter">
              {stat.value}
            </p>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {stat.label}
            </p>
          </AgencyCell>
        ))}
        <AgencyCell className="bg-muted/40 dark:bg-muted/10" wide>
          <p className="text-balance font-medium text-2xl leading-tight tracking-tighter sm:text-3xl">
            In a world where anyone can ship fast, we ship reliably.
          </p>
          <p className="mt-3 max-w-xl text-muted-foreground text-xs leading-relaxed">
            The 2025 DORA report found AI acts as an amplifier: it magnifies a
            team's existing strengths and weaknesses.
          </p>
        </AgencyCell>
      </AgencySection>

      <AgencyCta
        body="Building with agents, or need software that just works? Start in our key."
        title="Play in our key."
      >
        <Button asChild className="!py-0 !h-9 rounded-full px-4" size="lg">
          <a href="mailto:contact@amajor.ai">Contact us</a>
        </Button>
        <Link
          className="text-muted-foreground text-sm transition-colors hover:text-foreground"
          href="/about"
        >
          About us
        </Link>
        <Link
          className="text-muted-foreground text-sm transition-colors hover:text-foreground"
          href="/brand"
        >
          Brand kit
        </Link>
      </AgencyCta>
    </>
  );
}
