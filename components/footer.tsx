"use client";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Logo } from "@/components/logo";
import { FadeIn } from "@/components/ui/fade-in";

// The header carries no page links for now, so every page link lives here.
// Two rows: the agency pages first, then the company pages.
const linkRows = [
  {
    id: "agency",
    links: [
      { title: "Agency", href: "/agency" },
      { title: "Services", href: "/services" },
      { title: "Comparisons", href: "/compare" },
    ],
  },
  {
    id: "company",
    links: [
      { title: "About", href: "/about" },
      { title: "Manifesto", href: "/manifesto" },
      { title: "Blog", href: "/blog" },
      {
        title: "Careers",
        href: "https://www.notion.so/42d020b872164c31aaae5aa30b2c30fc?pvs=106",
      },
      { title: "Brand Story", href: "/story" },
      { title: "Brand Kit", href: "/brand" },
      { title: "Privacy", href: "/privacy" },
      { title: "Terms", href: "/terms" },
    ],
  },
];

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-border border-t border-dashed bg-background pt-10 pb-28 md:pt-14 md:pb-48">
      {/* Giant watermark text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 flex select-none justify-center overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <span
          className="whitespace-nowrap bg-gradient-to-b from-primary/6 to-transparent bg-clip-text font-bold text-transparent leading-none tracking-tighter"
          style={{
            fontSize: "clamp(7rem, 22vw, 30rem)",
            transform: "translateY(40%)",
            WebkitTextStroke: "8px hsl(var(--foreground) / 0.45)",
            textShadow:
              "3px 3px 0 hsl(var(--foreground)/0.22), 6px 6px 0 hsl(var(--foreground)/0.18), 9px 9px 0 hsl(var(--foreground)/0.14), 12px 12px 0 hsl(var(--foreground)/0.10), 15px 15px 0 hsl(var(--foreground)/0.07), 18px 18px 0 hsl(var(--foreground)/0.04)",
          }}
        >
          amajor
        </span>
      </div>

      <div className="relative mx-auto max-w-5xl px-6" style={{ zIndex: 1 }}>
        {/* Logo */}
        <FadeIn delay={0.12} duration={0.4}>
          <Link
            aria-label="go home"
            className="mx-auto mb-4 block size-fit"
            href="/"
          >
            <Logo />
          </Link>
        </FadeIn>

        {/* Horizontal links */}
        <FadeIn delay={0.15} duration={0.4}>
          <div className="my-8 flex flex-col gap-y-2">
            {linkRows.map((row) => (
              <div
                className="mx-auto flex max-w-xs flex-row flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:max-w-none md:gap-6"
                key={row.id}
              >
                {row.links.map((link) => (
                  <Fragment key={link.title}>
                    {link.href.startsWith("/") ? (
                      <Link
                        className="block px-2 py-1 text-center text-muted-foreground duration-150 hover:text-primary"
                        href={link.href as any}
                      >
                        <span>{link.title}</span>
                      </Link>
                    ) : (
                      <a
                        className="block px-2 py-1 text-center text-muted-foreground duration-150 hover:text-primary"
                        href={link.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span>{link.title}</span>
                      </a>
                    )}
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Socials */}
        <FadeIn delay={0.2} duration={0.4}>
          <div className="my-8 flex flex-row flex-wrap items-center justify-center gap-6 md:gap-10">
            <a
              aria-label="X/Twitter"
              className="flex h-6 w-6 items-center justify-center text-center text-muted-foreground hover:text-primary"
              href="https://amajor.link/x"
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                alt="X/Twitter - Follow A Major"
                className="h-5 w-5 opacity-50 grayscale transition-colors duration-300 hover:opacity-100 dark:invert"
                height={16}
                src="/logos/x.svg"
                width={16}
              />
            </a>
            <a
              aria-label="LinkedIn"
              className="flex h-6 w-6 items-center justify-center text-center text-muted-foreground hover:text-primary"
              href="https://amajor.link/linkedin"
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                alt="LinkedIn - Connect with A Major"
                className="h-5 w-5 opacity-50 grayscale transition-colors duration-300 hover:opacity-100 dark:invert"
                height={16}
                src="/logos/linkedin.svg"
                width={16}
              />
            </a>
            <a
              aria-label="GitHub"
              className="flex h-6 w-6 items-center justify-center text-center text-muted-foreground hover:text-primary"
              href="https://amajor.link/github"
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                alt="GitHub - A Major"
                className="h-5 w-5 opacity-50 grayscale transition-colors duration-300 hover:opacity-100 dark:invert"
                height={16}
                src="/logos/github_light.svg"
                width={16}
              />
            </a>
          </div>
        </FadeIn>

        {/* Copyright */}
        <div className="mt-8 mb-12 px-4 text-center text-muted-foreground text-sm">
          <span itemScope itemType="http://schema.org/Organization">
            © {new Date().getFullYear()}{" "}
            <span className="whitespace-nowrap" itemProp="name">
              A Major Pte. Ltd.
            </span>
            , <span itemProp="location">Singapore</span>. <br />
            (UEN: <span itemProp="taxID">202616096G</span>)
            <meta content="2025-01-01" itemProp="foundingDate" />
            <meta content="https://amajor.ai" itemProp="url" />
            <meta
              content="A Major is a Singapore-based software agency specialising in web design, software development, and digital solutions for businesses."
              itemProp="description"
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
