import catalog from '../../.generated/site-navigation.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createSiteNavigationHandler } from './lib/site-navigation-handler.mjs'

export default createSiteNavigationHandler({
  domain: authConfig.domain,
  loadCatalog: async () => catalog,
})
