import { generateMetadata as genMeta } from "@/lib/metadata";
import AlchemyPage from "./alchemy-page";

export const metadata = genMeta({
  title: "Alchemy: Open-Source Game Server Hosting (Beta)",
  description:
    "Alchemy is an open-source game server hosting platform from A Major, now in beta. Deploy Minecraft, Team Fortress 2 and Counter-Strike 2 servers that sleep when nobody plays. Request early access.",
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
