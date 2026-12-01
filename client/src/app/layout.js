import { Bricolage_Grotesque, Figtree, Manjari, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import PwaInstall from "./components/PwaInstall";
import { SITE_URL, DEFAULT_OG_IMAGE } from "../lib/site";

// Design system fonts: Bricolage Grotesque (headings), Figtree (body),
// Manjari (Malayalam), JetBrains Mono (labels). Exposed as CSS variables
// that globals.css maps to .display / .ml / .mono and Tailwind's font-*.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const manjari = Manjari({ variable: "--font-manjari", subsets: ["latin", "malayalam"], weight: ["400", "700"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["500"], display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Always "PGCON Kerala", never bare "PGCON": the bare name is shared with
    // PostgreSQL's PGCon conference, so the brand is anchored to its context.
    default: "PGCON – Verified PG & Hostel Marketplace in Kerala",
    template: "%s | PGCON Kerala",
  },
  description: "PGCON is Kerala's marketplace for verified PGs, hostels and co-living, with transparent rent, live bed availability and online booking.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "PGCON",
    title: "PGCON – Verified PG & Hostel Marketplace in Kerala",
    description: "Compare verified PGs and hostels across Kerala: rent, amenities and live bed availability in one place.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "PGCON – Verified PG & Hostel Marketplace in Kerala",
    description: "Compare verified PGs and hostels across Kerala: rent, amenities and live bed availability in one place.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  category: "real-estate",
  // Search Console / Bing ownership tags — set the codes in Vercel env vars
  // (only needed if you verify with an HTML tag instead of a DNS record).
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "PGCON",
  },
  // favicon.ico is picked up from src/app automatically (Next adds its own
  // cache-busting hash). "?v=pgcon" busts cached copies of the old blue "PG"
  // PNG icons. Regenerate all of them from public/brand/pgcon-mark-1024.png.
  icons: {
    icon: [
      { url: "/icon-192x192.png?v=pgcon", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png?v=pgcon", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=pgcon", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3EE",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${bricolage.variable} ${figtree.variable} ${manjari.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-[var(--pg-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
        <PwaInstall />
      </body>
      {/* Google Analytics 4. Loads only when NEXT_PUBLIC_GA_ID (G-XXXXXXXXXX)
          is set, so local dev stays untracked unless you opt in. */}
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
