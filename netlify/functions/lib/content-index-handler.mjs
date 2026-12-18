import { createSiteNavigationHandler } from './site-navigation-handler.mjs'
import { validContentIndex } from '../../../docs/.vitepress/theme/utils/content-index.mjs'

export function createContentIndexHandler(options) {
  return createSiteNavigationHandler({ ...options, validate: validContentIndex })
}
