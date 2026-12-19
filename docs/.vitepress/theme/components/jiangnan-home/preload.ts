import { JIANGNAN_SCENES, resolveSceneImage } from './scenes'
import { loadSceneImage } from './imageCache'

/**
 * Warm up the initial Jiangnan hero scene WebP in the shared image cache
 * while the upgrade countdown is running so the reveal opens crisp with zero flash.
 */
export async function preloadJiangnanHero(): Promise<void> {
  const firstScene = JIANGNAN_SCENES[0]
  if (!firstScene) return
  const url = resolveSceneImage(firstScene)
  try {
    await loadSceneImage(url)
  } catch {
    // Allow reveal to proceed gracefully with LQIP fallback if offline
  }
}
