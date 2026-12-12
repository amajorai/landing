import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ProductLogo, type ProductLogoName } from "@/components/product-logo";
import { LinkPill, type PillLink, StatusPill } from "@/components/status-pill";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import type { ProductStatus } from "@/lib/status";
import { cn } from "@/lib/utils";

interface HomeProductPanelProps {
  name: string;
  tagline: string;
  line: string;
  /** Which product icon to show. It turns white in dark mode. */
  logo: ProductLogoName;
  logoClassName?: string;
  status?: ProductStatus;
  statusNote?: string;
  /** A link pill shown in place of a status, for a product that is live. */
  link?: PillLink;
  /** The product's own site. It opens in a new tab. */
  href: string;
  className?: string;
  /** Extra actions under the copy. Without them the whole panel is a link. */
  actions?: ReactNode;
}

function PanelBody({
  name,
  tagline,
  line,
  logo,
  logoClassName,
  status,
  statusNote,
  link,
  actions,
}: Omit<HomeProductPanelProps, "href" | "className">) {
  return (
    <div className="relative z-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <ProductLogo
          className={cn("size-8", logoClassName)}
          product={logo}
          size={32}
        />
        <span className="font-medium text-xl tracking-tighter">{name}</span>
        {status ? <StatusPill note={statusNote} status={status} /> : null}
        {link ? <LinkPill {...link} /> : null}
        <ArrowUpRight
          aria-hidden
          className="ml-auto size-4 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
        />
      </div>
      <p className="mt-4 font-medium text-muted-foreground text-xl tracking-tighter">
        {tagline}
      </p>
      <p className="mt-2 max-w-sm text-balance text-muted-foreground text-sm leading-relaxed">
        {line}
      </p>
      {actions ? (
        <div className="mt-6 flex flex-wrap items-center gap-4">{actions}</div>
      ) : null}
    </div>
  );
}

/** One product on the home page grid: logo, name, status pill and one line. */
export function HomeProductPanel(props: HomeProductPanelProps) {
  const base = cn(
    "group relative flex flex-col justify-center overflow-hidden border-border border-r border-b border-dashed px-8 py-11 transition-colors duration-200 hover:bg-muted/10 sm:px-10",
    props.className
  );
  const dots = (
    <DotGridBackground
      className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
      dotRadius={1}
      spacing={28}
    />
  );
  if (props.actions || props.link) {
    // Links can't nest, so the whole card is covered by one link and the
    // extra actions sit above it.
    return (
      <div className={base}>
        {dots}
        <a
          aria-label={`${props.name} (opens in a new tab)`}
          className="absolute inset-0 z-[5]"
          href={props.href}
          rel="noopener noreferrer"
          target="_blank"
        />
        <div className="pointer-events-none relative z-10 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          <PanelBody {...props} />
        </div>
      </div>
    );
  }
  return (
    <a
      className={base}
      href={props.href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {dots}
      <PanelBody {...props} />
    </a>
  );
}
