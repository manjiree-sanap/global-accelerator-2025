/** @type {import('next').NextConfig} */
const nextConfig = {
  // Professional build configuration
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  // Professional redirects
  async redirects() {
    return [
      {
        source: '/quote',
        destination: '/',
        permanent: true,
      },
      {
        source: '/quotes',
        destination: '/',
        permanent: true,
      },
    ];
  },

  // Professional rewrites for API
  async rewrites() {
    return [
      {
        source: '/api/analytics/:path*',
        destination: '/api/analytics/:path*',
      },
    ];
  },

  // Bundle analysis (development)
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Professional webpack optimizations
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
            reuseExistingChunk: true,
          },
          common: {
            name: 'common',
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
          },
        },
      };
    }

    return config;
  },

  // Professional environment variables
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
    APP_VERSION: process.env.npm_package_version,
    BUILD_TIME: new Date().toISOString(),
  },

  // Professional output configuration
  output: 'standalone',
  
  // Professional compression
  compress: true,
  
  // Professional trailing slash
  trailingSlash: false,
  
  // Professional powered by header
  poweredByHeader: false,
  
  // Professional generate ETags
  generateEtags: true,
  
  // Professional page extensions
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
};

// Bundle analyzer (development only)
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);