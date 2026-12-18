import content from '../../.private/inspiration-ocean/content.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createRecentPlansHandler } from './lib/recent-plans-handler.mjs'

// Reuse the same login check and no-store response policy as recent plans.
export default createRecentPlansHandler({
  domain: authConfig.domain,
  resource: 'inspiration:read',
  loadPlans: async () => content,
})
