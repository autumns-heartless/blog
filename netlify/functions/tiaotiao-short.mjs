import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'tiaotiao-short/',
  digest: 'cda26292c3d57051376bfc9b6f8ac5eb0aebf0171cf2caacf8bc1d92bc07e204',
})

export const journal = article.journal
export default article.handler
