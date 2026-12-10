import { generateMetadata as genMeta } from "@/lib/metadata";
import { UPDATENIGHT_PITCH, UPDATENIGHT_TAGLINE } from "@/lib/updatenight";
import UpdateNightPage from "./update-night-page";

export const metadata = genMeta({
  title: `Update Night: ${UPDATENIGHT_TAGLINE}`,
  description: UPDATENIGHT_PITCH,
  url: "/products/update-night",
  tags: [
    "Update Night",
    "social network for builders",
    "build in public",
    "AI news",
    "AI tools directory",
    "agent skills",
    "MCP servers",
    "build challenges",
    "A Major",
  ],
});

export default function Page() {
  return <UpdateNightPage />;
}
