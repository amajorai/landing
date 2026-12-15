import type { MDXComponents } from "mdx/types";
import { notFound } from "next/navigation";
import { AgencyHero } from "@/components/company/agency-kit";
import { Heading } from "@/components/content/mdx-client";
import { mdxComponents } from "@/components/content/mdx-components";
import { LegalActions } from "@/components/legal/legal-actions";
import { LegalInlineToc, LegalToc } from "@/components/legal/legal-toc";
import { getMarkdown, getPage, tocToHeadings } from "@/lib/content";
import { siteConfig } from "@/lib/metadata";

// Legal pages sit in the agency frame, like /about and /manifesto: the
// agency hero with the page actions and a ticket strip of the key facts,
// then one reading column. From lg up the contents sit in a sticky rail
// beside the text, as on ryuhq.com/terms; below that they fold above the
// text. The legal
// wording comes unchanged from content/pages; each page's summary callout
// is the hero's lead, so the callout itself is not drawn again.

const HERO: Record<string, { line2: string; lead: string }> = {
  privacy: {
    line2: "How we handle your data.",
    lead: "This Privacy Policy explains how A\u00a0Major Pte. Ltd. collects, uses, and protects your personal data when you use our services.",
  },
  terms: {
    line2: "The rules for using our services.",
    lead: "These Terms govern your access to and use of services provided by A\u00a0Major Pte. Ltd. By using our services, you agree to these Terms.",
  },
};

const legalComponents: MDXComponents = {
  ...mdxComponents,
  h2: (props) => (
    <Heading
      as="h2"
      className="mt-12 mb-4 scroll-mt-28 text-2xl tracking-tight md:text-[1.7rem]"
      {...props}
    />
  ),
  h3: (props) => (
    <Heading as="h3" className="mt-8 mb-2 scroll-mt-28 text-lg" {...props} />
  ),
  p: ({ className, ...props }) => (
    <p
      className={`mb-5 text-[1.0625rem] text-foreground/85 leading-8 ${className ?? ""}`}
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="my-4 ms-1 list-disc space-y-1 ps-5 text-[1.0625rem] text-foreground/85 leading-8 marker:text-muted-foreground"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="my-4 ms-1 list-decimal space-y-1 ps-5 text-[1.0625rem] text-foreground/85 leading-8 marker:text-muted-foreground"
      {...props}
    />
  ),
  li: (props) => <li className="mt-1.5 ps-1" {...props} />,
  strong: (props) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  Callout: () => null,
};

export async function LegalPage({ slug }: { slug: string }) {
  const result = getPage(slug);
  if (!result) {
    notFound();
  }

  const { page, entry } = result;
  const MDX = entry.data.body;
  const headings = tocToHeadings(entry.data.toc).filter((h) => h.level <= 2);
  const markdown = await getMarkdown(entry);
  const updated = (entry.data as { updated?: string }).updated;

  const hero = HERO[slug];

  return (
    <>
      <AgencyHero
        actions={
          <LegalActions
            markdown={markdown}
            title={page.title}
            url={`${siteConfig.url}/${slug}`}
          />
        }
        lead={hero?.lead ?? ""}
        line1={page.title}
        line2={hero?.line2 ?? "A\u00a0Major Pte. Ltd."}
        strip={[
          {
            label: "Updated",
            value: updated ?? "2026",
            note: "The version in force",
            lit: true,
          },
          {
            label: "Company",
            value: "A\u00a0Major Pte. Ltd.",
            note: "UEN 202616096G, Singapore",
          },
          { label: "Questions", value: "Email us", note: "hey@amajor.ai" },
        ]}
      />
      <section className="px-6 pt-8 pb-16 md:px-10 md:pb-20 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10">
        <article className="mx-auto min-w-0 max-w-2xl lg:mx-0">
          <div className="lg:hidden">
            <LegalInlineToc headings={headings} />
          </div>
          <MDX components={legalComponents} />
        </article>
        <aside
          aria-label="Contents"
          className="hidden lg:block"
          data-sticky-rail=""
        >
          <div className="sticky top-24 pt-12">
            <LegalToc headings={headings} />
          </div>
        </aside>
      </section>
    </>
  );
}
