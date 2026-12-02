import { generateMetadata as genMeta } from "@/lib/metadata";
import AlchemyPage from "./alchemy-page";

export const metadata = genMeta({
  title: "Alchemy: Programmable Game Server Infrastructure (Beta)",
  description:
    "Alchemy is open-source, programmable game server infrastructure from A Major, now in beta. Build Minecraft, Team Fortress 2 and Counter-Strike 2 servers with one click, the API or your AI agent. They sleep when nobody plays.",
  url: "/products/alchemy",
  tags: [
    "Alchemy",
    "game server hosting",
    "open source game server hosting",
    "Minecraft server hosting",
    "Team Fortress 2 server",
    "Counter-Strike 2 server",
    "A Major",
  ],
});

export default function Page() {
  return <AlchemyPage />;
}
