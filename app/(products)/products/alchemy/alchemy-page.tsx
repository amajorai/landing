import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Archive,
  BookOpen,
  ExternalLink,
  Gamepad2,
  GitFork,
  Moon,
  PanelsTopLeft,
  Rocket,
  Server,
} from "lucide-react";
import Link from "next/link";
import { ProductLogo } from "@/components/product-logo";
import { StatusPill } from "@/components/status-pill";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { StarMark } from "@/components/ui/star-mark";
import {
  ALCHEMY_DOCS_URL,
  ALCHEMY_PITCH,
  ALCHEMY_REPO_URL,
  ALCHEMY_STATUS_KIND,
  ALCHEMY_STATUS_URL,
  ALCHEMY_TAGLINE,
  ALCHEMY_URL,
} from "@/lib/alchemy";

// Every point below follows Alchemy's own site (alchemy.titan.tf). Keep it
// that way: nothing that is not built yet.
const FEATURES: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "12 games",
    description:
      "Counter-Strike 2, Team Fortress 2, Left 4 Dead 2, Rust, Valheim, Project Zomboid, Palworld, Minecraft Java and Bedrock, Terraria, Satisfactory and Garry's Mod.",
    icon: Gamepad2,
  },
  {
    title: "One click builds the whole server",
    description:
      "Firewall, storage, machine and game, on a machine of its own in Europe. Players can join in minutes.",
    icon: Server,
  },
  {
    title: "Run it from one panel",
    description:
      "Console, files, players, mods, backups and schedules, all in the browser.",
    icon: PanelsTopLeft,
  },
  {
    title: "Pay for the hours people play",
    description:
      "Servers sleep when nobody plays and wake when someone joins. Plans start at $29.99 a month, or pay by the running hour.",
    icon: Moon,
  },
  {
    title: "A world you cannot lose",
    description:
      "Backups before risky changes and on a schedule, with one-click restore.",
    icon: Archive,
  },
  {
    title: "Open source",
    description:
      "AGPL-3.0, with an API and an MCP server, so your AI agent can run it too.",
    icon: GitFork,
  },
];

function StatusBadge() {
  return <StatusPill status={ALCHEMY_STATUS_KIND} />;
}

const LINK_BUTTON =
  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-medium text-sm transition-colors hover:bg-muted";

/** Every way into Alchemy: the app first, then docs, status and source. */
function AlchemyLinks({ centered = false }: { centered?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      <a
        className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-80"
        href={ALCHEMY_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Rocket className="h-3.5 w-3.5" />
        Open Alchemy
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        className={LINK_BUTTON}
        href={ALCHEMY_DOCS_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <BookOpen className="h-3.5 w-3.5" />
        Docs
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        className={LINK_BUTTON}
        href={ALCHEMY_STATUS_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Activity className="h-3.5 w-3.5" />
        Status
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        className={LINK_BUTTON}
        href={ALCHEMY_REPO_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <GitFork className="h-3.5 w-3.5" />
        GitHub
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default function AlchemyPage() {
  return (
    <>
      <div className="relative overflow-hidden">
        <DotGridBackground
          className="text-zinc-950 opacity-[0.05] dark:text-white dark:opacity-[0.09]"
          dotRadius={1}
          spacing={28}
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-24 pb-16 lg:pt-28">
          <StarMark
            style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
          />
          <StarMark
            style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
          />

          <FadeIn>
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Link className="hover:text-foreground" href="/products">
                  Products
                </Link>
                <span>/</span>
                <span>Alchemy</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ProductLogo
                  alt="Alchemy"
                  className="h-10 w-10 rounded-lg"
                  product="alchemy"
                  size={40}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-semibold text-3xl tracking-tighter">
                      Alchemy
                    </h1>
                    <StatusBadge />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {ALCHEMY_TAGLINE}
                  </p>
                </div>
              </div>

              <p className="max-w-2xl text-muted-foreground leading-relaxed">
                {ALCHEMY_PITCH}
              </p>

              <div className="pt-2">
                <AlchemyLinks />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn>
        <section className="relative border-border border-t border-dashed">
          <StarMark
            style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
          />
          <StarMark
            style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
          />
          <div className="mx-auto max-w-5xl px-6 py-16">
            <p className="mb-8 font-medium text-muted-foreground text-sm uppercase tracking-wider">
              What you get
            </p>
            <div className="grid grid-cols-1 gap-px border border-border border-dashed sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <div
                  className="flex flex-col gap-3 border-border border-dashed bg-background p-6"
                  key={feature.title}
                >
                  <feature.icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex flex-col gap-1">
                    <p className="font-medium text-sm">{feature.title}</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="relative overflow-hidden py-20" id="get-started">
          <StarMark
            style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
          />
          <StarMark
            style={{ top: 0, right: 0, transform: "translate(50%, -50%)" }}
          />
          <StarMark
            style={{ bottom: 0, left: 0, transform: "translate(-50%, 50%)" }}
          />
          <StarMark
            style={{ bottom: 0, right: 0, transform: "translate(50%, 50%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-30 [background:radial-gradient(125%_125%_at_50%_0%,transparent_40%,var(--color-sky-600),var(--color-white)_100%)] dark:opacity-100"
          />
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <h2 className="font-medium text-2xl tracking-tighter">
              Your server is one click away.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Build it in one click, or from the API or your AI agent.
            </p>
            <div className="mt-6">
              <AlchemyLinks centered />
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
}
