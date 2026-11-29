import Link from "next/link";
import { GridScan } from "@/components/GridScan";
import { TriggerResize } from "@/components/trigger-resize";
import { CrossMark } from "@/components/ui/cross-mark";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import {
  ALCHEMY_REPO_URL,
  ALCHEMY_STATUS,
  ALCHEMY_TAGLINE,
} from "@/lib/alchemy";
import {
  BACKSTAGE_REPO_URL,
  BACKSTAGE_STATUS,
  BACKSTAGE_TAGLINE,
} from "@/lib/backstage";
import { generateMetadata as genMeta } from "@/lib/metadata";
import { RYU_STATUS, RYU_TAGLINE, RYU_URL } from "@/lib/ryu";

export const metadata = genMeta({
  title: "Products",
  description:
    "Products from A Major: Ryu, a managed platform for AI agents, Backstage, the open-source YouTube thumbnail maker, and Alchemy, open-source game server hosting, now in beta.",
  url: "/products",
  tags: [
    "AI agents",
    "AI agent infrastructure",
    "agent-native products",
    "Ryu",
    "Ryu AI agents",
    "managed AI agent platform",
    "agent orchestration",
    "LLM integration",
    "MCP server",
    "Backstage",
    "YouTube thumbnail maker",
    "Alchemy",
    "game server hosting",
    "A Major Products",
  ],
});

const PRODUCTS = [
  {
    slug: "ryu",
    name: "Ryu",
    tagline: RYU_TAGLINE,
    description:
      "Built on open-source infrastructure. Start without building from scratch, add tools with plugins, and turn your agents into apps. Monitor every run and control what your agents can access.",
    status: RYU_STATUS,
    statusType: "upcoming" as const,
    href: "/products/ryu",
    externalUrl: RYU_URL,
    logo: "/logos/ryu.png",
    logoClassName: "",
    cardClassName: "",
  },
  {
    slug: "backstage",
    name: "Backstage",
    tagline: BACKSTAGE_TAGLINE,
    description:
      "A free, open-source desktop app for making YouTube thumbnails. Edit with layers, extract frames from video, remove backgrounds with local AI, and generate or remix images with Gemini.",
    status: BACKSTAGE_STATUS,
    statusType: "live" as const,
    href: "/products/backstage",
    externalUrl: BACKSTAGE_REPO_URL,
    logo: "/logos/backstage.png",
    logoClassName: "dark:invert",
    cardClassName: "",
  },
  {
    slug: "alchemy",
    name: "Alchemy",
    tagline: ALCHEMY_TAGLINE,
    description:
      "Deploy Minecraft, Team Fortress 2 and Counter-Strike 2 servers that sleep when nobody plays. Open source under AGPL-3.0. Now in beta, with early access for the hosted service.",
    status: `${ALCHEMY_STATUS} · Early access`,
    statusType: "beta" as const,
    href: "/products/alchemy",
    externalUrl: ALCHEMY_REPO_URL,
    logo: "/logos/alchemy.png",
    logoClassName: "rounded-[5px]",
    cardClassName: "sm:col-span-2",
  },
];

const STATUS_DOT = {
  live: { ping: "bg-emerald-400/75", dot: "bg-emerald-400" },
  upcoming: { ping: "bg-amber-400/75", dot: "bg-amber-400" },
  beta: { ping: "bg-sky-400/75", dot: "bg-sky-400" },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <main className="relative pt-6 lg:pt-20">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden opacity-30 dark:block"
            style={{ zIndex: 0 }}
          >
            <GridScan style={{ width: "100%", height: "100%" }} />
            <TriggerResize />
          </div>
          <div className="relative mx-auto max-w-5xl px-6 pt-20 pb-20 lg:pt-14 lg:pb-16">
            <div className="relative z-10 mx-auto">
              <FadeIn duration={0.6}>
                <PageHeader
                  line1="Most AI agents didn't deliver."
                  line2="We build the ones that do."
                />
              </FadeIn>
              <FadeIn delay={0.2} duration={0.5}>
                <p className="mt-4 max-w-2xl text-muted-foreground text-sm leading-relaxed">
                  Industry research puts real enterprise value from agents under
                  10%. We build the platform that makes delivering real value
                  repeatable.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Product grid */}
        <FadeIn delay={0.15}>
          <div className="pb-16">
            <div className="relative grid grid-cols-1 border-border border-t border-l border-dashed sm:grid-cols-2">
              <CrossMark
                style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
              />
              <CrossMark
                style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
              />
              <CrossMark
                style={{
                  bottom: 0,
                  left: 0,
                  transform: "translate(-50%, 50%)",
                }}
              />
              <CrossMark
                style={{
                  bottom: 0,
                  right: 0,
                  transform: "translate(50%, 50%)",
                }}
              />

              {PRODUCTS.map((product) => (
                <Link
                  className={`group relative flex flex-col justify-start overflow-hidden border-border border-r border-b border-dashed px-10 py-12 transition-colors duration-200 hover:bg-muted/10 ${product.cardClassName}`}
                  href={product.href as any}
                  key={product.slug}
                >
                  <div className="relative z-10">
                    <span className="mb-5 inline-flex items-center gap-1.5 px-0 py-1 font-medium text-[10px] text-muted-foreground uppercase tracking-wider">
                      <span className="relative flex size-1.5">
                        <span
                          className={`absolute inline-flex h-full w-full animate-ping rounded-full ${STATUS_DOT[product.statusType].ping}`}
                        />
                        <span
                          className={`relative inline-flex size-1.5 rounded-full ${STATUS_DOT[product.statusType].dot}`}
                        />
                      </span>
                      {product.status}
                    </span>
                    <PageHeader
                      as="div"
                      line1={product.name}
                      line2={product.tagline}
                      size="xl"
                      tag={
                        product.logo && (
                          <img
                            alt={product.name}
                            className={`h-5 w-5 object-contain ${product.logoClassName}`}
                            src={product.logo}
                          />
                        )
                      }
                    />
                    {product.description && (
                      <p className="mt-3 max-w-xs text-muted-foreground text-sm leading-relaxed">
                        {product.description}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
