import journal from '../../.private/optimization-journal/content.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createOptimizationJournalHandler } from './lib/optimization-journal-handler.mjs'

export default createOptimizationJournalHandler({
  domain: authConfig.domain,
  loadJournal: async () => journal,
})
