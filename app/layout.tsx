import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import CoinGlassSubNav from "@/components/layout/CoinGlassSubNav";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import CommandPalette from "@/components/common/CommandPalette";
import ChatWidget from "@/components/chat/ChatWidget";
import CookieConsentBanner from "@/components/common/CookieConsentBanner";
import { WebSiteJsonLd, OrganizationJsonLd, SoftwareAppJsonLd } from "@/components/seo/JsonLd";
import BitcoinPageTransition from "@/components/transitions/BitcoinPageTransition";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F19" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "BitcoinCrypto.tech | #1 CoinGlass Liquidation Heatmap, AI Predictions & Crypto Derivatives Suite",
    template: "%s | BitcoinCrypto.tech",
  },
  description: "Top-ranked cryptocurrency market intelligence suite featuring free real-time CoinGlass liquidation heatmaps, Binance 5-minute AI price predictions, whale order radar, perpetual futures open interest, L2 order book depth, and DCA simulators.",
  keywords: [
    "bitcoincrypto.tech",
    "bitcoincrypto",
    "bitcoincrypto tech",
    "bitcoin crypto",
    "bitcoin crypto ai",
    "coinglass liquidation heatmap",
    "coinglass",
    "coinglass crypto",
    "coinglass bitcoin",
    "free coinglass alternative",
    "coinglass liquidation map",
    "coinglass btc heatmap",
    "crypto liquidation heatmap",
    "bitcoin liquidation levels",
    "short squeeze heatmap",
    "bybit liquidation heatmap",
    "binance liquidation heatmap",
    "crypto open interest tracker",
    "perpetual futures liquidations",
    "ai crypto prediction",
    "best ai crypto prediction tool",
    "binance 5 minute price prediction",
    "ai crypto trading bot",
    "crypto price prediction 2026",
    "crypto liquidation tracker",
    "binance open interest coinglass",
    "crypto funding rates live",
    "binance funding rate btc",
    "crypto basis arbitrage",
    "long short ratio coinglass",
    "crypto order book depth",
    "bitcoin order book live",
    "cvd crypto scanner",
    "cumulative volume delta btc",
    "crypto whale tracker live",
    "whale orders crypto",
    "level 2 market data crypto",
    "crypto dca calculator",
    "bitcoin dollar cost averaging",
    "crypto fear and greed index live",
    "deepquant neural bot",
    "real time crypto market intelligence",
    "free crypto educational signals btc eth sol",
    "crypto market scanner live"
  ],
  authors: [{ name: "BitcoinCrypto Quantitative Research Desk" }],
  creator: "BitcoinCrypto.tech",
  publisher: "BitcoinCrypto.tech",
  metadataBase: new URL("https://www.bitcoincrypto.tech"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "BitcoinCrypto.tech | Educational AI Crypto Prediction & Market Intelligence Suite",
    description: "Educational digital asset terminal with Binance 5-minute price predictions, DeepQuant AI models, Coinglass liquidation heatmaps, and order book depth.",
    url: "https://www.bitcoincrypto.tech",
    siteName: "BitcoinCrypto.tech",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BitcoinCrypto.tech — Live CoinGlass Liquidation Heatmap, AI Crypto Predictions & Order Flow Terminal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BitcoinCrypto.tech | Educational AI Crypto Market Intelligence & Prediction Tools",
    description: "Binance 5-minute next-candle price models, DeepQuant neural AI, Coinglass liquidation heatmaps, and L2 order book depth.",
    creator: "@bitcoincrypto",
    images: ["/og-image.png"],
  },
  verification: {
    google: "udO3ekn-GvP9ijsju7oeWcay_BGJN-TzI9V7Gt3IvtE",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={plusJakarta.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="BitcoinCrypto.tech RSS Feed"
          href="/feed.xml"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Text Summary"
          href="/llms.txt"
        />
        {/* Official Google AdSense Account Verification & Auto-Ads */}
        <meta name="google-adsense-account" content="ca-pub-5486114901283025" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5486114901283025"
          crossOrigin="anonymous"
        />

        {/* Zero-Flash Theme Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem("btc_theme_mode")||"dark";var a=localStorage.getItem("btc_theme_accent")||"amber";var d=m==="dark"||(m==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark")}else{document.documentElement.classList.remove("dark")}document.documentElement.setAttribute("data-theme",d?"dark":"light");document.documentElement.setAttribute("data-accent",a)}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased transition-colors duration-150 selection:bg-amber-500/30 selection:text-amber-300">
        <WebSiteJsonLd />
        <OrganizationJsonLd />
        <SoftwareAppJsonLd />
        <ThemeProvider>
          <BitcoinPageTransition />
          <Navbar />
          <CoinGlassSubNav />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <ChatWidget />
          <CommandPalette />
          <CookieConsentBanner />
        </ThemeProvider>
      </body>
    </html>
  );
}
