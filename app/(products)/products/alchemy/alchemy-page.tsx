import type { LucideIcon } from "lucide-react";
import {
  ExternalLink,
  Gamepad2,
  GitFork,
  Globe,
  Mail,
  Moon,
  PanelsTopLeft,
  Server,
} from "lucide-react";
import Link from "next/link";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { StarMark } from "@/components/ui/star-mark";
import {
  ALCHEMY_EARLY_ACCESS_URL,
  ALCHEMY_PITCH,
  ALCHEMY_REPO_URL,
  ALCHEMY_STATUS,
  ALCHEMY_TAGLINE,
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
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 font-medium text-muted-foreground text-xs">
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400/75" />
        <span className="relative inline-flex size-1.5 rounded-full bg-sky-400" />
      </span>
      {ALCHEMY_STATUS} · Early access
    </span>
  );
}

function EarlyAccessButton({ label }: { label: string }) {
  return (
    <a
      className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-80"
      href={ALCHEMY_EARLY_ACCESS_URL}
    >
      <Mail className="h-3.5 w-3.5" />
      {label}
    </a>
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
                <img
                  alt="Alchemy"
                  className="h-10 w-10 rounded-lg object-contain"
                  height={40}
                  src="/logos/alchemy.png"
                  width={40}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-semibold text-3xl tracking-tighter">
                      Alchemy
                    </h1>
                    <BetaBadge />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {ALCHEMY_TAGLINE}
                  </p>
                </div>
              </div>

              <p className="max-w-2xl text-muted-foreground leading-relaxed">
                {ALCHEMY_PITCH}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <EarlyAccessButton label="Request early access" />
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-medium text-sm transition-colors hover:bg-muted"
                  href={ALCHEMY_REPO_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <GitFork className="h-3.5 w-3.5" />
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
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
        <section className="relative overflow-hidden py-20" id="early-access">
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
              Alchemy is in beta.
            </h2>
            <p className="mt-4 text-muted-foreground">
              We are letting people in early. Tell us which game you want to
              host and we will be in touch.
            </p>
            <div className="mt-6 flex justify-center">
              <EarlyAccessButton label="Request early access" />
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
}
