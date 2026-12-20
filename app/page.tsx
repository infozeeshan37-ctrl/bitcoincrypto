import type { Metadata } from "next";
import HomeTradingSuiteHero from "@/components/home/HomeTradingSuiteHero";
import LiveEcosystemOverview from "@/components/home/LiveEcosystemOverview";
import TrustSecurity from "@/components/home/TrustSecurity";
import NewsletterCTA from "@/components/home/NewsletterCTA";
import HomeEditorialGuide from "@/components/home/HomeEditorialGuide";
import { HomePageJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import {
  Activity,
  Brain,
  Fish,
  Coins,
  Flame,
  Layers,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  ArrowRight
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "BitcoinCrypto.tech — Free Crypto Liquidation Heatmap, Order Book & AI Tools",
  },
  description:
    "Free real-time crypto liquidation heatmap, Level-2 order book CVD scanner, whale order radar, US CPI tracker, and DCA simulator for traders and researchers.",
  keywords: [
    "bitcoincrypto.tech",
    "cryptocurrency research terminal",
    "crypto educational platform",
    "coinglass liquidation heatmap",
    "crypto market microstructure",
    "level 2 order book depth",
    "cumulative volume delta cvd",
    "bitcoin macro liquidity",
    "us cpi crypto correlation",
    "crypto paper trading simulator",
    "quantitative technical analysis",
    "crypto risk management"
  ],
  alternates: {
    canonical: "https://www.bitcoincrypto.tech",
  },
  openGraph: {
    title: "BitcoinCrypto.tech | Educational Cryptocurrency Research & Quantitative Intelligence",
    description:
      "Open-access educational cryptocurrency research terminal and market intelligence suite featuring Level-2 order book depth, CoinGlass liquidation heatmaps, and simulated paper trading.",
    url: "https://www.bitcoincrypto.tech",
    siteName: "BitcoinCrypto.tech",
    images: [
      {
        url: "https://www.bitcoincrypto.tech/og-image.png",
        width: 1200,
        height: 630,
        alt: "BitcoinCrypto.tech Educational Cryptocurrency Research & Market Intelligence Suite",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BitcoinCrypto.tech | Educational Cryptocurrency Research & Quantitative Suite",
    description:
      "Educational cryptocurrency research terminal: Level-2 order book depth, CoinGlass liquidation heatmaps, and simulated paper-trading models.",
    creator: "@bitcoincrypto",
    images: ["https://www.bitcoincrypto.tech/og-image.png"],
  },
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
};

const HOME_FAQS = [
  {
    q: "What is BitcoinCrypto.tech and is it free to use?",
    a: "BitcoinCrypto.tech is a free, open-access educational cryptocurrency market intelligence platform. It provides real-time CoinGlass-style liquidation heatmaps, Level-2 order book depth, institutional whale order tracking, US CPI macroeconomic modeling, 100 masterclass lessons, and simulated paper-trading calculators without paywalls or subscriptions."
  },
  {
    q: "How does the CoinGlass Liquidation Heatmap work?",
    a: "The liquidation heatmap models price levels where leveraged perpetual futures positions (Longs and Shorts) across major derivatives exchanges like Binance, Bybit, and OKX are likely to face forced margin liquidation. Clusters of high resting leverage act as liquidity magnets during high-volatility sweeps."
  },
  {
    q: "Are the AI crypto price predictions financial advice or a betting platform?",
    a: "No. BitcoinCrypto.tech is strictly an educational research and quantitative analytics publisher. We do not provide financial advice, investment solicitations, brokerage custody, or real-money betting/gambling. All trading bot simulations and price models use virtual paper data for educational study only."
  },
  {
    q: "Where can I learn quantitative technical and fundamental crypto analysis?",
    a: "You can explore our free Crypto Learn Masterclass (/learn), which features 10 structured chapters and 100 original research articles covering Bitcoin consensus, MVRV Z-Score on-chain valuation, Cumulative Volume Delta (CVD), order book microstructure, and Kelly Criterion risk management."
  }
];

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. Official Homepage Schema Graph & FAQ Rich Snippets */}
      <HomePageJsonLd />
      <FAQJsonLd faqs={HOME_FAQS} />

      {/* 2. Cryptocurrency Trading Suite & Signals Engine Hero */}
      <HomeTradingSuiteHero />

      {/* 3. Real-Time Crypto Ecosystem & Derivatives Intelligence */}
      <LiveEcosystemOverview />

      {/* 4. Semantic SEO Architecture & Platform Directory (Server-Rendered for Search Crawlers) */}
      <section className="bg-slate-900/40 dark:bg-slate-950/80 border-t border-slate-200/60 dark:border-slate-800/80 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-300/60 dark:border-amber-700/60">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Official Platform Hub • BitcoinCrypto.tech</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Educational Cryptocurrency Market Intelligence &amp; AI Quantitative Suite
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong>BitcoinCrypto.tech</strong> is an open-access educational cryptocurrency research terminal providing real-time market telemetry, quantitative Technical Analysis models, Fundamental macroeconomic indicators (US CPI), L2 order book depth, Coinglass liquidation heatmaps, and simulated paper trading. <strong>Strictly educational, zero betting or gambling, and non-financial advice.</strong>
            </p>
          </div>

          {/* Core Terminals Directory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
              {/* Terminal 1: AI Trading Signals */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-400/50 transition">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 flex items-center justify-center mb-4">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Real-Time AI Trading Signals
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Tri-pillar quantitative engine evaluating Technical Momentum, Order Book CVD Imbalance, and Macro News sentiment to generate single-direction, high-confidence Long/Short trade signals with dynamic Entry, Take Profit (TP1/TP2/TP3), and Stop Loss.
              </p>
              <Link href="/tools/trading-bot" className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1">
                Launch AI Signals Bot <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Terminal 2: AI Price Predictions */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-purple-400/50 transition">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 flex items-center justify-center mb-4">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                5-Minute &amp; Multi-Horizon AI Predictions
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Quantitative machine learning forecasting Binance 5-minute next-candle closing epochs along with 24h, 7-day, and 30-day directional targets for Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and 35+ top altcoins.
              </p>
              <Link href="/predictions" className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1">
                Explore AI Predictions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Terminal 3: Whale Orders Terminal */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-400/50 transition">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 flex items-center justify-center mb-4">
                <Fish className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Institutional Whale Orders &amp; Heatmaps
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Live candlestick terminal tracking institutional limit buy/sell walls, block transactions over $500k, spoofing alerts, resting bid/ask depth bands, and real-time execution slippage simulations.
              </p>
              <Link href="/whale-orders" className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
                View Whale Orders Radar <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Terminal 4: CoinGlass Liquidation Heatmap */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-rose-400/50 transition">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 flex items-center justify-center mb-4">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                CoinGlass Liquidation Heatmap &amp; Squeeze Radar
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Multi-exchange 2D spectrogram liquidation heatmap, resting leverage pools, 24h hourly wipeout cascades, and top 10 short squeeze hazard screener across Binance, Bybit, and OKX.
              </p>
              <Link href="/coinglass" className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1">
                Open Liquidation Heatmap <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Terminal 5: L2 Order Book Depth */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-400/50 transition">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Level-2 Central Limit Order Book Depth
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                High-frequency aggregated CLOB visualizer rendering live bid/ask resting inventory, cumulative volume delta (CVD) absorption, and market microstructure imbalance metrics.
              </p>
              <Link href="/orderbook" className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1">
                Open L2 Order Book <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Terminal 6: Perpetual Funding Rate Screener */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-cyan-400/50 transition">
              <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Perpetual Funding Rate Screener &amp; Basis Arbitrage
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Cross-exchange 8-hour funding rates comparison, annualized percentage yield (APY) calculators, and delta-neutral cash-and-carry basis arbitrage opportunities across Binance, Bybit, and Deribit.
              </p>
              <Link href="/tools/funding-rate-screener" className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1">
                Launch Funding Screener <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

          {/* Featured Research Guides (Direct Internal Links to High-Intent Long-Form Guides) */}
          <div className="pt-8 border-t border-slate-200/70 dark:border-slate-800/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  Featured Quantitative Research &amp; Trading Guides
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  In-depth institutional guides on liquidation cascades, order flow CVD, US CPI macro impact, and risk management.
                </p>
              </div>
              <Link href="/blog" className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 flex-shrink-0">
                Read All 22 Research Guides <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link href="/blog/how-bitcoin-liquidation-cascades-work-coinglass-guide" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-400/60 transition group">
                <span className="text-[10px] font-mono font-bold uppercase text-rose-600 dark:text-rose-400">Derivatives Guide</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-500 transition">
                  How Bitcoin Liquidation Cascades Actually Work (CoinGlass Guide)
                </h3>
              </Link>
              <Link href="/blog/understanding-cumulative-volume-delta-cvd-for-beginners" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400/60 transition group">
                <span className="text-[10px] font-mono font-bold uppercase text-amber-600 dark:text-amber-400">Order Flow</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-500 transition">
                  Understanding Cumulative Volume Delta (CVD) for Beginners
                </h3>
              </Link>
              <Link href="/blog/how-us-cpi-data-affects-bitcoin-price-complete-guide" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 transition group">
                <span className="text-[10px] font-mono font-bold uppercase text-cyan-600 dark:text-cyan-400">Macro Playbook</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-500 transition">
                  How US CPI Data Affects Bitcoin Price: Complete Macro Playbook
                </h3>
              </Link>
              <Link href="/blog/crypto-funding-rates-masterclass-basis-arbitrage-market-tops" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-purple-400/60 transition group">
                <span className="text-[10px] font-mono font-bold uppercase text-purple-600 dark:text-purple-400">Perpetual Futures</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-500 transition">
                  Crypto Funding Rates Masterclass &amp; Basis Arbitrage
                </h3>
              </Link>
              <Link href="/blog/bitcoin-dca-strategy-math-dynamic-value-averaging-halving-cycles" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400/60 transition group">
                <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">Portfolio Math</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-500 transition">
                  Bitcoin Dollar-Cost Averaging (DCA) Math Across Halving Cycles
                </h3>
              </Link>
              <Link href="/blog/risk-management-and-position-sizing-in-crypto-kelly-criterion" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400/60 transition group">
                <span className="text-[10px] font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">Risk Management</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 group-hover:text-amber-500 transition">
                  Position Sizing in Crypto: The Kelly Criterion &amp; Capital Preservation
                </h3>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5. In-Depth Educational Guide & Quantitative Methodology (AdSense High-Value Content) */}
      <HomeEditorialGuide />

      {/* 6. Homepage FAQ Section (Google Rich Snippets & AdSense Transparency) */}
      <section className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/80 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Clear answers on our quantitative methodology, free tools, and strict educational mandate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HOME_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {faq.q}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Institutional Trust & Security Protocol */}
      <TrustSecurity />

      {/* 8. Intelligence Newsletter Subscription */}
      <NewsletterCTA />
    </div>
  );
}
