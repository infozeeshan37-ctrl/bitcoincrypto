import { MetadataRoute } from "next";
import { articles } from "@/lib/blogData";
import { authors } from "@/lib/authorsData";
import { coinPredictions } from "@/lib/coinPredictionsData";
import { conceptGuides } from "@/lib/conceptsData";
import { allArticles } from "@/lib/courseData";
import { getUniqueNewsArticles } from "@/lib/newsArchive";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.bitcoincrypto.tech";
  const currentDate = new Date().toISOString();

  // 1. Static Core Landing Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/predictions`,
      lastModified: currentDate,
      changeFrequency: "always",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/markets`,
      lastModified: currentDate,
      changeFrequency: "always",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/coinglass`,
      lastModified: currentDate,
      changeFrequency: "always",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/orderbook`,
      lastModified: currentDate,
      changeFrequency: "always",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/whale-orders`,
      lastModified: currentDate,
      changeFrequency: "always",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/cpi`,
      lastModified: currentDate,
      changeFrequency: "hourly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: currentDate,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: currentDate,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/concepts`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/learn`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/learn/technical`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/learn/fundamental`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/authors`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sitemap`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  // 1b. Verified Quantitative Researcher & Author Profile Pages
  const authorRoutes: MetadataRoute.Sitemap = authors.map((author) => ({
    url: `${baseUrl}/authors/${author.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 2. Dedicated Individual Standalone Tool Pages
  const dedicatedToolSlugs = [
    "trading-bot",
    "chart-terminal",
    "dca-simulator",
    "position-sizer",
    "crypto-converter",
    "liquidation-heatmap",
    "fear-greed-index",
    "profit-calculator",
    "funding-rate-screener",
    "whale-tracker",
  ];
  const toolRoutes: MetadataRoute.Sitemap = dedicatedToolSlugs.map((slug) => ({
    url: `${baseUrl}/tools/${slug}`,
    lastModified: currentDate,
    changeFrequency: "daily",
    priority: 0.85,
  }));

  // 3. Macro Research Desk Articles (Long-form In-Depth Articles)
  const blogRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `${baseUrl}/blog/${art.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // 4. Dedicated Coin AI Price Prediction Pages
  const predictionRoutes: MetadataRoute.Sitemap = coinPredictions.map((coin) => ({
    url: `${baseUrl}/predictions/${coin.slug}`,
    lastModified: currentDate,
    changeFrequency: "hourly",
    priority: 0.9,
  }));

  // 5. Quantitative & Market Structure Concept Guides
  const conceptRoutes: MetadataRoute.Sitemap = conceptGuides.map((guide) => ({
    url: `${baseUrl}/concepts/${guide.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 6. Complete 100-Article Crypto Learn Masterclass Lessons
  const lessonRoutes: MetadataRoute.Sitemap = allArticles.map((lesson) => ({
    url: `${baseUrl}/learn/${lesson.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // 7. Crypto News & Macroeconomic Analysis Archive Articles
  const newsRoutes: MetadataRoute.Sitemap = getUniqueNewsArticles().map((item) => ({
    url: `${baseUrl}/news/${item.slug}`,
    lastModified: currentDate,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...authorRoutes,
    ...toolRoutes,
    ...blogRoutes,
    ...predictionRoutes,
    ...conceptRoutes,
    ...lessonRoutes,
    ...newsRoutes,
  ];
}
