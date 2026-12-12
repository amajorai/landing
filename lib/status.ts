// One status vocabulary for every product mention on the site, so the
// status pill reads the same on the home page, product pages and the brand
// kit. Labels are sentence case; the pill styles them, not the copy.
// There is no "coming soon": a product that is live gets no pill or a link
// to it, never a promise.
export type ProductStatus = "major" | "new" | "preview" | "beta";

export const STATUS_LABEL: Record<ProductStatus, string> = {
  major: "New major release",
  new: "New",
  preview: "Research preview",
  beta: "Beta",
};
