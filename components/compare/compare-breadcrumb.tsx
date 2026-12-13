import { ChevronRight } from "lucide-react";
import Link from "next/link";

// Same trail as the service pages: Home / Comparisons / this page.
export function CompareBreadcrumb({ name }: { name: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-muted-foreground/60 text-xs"
    >
      <Link className="transition-colors hover:text-foreground" href="/">
        Home
      </Link>
      <ChevronRight className="h-3 w-3 shrink-0" />
      <Link className="transition-colors hover:text-foreground" href="/compare">
        Comparisons
      </Link>
      <ChevronRight className="h-3 w-3 shrink-0" />
      <span className="text-muted-foreground">{name}</span>
    </nav>
  );
}
