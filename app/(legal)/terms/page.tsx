import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getPage } from "@/lib/content";
import { generatePageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const result = getPage("terms");
  return result
    ? generatePageMetadata(result.page)
    : { title: "Terms of Service" };
}

export default function Page() {
  return <LegalPage slug="terms" />;
}
