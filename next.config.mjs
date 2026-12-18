/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/ads.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "all",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/cp",
        destination: "/cpi",
        permanent: true,
      },
      {
        source: "/cp/:path*",
        destination: "/cpi",
        permanent: true,
      },
      {
        source: "/$",
        destination: "/",
        permanent: true,
      },
      {
        source: "/%24",
        destination: "/",
        permanent: true,
      },
      {
        source: "/learnvv",
        destination: "/learn",
        permanent: true,
      },
      {
        source: "/learnvv/:path*",
        destination: "/learn",
        permanent: true,
      },
      {
        source: "/concepts/stock-to-flow-vs-m2",
        destination: "/concepts/bitcoin-stock-to-flow-vs-global-m2-liquidity",
        permanent: true,
      },
      {
        source: "/blog/on-chain-metrics-mvrv-sopr-explained",
        destination: "/blog/on-chain-valuation-metrics-mvrv-and-sopr",
        permanent: true,
      },
      {
        source: "/blog/the-mathematics-of-dca-in-crypto",
        destination: "/blog/bitcoin-dca-strategy-math-dynamic-value-averaging-halving-cycles",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
