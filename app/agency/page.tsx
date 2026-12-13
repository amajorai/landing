import Link from "next/link";
import { Suspense } from "react";
import ContentSection from "@/components/about-section";
import CallToAction from "@/components/call-to-action";
import FAQsFour from "@/components/faq-section";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/github-contributions";
import HeroSection from "@/components/hero-section";
import Partners from "@/components/partners";
import ProcessSection from "@/components/process-section";
import FeaturesSection from "@/components/services-section";
import TeamSection from "@/components/team";
import { FadeIn } from "@/components/ui/fade-in";
import { FrameMarks } from "@/components/ui/frame-marks";
import WhoIsThisFor from "@/components/who-is-this-for";
import StatsSection from "@/components/why-us-section";
import { getCachedContributions } from "@/lib/get-cached-contributions";
import { serializeJsonLd } from "@/lib/json-ld";
import { generateMetadata } from "@/lib/metadata";

const agencyFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is A Major Agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Major Agency is a Singapore-based software agency that builds websites, web apps, mobile apps, SaaS products, and enterprise systems with AI agents at the core.",
      },
    },
    {
      "@type": "Question",
      name: "Where is A Major Agency based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Major Agency is based in Singapore and works with clients worldwide.",
      },
    },
    {
      "@type": "Question",
      name: "What services does A Major Agency offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Major Agency offers web design, web app development, mobile app development (React Native, Swift, Flutter), SaaS products, enterprise systems, UI/UX design, DevOps, MCP server development, MVP scoping, and engineering consultancy.",
      },
    },
    {
      "@type": "Question",
      name: "Do you build MCP servers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A Major Agency builds Model Context Protocol (MCP) servers that connect AI agents to databases, APIs, and internal tools, enabling reliable LLM-powered workflows in production environments.",
      },
    },
  ],
};

const GITHUB_USERNAME = "jiaweing";
const GITHUB_PROFILE_URL = "https://github.com/jiaweing";

export const metadata = generateMetadata({
  title: "Software that just works. Experts you can talk to.",
  description:
    "A Major is a founder-led Singapore software agency. We build web apps, mobile apps, SaaS products, and e-commerce platforms for startups and enterprises worldwide.",
  url: "/agency",
  tags: [
    "software agency Singapore",
    "web development Singapore",
    "mobile app development Singapore",
    "SaaS development",
    "MVP development",
    "startup development",
    "e-commerce development Singapore",
    "full stack development",
    "custom software Singapore",
    "Next.js agency Singapore",
    "React developer Singapore",
    "founder-led agency",
    "digital agency Singapore",
    "enterprise software Singapore",
  ],
  // Not linked from any page and not in the sitemap for now, so keep it out
  // of search results too.
  noIndex: true,
});

export const revalidate = 3600;

function ReferralBanner() {
  return (
    <Link
      className="group flex items-center justify-between border-border border-t border-dashed px-6 py-4 transition-colors duration-200 hover:bg-muted/10"
      href="/referral"
    >
      <div>
        <p className="font-medium text-sm">Know someone who needs this?</p>
        <p className="text-muted-foreground text-xs">
          Refer a client and earn 5% of the total project cost on completion.
        </p>
      </div>
      <span className="font-medium text-muted-foreground text-xs transition-colors duration-200 group-hover:text-foreground">
        Referral program →
      </span>
    </Link>
  );
}

export default function AgencyPage() {
  const contributions = getCachedContributions(GITHUB_USERNAME);

  return (
    <>
      <div className="relative">
        {/* The first frame line under the hero. */}
        <FrameMarks edges={["bottom"]} />
        <FadeIn>
          <HeroSection />
        </FadeIn>
      </div>

      <FadeIn>
        <ContentSection />
      </FadeIn>

      <FadeIn>
        <ProcessSection />
      </FadeIn>

      <FadeIn>
        <WhoIsThisFor />
      </FadeIn>

      <FadeIn>
        <StatsSection />
      </FadeIn>

      <FadeIn>
        <FeaturesSection />
      </FadeIn>

      <FadeIn>
        <TeamSection />
      </FadeIn>

      <FadeIn>
        <section className="scroll-mt-24 pt-10 pb-16 md:pt-14 md:pb-20">
          <div className="mb-6 px-6">
            <h2 className="font-medium text-2xl tracking-tighter">
              We ship. Constantly.
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground text-sm leading-relaxed">
              Every square is a day we shipped something. Real work, real
              output, every single day. No quiet months, no ghost agencies. This
              is what consistent execution looks like.
            </p>
          </div>
          <Suspense fallback={<GitHubContributionsFallback />}>
            <GitHubContributions
              contributions={contributions}
              githubProfileUrl={GITHUB_PROFILE_URL}
            />
          </Suspense>
        </section>
      </FadeIn>

      <FadeIn>
        <FAQsFour />
      </FadeIn>

      <FadeIn>
        <Partners />
      </FadeIn>

      <FadeIn>
        <CallToAction />
      </FadeIn>

      <FadeIn>
        <ReferralBanner />
      </FadeIn>

      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(agencyFaqSchema) }}
        type="application/ld+json"
      />
    </>
  );
}
