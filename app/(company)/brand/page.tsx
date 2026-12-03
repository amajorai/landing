import { ArrowDown, ArrowUpRight, Check, Download, X } from "lucide-react";
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Image from "next/image";
import { Swatch } from "@/components/brand/swatch";
import { Chapter, CompanyHero, CompanyPage } from "@/components/company/kit";
import { StatusPill } from "@/components/status-pill";
import { FadeIn } from "@/components/ui/fade-in";
import { ALCHEMY_SHORT, ALCHEMY_STATUS_KIND } from "@/lib/alchemy";
import {
  BACKSTAGE_SHORT,
  BACKSTAGE_STATUS_KIND,
  BACKSTAGE_URL,
} from "@/lib/backstage";
import { generateMetadata as genMeta } from "@/lib/metadata";
import { RYU_SHORT, RYU_STATUS_KIND, RYU_URL } from "@/lib/ryu";
import type { ProductStatus } from "@/lib/status";
import {
  UPDATENIGHT_PAGE,
  UPDATENIGHT_SHORT,
  UPDATENIGHT_STATUS_KIND,
} from "@/lib/updatenight";
import { cn } from "@/lib/utils";

export const metadata: Metadata = genMeta({
  title: "Brand kit",
  description:
    "A Major logos, marks, colours and type. Download SVG and PNG files for press and partners.",
  url: "/brand",
});

// Backstage's headline face, only for its type sample below.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

const KIT_ZIP = "/brand/amajor-brand-kit.zip";
const BACKSTAGE_KIT_ZIP = "/brand/backstage/backstage-kit.zip";

interface Asset {
  name: string;
  file: string;
  surface: string;
  use: string;
  /** Tailwind size classes for the preview image. */
  preview: string;
  width: number;
  height: number;
}

const LOGOS: Asset[] = [
  {
    name: "Logo, black",
    file: "amajor-logo-black",
    surface: "bg-white",
    use: "First choice on light backgrounds",
    preview: "h-auto w-[58%]",
    width: 2690,
    height: 780,
  },
  {
    name: "Logo, white",
    file: "amajor-logo-white",
    surface: "bg-zinc-950",
    use: "First choice on dark backgrounds",
    preview: "h-auto w-[58%]",
    width: 2690,
    height: 780,
  },
  {
    name: "Stacked logo, black",
    file: "amajor-logo-stacked-black",
    surface: "bg-white",
    use: "Square and narrow spaces",
    preview: "h-auto w-[34%]",
    width: 1768,
    height: 2367,
  },
  {
    name: "Stacked logo, white",
    file: "amajor-logo-stacked-white",
    surface: "bg-zinc-950",
    use: "Square and narrow spaces, dark",
    preview: "h-auto w-[34%]",
    width: 1768,
    height: 2367,
  },
];

const MARKS: Asset[] = [
  {
    name: "Mark, black",
    file: "amajor-mark-black",
    surface: "bg-white",
    use: "When the name is already nearby",
    preview: "size-24",
    width: 96,
    height: 96,
  },
  {
    name: "Mark, white",
    file: "amajor-mark-white",
    surface: "bg-zinc-950",
    use: "The same, on dark backgrounds",
    preview: "size-24",
    width: 96,
    height: 96,
  },
  {
    name: "App tile, black",
    file: "amajor-tile-black",
    surface: "bg-zinc-100 dark:bg-zinc-800",
    use: "Avatars and app icons",
    preview: "size-24",
    width: 96,
    height: 96,
  },
  {
    name: "App tile, white",
    file: "amajor-tile-white",
    surface: "bg-zinc-200 dark:bg-zinc-700",
    use: "Avatars on dark surfaces",
    preview: "size-24",
    width: 96,
    height: 96,
  },
];

const BACKSTAGE_ASSETS: Asset[] = [
  {
    name: "App icon",
    file: "backstage/backstage-icon",
    surface: "bg-[#ffe9c2]",
    use: "First choice anywhere: avatars, app stores, links",
    preview: "size-28",
    width: 112,
    height: 112,
  },
  {
    name: "Mark",
    file: "backstage/backstage-mark-black",
    surface: "bg-[#fbf6ec]",
    use: "One colour, where the tile won't fit. White version in the kit",
    preview: "size-28",
    width: 112,
    height: 112,
  },
  {
    name: "Logo, light",
    file: "backstage/backstage-logo-light",
    surface: "bg-[#fbf6ec]",
    use: "The b and the name on light backgrounds",
    preview: "h-auto w-[62%]",
    width: 806,
    height: 182,
  },
  {
    name: "Logo, dark",
    file: "backstage/backstage-logo-dark",
    surface: "bg-[#1c1a1a] dark:bg-[#2a2626]",
    use: "The b and the name on dark backgrounds",
    preview: "h-auto w-[62%]",
    width: 806,
    height: 182,
  },
];

const BACKSTAGE_COLOURS = [
  { name: "Ink", value: "#1C1A1A", note: "The tile and the name", dark: true },
  { name: "Paper", value: "#FBF6EC", note: "The b" },
  { name: "Shutter", value: "#FF5A47", note: "The shutter button, only there" },
];

const PRODUCTS: {
  name: string;
  line: string;
  status: ProductStatus;
  statusNote?: string;
  logo: string;
  surface: string;
  files: { label: string; href: string }[];
  site: { label: string; href: string };
  /** The product's full kit: its own site's /brand page, or an anchor here. */
  kit?: string;
}[] = [
  {
    name: "Ryu",
    line: RYU_SHORT,
    status: RYU_STATUS_KIND,
    logo: "/brand/ryu-logo.png",
    surface: "bg-[#f1efe9]",
    files: [{ label: "PNG", href: "/brand/ryu-logo.png" }],
    site: { label: "ryuhq.com", href: RYU_URL },
  },
  {
    name: "Backstage",
    line: BACKSTAGE_SHORT,
    status: BACKSTAGE_STATUS_KIND,
    logo: "/brand/backstage-logo.svg",
    surface: "bg-[#ffe9c2]",
    files: [
      { label: "SVG", href: "/brand/backstage-logo.svg" },
      { label: "PNG", href: "/brand/backstage-logo.png" },
    ],
    site: { label: "backstage.amajor.ai", href: BACKSTAGE_URL },
    kit: "#backstage",
  },
  {
    name: "Alchemy",
    line: ALCHEMY_SHORT,
    status: ALCHEMY_STATUS_KIND,
    logo: "/brand/alchemy-logo.png",
    surface: "bg-[#d9f2e3]",
    files: [{ label: "PNG", href: "/brand/alchemy-logo.png" }],
    site: { label: "About Alchemy", href: "/products/alchemy" },
    kit: "https://alchemy.titan.tf/brand",
  },
  {
    name: "Update Night",
    line: UPDATENIGHT_SHORT,
    status: UPDATENIGHT_STATUS_KIND,
    logo: "/brand/updatenight-logo.svg",
    surface: "bg-[#e4e8f4]",
    files: [
      { label: "SVG", href: "/brand/updatenight-logo.svg" },
      { label: "PNG", href: "/brand/updatenight-logo.png" },
    ],
    site: { label: "About Update Night", href: UPDATENIGHT_PAGE },
    kit: "https://app.updatenight.com/brand",
  },
];

const ACCENT_STOPS = [
  "oklch(0.831 0.139 72)",
  "oklch(0.699 0.226 351.9)",
  "oklch(0.674 0.289 320.6)",
  "oklch(0.649 0.189 276)",
  "oklch(0.878 0.138 202.9)",
  "oklch(0.896 0.184 152.9)",
  "oklch(0.938 0.2 122.8)",
];

const RULES: { ok: boolean; title: string; line: string }[] = [
  {
    ok: true,
    title: "Give it room",
    line: "Keep clear space of half the mark's width on every side.",
  },
  {
    ok: true,
    title: "Keep it legible",
    line: "Never smaller than 16 px on screen or 5 mm in print.",
  },
  {
    ok: false,
    title: "Don't reshape it",
    line: "No stretching, rotating, outlines or added effects.",
  },
  {
    ok: false,
    title: "Don't recolour it",
    line: "Black or white only. Colour belongs to the background.",
  },
];

function DownloadPill({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground/[0.06] px-3 font-medium text-xs transition-colors hover:bg-foreground/[0.12] dark:bg-white/[0.08] dark:hover:bg-white/[0.14]",
        className
      )}
      download
      href={href}
    >
      <Download className="size-3.5" />
      {label}
    </a>
  );
}

function AssetGrid({ assets }: { assets: Asset[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {assets.map((asset, i) => (
        <FadeIn delay={(i % 2) * 0.06} key={asset.file}>
          <div className="flex h-full flex-col rounded-3xl bg-foreground/[0.04] p-3 dark:bg-white/[0.05]">
            <div
              className={cn(
                "flex aspect-[16/10] items-center justify-center rounded-[1.25rem]",
                asset.surface
              )}
            >
              <Image
                alt={asset.name}
                className={asset.preview}
                height={asset.height}
                src={`/brand/${asset.file}.svg`}
                unoptimized
                width={asset.width}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-4 pb-2">
              <div>
                <p className="font-medium text-sm">{asset.name}</p>
                <p className="text-muted-foreground text-xs">{asset.use}</p>
              </div>
              <div className="flex gap-1.5">
                <DownloadPill href={`/brand/${asset.file}.svg`} label="SVG" />
                <DownloadPill href={`/brand/${asset.file}.png`} label="PNG" />
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export default function BrandPage() {
  return (
    <CompanyPage>
      <CompanyHero
        accent="Logos, colour and type."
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
            <div className="am-accent size-28 rounded-[1.75rem]" />
            <div className="size-28 rounded-[1.75rem] bg-[#B497CF]" />
            <Image
              alt=""
              className="size-28 rounded-[1.75rem] bg-white"
              height={112}
              src="/brand/amajor-tile-white.svg"
              unoptimized
              width={112}
            />
          </div>
        }
        display
        lead="Everything you need to show A Major right. Free for press, partners and friends."
        title="Brand kit"
      />
      <div className="relative z-10 -mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 px-6 pb-4 sm:px-10">
        <a
          className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 font-medium text-background text-sm transition-opacity hover:opacity-85"
          download
          href={KIT_ZIP}
        >
          <Download className="size-4" />
          Download everything
        </a>
        <p className="text-muted-foreground text-sm">
          One zip: every logo as SVG and PNG, plus the rules.
        </p>
      </div>

      <Chapter
        display
        index={1}
        intro="The mark and the name together. Reach for this one first."
        title="The logo"
      >
        <AssetGrid assets={LOGOS} />
      </Chapter>

      <Chapter
        display
        index={2}
        intro="A star for the A, an open fold for the M. Use it alone where space is tight."
        title="The mark"
      >
        <AssetGrid assets={MARKS} />
      </Chapter>

      <Chapter
        display
        index={3}
        intro="Each product keeps its full kit on its own site, at /brand. Backstage's is at the end of this page. Where a kit isn't out yet, take the logo from here."
        title="Products"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {PRODUCTS.map((product, i) => (
            <FadeIn delay={i * 0.06} key={product.name}>
              <div className="flex h-full flex-col rounded-3xl bg-foreground/[0.04] p-3 dark:bg-white/[0.05]">
                <div
                  className={cn(
                    "flex aspect-[16/10] items-center justify-center rounded-[1.25rem]",
                    product.surface
                  )}
                >
                  <Image
                    alt={`${product.name} logo`}
                    className="size-20 rounded-[1.25rem] object-contain"
                    height={80}
                    src={product.logo}
                    unoptimized
                    width={80}
                  />
                </div>
                <div className="flex grow flex-col px-3 pt-4 pb-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <p className="font-medium tracking-tight">{product.name}</p>
                    <StatusPill
                      note={product.statusNote}
                      status={product.status}
                    />
                  </div>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                    {product.line}
                  </p>
                  {product.kit ? (
                    <a
                      className="mt-3 inline-flex w-fit items-center gap-1 font-medium text-foreground text-xs underline-offset-4 hover:underline"
                      href={product.kit}
                      {...(product.kit.startsWith("http")
                        ? { rel: "noopener noreferrer", target: "_blank" }
                        : {})}
                    >
                      {product.kit.startsWith("http")
                        ? `Full kit on ${new URL(product.kit).host}/brand`
                        : "See the full kit"}
                      {product.kit.startsWith("http") ? (
                        <ArrowUpRight className="size-3.5" />
                      ) : (
                        <ArrowDown className="size-3.5" />
                      )}
                    </a>
                  ) : (
                    <p className="mt-3 font-medium text-foreground/70 text-xs">
                      Full kit coming soon
                    </p>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
                    {product.files.map((file) => (
                      <DownloadPill
                        href={file.href}
                        key={file.href}
                        label={file.label}
                      />
                    ))}
                    <a
                      className="ml-auto inline-flex h-8 items-center gap-1 font-medium text-muted-foreground text-xs transition-colors hover:text-foreground"
                      href={product.site.href}
                      {...(product.site.href.startsWith("http")
                        ? { rel: "noopener noreferrer", target: "_blank" }
                        : {})}
                    >
                      {product.site.label}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Chapter>

      <Chapter
        display
        index={4}
        intro="Ink and paper carry the brand. The dither lavender sets the mood. The accent is for moments, never for body text."
        title="Colour"
      >
        <div className="grid gap-3 rounded-[2rem] bg-foreground/[0.04] p-3 sm:grid-cols-3 dark:bg-white/[0.05]">
          <Swatch
            dark
            name="Ink"
            note="Text, marks, buttons"
            style={{ background: "#09090B" }}
            value="#09090B"
          />
          <Swatch
            name="Paper"
            note="Backgrounds"
            style={{ background: "#FFFFFF" }}
            value="#FFFFFF"
          />
          <Swatch
            name="Dither"
            note="The pixel field behind the home page"
            style={{ background: "#B497CF" }}
            value="#B497CF"
          />
        </div>
        <FadeIn>
          <div className="mt-3 rounded-3xl bg-foreground/[0.04] p-3 dark:bg-white/[0.05]">
            <div className="am-accent am-accent-cta h-36 rounded-[1.25rem]" />
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-4 pb-2">
              <div>
                <p className="font-medium text-sm">2026 accent</p>
                <p className="text-muted-foreground text-xs">
                  On small elements, show it large and let it drift so only two
                  or three colours are in view.
                </p>
              </div>
              <div className="flex gap-1">
                {ACCENT_STOPS.map((stop) => (
                  <span
                    className="size-5 rounded-full"
                    key={stop}
                    style={{ background: stop }}
                    title={stop}
                  />
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </Chapter>

      <Chapter display index={5} title="Type">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl bg-foreground p-6 text-background sm:p-8">
            <p className="font-medium text-[7rem] leading-none tracking-tighter">
              Aa
            </p>
            <div className="mt-8">
              <p className="font-medium text-xl tracking-tight">Geist</p>
              <p className="mt-1 text-background/70 text-sm">
                Interface, headings and body text. Medium for headings, regular
                for reading.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-foreground/[0.04] p-6 sm:p-8 dark:bg-white/[0.05]">
            <p className="font-display text-[7rem] leading-none tracking-tight">
              A<span className="italic">a</span>
            </p>
            <div className="mt-8">
              <p className="font-display text-3xl tracking-tight">
                Instrument Serif
              </p>
              <p className="mt-1 text-muted-foreground text-sm">
                Display only: big story headlines and pull quotes, often in
                italic.
              </p>
            </div>
          </div>
        </div>
      </Chapter>

      <Chapter display index={6} title="Use it well">
        <div className="grid gap-3 sm:grid-cols-2">
          {RULES.map((rule) => (
            <div
              className="flex gap-4 rounded-3xl bg-foreground/[0.04] p-5 dark:bg-white/[0.05]"
              key={rule.title}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full",
                  rule.ok
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                )}
              >
                {rule.ok ? (
                  <Check className="size-4" />
                ) : (
                  <X className="size-4" />
                )}
              </span>
              <div>
                <p className="font-medium text-sm">{rule.title}</p>
                <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
                  {rule.line}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-muted-foreground text-sm">
          Need the source file, or not sure about a use? Email{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href="mailto:contact@amajor.ai"
          >
            contact@amajor.ai
          </a>
          .
        </p>
      </Chapter>

      <Chapter
        display
        id="backstage"
        index={7}
        intro="A small b that is also a camera. The stem carries the shutter button and the viewfinder, the bowl is the lens."
        title="Backstage"
      >
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1c1a1a] px-5 font-medium text-[#fbf6ec] text-sm transition-opacity hover:opacity-85 dark:bg-[#fbf6ec] dark:text-[#1c1a1a]"
            download
            href={BACKSTAGE_KIT_ZIP}
          >
            <Download className="size-4" />
            Download the Backstage kit
          </a>
          <p className="text-muted-foreground text-sm">
            Icon, mark, logo and wordmark, light and dark, as SVG and PNG.
          </p>
        </div>
        <AssetGrid assets={BACKSTAGE_ASSETS} />
        <div className="mt-3 grid gap-3 rounded-[2rem] bg-foreground/[0.04] p-3 sm:grid-cols-3 dark:bg-white/[0.05]">
          {BACKSTAGE_COLOURS.map((colour) => (
            <Swatch
              dark={colour.dark}
              key={colour.name}
              name={colour.name}
              note={colour.note}
              style={{ background: colour.value }}
              value={colour.value}
            />
          ))}
        </div>
        <FadeIn>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6 rounded-3xl bg-[#1c1a1a] p-6 text-[#fbf6ec] sm:p-8 dark:bg-[#2a2626]">
            <p
              className={cn(
                bricolage.className,
                "font-bold text-[3.25rem] leading-none tracking-[-0.04em] sm:text-[7rem] min-[420px]:text-[3.75rem]"
              )}
            >
              Backstage
            </p>
            <div className="max-w-xs">
              <p className="font-medium text-xl tracking-tight">
                Bricolage Grotesque
              </p>
              <p className="mt-1 text-[#fbf6ec]/70 text-sm">
                Bold for the name and headlines. Free on Google Fonts.
              </p>
            </div>
          </div>
        </FadeIn>
      </Chapter>
    </CompanyPage>
  );
}
