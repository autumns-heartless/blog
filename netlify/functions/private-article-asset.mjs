import bundle from '../../.private/private-articles/bundle.mjs'
import { getStore } from '@netlify/blobs'
import { authorizeSiteRequest } from '../lib/site-auth.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createPrivateArticleAssetHandler } from './lib/private-articles-handler.mjs'

export default createPrivateArticleAssetHandler({
  authorize: (request, permission) =>
    authorizeSiteRequest(request, permission, { domain: authConfig.domain }),
  assets: bundle.assets,
  openStore: () => getStore({ name: 'private-article-assets', consistency: 'strong' }),
})
