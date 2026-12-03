import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  Bookmark,
  ExternalLink,
  Flag,
  FolderKanban,
  Moon,
  Newspaper,
  Palette,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { ProductLogo } from "@/components/product-logo";
import { StatusPill } from "@/components/status-pill";
import { DotGridBackground } from "@/components/ui/dot-grid-background";
import { FadeIn } from "@/components/ui/fade-in";
import { StarMark } from "@/components/ui/star-mark";
import {
  UPDATENIGHT_BRAND_URL,
  UPDATENIGHT_DIRECTORY_URL,
  UPDATENIGHT_NEWS_URL,
  UPDATENIGHT_PITCH,
  UPDATENIGHT_STATUS_KIND,
  UPDATENIGHT_TAGLINE,
  UPDATENIGHT_URL,
} from "@/lib/updatenight";

// Every point below is a section of the live app (app.updatenight.com) and
// follows its own wording. Keep it that way: nothing that is not built yet.
const FEATURES: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "One directory",
    description:
      "AI tools, agent skills, MCP servers and components in one place, with a filter for each type.",
    icon: Blocks,
  },
  {
    title: "AI news, newest first",
    description:
      "AI developer news from outlets and the community in one feed, next to what people are building.",
    icon: Newspaper,
  },
  {
    title: "Projects from builders",
    description:
      "Apps, developer tools, websites and open-source work, shared by the people who made them.",
    icon: FolderKanban,
  },
  {
    title: "Find builders",
    description:
      "Look up software builders by skill, experience and availability.",
    icon: UsersRound,
  },
  {
    title: "Challenges and events",
    description:
      "Join build challenges, hackathons and events hosted by the community.",
    icon: Flag,
  },
  {
    title: "Save what you use",
    description:
      "Sign in to save tools, skills and MCP servers and come back to them later.",
    icon: Bookmark,
  },
];

function BetaBadge() {
  return <StatusPill status={UPDATENIGHT_STATUS_KIND} />;
}

const LINK_BUTTON =
  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-medium text-sm transition-colors hover:bg-muted";

/** Every way into Update Night: the app first, then its main sections. */
function UpdateNightLinks({ centered = false }: { centered?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      <a
        className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-medium text-background text-sm transition-opacity hover:opacity-80"
        href={UPDATENIGHT_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Moon className="h-3.5 w-3.5" />
        Open Update Night
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        className={LINK_BUTTON}
        href={UPDATENIGHT_DIRECTORY_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Blocks className="h-3.5 w-3.5" />
        Directory
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        className={LINK_BUTTON}
        href={UPDATENIGHT_NEWS_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Newspaper className="h-3.5 w-3.5" />
        News
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        className={LINK_BUTTON}
        href={UPDATENIGHT_BRAND_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        <Palette className="h-3.5 w-3.5" />
        Brand kit
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default function UpdateNightPage() {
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
                <span>Update Night</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ProductLogo
                  alt="Update Night"
                  className="h-10 w-10 rounded-lg"
                  product="updatenight"
                  size={40}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-semibold text-3xl tracking-tighter">
                      Update Night
                    </h1>
                    <BetaBadge />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {UPDATENIGHT_TAGLINE}
                  </p>
                </div>
              </div>

              <p className="max-w-2xl text-muted-foreground leading-relaxed">
                {UPDATENIGHT_PITCH}
              </p>

              <div className="pt-2">
                <UpdateNightLinks />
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
            className="pointer-events-none absolute inset-0 z-0 opacity-30 [background:radial-gradient(125%_125%_at_50%_0%,transparent_40%,var(--color-blue-700),var(--color-white)_100%)] dark:opacity-100"
          />
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <h2 className="font-medium text-2xl tracking-tighter">
              Update Night is in beta.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Read today&apos;s AI news, find a tool, or share what you are
              building.
            </p>
            <div className="mt-6">
              <UpdateNightLinks centered />
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
}
