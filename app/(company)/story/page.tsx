import type { Metadata } from "next";
import Image from "next/image";
import { KeyStaff } from "@/components/company/key-staff";
import {
  Chapter,
  CompanyCta,
  CompanyHero,
  CompanyPage,
  Plate,
  PlateWord,
  StatRow,
  SURFACES,
  type Surface,
} from "@/components/company/kit";
import { FadeIn } from "@/components/ui/fade-in";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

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

const ORIGIN_SURFACES = ["ink", "bg-[#f1efe9]", "dither"];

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

// The beliefs on the brand's surfaces, in the order of the Colour chapter.
const BELIEF_SURFACES: Surface[] = [
  "ink",
  "dither",
  "paper",
  "ink",
  "paper",
  "ink",
  "dither",
  "paper",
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
          <Plate
            art={
              <PlateWord className="max-w-md text-4xl sm:text-5xl">
                The key everything <span className="italic">plays in.</span>
              </PlateWord>
            }
            note="That is what A Major builds for the agent era."
            surface="dither"
            title="A foundation, not a sound"
          />
          <Plate
            art={
              <PlateWord className="text-6xl">
                amajor<span className="italic">.ai</span>
              </PlateWord>
            }
            delay={0.08}
            note="Reads as “a major AI”. Typing the URL already says what we do."
            surface="ink"
            title="Say the domain"
          />
        </div>
        <div className="mt-3 rounded-3xl bg-foreground/[0.04] p-6 md:hidden dark:bg-white/[0.05]">
          <KeyStaff compact />
        </div>
      </Chapter>

      <Chapter index={2} title="The origin">
        <ol className="grid gap-3 md:grid-cols-3">
          {ORIGIN.map((item, i) => (
            <li className="h-full" key={item.step}>
              <Plate
                art={
                  item.step === "Ryu" ? (
                    <Image
                      alt="Ryu logo"
                      className="size-20 rounded-[1.25rem] object-contain"
                      height={80}
                      src="/brand/ryu-logo.png"
                      unoptimized
                      width={80}
                    />
                  ) : (
                    <PlateWord className="text-5xl">
                      {item.step === "The name" ? (
                        <>
                          a <span className="italic">major</span>
                        </>
                      ) : (
                        <>
                          Two <span className="italic">arms</span>
                        </>
                      )}
                    </PlateWord>
                  )
                }
                aspect="aspect-[4/3]"
                delay={i * 0.06}
                note={item.line}
                surface={ORIGIN_SURFACES[i]}
                title={`${i + 1} · ${item.step}`}
              />
            </li>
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
        <div className="overflow-hidden rounded-[2rem] bg-foreground/[0.04] p-3 dark:bg-white/[0.05]">
          <div className="grid grid-cols-2 gap-3 px-4 pt-2 pb-3 font-medium text-muted-foreground text-xs sm:px-5">
            <span>In music</span>
            <span>At A Major</span>
          </div>
          <ul className="grid gap-1.5">
            {METAPHOR.map((row, i) => (
              <FadeIn delay={i * 0.04} key={row.music}>
                <li className="grid grid-cols-2 items-center gap-3 rounded-[1.25rem] bg-background px-4 py-4 sm:px-5">
                  <span className="text-balance font-display text-muted-foreground text-xl italic leading-tight sm:text-2xl">
                    {row.music}
                  </span>
                  <span className="font-medium text-sm leading-snug">
                    {row.ai}
                  </span>
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </Chapter>

      <Chapter index={4} title="The two arms">
        <div className="grid gap-3 md:grid-cols-2">
          {(["products", "agency"] as const).map((arm) => (
            <FadeIn
              className="h-full"
              delay={arm === "agency" ? 0.08 : 0}
              key={arm}
            >
              <div
                className={cn(
                  "h-full rounded-3xl p-6 sm:p-8",
                  arm === "products"
                    ? "bg-zinc-950 text-white dark:bg-zinc-900"
                    : "bg-[#B497CF] text-zinc-950"
                )}
              >
                <h3 className="font-display text-5xl italic tracking-tight">
                  {arm === "products" ? "Products" : "A Major Agency"}
                </h3>
                <dl className="mt-8 grid gap-2">
                  {ARMS.map((row) => (
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-3",
                        arm === "products" ? "bg-white/[0.08]" : "bg-white/45"
                      )}
                      key={row.label}
                    >
                      <dt className="text-xs opacity-60">{row.label}</dt>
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
        <ol className="grid grid-cols-2 gap-3 rounded-[2rem] bg-foreground/[0.04] p-3 lg:grid-cols-4 dark:bg-white/[0.05]">
          {BELIEFS.map((belief, i) => (
            <FadeIn className="h-full" delay={(i % 4) * 0.05} key={belief}>
              <li
                className={cn(
                  "flex h-full min-h-44 flex-col justify-between rounded-3xl p-5",
                  SURFACES[BELIEF_SURFACES[i]]
                )}
              >
                <span className="font-display text-4xl italic leading-none opacity-40">
                  {i + 1}
                </span>
                <span className="mt-6 text-balance font-display text-2xl leading-[1.05] tracking-tight">
                  {belief}
                </span>
              </li>
            </FadeIn>
          ))}
        </ol>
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
