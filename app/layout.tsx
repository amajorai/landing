import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "sileo";
import { PlausibleWrapper } from "@/components/analytics/plausible-provider";
import { BookingDrawer } from "@/components/booking-drawer";
import { ErrorCapture } from "@/components/error-capture";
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

// Allo by Josh Puckett (SIL Open Font License 1.1, app/fonts/OFL.txt), self-hosted.
// The variable font pinned to the Round style (ROND 100), weights 400 to 700,
// optical size kept. This is the Latin file, preloaded; the rest of the
// character set is the "Allo Ext" face in globals.css, fetched only when a
// page uses one of its characters. Interface, headings and body text.
const allo = localFont({
  src: "./fonts/AlloRound-Latin.woff2",
  variable: "--font-allo",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: "Arial",
});

// Code samples only (code blocks and inline code). Not preloaded, so the
// file is fetched only on pages that show code.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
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
        className={`${allo.variable} ${geistMono.variable}`}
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
              <BookingDrawer />
              <SeasonalEffects />
              {children}
              <FooterSection />
              <TailwindIndicator />
              <WebMCPProvider />
              {/* Reports uncaught errors, so an error id finds the log line */}
              <ErrorCapture />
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
