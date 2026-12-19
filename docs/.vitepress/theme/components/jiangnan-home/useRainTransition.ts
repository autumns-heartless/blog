import { withBase } from 'vitepress'
import type { Router } from 'vitepress'

export interface RainTransitionOptions {
  sourceEl?: HTMLElement | null
  transitionName?: string
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function supportsViewTransition(): boolean {
  return (
    typeof document !== 'undefined' &&
    'startViewTransition' in document &&
    typeof (document as Document & { startViewTransition?: unknown }).startViewTransition ===
      'function' &&
    !prefersReducedMotion()
  )
}

export async function navigateWithRainTransition(
  router: Router,
  href: string,
  options: RainTransitionOptions = {},
): Promise<void> {
  const target = withBase(href)
  if (!supportsViewTransition()) {
    await router.go(target)
    return
  }

  const { sourceEl, transitionName } = options
  const prevName = sourceEl?.style.getPropertyValue('view-transition-name') ?? ''

  if (sourceEl && transitionName) {
    sourceEl.style.setProperty('view-transition-name', transitionName)
  }

  document.documentElement.classList.add('jn-view-transitioning')

  try {
    const startVT = (
      document as Document & {
        startViewTransition: (cb: () => Promise<void> | void) => { finished: Promise<void> }
      }
    ).startViewTransition.bind(document)

    const transition = startVT(async () => {
      await router.go(target)
    })

    await transition.finished
  } catch {
    await router.go(target)
  } finally {
    document.documentElement.classList.remove('jn-view-transitioning')
    if (sourceEl && transitionName) {
      if (prevName) {
        sourceEl.style.setProperty('view-transition-name', prevName)
      } else {
        sourceEl.style.removeProperty('view-transition-name')
      }
    }
  }
}
