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
  StatRow,
  Tile,
} from "@/components/company/kit";
import { StatusPill } from "@/components/status-pill";
import { FadeIn } from "@/components/ui/fade-in";
import { ALCHEMY_SHORT, ALCHEMY_STATUS_KIND } from "@/lib/alchemy";
import { BACKSTAGE_SHORT, BACKSTAGE_STATUS_KIND } from "@/lib/backstage";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";
import { RYU_SHORT, RYU_STATUS_KIND } from "@/lib/ryu";
import type { ProductStatus } from "@/lib/status";
import {
  UPDATENIGHT_LOGO,
  UPDATENIGHT_SHORT,
  UPDATENIGHT_STATUS_KIND,
  UPDATENIGHT_URL,
} from "@/lib/updatenight";

export function generateMetadata(): Metadata {
  const result = getPage("about");
  return result ? generatePageMetadata(result.page) : { title: "About" };
}

const PRODUCTS: {
  name: string;
  line: string;
  logo: string;
  logoClassName?: string;
  status: ProductStatus;
  href: string;
}[] = [
  {
    name: "Ryu",
    line: RYU_SHORT,
    logo: "/logos/ryu.png",
    status: RYU_STATUS_KIND,
    href: "/products/ryu",
  },
  {
    name: "Backstage",
    line: BACKSTAGE_SHORT,
    logo: "/logos/backstage.png",
    logoClassName: "rounded-[5px]",
    status: BACKSTAGE_STATUS_KIND,
    href: "/products/backstage",
  },
  {
    name: "Alchemy",
    line: ALCHEMY_SHORT,
    logo: "/logos/alchemy.png",
    logoClassName: "rounded-[5px]",
    status: ALCHEMY_STATUS_KIND,
    href: "/products/alchemy",
  },
  {
    name: "Update Night",
    line: UPDATENIGHT_SHORT,
    logo: UPDATENIGHT_LOGO,
    logoClassName: "rounded-[5px]",
    status: UPDATENIGHT_STATUS_KIND,
    href: UPDATENIGHT_URL,
  },
];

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
        art={<KeyStaff compact />}
        lead="A Singapore software company building the foundation for AI agents. We ship our own products and build for other teams."
        meta={["Founded 2026", "Singapore", "Founder-led"]}
        title="We are A Major."
      />

      <Chapter
        index={1}
        intro="Say it out loud. A major what? The name is a sentence that invites you to finish it."
        title="Why the name"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <Tile kicker="a major…" title="A setup, no punchline">
            A major product. A major shift. We leave the blank. Our work fills
            it.
          </Tile>
          <Tile kicker="♯ ♯ ♯" title="A key, not a sound">
            In music, A major sets the key every instrument plays in. We build
            the layer everything else resolves to.
          </Tile>
          <Tile kicker=".ai" title="Say the domain">
            amajor.ai reads as “a major AI”. The URL says what we do.
          </Tile>
        </div>
        <div className="mt-3 rounded-3xl bg-foreground/[0.04] p-6 md:hidden dark:bg-white/[0.05]">
          <KeyStaff compact />
        </div>
      </Chapter>

      <Chapter
        index={2}
        intro="Products we ship under our own name, built to the same standard."
        title="What we make"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, i) => (
            <FadeIn delay={i * 0.06} key={product.name}>
              <Link
                className="group flex h-full flex-col rounded-3xl bg-foreground/[0.04] p-6 transition-colors hover:bg-foreground/[0.07] dark:bg-white/[0.05] dark:hover:bg-white/[0.08]"
                href={product.href as never}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-background">
                    <Image
                      alt=""
                      className={`size-6 object-contain ${product.logoClassName ?? ""}`}
                      height={24}
                      src={product.logo}
                      unoptimized
                      width={24}
                    />
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-6 font-medium text-xl tracking-tight">
                  {product.name}
                </h3>
                <StatusPill
                  className="mt-2 self-start"
                  status={product.status}
                />
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                  {product.line}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Tile title="Products are the reason" tone="ink">
            Agent-native software under the A Major name, starting with Ryu.
          </Tile>
          <Tile title="The agency is the runway">
            Custom software for Singapore SMBs and funded startups. It funds the
            company and tests our products in real businesses.{" "}
            <Link
              className="font-medium text-foreground underline underline-offset-4"
              href="/agency"
            >
              A Major Agency
            </Link>
          </Tile>
        </div>
      </Chapter>

      <Chapter index={3} title="How we work">
        <div className="grid gap-3 sm:grid-cols-3">
          <Tile kicker="Vision" title="AI like electricity">
            Invisible, always on, there before you ask. You only notice it when
            it stops.
          </Tile>
          <Tile kicker="Mission" title="Stay until it works">
            No handoffs, no subcontracting, no scope creep. Founder-led from
            first call to launch.
          </Tile>
          <Tile kicker="Craft" title="Ship right, not just fast">
            AI in our process, never in place of engineering judgment. Every
            line reviewed, every system tested.
          </Tile>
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
        <FadeIn>
          <div className="grid gap-6 rounded-3xl bg-foreground/[0.04] p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8 dark:bg-white/[0.05]">
            <Image
              alt="Jia Wei Ng"
              className="size-24 rounded-3xl object-cover"
              height={96}
              src="/authors/jiaweing.png"
              unoptimized
              width={96}
            />
            <div>
              <h3 className="font-display text-4xl tracking-tight">
                Jia Wei Ng
              </h3>
              <p className="mt-1 text-muted-foreground text-sm">
                Founder. BSc Computer Science, University of Glasgow. 7+ years
                across web, mobile and enterprise.
              </p>
              <ul className="mt-6 grid gap-2">
                {CAREER.map((item) => (
                  <li
                    className="flex flex-col gap-0.5 rounded-2xl bg-background px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3"
                    key={item.org}
                  >
                    <span className="shrink-0 font-medium text-sm">
                      {item.org}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      {item.role}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-muted-foreground text-sm">
                Still hands-on in every product and every client project.
              </p>
            </div>
          </div>
        </FadeIn>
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
