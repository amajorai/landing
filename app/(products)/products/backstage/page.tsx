import { BACKSTAGE_PITCH, BACKSTAGE_TAGLINE } from "@/lib/backstage";
import { generateMetadata as genMeta } from "@/lib/metadata";
import BackstagePage from "./backstage-page";

export const metadata = genMeta({
  title: `Backstage: ${BACKSTAGE_TAGLINE}`,
  description: BACKSTAGE_PITCH,
  url: "/products/backstage",
  tags: [
    "Backstage",
    "open source Canva alternative",
    "screen recorder",
    "video editor",
    "thumbnail maker",
    "AI agent video editing",
    "A Major",
  ],
});

export default function Page() {
  return <BackstagePage />;
}
