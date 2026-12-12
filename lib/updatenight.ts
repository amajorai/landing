// Single source for Update Night positioning copy used across the site.
// Copy follows the live app's own title and description (app.updatenight.com).
export const UPDATENIGHT_TAGLINE = "The social network for builders";

export const UPDATENIGHT_URL = "https://app.updatenight.com";

// Update Night is live, so cards carry a link to the app instead of a status.
export const UPDATENIGHT_LINK = {
  href: UPDATENIGHT_URL,
  label: "app.updatenight.com",
} as const;

// One line for cards and the home page.
export const UPDATENIGHT_SHORT =
  "Show what you're building, see what others ship, find tools and stay up to date on AI.";

// Update Night's own landing page. Product cards open it in a new tab.
export const UPDATENIGHT_SITE_URL = "https://updatenight.com";

// Longer pitch for the product page. Every claim follows the live app's own
// pages and navigation (directory, news, projects, people, challenges).
export const UPDATENIGHT_PITCH =
  "Update Night is the social network for builders. Post what you're building, see what others ship, find AI tools, agent skills and MCP servers in one directory, keep up with the day's AI news and join the next challenge.";

export const UPDATENIGHT_DIRECTORY_URL =
  "https://app.updatenight.com/directory";

export const UPDATENIGHT_NEWS_URL = "https://app.updatenight.com/news";

export const UPDATENIGHT_BRAND_URL = "https://app.updatenight.com/brand";
