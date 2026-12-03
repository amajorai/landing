import type { MDXComponents } from "mdx/types";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Heading } from "@/components/content/mdx-client";
import { mdxComponents } from "@/components/content/mdx-components";
import { LegalActions } from "@/components/legal/legal-actions";
import { LegalInlineToc, LegalToc } from "@/components/legal/legal-toc";
import { getMarkdown, getPage, tocToHeadings } from "@/lib/content";
import { siteConfig } from "@/lib/metadata";

// Legal pages use the company pages' type (serif titles, the lavender lead
// plate) on the ryuhq.com terms layout: a large title, the update
// date, page actions, then a reading column with a contents rail beside it
// on wide screens. The legal wording comes unchanged from content/pages.

function LegalLead({ children }: { icon?: string; children: ReactNode }) {
  return (
    <div className="mb-10 rounded-3xl bg-[#B497CF] p-6 text-lg text-zinc-950 leading-8 sm:p-8 [&>*:last-child]:mb-0 [&_a]:text-zinc-950 [&_p]:text-zinc-950">
      {children}
    </div>
  );
}

const legalComponents: MDXComponents = {
  ...mdxComponents,
  h2: (props) => (
    <Heading
      as="h2"
      className="mt-14 mb-4 scroll-mt-28 font-display font-normal text-4xl tracking-tight md:text-[2.6rem]"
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
  Callout: LegalLead,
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

  return (
    <main className="mx-auto w-full max-w-2xl px-6 pt-24 pb-24 md:pt-32 xl:grid xl:max-w-[66rem] xl:grid-cols-[minmax(0,42rem)_17rem] xl:gap-20">
      <article className="min-w-0">
        <header className="mb-12">
          <h1 className="text-pretty font-display text-[3.4rem] leading-[0.95] tracking-tight sm:text-7xl">
            {page.title}
            <span className="mt-2 block text-[0.62em] text-muted-foreground italic leading-[1.02]">
              A Major Pte. Ltd.
            </span>
          </h1>
          {updated ? (
            <p className="mt-4 text-muted-foreground text-sm">
              Updated {updated}
            </p>
          ) : null}
          <div className="mt-6">
            <LegalActions
              markdown={markdown}
              title={page.title}
              url={`${siteConfig.url}/${slug}`}
            />
          </div>
          <LegalInlineToc headings={headings} />
        </header>
        <MDX components={legalComponents} />
      </article>
      <aside aria-label="Table of contents" className="hidden xl:block">
        <div className="sticky top-28">
          <LegalToc headings={headings} />
        </div>
      </aside>
    </main>
  );
}
