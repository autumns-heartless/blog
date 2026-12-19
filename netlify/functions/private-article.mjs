import bundle from '../../.private/private-articles/bundle.mjs'
import { authorizeSiteRequest } from '../lib/site-auth.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createPrivateArticleHandler } from './lib/private-articles-handler.mjs'

export default createPrivateArticleHandler({
  authorize: (request, permission) =>
    authorizeSiteRequest(request, permission, { domain: authConfig.domain }),
  articles: bundle.articles,
})
