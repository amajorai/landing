import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompareBreadcrumb } from "@/components/compare/compare-breadcrumb";
import { CompareLogo } from "@/components/compare/compare-logo";
import { MultiComparisonPage } from "@/components/compare/multi-comparison-page";
import type { TocHeading } from "@/components/content/TableOfContents";
import { FaqAccordion } from "@/components/faq-accordion";
import { ServiceCta } from "@/components/services/service-cta";
import { ServiceLogo } from "@/components/services/service-logo";
import { FadeIn } from "@/components/ui/fade-in";
import { PageHeader } from "@/components/ui/page-header";
import { PageToc } from "@/components/ui/page-toc";
import {
  type ComparisonConfig,
  compareConfig,
  getComparisonBySlug,
} from "@/lib/compare-config";
import { serializeJsonLd } from "@/lib/json-ld";
import {
  generateBreadcrumbJsonLd,
  generateJsonLd,
  generateMetadata as genMeta,
  siteConfig,
} from "@/lib/metadata";
import {
  getMultiComparisonBySlug,
  multiCompareConfig,
} from "@/lib/multi-compare-config";
import { offeringsConfig } from "@/lib/offerings-config";
import { type ServiceConfig, servicesConfig } from "@/lib/services-config";

export function generateStaticParams() {
  return [
    ...compareConfig.map((c) => ({ slug: c.slug })),
    ...multiCompareConfig.map((c) => ({ slug: c.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (comparison) {
    return genMeta({
      title: `${comparison.nameA} vs ${comparison.nameB}`,
      description: comparison.description,
      url: `/compare/${comparison.slug}`,
      tags: [
        comparison.nameA,
        comparison.nameB,
        `${comparison.nameA} vs ${comparison.nameB}`,
        `${comparison.nameA} or ${comparison.nameB}`,
        "comparison",
        "Singapore",
        "A Major",
      ],
    });
  }

  const multi = getMultiComparisonBySlug(slug);
  if (multi) {
    return genMeta({
      title: multi.title,
      description: multi.description,
      url: `/compare/${multi.slug}`,
      tags: [
        multi.title,
        multi.category === "llm" ? "LLM comparison" : "AI agent comparison",
        "comparison",
        "Singapore",
        "A Major",
      ],
    });
  }

  return {};
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  const multiComparison = comparison ? null : getMultiComparisonBySlug(slug);

  if (!(comparison || multiComparison)) notFound();

  if (multiComparison) {
    return <MultiComparisonPage config={multiComparison} />;
  }

  // TypeScript guard — logically unreachable (notFound() throws above)
  if (!comparison) return null;

  const pageUrl = `${siteConfig.url}/compare/${comparison.slug}`;

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: "Compare", url: `${siteConfig.url}/compare` },
    {
      name: `${comparison.nameA} vs ${comparison.nameB}`,
      url: pageUrl,
    },
  ]);

  const faqJsonLd = generateJsonLd("FAQPage", {
    mainEntity: comparison.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  });

  // relatedSlugs mixes service pages and other comparisons. Each slug links
  // to the page that exists for it; a slug with no page is left out.
  const relatedServices: {
    slug: string;
    name: string;
    tagline: string;
    service?: ServiceConfig;
  }[] = [];
  const relatedComparisons: ComparisonConfig[] = [];
  for (const relSlug of comparison.relatedSlugs) {
    const service = servicesConfig.find((s) => s.slug === relSlug);
    const offering = offeringsConfig.find((o) => o.slug === relSlug);
    const other =
      relSlug === comparison.slug ? undefined : getComparisonBySlug(relSlug);
    if (service) {
      relatedServices.push({
        slug: relSlug,
        name: service.name,
        tagline: service.tagline,
        service,
      });
    } else if (offering) {
      relatedServices.push({
        slug: relSlug,
        name: offering.name,
        tagline: offering.tagline,
      });
    } else if (other) {
      relatedComparisons.push(other);
    }
  }

  const winnerCount = { a: 0, b: 0, tie: 0 };
  for (const p of comparison.points) {
    if (p.winner) winnerCount[p.winner]++;
  }

  const tocHeadings: TocHeading[] = [
    { id: "summary", text: "Head-to-head", level: 1 },
    { id: "comparison", text: "Detailed comparison", level: 1 },
    { id: "verdict", text: "Our verdict", level: 1 },
    { id: "when-to-choose", text: "When to choose", level: 1 },
    ...(comparison.faq.length > 0
      ? [{ id: "faq", text: "FAQ", level: 1 as const }]
      : []),
    ...(relatedServices.length > 0
      ? [
          {
            id: "related-services",
            text: "Related services",
            level: 1 as const,
          },
        ]
      : []),
    ...(relatedComparisons.length > 0
      ? [
          {
            id: "related-comparisons",
            text: "Related comparisons",
            level: 1 as const,
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        type="application/ld+json"
      />
      <PageToc headings={tocHeadings} />

      <div className="mx-auto max-w-4xl space-y-16">
        <FadeIn>
          <section className="space-y-8">
            <div className="mb-4 flex items-center gap-3">
              {comparison.logoA && (
                <CompareLogo
                  alt={comparison.nameA}
                  logo={comparison.logoA}
                  logoDark={comparison.logoDarkA}
                  logoDarkInvert={comparison.logoDarkInvertA}
                  size={32}
                />
              )}
              <span className="text-muted-foreground text-sm">vs</span>
              {comparison.logoB && (
                <CompareLogo
                  alt={comparison.nameB}
                  logo={comparison.logoB}
                  logoDark={comparison.logoDarkB}
                  logoDarkInvert={comparison.logoDarkInvertB}
                  size={32}
                />
              )}
            </div>
            <PageHeader
              line1={`${comparison.nameA} vs ${comparison.nameB}`}
              line2={comparison.tagline}
              tag={
                <span className="relative -top-px inline-block rounded-full border border-border px-2 py-0.5 align-middle font-normal text-muted-foreground text-xs tracking-normal">
                  Comparison
                </span>
              }
            />

            <CompareBreadcrumb
              name={`${comparison.nameA} vs ${comparison.nameB}`}
            />

            <div className="max-w-2xl space-y-4 text-muted-foreground leading-relaxed">
              <p>{comparison.overview}</p>
            </div>
          </section>
        </FadeIn>

        {/* Score summary */}
        <FadeIn>
          <section className="-mx-6" id="summary">
            <h2 className="mb-6 px-6 font-semibold text-xl">
              Head-to-head summary
            </h2>
            <div className="grid grid-cols-3 overflow-hidden border-border border-t border-dashed">
              <div className="-mr-px border-border border-r border-b border-dashed p-6 text-center">
                <div className="font-bold text-3xl">{winnerCount.a}</div>
                <div className="mt-1 text-muted-foreground text-sm">
                  {comparison.nameA} wins
                </div>
              </div>
              <div className="-mr-px border-border border-r border-b border-dashed p-6 text-center">
                <div className="font-bold text-3xl">{winnerCount.tie}</div>
                <div className="mt-1 text-muted-foreground text-sm">Ties</div>
              </div>
              <div className="-mr-px border-border border-r border-b border-dashed p-6 text-center">
                <div className="font-bold text-3xl">{winnerCount.b}</div>
                <div className="mt-1 text-muted-foreground text-sm">
                  {comparison.nameB} wins
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Comparison table */}
        <FadeIn>
          <section className="-mx-6" id="comparison">
            <h2 className="mb-6 px-6 font-semibold text-xl">
              Detailed comparison
            </h2>
            <div className="border-border border-t border-dashed">
              {comparison.points.map((point) => {
                const WinIcon =
                  point.winner === "a"
                    ? TrendingUp
                    : point.winner === "b"
                      ? TrendingDown
                      : Minus;
                return (
                  <div
                    className="grid grid-cols-1 border-border border-b border-dashed sm:grid-cols-3"
                    key={point.category}
                  >
                    <div className="border-border border-b p-4 sm:border-r sm:border-b-0 sm:border-dashed">
                      <div className="flex items-center gap-2">
                        <WinIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="font-medium text-sm">
                          {point.category}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`border-border border-b p-4 text-sm sm:border-r sm:border-b-0 sm:border-dashed ${point.winner === "a" ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      <div className="mb-1 font-medium text-muted-foreground/60 text-xs">
                        {comparison.nameA}
                      </div>
                      {point.a}
                    </div>
                    <div
                      className={`p-4 text-sm ${point.winner === "b" ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      <div className="mb-1 font-medium text-muted-foreground/60 text-xs">
                        {comparison.nameB}
                      </div>
                      {point.b}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </FadeIn>

        {/* Our verdict */}
        <FadeIn>
          <section className="-mx-6" id="verdict">
            <h2 className="mb-6 px-6 font-semibold text-xl">Our verdict</h2>
            <div className="border-border border-y border-dashed p-6">
              <div className="mb-2 font-semibold">
                {comparison.verdict === "tie"
                  ? "It's a tie: context determines the winner"
                  : `We recommend: ${comparison.verdict}`}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {comparison.verdictDetail}
              </p>
            </div>
          </section>
        </FadeIn>

        {/* When to choose each */}
        <FadeIn>
          <section className="-mx-6" id="when-to-choose">
            <h2 className="mb-6 px-6 font-semibold text-xl">
              When to choose each
            </h2>
            <div className="grid grid-cols-1 overflow-hidden border-border border-t border-dashed sm:grid-cols-2">
              <div className="-mr-px border-border border-r border-b border-dashed p-6">
                <h3 className="mb-4 font-semibold text-sm">
                  Choose {comparison.nameA} when:
                </h3>
                <ul className="space-y-2">
                  {comparison.whenToChooseA.map((item) => (
                    <li
                      className="flex items-start gap-2 text-muted-foreground text-sm"
                      key={item}
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="-mr-px border-border border-r border-b border-dashed p-6">
                <h3 className="mb-4 font-semibold text-sm">
                  Choose {comparison.nameB} when:
                </h3>
                <ul className="space-y-2">
                  {comparison.whenToChooseB.map((item) => (
                    <li
                      className="flex items-start gap-2 text-muted-foreground text-sm"
                      key={item}
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* FAQ */}
        {comparison.faq.length > 0 && (
          <FadeIn>
            <section className="-mx-6" id="faq">
              <h2 className="mb-6 px-6 font-semibold text-xl">
                Frequently asked questions
              </h2>
              <div className="border-border border-y border-dashed">
                <div className="px-6 py-6">
                  <FaqAccordion
                    items={comparison.faq.map((item, i) => ({
                      id: `faq-${i}`,
                      ...item,
                    }))}
                  />
                </div>
              </div>
            </section>
          </FadeIn>
        )}

        {/* Related services */}
        {relatedServices.length > 0 && (
          <FadeIn>
            <section id="related-services">
              <h2 className="mb-2 font-semibold text-xl">Related services</h2>
              <p className="mb-6 text-muted-foreground text-sm">
                We build with both {comparison.nameA} and {comparison.nameB}.
                View our service pages for more detail.
              </p>
              <div className="grid grid-cols-2 border-border border-t border-l border-dashed sm:grid-cols-4">
                {relatedServices.map((related) => (
                  <Link
                    className="group block border-border border-r border-b border-dashed p-4 transition-colors hover:bg-muted/30"
                    href={`/services/${related.slug}` as any}
                    key={related.slug}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      {related.service && (
                        <ServiceLogo service={related.service} size={16} />
                      )}
                      <span className="font-medium text-sm group-hover:text-foreground">
                        {related.name}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-muted-foreground text-xs leading-relaxed">
                      {related.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {/* Related comparisons */}
        {relatedComparisons.length > 0 && (
          <FadeIn>
            <section id="related-comparisons">
              <h2 className="mb-6 font-semibold text-xl">Related comparisons</h2>
              <div className="grid grid-cols-1 border-border border-t border-l border-dashed sm:grid-cols-2">
                {relatedComparisons.map((other) => (
                  <Link
                    className="group block border-border border-r border-b border-dashed p-4 transition-colors hover:bg-muted/30"
                    href={`/compare/${other.slug}` as any}
                    key={other.slug}
                  >
                    <span className="mb-2 block font-medium text-sm group-hover:text-foreground">
                      {other.nameA} vs {other.nameB}
                    </span>
                    <p className="line-clamp-2 text-muted-foreground text-xs leading-relaxed">
                      {other.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {/* CTA */}
        <FadeIn>
          <div className="-mx-6 -mb-16">
            <ServiceCta
              targetAudience="both"
              techName={`${comparison.nameA} or ${comparison.nameB}`}
            />
          </div>
        </FadeIn>
      </div>
    </>
  );
}
