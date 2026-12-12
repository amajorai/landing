import { GridScan } from "@/components/GridScan";
import { HomeProductPanel } from "@/components/home-product-panel";
import type { ProductLogoName } from "@/components/product-logo";
import type { PillLink } from "@/components/status-pill";
import { TriggerResize } from "@/components/trigger-resize";
import { CrossMark } from "@/components/ui/cross-mark";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import {
  ALCHEMY_SHORT,
  ALCHEMY_STATUS_KIND,
  ALCHEMY_TAGLINE,
  ALCHEMY_URL,
} from "@/lib/alchemy";
import {
  BACKSTAGE_SHORT,
  BACKSTAGE_STATUS_KIND,
  BACKSTAGE_TAGLINE,
  BACKSTAGE_URL,
} from "@/lib/backstage";
import { generateMetadata as genMeta } from "@/lib/metadata";
import { RYU_SHORT, RYU_STATUS_KIND, RYU_TAGLINE, RYU_URL } from "@/lib/ryu";
import type { ProductStatus } from "@/lib/status";
import {
  UPDATENIGHT_LINK,
  UPDATENIGHT_PAGE,
  UPDATENIGHT_SHORT,
  UPDATENIGHT_TAGLINE,
  UPDATENIGHT_URL,
} from "@/lib/updatenight";

export const metadata = genMeta({
  title: "Products",
  description:
    "Products from A Major: Ryu, AI agents you message from your chat apps, Backstage, the open-source Canva alternative with video built in, Alchemy, open-source game server hosting, and Update Night, the social network for builders.",
  url: "/products",
  tags: [
    "AI agents",
    "AI agent infrastructure",
    "agent-native products",
    "Ryu",
    "Ryu AI agents",
    "AI agents in chat apps",
    "agent orchestration",
    "LLM integration",
    "MCP server",
    "Backstage",
    "open source Canva alternative",
    "screen recorder",
    "Alchemy",
    "game server hosting",
    "Update Night",
    "social network for builders",
    "A Major Products",
  ],
});

const PRODUCTS: {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status?: ProductStatus;
  statusNote?: string;
  link?: PillLink;
  href: string;
  externalUrl: string;
  logo: ProductLogoName;
  logoClassName: string;
  cardClassName: string;
}[] = [
  {
    slug: "ryu",
    name: "Ryu",
    tagline: RYU_TAGLINE,
    description: RYU_SHORT,
    status: RYU_STATUS_KIND,
    href: "/products/ryu",
    externalUrl: RYU_URL,
    logo: "ryu",
    logoClassName: "",
    cardClassName: "",
  },
  {
    slug: "backstage",
    name: "Backstage",
    tagline: BACKSTAGE_TAGLINE,
    description: BACKSTAGE_SHORT,
    status: BACKSTAGE_STATUS_KIND,
    href: "/products/backstage",
    externalUrl: BACKSTAGE_URL,
    logo: "backstage",
    logoClassName: "rounded-[22%]",
    cardClassName: "",
  },
  {
    slug: "alchemy",
    name: "Alchemy",
    tagline: ALCHEMY_TAGLINE,
    description: ALCHEMY_SHORT,
    status: ALCHEMY_STATUS_KIND,
    href: "/products/alchemy",
    externalUrl: ALCHEMY_URL,
    logo: "alchemy",
    logoClassName: "rounded-[22%]",
    cardClassName: "",
  },
  {
    slug: "updatenight",
    name: "Update Night",
    tagline: UPDATENIGHT_TAGLINE,
    description: UPDATENIGHT_SHORT,
    link: UPDATENIGHT_LINK,
    href: UPDATENIGHT_PAGE,
    externalUrl: UPDATENIGHT_URL,
    logo: "updatenight",
    logoClassName: "rounded-[22%]",
    cardClassName: "",
  },
];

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
                <HomeProductPanel
                  className={product.cardClassName}
                  href={product.href}
                  key={product.slug}
                  line={product.description}
                  link={product.link}
                  logo={product.logo}
                  logoClassName={product.logoClassName}
                  name={product.name}
                  status={product.status}
                  statusNote={product.statusNote}
                  tagline={product.tagline}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
