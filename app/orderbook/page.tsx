import type { Metadata } from "next";
import { Suspense } from "react";
import OrderbookTerminal from "@/components/orderbook/OrderbookTerminal";
import OrderbookEditorialGuide from "@/components/orderbook/OrderbookEditorialGuide";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ToolCitationWidget from "@/components/common/ToolCitationWidget";
import AuthoritativeCitations from "@/components/common/AuthoritativeCitations";
import EducationalDisclaimerBanner from "@/components/common/EducationalDisclaimerBanner";
import AdBanner from "@/components/ads/AdBanner";
import { OrderbookPageJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Crypto Order Flow Live & L2 Depth Scanner",
  description:
    "Free crypto order flow and Level-2 order book depth scanner: real-time Cumulative Volume Delta (CVD), bid/ask walls, whale tape & slippage simulator.",
  keywords: [
    "crypto order flow",
    "crypto order flow scanner",
    "crypto order book depth",
    "bitcoin orderbook live",
    "level 2 market data crypto",
    "order book imbalance scanner",
    "cvd crypto live",
    "cumulative volume delta btc",
    "real time market depth visualizer",
    "stepped depth chart crypto",
    "whale order tape crypto",
    "crypto slippage simulator",
    "binance order book depth",
    "level 2 crypto data free"
  ],
  alternates: {
    canonical: "https://www.bitcoincrypto.tech/orderbook",
  },
  openGraph: {
    title: "Crypto Order Flow Live & L2 Depth Scanner | BitcoinCrypto.tech",
    description:
      "Analyze institutional crypto order flow, liquidity walls, bid/ask depth imbalance ratios, and block taker sweeps in real time.",
    url: "https://www.bitcoincrypto.tech/orderbook",
    siteName: "BitcoinCrypto.tech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crypto Order Flow Live & L2 Depth Scanner | BitcoinCrypto.tech",
    description:
      "Real-time Level-2 order book depth, Cumulative Volume Delta (CVD), and institutional liquidity walls.",
  },
};

export default function OrderbookPage() {
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "name": "Real-Time Level-2 Crypto Order Book Depth & Cumulative Volume Delta (CVD) Dataset",
    "description": "High-frequency Level-2 central limit order book (CLOB) depth dataset tracking bid/ask resting liquidity walls, order book imbalance (OBI), and Cumulative Volume Delta (CVD).",
    "url": "https://www.bitcoincrypto.tech/orderbook",
    "creator": {
      "@type": "Organization",
      "name": "BitcoinCrypto.tech",
      "url": "https://www.bitcoincrypto.tech",
    },
    "license": "https://creativecommons.org/licenses/by-nc/4.0/",
    "isAccessibleForFree": true,
    "variableMeasured": [
      "Bid Depth Volume",
      "Ask Depth Volume",
      "Order Book Imbalance (OBI)",
      "Cumulative Volume Delta (CVD)",
      "Execution Slippage"
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 sm:py-12 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />
      <OrderbookPageJsonLd />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Order Book Depth Terminal", href: "/orderbook" }
          ]}
        />
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Level-2 Order Book Depth &amp; Real-Time CVD Scanner
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Real-time aggregated market microstructure depth, institutional bid/ask liquidity walls, cumulative volume delta (CVD) absorption, and execution slippage modeling.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="min-h-[60vh] bg-white dark:bg-slate-900 rounded-3xl p-12 flex flex-col items-center justify-center space-y-4 border border-slate-200 dark:border-slate-800">
              <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-mono font-bold text-slate-600 dark:text-slate-400">
                Loading L2 Order Book &amp; Real-Time Depth...
              </p>
            </div>
          }
        >
          <OrderbookTerminal />
        </Suspense>

        {/* Level-2 Order Book Microstructure & CVD Quantitative Masterclass (AdSense & SEO Rich Content) */}
        <OrderbookEditorialGuide />

        {/* Educational Disclaimer Banner */}
        <EducationalDisclaimerBanner toolName="Level-2 Order Book and CVD metrics" />

        {/* Primary Data Verification & Outbound Links */}
        <AuthoritativeCitations
          title="Official Level-2 Market Depth & Order Flow Standards"
          description="High-frequency order book snapshots and sub-second taker executions are benchmarked against official direct exchange WebSocket feeds and market microstructure standards."
          pageUrl="https://www.bitcoincrypto.tech/orderbook"
          pageTitle="Real-Time Level-2 Order Book Depth & CVD Terminal"
        />

        <ToolCitationWidget
          toolName="BitcoinCrypto L2 Order Book & CVD Scanner"
          toolUrl="https://www.bitcoincrypto.tech/orderbook"
          description="Real-time Level-2 order book depth visualization, bid/ask wall imbalance detector, and CVD taker flow tracker."
        />

        {/* Google AdSense Compliant Banner Slot */}
        <AdBanner format="auto" />
      </div>
    </main>
  );
}
