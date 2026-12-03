import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BookOpen,
  ExternalLink,
  Gamepad2,
  GitFork,
  Globe,
  Moon,
  PanelsTopLeft,
  Rocket,
  Server,
} from "lucide-react";
import Link from "next/link";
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

// Every point below comes from the Alchemy README. Keep it that way: no
// prices or features that are not built yet.
const FEATURES: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Pick a game",
    description:
      "Minecraft Java or Bedrock, Team Fortress 2 and Counter-Strike 2.",
    icon: Gamepad2,
  },
  {
    title: "Sleeps when nobody plays",
    description:
      "Idle servers hibernate. The VM is removed and your data volume is kept for the next session.",
    icon: Moon,
  },
  {
    title: "Its own VM",
    description:
      "Every server gets its own cloud VM, provisioned when you deploy it.",
    icon: Server,
  },
  {
    title: "Manage it anywhere",
    description:
      "A full web panel, a mobile app and a browser extension for status at a glance.",
    icon: PanelsTopLeft,
  },
  {
    title: "Open source",
    description:
      "AGPL-3.0. Run it yourself, or use the hosted service once you are in.",
    icon: GitFork,
  },
  {
    title: "EU first",
    description:
      "New servers start in EU regions. The US and Singapore come later.",
    icon: Globe,
  },
];

function BetaBadge() {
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

              <div className="flex flex-wrap items-center gap-5">
                <img
                  alt="Alchemy"
                  className="size-16 rounded-[22%] object-contain"
                  height={64}
                  src="/logos/alchemy.png"
                  width={64}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display font-normal text-5xl leading-[0.95] tracking-tight sm:text-6xl">
                      Alchemy
                    </h1>
                    <BetaBadge />
                  </div>
                  <p className="mt-2 font-display text-2xl text-muted-foreground italic leading-tight sm:text-3xl">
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
            <h2 className="text-balance font-display text-4xl leading-[1.02] tracking-tight sm:text-[2.75rem]">
              Alchemy is in beta.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Build a server in one click, or from the API or your AI agent.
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
