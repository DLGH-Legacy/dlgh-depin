/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'zh', 'ja', 'ko'],
    defaultLocale: 'en',
  },
  experimental: {
    outputStandalone: true,
  },
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
