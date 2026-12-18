import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'symbiosis-guide/',
  digest: '47dab73b86da359412c82e0ae861272800cd3c0f5e1e1103c5f8b69cd4bd18c0',
  previous: '99728762c1ad8c79860e2c22be16d352a1e019270bef4e53eacde5d0e2c8ccb8',
})

export const journal = article.journal
export default article.handler
