import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Toaster } from "sileo";
import { AgentationProvider } from "@/components/agentation-provider";
import { PlausibleWrapper } from "@/components/analytics/plausible-provider";
import { FloatingBookingButton } from "@/components/floating-booking-button";
import FooterSection from "@/components/footer";
import Header from "@/components/header";
import { SeasonalEffects } from "@/components/SeasonalEffects";
import SEO from "@/components/seo";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WebMCPProvider } from "@/components/webmcp-provider";
import { analyticsConfig } from "@/lib/analytics-config";
import { getNavProducts } from "@/lib/nav-products";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Code samples only (code blocks and inline code). Not preloaded, so the
// file is fetched only on pages that show code.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

// Display face for the company story pages and the brand kit.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

import { generateMetadata, siteConfig } from "@/lib/metadata";

export const metadata: Metadata = {
  ...generateMetadata({
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: siteConfig.ogImage,
  }),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "A Major",
    startupImage: [
      {
        url: "/ios/1024.png",
        media:
          "(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/ios/1024.png",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = getNavProducts();
  return (
    <PlausibleWrapper>
      <html
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
        lang="en"
        suppressHydrationWarning
      >
        <head>
          <SEO />
        </head>
        <body className="antialiased">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            disableTransitionOnChange
            enableSystem
          >
            <TooltipProvider>
              <Header products={products} />
              <FloatingBookingButton />
              <SeasonalEffects />
              {children}
              <FooterSection />
              <TailwindIndicator />
              <AgentationProvider />
              <WebMCPProvider />
              <Toaster position="bottom-right" />
            </TooltipProvider>
            {analyticsConfig.googleAnalytics.enabled && (
              <GoogleAnalytics gaId={analyticsConfig.googleAnalytics.gaId} />
            )}
          </ThemeProvider>
        </body>
      </html>
    </PlausibleWrapper>
  );
}
