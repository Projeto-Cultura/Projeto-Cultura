import type { NextConfig } from "next";

// Cabeçalhos de segurança aplicados a todas as rotas.
// Obs: uma Content-Security-Policy estrita não foi incluída aqui porque o
// Sanity Studio (/studio) precisa de 'unsafe-eval'/'unsafe-inline'. Recomenda-se
// introduzir a CSP em modo Report-Only antes de forçá-la.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
    // Imagens do Sanity são otimizadas pelo CDN do Sanity (ver sanity-loader.ts),
    // evitando a Image Optimization da Vercel (limite de Cache Writes no Hobby).
    loader: 'custom',
    loaderFile: './sanity-loader.ts',
    // Teto de 1920px: nenhuma imagem do site precisa de mais que isso.
    deviceSizes: [640, 828, 1200, 1920],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
