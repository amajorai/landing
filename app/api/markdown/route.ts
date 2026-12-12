import type { NextRequest } from "next/server";
import { ALCHEMY_PITCH } from "@/lib/alchemy";
import { BACKSTAGE_PITCH } from "@/lib/backstage";
import { RYU_PITCH } from "@/lib/ryu";
import { UPDATENIGHT_PITCH } from "@/lib/updatenight";

const MARKDOWN: Record<string, string> = {
  "/": `# A Major

A Major is a software company for the agent era, based in Singapore.

## Ryu

${RYU_PITCH}

- Homepage: https://ryuhq.com

## Backstage

${BACKSTAGE_PITCH}

- Homepage: https://backstage.amajor.ai
- Source: https://github.com/amajorai/backstage

## Alchemy

${ALCHEMY_PITCH}

- Source: https://github.com/amajorai/alchemy
- App: https://alchemy.titan.tf
- Docs: https://alchemy-docs.titan.tf
- Status: https://alchemy.titan.tf/status

## Update Night

${UPDATENIGHT_PITCH}

- Homepage: https://updatenight.com
- App: https://app.updatenight.com

## Contact
- Email: contact@amajor.ai
- Website: https://amajor.ai
`,
  "/services": `# A Major — Services

We build software that scales. Our core services:

## Web Development
Custom web apps, landing pages, and full-stack SaaS platforms.

## Mobile Development
iOS and Android apps built with React Native and Expo.

## AI & Agents
MCP server development, AI agent pipelines, and LLM integrations.

## Consultancy
Technical advisory, architecture reviews, and team augmentation for Singapore enterprises.

Learn more: https://amajor.ai/services
`,
  "/blog": `# A Major — Blog

Articles and insights from the A Major team.

Visit: https://amajor.ai/blog
`,
};

const FALLBACK = `# A Major

A Major is a software company for the agent era. We build Ryu, AI agents you message from your chat apps, Backstage, the open-source Canva alternative with video built in, Alchemy, open-source game server hosting, and Update Night, the social network for builders.

Contact: contact@amajor.ai
Website: https://amajor.ai
`;

export function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path") ?? "/";
  const body = MARKDOWN[path] ?? FALLBACK;
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
