import prompts from '../../.private/personal-prompts/content.mjs'
import { authorizeSiteRequest } from '../lib/site-auth.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createPersonalPromptsHandler } from './lib/personal-prompts-handler.mjs'

export default createPersonalPromptsHandler({
  authorize: (request, permission) =>
    authorizeSiteRequest(request, permission, { domain: authConfig.domain }),
  loadPrompts: async () => prompts,
})
