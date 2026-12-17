import plans from '../../.private/recent-plans/content.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createRecentPlansHandler } from './lib/recent-plans-handler.mjs'

export default createRecentPlansHandler({
  domain: authConfig.domain,
  loadPlans: async () => plans,
})
