import { readFile } from 'node:fs/promises'
import type images from '../../public/images/favorites-topic/credits.json'

declare const data: typeof images
export { data }
export default {
  watch: ['../../public/images/favorites-topic/credits.json'],
  async load() {
    const file = new URL('../../public/images/favorites-topic/credits.json', import.meta.url)
    return JSON.parse(await readFile(file, 'utf8')).filter((item: (typeof images)[number]) =>
      ['thinking', 'video', 'design'].includes(item.name),
    )
  },
}
