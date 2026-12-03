import { generateMetadata as genMeta } from "@/lib/metadata";
import UpdateNightPage from "./update-night-page";

export const metadata = genMeta({
  title: "Update Night: AI News and Build Updates, Side by Side (Beta)",
  description:
    "Update Night is a product from A Major, now in beta. Read the day's AI news next to build updates from people making software, browse a directory of AI tools, agent skills, MCP servers and components, and join the next challenge.",
  url: "/products/update-night",
  tags: [
    "Update Night",
    "AI news",
    "AI developer news",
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
