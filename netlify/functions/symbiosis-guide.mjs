import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'symbiosis-guide/',
  digest: '99728762c1ad8c79860e2c22be16d352a1e019270bef4e53eacde5d0e2c8ccb8',
  previous: '2d29f8002e63ce51cbd1cd19e377960c6fbafbd2ec0fb3bfd912b62f66e644a5',
})

export const journal = article.journal
export default article.handler
