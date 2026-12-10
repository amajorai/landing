// One status vocabulary for every product mention on the site, so the
// status pill reads the same on the home page, product pages and the brand
// kit. Labels are sentence case; the pill styles them, not the copy.
export type ProductStatus = "major" | "new" | "soon" | "preview" | "beta";

export const STATUS_LABEL: Record<ProductStatus, string> = {
  major: "New major release",
  new: "New",
  soon: "Coming soon",
  preview: "Research preview",
  beta: "Beta",
};
