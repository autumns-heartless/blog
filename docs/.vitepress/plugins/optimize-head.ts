import { deferPagefind } from './defer-pagefind'

/**
 * Keep VitePress pagefind lazy-loading and strip eager Latin font preloads
 * that compete with Chinese first-paint CSS/LCP on 3G/4G connections.
 */
export function optimizeHead(html: string) {
  return deferPagefind(html).replace(
    /<link\b[^>]*rel=["']preload["'][^>]*inter-roman-latin[^>]*>\s*/gi,
    '',
  )
}
