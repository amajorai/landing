import { ALCHEMY_PITCH, ALCHEMY_TAGLINE } from "@/lib/alchemy";
import { generateMetadata as genMeta } from "@/lib/metadata";
import AlchemyPage from "./alchemy-page";

export const metadata = genMeta({
  title: `Alchemy: ${ALCHEMY_TAGLINE}`,
  description: ALCHEMY_PITCH,
  url: "/products/alchemy",
  tags: [
    "Alchemy",
    "game server hosting",
    "open source game server hosting",
    "Counter-Strike 2 server",
    "Minecraft server hosting",
    "Team Fortress 2 server",
    "Rust server hosting",
    "Valheim server hosting",
    "A Major",
  ],
});

export default function Page() {
  return <AlchemyPage />;
}
