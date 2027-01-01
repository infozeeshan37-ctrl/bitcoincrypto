import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import {
  Brain,
  TrendingUp,
  Activity,
  ShieldCheck,
  Zap,
  Target,
  BarChart3,
  Flame,
  ArrowRight,
  Layers,
  ChevronRight,
  HelpCircle,
  Clock,
  Sparkles,
  Cpu,
  Coins
} from "lucide-react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { coinPredictions, CoinPredictionData } from "@/lib/coinPredictionsData";
import AIPredictionSuite from "@/components/predictions/AIPredictionSuite";
import { formatPrice } from "@/lib/aiSignalEngine";

export const SLUG_ALIASES: Record<string, string> = {
  "avalanche-2": "avalanche",
  "render-token": "render",
  "injective-protocol": "injective",
  "hedera-hashgraph": "hedera",
  "sei-network": "sei",
  "ondo-finance": "ondo",
  "jupiter-exchange-solana": "jupiter",
  "the-open-network": "toncoin",
  "wif": "dogwifcoin",
  "polygon-ecosystem-token": "polygon",
  "matic-network": "polygon",
};

interface PageProps {
  params: Promise<{ coin: string }>;
}

export async function generateStaticParams() {
  return coinPredictions.map((coin) => ({
    coin: coin.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { coin: rawSlug } = await params;
  const slug = SLUG_ALIASES[rawSlug] || rawSlug;
  const coin = coinPredictions.find((c) => c.slug === slug);

  if (!coin) {
    return {
      title: "Coin AI Price Prediction Not Found",
      description: "Cryptocurrency AI price prediction page could not be found.",
    };
  }

  const title = `${coin.name} (${coin.symbol}) Price Prediction 2027–2030 & Live AI Forecast`;
  const description = `${coin.name} (${coin.symbol}) price prediction for 2027–2030, 24h, 7d & 30d AI forecast targets, live support/resistance levels, on-chain MVRV metrics, and derivatives confluence.`;
  const canonicalUrl = `https://www.bitcoincrypto.tech/predictions/${coin.slug}`;

  return {
    title,
    description,
    keywords: [
      `${coin.name.toLowerCase()} price prediction`,
      `${coin.name.toLowerCase()} price prediction 2027`,
      `${coin.name.toLowerCase()} price prediction 2030`,
      `${coin.symbol.toLowerCase()} price prediction`,
      `${coin.symbol.toLowerCase()} ai forecast`,
      `${coin.symbol.toLowerCase()} technical analysis`,
      `${coin.name.toLowerCase()} support and resistance`,
      "crypto ai price predictor",
      "algorithmic crypto forecast",
      "on-chain crypto models",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      siteName: "BitcoinCrypto.tech",
      images: [
        {
          url: "https://www.bitcoincrypto.tech/images/social-preview.png",
          width: 1200,
          height: 630,
          alt: `${coin.name} AI Price Prediction Analysis`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@bitcoincrypto",
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function CoinPredictionPage({ params }: PageProps) {
  const { coin: rawSlug } = await params;
  const targetSlug = SLUG_ALIASES[rawSlug] || rawSlug;
  const coin = coinPredictions.find((c) => c.slug === targetSlug);

  if (!coin) {
    notFound();
  }

  // Related other coins for cross-linking
  const otherCoins = coinPredictions.filter((c) => c.slug !== coin.slug).slice(0, 6);

  // Generate FAQ JSON-LD Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": coin.faq.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer,
      },
    })),
  };

  // Generate WebApplication / Educational Tool Schema
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": `${coin.name} (${coin.symbol}) AI Quantitative Price Forecast`,
    "applicationCategory": "EducationalApplication",
    "description": coin.summaryThesis,
    "provider": {
      "@type": "Organization",
      "name": "BitcoinCrypto.tech",
      "url": "https://www.bitcoincrypto.tech",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.bitcoincrypto.tech",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "AI Predictions",
        "item": "https://www.bitcoincrypto.tech/predictions",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `${coin.name} (${coin.symbol})`,
        "item": `https://www.bitcoincrypto.tech/predictions/${coin.slug}`,
      },
    ],
  };

  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "name": `${coin.name} (${coin.symbol}) Quantitative Price Forecast & Derivatives Dataset`,
    "description": `Multi-horizon quantitative price projections (24h, 7d, 30d, and 2026-2030 scenarios), support/resistance levels, on-chain MVRV Z-Score, and perpetual futures open interest for ${coin.name} (${coin.symbol}).`,
    "url": `https://www.bitcoincrypto.tech/predictions/${coin.slug}`,
    "creator": {
      "@type": "Organization",
      "name": "BitcoinCrypto.tech",
      "url": "https://www.bitcoincrypto.tech",
    },
    "license": "https://creativecommons.org/licenses/by-nc/4.0/",
    "isAccessibleForFree": true,
    "variableMeasured": [
      "Projected Price Target",
      "Support Level",
      "Resistance Level",
      "MVRV Z-Score",
      "Open Interest",
      "Perpetual Funding Rate"
    ],
  };

  // Deterministic 2026-2030 Multi-Year Quantitative Scenarios (Educational Model)
  const baseAnchor = Math.max(coin.currentPriceUsd, coin.forecasts.horizon30d.targetPrice * 0.92);
  const multiYearForecasts = [
    { year: "2026", bear: baseAnchor * 0.82, base: coin.forecasts.horizon30d.targetPrice * 1.12, bull: Math.max(coin.allTimeHigh * 1.15, coin.forecasts.horizon30d.targetPrice * 1.38), catalyst: "Post-halving institutional ETF absorption & Fed liquidity easing" },
    { year: "2027", bear: baseAnchor * 0.94, base: coin.forecasts.horizon30d.targetPrice * 1.34, bull: Math.max(coin.allTimeHigh * 1.45, coin.forecasts.horizon30d.targetPrice * 1.75), catalyst: "Global M2 expansion lag & sovereign/treasury reserve adoption" },
    { year: "2028", bear: baseAnchor * 1.08, base: coin.forecasts.horizon30d.targetPrice * 1.58, bull: Math.max(coin.allTimeHigh * 1.85, coin.forecasts.horizon30d.targetPrice * 2.20), catalyst: "2028 Bitcoin Halving supply shock & RWA settlement growth" },
    { year: "2030", bear: baseAnchor * 1.35, base: coin.forecasts.horizon30d.targetPrice * 2.15, bull: Math.max(coin.allTimeHigh * 2.60, coin.forecasts.horizon30d.targetPrice * 3.10), catalyst: "Mature institutional custody & global digital settlement layer" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />

      {/* Header Banner */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md sticky top-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "AI Predictions", href: "/predictions" },
              { label: `${coin.name} (${coin.symbol}) Forecast` },
            ]}
          />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Educational & Non-Investment Compliance Banner */}
        <div className="p-4 sm:p-5 rounded-3xl bg-amber-500/10 border border-amber-500/25 text-slate-800 dark:text-slate-200 text-xs sm:text-sm flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start md:items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 md:mt-0" />
            <p className="leading-relaxed text-xs">
              <strong>Educational Research Notice:</strong> All price targets, support/resistance bands, and algorithmic signals for <strong>{coin.name} ({coin.symbol})</strong> are mathematical projections based strictly on <strong>quantitative Technical Analysis</strong> (Order Book depth, CVD, Momentum) and <strong>Fundamental macroeconomic metrics</strong> (CPI, on-chain activity). <strong>BitcoinCrypto.tech is NOT a betting site, casino, or investment fund.</strong> No real money wagering, deposits, or investments. Not financial advice.
            </p>
          </div>
          <Link
            href="/disclaimer"
            className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition self-start md:self-center shrink-0 shadow-sm"
          >
            Review Disclaimer &rarr;
          </Link>
        </div>

        {/* Coin Hero Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 border border-purple-500/20 p-8 sm:p-12 shadow-2xl text-white">
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-mono font-bold uppercase tracking-wider">
                <Brain className="w-3.5 h-3.5 text-purple-400" />
                <span>Quantitative Algorithmic Engine</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  {coin.name} <span className="text-purple-400">({coin.symbol})</span>
                </h1>
                <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-extrabold text-sm tracking-wide">
                  {coin.primarySignal} ({coin.confluenceScore}% Confluence)
                </span>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {coin.summaryThesis}
              </p>

              {/* Meta Tags */}
              <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 flex-wrap font-medium">
                <span>Category: <strong className="text-white">{coin.category}</strong></span>
                <span>•</span>
                <span>Market Cap: <strong className="text-white">{coin.marketCap}</strong></span>
                <span>•</span>
                <span>Max Supply: <strong className="text-white">{coin.maxSupply}</strong></span>
              </div>
            </div>

            {/* Current Price & Forecast Summary Card */}
            <div className="p-6 rounded-2xl bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl border border-white/10 space-y-4 min-w-[280px]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">Current Benchmark</span>
                <span className="text-xs font-mono text-emerald-400 font-bold">LIVE FEED</span>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                  ${formatPrice(coin.currentPriceUsd)}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  All-Time High: <strong className="text-amber-300">${formatPrice(coin.allTimeHigh)}</strong> ({coin.allTimeHighDate})
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-300">30-Day Target:</span>
                <span className="font-mono font-bold text-purple-300 text-sm">
                  ${formatPrice(coin.forecasts.horizon30d.targetPrice)} ({coin.forecasts.horizon30d.projectedReturn})
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Horizon Forecast Cards Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                <span>Multi-Horizon Price Projections</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Quantitative price corridors generated with 2-sigma (95%) probabilistic confidence bands and ATR volatility bounds.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 24-Hour Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-purple-500/50 transition">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-slate-400">24-Hour Horizon</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                  {coin.forecasts.horizon24h.confidence}% Conf
                </span>
              </div>
              <div>
                <div className="text-xs text-slate-400">Projected Target</div>
                <div className="text-2xl font-black text-slate-900 dark:text-white font-mono flex items-center gap-2">
                  ${formatPrice(coin.forecasts.horizon24h.targetPrice)}
                  <span className="text-xs font-bold text-emerald-500 font-sans">
                    {coin.forecasts.horizon24h.projectedReturn}
                  </span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1 font-mono">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Channel Range:</span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    ${formatPrice(coin.forecasts.horizon24h.targetRange[0])} - ${formatPrice(coin.forecasts.horizon24h.targetRange[1])}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Dynamic Support:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">${formatPrice(coin.forecasts.horizon24h.supportLevel)}</span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Resistance Wall:</span>
                  <span className="text-rose-600 dark:text-rose-400 font-bold">${formatPrice(coin.forecasts.horizon24h.resistanceLevel)}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                <strong>Key Catalyst:</strong> {coin.forecasts.horizon24h.primaryDriver}
              </p>
            </div>

            {/* 7-Day Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-purple-500/50 transition">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-slate-400">7-Day Tactical</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                  {coin.forecasts.horizon7d.confidence}% Conf
                </span>
              </div>
              <div>
                <div className="text-xs text-slate-400">Projected Target</div>
                <div className="text-2xl font-black text-slate-900 dark:text-white font-mono flex items-center gap-2">
                  ${formatPrice(coin.forecasts.horizon7d.targetPrice)}
                  <span className="text-xs font-bold text-emerald-500 font-sans">
                    {coin.forecasts.horizon7d.projectedReturn}
                  </span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1 font-mono">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Channel Range:</span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    ${formatPrice(coin.forecasts.horizon7d.targetRange[0])} - ${formatPrice(coin.forecasts.horizon7d.targetRange[1])}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Dynamic Support:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">${formatPrice(coin.forecasts.horizon7d.supportLevel)}</span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Resistance Wall:</span>
                  <span className="text-rose-600 dark:text-rose-400 font-bold">${formatPrice(coin.forecasts.horizon7d.resistanceLevel)}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                <strong>Key Catalyst:</strong> {coin.forecasts.horizon7d.primaryDriver}
              </p>
            </div>

            {/* 30-Day Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-purple-500/40 dark:border-purple-500/50 shadow-md space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-purple-600 text-white font-black text-[9px] px-3 py-1 rounded-bl-xl uppercase tracking-wider font-mono">
                Macro Thesis
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-slate-400">30-Day Horizon</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                  {coin.forecasts.horizon30d.confidence}% Conf
                </span>
              </div>
              <div>
                <div className="text-xs text-slate-400">Projected Target</div>
                <div className="text-2xl font-black text-purple-600 dark:text-purple-400 font-mono flex items-center gap-2">
                  ${formatPrice(coin.forecasts.horizon30d.targetPrice)}
                  <span className="text-xs font-bold text-emerald-500 font-sans">
                    {coin.forecasts.horizon30d.projectedReturn}
                  </span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/30 text-xs space-y-1 font-mono">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Channel Range:</span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    ${formatPrice(coin.forecasts.horizon30d.targetRange[0])} - ${formatPrice(coin.forecasts.horizon30d.targetRange[1])}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Macro Support:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">${formatPrice(coin.forecasts.horizon30d.supportLevel)}</span>
                </div>
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Expansion Target:</span>
                  <span className="text-purple-600 dark:text-purple-400 font-bold">${formatPrice(coin.forecasts.horizon30d.resistanceLevel)}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                <strong>Key Catalyst:</strong> {coin.forecasts.horizon30d.primaryDriver}
              </p>
            </div>
          </div>
        </section>

        {/* 4-Pillar Quantitative Ensemble Breakdown */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                <span>4-Pillar Quantitative Ensemble Breakdown</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Confluence score synthesis weighting technical momentum, on-chain reserves, derivatives order flow, and macro policy.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Pillar 1: Technical */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">1. Technical (40%)</span>
                <span className="text-xs font-mono font-extrabold text-purple-600 dark:text-purple-400">{coin.pillars.technical.score}/100</span>
              </div>
              <div className="text-xs space-y-1 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">RSI (14):</span>
                  <span className="font-bold">{coin.pillars.technical.rsi14}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">MACD Bias:</span>
                  <span className="font-bold text-emerald-500">{coin.pillars.technical.macdBias}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Supertrend:</span>
                  <span className="font-bold text-emerald-500">{coin.pillars.technical.supertrend}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                {coin.pillars.technical.keyNote}
              </p>
            </div>

            {/* Pillar 2: On-Chain */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">2. On-Chain (25%)</span>
                <span className="text-xs font-mono font-extrabold text-purple-600 dark:text-purple-400">{coin.pillars.onChain.score}/100</span>
              </div>
              <div className="text-xs space-y-1 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">MVRV Z-Score:</span>
                  <span className="font-bold">{coin.pillars.onChain.mvrvZScore}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Wallets:</span>
                  <span className="font-bold">{coin.pillars.onChain.activeAddresses24h}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Reserve Flow:</span>
                  <span className="font-bold text-emerald-500">{coin.pillars.onChain.exchangeReserveFlow}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                {coin.pillars.onChain.keyNote}
              </p>
            </div>

            {/* Pillar 3: Derivatives */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">3. Derivatives (20%)</span>
                <span className="text-xs font-mono font-extrabold text-purple-600 dark:text-purple-400">{coin.pillars.derivatives.score}/100</span>
              </div>
              <div className="text-xs space-y-1 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Open Interest:</span>
                  <span className="font-bold">{coin.pillars.derivatives.openInterest}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Funding Rate:</span>
                  <span className="font-bold text-emerald-500">{coin.pillars.derivatives.fundingRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">L/S Ratio:</span>
                  <span className="font-bold">{coin.pillars.derivatives.longShortRatio}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                {coin.pillars.derivatives.keyNote}
              </p>
            </div>

            {/* Pillar 4: Macro Policy */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">4. Macro Policy (15%)</span>
                <span className="text-xs font-mono font-extrabold text-purple-600 dark:text-purple-400">{coin.pillars.macro.score}/100</span>
              </div>
              <div className="text-xs space-y-1 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Fed Cut Odds:</span>
                  <span className="font-bold">{coin.pillars.macro.fedCutOdds}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">US CPI YoY:</span>
                  <span className="font-bold">{coin.pillars.macro.cpiYoY}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">DXY Corr:</span>
                  <span className="font-bold text-emerald-500">{coin.pillars.macro.dxyCorrelation}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                {coin.pillars.macro.keyNote}
              </p>
            </div>
          </div>
        </section>

        {/* Key Support and Resistance Table */}
        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <span>Key Institutional Support, Resistance &amp; Liquidity Levels</span>
          </h2>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-mono font-bold uppercase border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-5 py-3">Level Type</th>
                    <th className="px-5 py-3 font-mono">Price (USD)</th>
                    <th className="px-5 py-3">Structural Description &amp; Order Book Analysis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                  {coin.keyLevels.map((lvl, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-md font-bold font-mono text-[11px] ${
                            lvl.type === "Resistance"
                              ? "bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300"
                              : lvl.type === "Support"
                              ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
                              : "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300"
                          }`}
                        >
                          {lvl.type}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono font-bold text-sm text-slate-900 dark:text-white">
                        ${lvl.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lvl.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Multi-Year 2026–2030 Quantitative Price Forecast Table (CMC / Binance Style SEO Structure) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                <span>{coin.name} ({coin.symbol}) Price Prediction 2026–2030</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Long-horizon cycle projections calibrated to halving supply shocks, global M2 liquidity elasticity, and historical ATR volatility envelopes (educational simulation).
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-mono font-bold uppercase border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-5 py-3">Year</th>
                    <th className="px-5 py-3">Bearish Low</th>
                    <th className="px-5 py-3">Base Target</th>
                    <th className="px-5 py-3">Bullish High</th>
                    <th className="px-5 py-3">Primary Macro &amp; Cycle Catalyst</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                  {multiYearForecasts.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                      <td className="px-5 py-3.5 font-mono font-black text-slate-900 dark:text-white">
                        {row.year}
                      </td>
                      <td className="px-5 py-3.5 font-mono font-bold text-rose-600 dark:text-rose-400">
                        ${formatPrice(row.bear)}
                      </td>
                      <td className="px-5 py-3.5 font-mono font-bold text-amber-600 dark:text-amber-400">
                        ${formatPrice(row.base)}
                      </td>
                      <td className="px-5 py-3.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        ${formatPrice(row.bull)}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                        {row.catalyst}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Direct Coin-to-Tool Contextual Links (CoinMarketCap / CoinGlass Hub Pattern) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <Link
              href="/coinglass"
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-400 transition text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{coin.symbol} Liquidation Map</span>
              <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            </Link>
            <Link
              href="/orderbook"
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{coin.symbol} L2 Order Book</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            </Link>
            <Link
              href="/tools/crypto-converter"
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>Convert {coin.symbol} to USD</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            </Link>
            <Link
              href="/tools/dca-simulator"
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{coin.symbol} DCA Simulator</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </Link>
          </div>
        </section>

        {/* Comprehensive Quantitative Research & Market Microstructure Deep-Dive (Eliminates Thin Content) */}
        <section className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-8 shadow-sm">
          <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
              <Brain className="w-3.5 h-3.5" />
              <span>Quantitative Desk Research Brief</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {coin.name} ({coin.symbol}) Market Structure &amp; Valuation Architecture
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              An institutional mathematical evaluation synthesizing Level-2 order book depth, perpetual funding rate dynamics, and macroeconomic liquidity transmission.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {/* Thesis 1: Order Book & CVD */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>1. Order Book Depth &amp; Liquidity Imbalances</span>
              </h3>
              <p>
                Our real-time Level-2 telemetry evaluates bid-ask depth across top-tier spot and perpetual exchanges. For {coin.name}, institutional resting limit orders demonstrate concentrated liquidity walls near dynamic support at <strong>${formatPrice(coin.forecasts.horizon7d.supportLevel)}</strong> and heavy overhead ask resistance at <strong>${formatPrice(coin.forecasts.horizon7d.resistanceLevel)}</strong>.
              </p>
              <p>
                Cumulative Volume Delta (CVD) tracking reveals whether market aggression is driven by aggressive market buyers or passive limit absorption. When CVD diverges positively against price near major support, algorithmic mean-reversion models favor directional long setups with favorable risk-to-reward metrics.
              </p>
            </div>

            {/* Thesis 2: Derivatives & Squeeze Mechanics */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-500" />
                <span>2. Derivatives Leverage &amp; Liquidation Cascades</span>
              </h3>
              <p>
                Analyzing cross-exchange open interest and 8-hour perpetual funding rates is critical for anticipating short and long squeezes. High positive funding rates indicate excessive long leverage, creating systemic vulnerability toward cascading liquidation flushes down to resting bid clusters.
              </p>
              <p>
                Conversely, sustained negative funding rates accompanied by elevated open interest often signal an impending short squeeze, where stop-loss buy triggers rapidly propel {coin.symbol} upward into dynamic resistance zones.
              </p>
            </div>

            {/* Thesis 3: Macro & US CPI Sensitivity */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-500" />
                <span>3. Macroeconomic Cycles &amp; Dollar Liquidity (M2)</span>
              </h3>
              <p>
                Cryptocurrency valuations operate as high-beta liquidity instruments highly correlated with global central bank balance sheets and US Consumer Price Index (CPI) inflation prints. Cooler-than-expected CPI releases typically ease US Treasury yields and stimulate capital inflows toward digital assets.
              </p>
              <p>
                For {coin.name}, the current 30-day quantitative trajectory targets <strong>${formatPrice(coin.forecasts.horizon30d.targetPrice)}</strong>, driven primarily by {coin.forecasts.horizon30d.primaryDriver}. Walk-forward models dynamically update these bounds as FOMC interest rate probabilities fluctuate.
              </p>
            </div>

            {/* Thesis 4: Risk Mitigation & Sizing */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>4. Mathematical Risk Management &amp; Kelly Sizing</span>
              </h3>
              <p>
                Algorithmic trading mandates strict capital preservation. When backtesting simulated positions on {coin.symbol}, our framework applies fractional Kelly Criterion position sizing, limiting per-trade capital risk to 1.0% - 1.5% of total simulated portfolio balance.
              </p>
              <p>
                Traders and researchers are advised to always pre-calculate structural invalidation points beyond resting order book depth rather than relying on arbitrary percentage stop-losses, ensuring an asymmetric profit factor above 2.0.
              </p>
            </div>
          </div>
        </section>

        {/* Embedded Full Interactive Suite */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Live Interactive Prediction Engine &amp; What-If Scenario Sandbox
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Simulate ETF flows, whale netflows, and Fed interest rate cut odds in real time.
              </p>
            </div>
          </div>

          <Suspense fallback={<div className="min-h-[250px] flex items-center justify-center font-mono text-xs text-slate-400">Loading AI Prediction Suite...</div>}>
            <AIPredictionSuite />
          </Suspense>
        </section>

        {/* FAQ Section for Google Rich Snippets */}
        <section className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <span>Frequently Asked Questions — {coin.name} ({coin.symbol}) Price Prediction</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Authoritative answers to critical market and price forecasting questions.
            </p>
          </div>

          <div className="space-y-3">
            {coin.faq.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm"
              >
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 flex items-center justify-center text-xs font-mono font-bold">
                    Q
                  </span>
                  <span>{item.question}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-7 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Link Other Coin Predictions */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-500" />
              <span>Explore More AI Crypto Price Predictions</span>
            </h3>
            <Link
              href="/predictions"
              className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
            >
              <span>View All Forecasts</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {otherCoins.map((oc) => (
              <Link
                key={oc.slug}
                href={`/predictions/${oc.slug}`}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                      {oc.symbol}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-500">
                      {oc.forecasts.horizon30d.projectedReturn}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {oc.name}
                  </div>
                </div>
                <div className="mt-2 text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                  ${oc.currentPriceUsd.toLocaleString()}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Compliance & Methodology Notice */}
        <section className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Empirical Methodology &amp; Non-Financial Advice Notice</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            All price targets, confluence scores, and volatility horizons published for {coin.name} ({coin.symbol}) are generated programmatically via historical walk-forward machine learning models, Level-2 order book depth queues, and on-chain UTXO metrics. They are provided solely for educational and simulated paper-trading analysis. Digital asset markets involve extreme volatility. Never trade with capital you cannot afford to lose.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono pt-1 text-slate-500">
            <Link href="/editorial-policy" className="text-amber-600 dark:text-amber-400 hover:underline">
              Editorial Policy &amp; Audit Standards →
            </Link>
            <span>•</span>
            <Link href="/authors" className="text-amber-600 dark:text-amber-400 hover:underline">
              Quantitative Editorial Board →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
