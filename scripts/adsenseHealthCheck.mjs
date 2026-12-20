// adsenseHealthCheck.mjs
// Health-check script for Google AdSense & SEO compliance.
// Verifies HTTP 200 status, ads.txt, robots.txt, sitemap.xml, and essential SEO/schema tags.

import fetch from "node-fetch";
import fs from "fs";

const BASE = "https://www.bitcoincrypto.tech";

const htmlUrls = [
  `${BASE}/`,
  `${BASE}/learn`,
  `${BASE}/coinglass`,
  `${BASE}/predictions`,
  `${BASE}/editorial-policy`,
  `${BASE}/privacy`,
  `${BASE}/terms`,
  `${BASE}/disclaimer`,
  `${BASE}/about`,
  `${BASE}/contact`,
];

const staticAssets = [
  `${BASE}/ads.txt`,
  `${BASE}/robots.txt`,
  `${BASE}/sitemap.xml`,
];

async function checkHtmlPage(url) {
  try {
    const res = await fetch(url);
    const html = await res.text();
    const hasTitle = /<title>[^<]+<\/title>/i.test(html);
    const hasDesc = /<meta[^>]+name=["']description["']/i.test(html);
    const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
    const hasH1 = /<h1[^>]*>/i.test(html);
    const hasLd = /<script[^>]+type=["']application\/ld\+json["']/i.test(html);
    const hasAdSenseMeta = /google-adsense-account/i.test(html);
    console.log(
      `[${res.status}] ${url} -> title:${hasTitle} desc:${hasDesc} canonical:${hasCanonical} h1:${hasH1} ld:${hasLd} adsenseMeta:${hasAdSenseMeta}`
    );
  } catch (e) {
    console.error(`[ERR] ${url}:`, e.message);
  }
}

async function checkAsset(url) {
  try {
    const res = await fetch(url);
    const body = await res.text();
    console.log(`[${res.status}] ${url} -> bytes:${body.length}`);
  } catch (e) {
    console.error(`[ERR] ${url}:`, e.message);
  }
}

(async () => {
  console.log("AdSense & SEO health check started at", new Date().toISOString());
  for (const a of staticAssets) await checkAsset(a);
  for (const u of htmlUrls) await checkHtmlPage(u);
  console.log("Health check completed");
  fs.appendFileSync("adsense-health.log", `Run at ${new Date().toISOString()}\n`);
})();
