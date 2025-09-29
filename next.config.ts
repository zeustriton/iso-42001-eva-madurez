import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuración optimizada para Firebase
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  // Optimización de imágenes para Firebase
  images: {
    domains: ['localhost', 'your-project.firebaseapp.com'],
    formats: ['image/webp', 'image/avif'],
    unoptimized: false,
  },
  // Configuración experimental para Webpack
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-*'],
  },
  // Soporte para módulos grandes
  webpack: (config, { dev, isServer }) => {
    if (!dev && isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 5,
          },
        },
      };
    }
    return config;
  },
  // Configuración para Firebase Functions
  output: 'standalone',
  distDir: '.next',
};

export default nextConfig;
