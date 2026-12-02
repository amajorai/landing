// One status vocabulary for every product mention on the site, so the
// status pill reads the same on the home page, product pages and the brand
// kit. Labels are sentence case; the pill styles them, not the copy.
export type ProductStatus = "live" | "preview" | "beta";

export const STATUS_LABEL: Record<ProductStatus, string> = {
  live: "Available now",
  preview: "Research preview",
  beta: "Beta",
};
