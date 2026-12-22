export function preservesExistingTheme(routePath, layoutClass, authenticated) {
  const path = routePath
    .replace(/\.html$/, '')
    .replace(/\/$/, '')
    .replace(/\/index$/, '')
  const preservedPath = /\/(?:articles|notes|inspiration|me|me\/resume|me\/money|me\/money-index)$/.test(path)
  const preservedLayout = [
    'articles-layout',
    'inspiration-layout',
    'jiangnan-home-layout',
  ].includes(layoutClass)
  return preservedPath || preservedLayout || (layoutClass === 'home-portal-layout' && authenticated)
}
