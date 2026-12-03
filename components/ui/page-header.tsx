import { cn } from "@/lib/utils";

interface PageHeaderProps {
  line1: string;
  line2?: string;
  eyebrow?: string;
  className?: string;
  tag?: React.ReactNode;
  line2Tag?: React.ReactNode;
  size?: "xl" | "2xl";
  as?: "h1" | "h2" | "div";
}

// Titles use the brand's display serif, as on /brand and the company pages:
// the first line upright, the second in italic and muted.
const sizeClass = {
  xl: "text-4xl leading-[1] sm:text-5xl",
  "2xl": "text-[2.6rem] leading-[0.98] sm:text-6xl",
} as const;

export function PageHeader({
  line1,
  line2,
  eyebrow,
  className,
  tag,
  line2Tag,
  size = "2xl",
  as: Tag = "h1",
}: PageHeaderProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "text-balance font-display font-normal tracking-tight",
          sizeClass[size]
        )}
      >
        <span
          className={cn("text-foreground", tag && "flex items-center gap-2")}
        >
          {line1}
          {tag}
        </span>
        {(line2 || line2Tag) && (
          <span
            className={cn(
              "mt-1 text-[0.72em] text-muted-foreground italic leading-[1.05]",
              line2Tag ? "flex items-center gap-2" : "block"
            )}
          >
            {line2}
            {line2Tag}
          </span>
        )}
      </Tag>
    </div>
  );
}
