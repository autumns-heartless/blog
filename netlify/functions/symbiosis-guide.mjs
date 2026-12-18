import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'symbiosis-guide/',
  digest: '2d29f8002e63ce51cbd1cd19e377960c6fbafbd2ec0fb3bfd912b62f66e644a5',
})

export const journal = article.journal
export default article.handler
