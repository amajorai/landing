import type { Metadata } from "next";
import Link from "next/link";
import {
  AgencyCell,
  AgencyCta,
  AgencyHero,
  AgencySection,
  CellLabel,
} from "@/components/company/agency-kit";
import { KeyStaff } from "@/components/company/key-staff";
import { ProductLogo, type ProductLogoName } from "@/components/product-logo";
import TeamSection from "@/components/team";
import { Button } from "@/components/ui/button";
import { ALCHEMY_URL } from "@/lib/alchemy";
import { BACKSTAGE_URL } from "@/lib/backstage";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";
import { RYU_URL } from "@/lib/ryu";
import { UPDATENIGHT_SITE_URL } from "@/lib/updatenight";

export function generateMetadata(): Metadata {
  const result = getPage("about");
  return result ? generatePageMetadata(result.page) : { title: "About" };
}

const PRODUCTS: { name: string; logo: ProductLogoName; href: string }[] = [
  { name: "Ryu", logo: "ryu", href: RYU_URL },
  { name: "Backstage", logo: "backstage", href: BACKSTAGE_URL },
  { name: "Alchemy", logo: "alchemy", href: ALCHEMY_URL },
  { name: "Update Night", logo: "updatenight", href: UPDATENIGHT_SITE_URL },
];

const NAME = [
  {
    label: "A setup",
    title: "A major what?",
    line: "Say it out loud. The name is a sentence that asks you to finish it. A major product, a major shift. Our work fills the blank.",
  },
  {
    label: "A domain",
    title: "amajor.ai",
    line: "Read it as “a major AI”. The URL says what we do.",
  },
];

function ProductLink({ name, logo, href }: (typeof PRODUCTS)[number]) {
  return (
    <a
      className="inline-flex items-center gap-1 font-semibold text-accent-foreground underline-offset-2 hover:underline"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <ProductLogo
        alt=""
        className="inline-block size-3.5 rounded-[22%]"
        product={logo}
        size={14}
      />
      {name}
    </a>
  );
}

export default function AboutPage() {
  const [ryu, backstage, alchemy, updateNight] = PRODUCTS;
  return (
    <>
      <AgencyHero
        actions={
          <>
            <Button asChild className="!py-0 !h-9 rounded-full px-4" size="lg">
              <a href="mailto:contact@amajor.ai">Contact us</a>
            </Button>
            <Link
              className="text-muted-foreground text-sm transition-colors hover:text-foreground"
              href="/manifesto"
            >
              Read the manifesto
            </Link>
          </>
        }
        lead="A Singapore software company, founded in 2026. We ship our own products and build software for other teams."
        line1={"We are A\u00a0Major."}
        line2="A software company for the agent era."
        strip={[
          {
            label: "Shipping",
            value: "4 products",
            note: "Ryu, Backstage, Alchemy, Update Night",
            lit: true,
          },
          { label: "Founded", value: "2026", note: "A\u00a0Major Pte. Ltd." },
          { label: "Based in", value: "Singapore", note: "Founder-led" },
        ]}
      />

      <AgencySection id="about" title="Who we are">
        <AgencyCell className="space-y-4">
          <p className="text-muted-foreground">
            We make <ProductLink {...ryu} />, <ProductLink {...backstage} />,{" "}
            <ProductLink {...alchemy} /> and <ProductLink {...updateNight} />.
            Each one lives on its own site.
          </p>
          <p className="text-muted-foreground">
            <Link
              className="font-semibold text-accent-foreground underline-offset-2 hover:underline"
              href="/agency"
            >
              {"A\u00a0Major Agency"}
            </Link>{" "}
            builds websites, apps and AI agents for Singapore businesses and
            funded startups. It pays for the products and tests them in real
            work.
          </p>
        </AgencyCell>
      </AgencySection>

      <AgencySection cols={2} title="Why the name">
        <AgencyCell>
          <CellLabel>A key</CellLabel>
          <p className="font-medium text-xl tracking-tighter">
            The key, not the sound
          </p>
          <p className="mt-3 max-w-sm text-muted-foreground text-sm leading-relaxed">
            In music, A major sets the key every instrument plays in. We build
            the layer everything else resolves to.
          </p>
          <KeyStaff className="mt-8" compact />
        </AgencyCell>
        <div className="grid">
          {NAME.map((item) => (
            <AgencyCell key={item.label}>
              <CellLabel>{item.label}</CellLabel>
              <p className="font-medium text-xl tracking-tighter">
                {item.title}
              </p>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                {item.line}
              </p>
            </AgencyCell>
          ))}
        </div>
      </AgencySection>

      <TeamSection />

      <AgencyCta
        body="Building something with agents, or need software that just works? Talk to the founder."
        title="Let's build the foundation."
      >
        <Button asChild className="!py-0 !h-9 rounded-full px-4" size="lg">
          <a href="mailto:contact@amajor.ai">Contact us</a>
        </Button>
      </AgencyCta>
    </>
  );
}
