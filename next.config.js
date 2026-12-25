/** @type {import('next').NextConfig} */

const posthogApiHost = new URL(
  process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com'
).hostname;
const posthogAssetHost = posthogApiHost.replace('.i.posthog.com', '-assets.i.posthog.com');

const nextConfig = {
  reactStrictMode: true,
  env: {
    // Inlined at build time so the client-side navigation can read the flag
    SHOW_PROJECTS_PAGE: process.env.SHOW_PROJECTS_PAGE || '',
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'covers.openlibrary.org' },
      { protocol: 'https', hostname: 'miro.medium.com' },
      { protocol: 'https', hostname: 'cdn-images-1.medium.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  allowedDevOrigins: ['http://127.0.0.1:3000'],
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: `https://${posthogAssetHost}/static/:path*`,
      },
      {
        source: '/ingest/array/:path*',
        destination: `https://${posthogAssetHost}/array/:path*`,
      },
      {
        source: '/ingest/:path*',
        destination: `https://${posthogApiHost}/:path*`,
      },
    ];
  },
  skipTrailingSlashRedirect: true,
};

module.exports = nextConfig;
