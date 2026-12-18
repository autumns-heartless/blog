import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: '2026-12-15/',
  digest: 'f136941963aa1a6c974c206096b64f3f7d4d4bc002d7e98cdb2a3e8969fb4e4c',
  previous: 'd814e838dfa43a7b0552f022b1c1931a85bbb29d04dab8970bf366029ff09ef7',
})

export const journal = article.journal
export default article.handler
