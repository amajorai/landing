import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Each product's app icon in two versions. The normal one is a black tile,
 * which disappears on the dark page, so dark mode shows a white tile with
 * the same mark in black.
 */
export const PRODUCT_LOGOS = {
  ryu: { light: "/logos/ryu.png", dark: "/logos/ryu-white.png" },
  backstage: {
    light: "/logos/backstage-icon.svg",
    dark: "/logos/backstage-icon-white.svg",
  },
  alchemy: { light: "/logos/alchemy.png", dark: "/logos/alchemy-white.png" },
  updatenight: {
    light: "/logos/updatenight.svg",
    dark: "/logos/updatenight-white.svg",
  },
} as const;

export type ProductLogoName = keyof typeof PRODUCT_LOGOS;

interface ProductLogoProps {
  product: ProductLogoName;
  /** Rendered size in pixels. Set the visible size with a class as well. */
  size?: number;
  alt?: string;
  className?: string;
}

/** A product icon that turns white in dark mode. */
export function ProductLogo({
  product,
  size = 32,
  alt = "",
  className,
}: ProductLogoProps) {
  const logo = PRODUCT_LOGOS[product];
  return (
    <>
      <Image
        alt={alt}
        className={cn("shrink-0 object-contain dark:hidden", className)}
        height={size}
        src={logo.light}
        unoptimized
        width={size}
      />
      <Image
        alt={alt}
        className={cn("not-dark:hidden shrink-0 object-contain", className)}
        height={size}
        src={logo.dark}
        unoptimized
        width={size}
      />
    </>
  );
}
