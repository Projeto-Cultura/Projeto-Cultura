import type { ImageLoaderProps } from 'next/image';

/**
 * Loader global do next/image (next.config → images.loaderFile).
 *
 * Imagens do Sanity são redimensionadas pelo CDN do próprio Sanity
 * (cdn.sanity.io), e não pela Image Optimization da Vercel — que é cobrada
 * por "Cache Writes" e estourava o limite do plano Hobby.
 *
 * - Caminho local ("/logo.png") ou host diferente de cdn.sanity.io: src inalterado.
 * - cdn.sanity.io: define w, q, auto=format e fit=max, preservando os demais
 *   parâmetros já presentes na URL (ex.: rect do crop feito no Studio).
 */
const SANITY_CDN = 'https://cdn.sanity.io/';
const MANAGED_PARAMS = /^(w|q|auto|fit)=/;

export default function sanityLoader({ src, width, quality }: ImageLoaderProps): string {
  if (src.startsWith('/') || !src.startsWith(SANITY_CDN)) return src;

  // Manipulação manual da query (em vez de URLSearchParams) para não
  // re-codificar valores existentes, como as vírgulas de rect=0,0,800,600.
  const [base, query = ''] = src.split('?');
  const params = query.split('&').filter((p) => p && !MANAGED_PARAMS.test(p));
  params.push(`w=${width}`, `q=${quality ?? 75}`, 'auto=format', 'fit=max');

  return `${base}?${params.join('&')}`;
}
