import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'tiaotiao-short/',
  digest: '8bbdbda5132f1c73df8e410fceab3c983766580ccab0d22b85f79fe2ed68ae14',
  previous: '329c266cd4e1bda7a7e79e074ab5edc71bbdee83cbe1984644686f74dba0ccbf',
})

export const journal = article.journal
export default article.handler
