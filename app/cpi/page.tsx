import type { Metadata } from "next";
import { Suspense } from "react";
import CPIMacroAIPredictor from "@/components/macro/CPIMacroAIPredictor";
import CPIEditorialGuide from "@/components/macro/CPIEditorialGuide";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import AuthoritativeCitations from "@/components/common/AuthoritativeCitations";
import ToolCitationWidget from "@/components/common/ToolCitationWidget";
import AdBanner from "@/components/ads/AdBanner";
import { CPIMacroPageJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "US CPI Inflation Intelligence & AI Bitcoin Volatility Predictor",
  description:
    "Real-time US Bureau of Labor Statistics (BLS) CPI inflation calendar, historical crypto volatility reactions, Federal Reserve FOMC interest rate probabilities, and AI Bitcoin price scenario modeling.",
  keywords: [
    "us cpi crypto impact",
    "cpi inflation bitcoin price prediction",
    "bls inflation report crypto",
    "fomc rate cut probability bitcoin",
    "macro crypto volatility predictor",
    "fed interest rate crypto",
    "us cpi release date schedule",
    "bitcoin macro liquidity",
    "core cpi vs bitcoin price"
  ],
  alternates: {
    canonical: "https://www.bitcoincrypto.tech/cpi",
  },
  openGraph: {
    title: "US CPI Inflation Intelligence & AI Crypto Price Predictor | BitcoinCrypto.tech",
    description:
      "Predict upcoming CPI prints and examine historical crypto market reactions, Fed rate cut probabilities, and Bitcoin price scenarios.",
    url: "https://www.bitcoincrypto.tech/cpi",
    siteName: "BitcoinCrypto.tech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "US CPI Inflation Intelligence & AI Crypto Price Predictor | BitcoinCrypto.tech",
    description:
      "Live US CPI inflation calendar, Fed FOMC rate odds, and AI Bitcoin macro volatility scenarios.",
  },
};

export default function CPIPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 sm:py-12 transition-colors">
      <CPIMacroPageJsonLd />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Macro & CPI AI Predictor", href: "/cpi" }
          ]}
        />
        <Suspense
          fallback={
            <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-4">
              <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-mono font-bold text-slate-500">Loading CPI Macro AI Predictor...</p>
            </div>
          }
        >
          <CPIMacroAIPredictor />
        </Suspense>

        {/* US CPI Inflation & Federal Reserve Monetary Policy Masterclass (AdSense & SEO Rich Content) */}
        <CPIEditorialGuide />

        {/* Primary External Sources & Institutional Citation */}
        <AuthoritativeCitations
          title="Official Macroeconomic & Inflation Primary Sources"
          description="Benchmark predictive estimates against official publications from the US Bureau of Labor Statistics, Federal Reserve Economic Data (FRED), and Cleveland Fed Inflation Nowcasting models."
          pageUrl="https://www.bitcoincrypto.tech/cpi"
          pageTitle="US CPI Inflation AI Predictor & Crypto Volatility Radar"
        />

        <ToolCitationWidget
          toolName="BitcoinCrypto US CPI Macro Inflation & Crypto Volatility Forecaster"
          toolUrl="https://www.bitcoincrypto.tech/cpi"
          description="BLS inflation forecast models, Fed interest rate decision probabilities, and historical Bitcoin price volatility impact."
        />

        {/* Google AdSense Compliant Banner Slot */}
        <AdBanner format="auto" />
      </div>
    </main>
  );
}
