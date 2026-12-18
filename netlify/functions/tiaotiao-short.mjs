import { createJournal } from './lib/journal.mjs'

const article = createJournal({
  prefix: 'tiaotiao-short/',
  digest: '506171efc1ca2d7f2d54ec2d61211ed51781dcf3584bdcf40ce2f2ef9a58408a',
})

export const journal = article.journal
export default article.handler
