import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KeyStaff } from "@/components/company/key-staff";
import {
  Chapter,
  CompanyCta,
  CompanyHero,
  CompanyPage,
  Plate,
  PlateWord,
  StatRow,
} from "@/components/company/kit";
import { PRODUCT_PLATES } from "@/components/company/products";
import { StatusPill } from "@/components/status-pill";
import { FadeIn } from "@/components/ui/fade-in";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const result = getPage("about");
  return result ? generatePageMetadata(result.page) : { title: "About" };
}

const CAREER = [
  {
    org: "Base 7",
    role: "Business Director, apps for clients across industries",
  },
  {
    org: "Better Age Solutions",
    role: "Medicine delivery routing for Singapore's public hospitals",
  },
  {
    org: "1Citadel",
    role: "Blockchain document provenance and commodity tokenisation",
  },
];

export default function AboutPage() {
  return (
    <CompanyPage>
      <CompanyHero
        accent="A software company for the agent era."
        art={
          <div className="grid grid-cols-2 gap-3">
            <Image
              alt=""
              className="size-28 rounded-[1.75rem]"
              height={112}
              src="/brand/amajor-tile-black.svg"
              unoptimized
              width={112}
            />
            <div className="flex size-28 items-center justify-center rounded-[1.75rem] bg-[#B497CF] font-display text-5xl text-zinc-950 italic">
              A
            </div>
            <div className="am-accent size-28 rounded-[1.75rem]" />
            <div className="flex size-28 items-center justify-center rounded-[1.75rem] bg-zinc-100 font-display text-4xl text-zinc-950 tracking-tight dark:bg-zinc-800 dark:text-white">
              .ai
            </div>
          </div>
        }
        lead="A Singapore software company building the foundation for AI agents. We ship our own products and build for other teams."
        meta={["Founded 2026", "Singapore", "Founder-led"]}
        title="We are A Major."
      />

      <Chapter
        index={1}
        intro="Say it out loud. A major what? The name is a sentence that invites you to finish it."
        title="Why the name"
      >
        <div className="grid gap-3 md:grid-cols-3">
          <Plate
            art={
              <PlateWord className="text-6xl italic sm:text-7xl">
                a major…
              </PlateWord>
            }
            aspect="aspect-[4/3]"
            note="A major product. A major shift. We leave the blank. Our work fills it."
            surface="ink"
            title="A setup, no punchline"
          />
          <Plate
            art={<KeyStaff className="items-center" compact tone="ink" />}
            artClassName="px-4"
            aspect="aspect-[4/3]"
            delay={0.06}
            note="In music, A major sets the key every instrument plays in. We build the layer everything else resolves to."
            surface="dither"
            title="A key, not a sound"
          />
          <Plate
            art={
              <PlateWord>
                amajor<span className="italic">.ai</span>
              </PlateWord>
            }
            aspect="aspect-[4/3]"
            delay={0.12}
            note="amajor.ai reads as “a major AI”. The URL says what we do."
            surface="paper"
            title="Say the domain"
          />
        </div>
      </Chapter>

      <Chapter
        index={2}
        intro="Products we ship under our own name, built to the same standard."
        title="What we make"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_PLATES.map((product, i) => (
            <Link
              className="group block h-full"
              href={product.href as never}
              key={product.name}
              {...(product.href.startsWith("http")
                ? { rel: "noopener noreferrer", target: "_blank" }
                : {})}
            >
              <Plate
                art={
                  <Image
                    alt={`${product.name} logo`}
                    className="size-20 rounded-[1.25rem] object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                    height={80}
                    src={product.logo}
                    unoptimized
                    width={80}
                  />
                }
                aside={
                  <ArrowUpRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                }
                aspect="aspect-[16/10] sm:aspect-square"
                className="transition-colors group-hover:bg-foreground/[0.07] dark:group-hover:bg-white/[0.08]"
                delay={i * 0.06}
                footer={<StatusPill status={product.status} />}
                note={product.line}
                surface={product.surface}
                title={product.name}
              />
            </Link>
          ))}
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Plate
            art={
              <PlateWord className="text-white">
                The <span className="italic">reason.</span>
              </PlateWord>
            }
            note="Agent-native software under the A Major name, starting with Ryu."
            surface="ink"
            title="Products are the reason"
          />
          <Plate
            art={
              <PlateWord>
                The <span className="italic">runway.</span>
              </PlateWord>
            }
            delay={0.06}
            note={
              <>
                Custom software for Singapore SMBs and funded startups. It funds
                the company and tests our products in real businesses.{" "}
                <Link
                  className="font-medium text-foreground underline underline-offset-4"
                  href="/agency"
                >
                  A Major Agency
                </Link>
              </>
            }
            surface="accent"
            title="The agency is the runway"
          />
        </div>
      </Chapter>

      <Chapter index={3} title="How we work">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              kicker: "Vision",
              title: (
                <>
                  AI like <span className="italic">electricity</span>
                </>
              ),
              line: "Invisible, always on, there before you ask. You only notice it when it stops.",
              surface: "paper" as const,
            },
            {
              kicker: "Mission",
              title: (
                <>
                  Stay until it <span className="italic">works</span>
                </>
              ),
              line: "No handoffs, no subcontracting, no scope creep. Founder-led from first call to launch.",
              surface: "dither" as const,
            },
            {
              kicker: "Craft",
              title: (
                <>
                  Ship right, <span className="italic">not just fast</span>
                </>
              ),
              line: "AI in our process, never in place of engineering judgment. Every line reviewed, every system tested.",
              surface: "ink" as const,
            },
          ].map((item, i) => (
            <Plate
              art={
                <PlateWord className="text-4xl sm:text-[2.75rem]">
                  {item.title}
                </PlateWord>
              }
              aspect="aspect-[4/3]"
              delay={i * 0.06}
              key={item.kicker}
              note={item.line}
              surface={item.surface}
              title={item.kicker}
            />
          ))}
        </div>
        <div className="mt-3">
          <StatRow
            footnote="AI made shipping faster, not more dependable. Reliability is the real moat."
            stats={[
              {
                value: "41%",
                label: "of all code written in 2025 was AI-generated",
              },
              {
                value: "1.7×",
                label: "more issues in AI-assisted pull requests",
              },
              { value: "+30%", label: "higher change failure rates" },
            ]}
          />
        </div>
      </Chapter>

      <Chapter index={4} title="Who builds it">
        <div className="grid gap-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Plate
            art={
              <Image
                alt="Jia Wei Ng"
                className="size-40 rounded-[2.25rem] object-cover sm:size-48"
                height={192}
                src="/authors/jiaweing.png"
                unoptimized
                width={192}
              />
            }
            aspect="aspect-square"
            note="BSc Computer Science, University of Glasgow. 7+ years across web, mobile and enterprise."
            surface="dither"
            title="Founder"
          />
          <FadeIn className="h-full" delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl bg-zinc-950 p-6 text-white sm:p-8 dark:bg-zinc-900">
              <p className="font-display text-5xl leading-none tracking-tight sm:text-6xl">
                Jia Wei <span className="italic">Ng</span>
              </p>
              <ul className="mt-8 grid gap-2">
                {CAREER.map((item) => (
                  <li
                    className="flex flex-col gap-0.5 rounded-2xl bg-white/[0.08] px-4 py-3"
                    key={item.org}
                  >
                    <span className="font-medium text-sm">{item.org}</span>
                    <span className="text-sm text-white/65">{item.role}</span>
                  </li>
                ))}
              </ul>
              <p
                className={cn(
                  "mt-auto pt-6 font-display text-2xl text-white/80 italic tracking-tight"
                )}
              >
                Still hands-on in every product and every client project.
              </p>
            </div>
          </FadeIn>
        </div>
      </Chapter>

      <CompanyCta
        body="Building something with agents, or need software that just works? Talk to the founder."
        links={[
          { label: "Read the manifesto", href: "/manifesto" },
          { label: "Brand story", href: "/story" },
        ]}
        primary={{ label: "Contact us", href: "mailto:contact@amajor.ai" }}
        title="Let's build the foundation."
      />
    </CompanyPage>
  );
}
