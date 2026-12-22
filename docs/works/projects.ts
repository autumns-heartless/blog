import catalog from '../../data/projects.json'
import type { Project } from '../.vitepress/theme/components/evolution/project-detail/project-types'

// Only reviewed public material belongs in this static catalog.
export const projects = (catalog.projects as Project[])
  .slice()
  .sort(
    (a, b) =>
      Number(!!b.featured) - Number(!!a.featured) || (a.order ?? Infinity) - (b.order ?? Infinity),
  )
