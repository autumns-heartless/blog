import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'tiaotiao-short/',
  digest: '329c266cd4e1bda7a7e79e074ab5edc71bbdee83cbe1984644686f74dba0ccbf',
})

export const journal = article.journal
export default article.handler
