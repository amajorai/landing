import { ALCHEMY_SHORT, ALCHEMY_STATUS_KIND } from "@/lib/alchemy";
import {
  BACKSTAGE_SHORT,
  BACKSTAGE_STATUS_KIND,
  BACKSTAGE_URL,
} from "@/lib/backstage";
import { RYU_SHORT, RYU_STATUS_KIND, RYU_URL } from "@/lib/ryu";
import type { ProductStatus } from "@/lib/status";
import {
  UPDATENIGHT_PAGE,
  UPDATENIGHT_SHORT,
  UPDATENIGHT_URL,
} from "@/lib/updatenight";

/** Each product as /brand shows it: its logo on its own colour. */
export interface ProductPlate {
  name: string;
  line: string;
  /** Left out for a product that is live and needs no status. */
  status?: ProductStatus;
  logo: string;
  /** The product's own background colour. */
  surface: string;
  /** Page about the product on amajor.ai, or its site. */
  href: string;
  site: { label: string; href: string };
  /** The product's own brand kit page. */
  brand?: string;
}

export const PRODUCT_PLATES: ProductPlate[] = [
  {
    name: "Ryu",
    line: RYU_SHORT,
    status: RYU_STATUS_KIND,
    logo: "/brand/ryu-logo.png",
    surface: "bg-[#f1efe9]",
    href: "/products/ryu",
    site: { label: "ryuhq.com", href: RYU_URL },
  },
  {
    name: "Backstage",
    line: BACKSTAGE_SHORT,
    status: BACKSTAGE_STATUS_KIND,
    logo: "/brand/backstage-icon.svg",
    surface: "bg-[#ffe9c2]",
    href: "/products/backstage",
    site: { label: "backstage.amajor.ai", href: BACKSTAGE_URL },
  },
  {
    name: "Alchemy",
    line: ALCHEMY_SHORT,
    status: ALCHEMY_STATUS_KIND,
    logo: "/brand/alchemy-logo.png",
    surface: "bg-[#d9f2e3]",
    href: "/products/alchemy",
    site: { label: "alchemy.titan.tf", href: "https://alchemy.titan.tf" },
  },
  {
    name: "Update Night",
    line: UPDATENIGHT_SHORT,
    logo: "/brand/updatenight-logo.svg",
    surface: "bg-[#e4e8f4]",
    href: UPDATENIGHT_PAGE,
    site: { label: "app.updatenight.com", href: UPDATENIGHT_URL },
  },
];
