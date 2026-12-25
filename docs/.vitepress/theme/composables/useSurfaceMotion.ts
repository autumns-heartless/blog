import { nextTick, type Ref } from 'vue'

export interface SurfaceMotionOptions {
  cardSelector?: string
  revealSelector?: string
  staggerMs?: number
  maxStaggerIndex?: number
}

interface GlobalMotionController {
  refresh: () => void
  destroy: () => void
}

let sharedController: GlobalMotionController | null = null

export function mountGlobalSurfaceMotion(
  options: SurfaceMotionOptions = {},
): GlobalMotionController {
  if (typeof window === 'undefined') {
    return { refresh() {}, destroy() {} }
  }
  if (sharedController) {
    sharedController.refresh()
    return sharedController
  }

  const cardSelector = options.cardSelector ?? '[data-spotlight]'
  const revealSelector = options.revealSelector ?? '[data-reveal]'
  const staggerMs = options.staggerMs ?? 50
  const maxStaggerIndex = options.maxStaggerIndex ?? 6

  let observer: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null
  let activeCard: HTMLElement | null = null
  let rafId = 0
  let refreshRaf = 0
  let pendingPoint: { card: HTMLElement; x: number; y: number } | null = null
  const timers = new Set<number>()

  function clearActiveCard() {
    if (activeCard) {
      activeCard.removeAttribute('data-spot-active')
      activeCard = null
    }
  }

  function flushSpotlight() {
    rafId = 0
    if (!pendingPoint) return
    const { card, x, y } = pendingPoint
    pendingPoint = null

    if (activeCard && activeCard !== card) {
      activeCard.removeAttribute('data-spot-active')
    }
    activeCard = card
    card.style.setProperty('--spot-x', `${x}px`)
    card.style.setProperty('--spot-y', `${y}px`)
    card.setAttribute('data-spot-active', 'true')
  }

  function handlePointerMove(event: PointerEvent) {
    const target = event.target as HTMLElement | null
    const card = target?.closest?.(cardSelector) as HTMLElement | null
    if (!card) {
      pendingPoint = null
      clearActiveCard()
      return
    }
    const rect = card.getBoundingClientRect()
    pendingPoint = {
      card,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(flushSpotlight)
    }
  }

  function handlePointerLeave() {
    pendingPoint = null
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    clearActiveCard()
  }

  function markRevealed(el: HTMLElement, delayMs: number) {
    el.style.setProperty('--reveal-delay', `${delayMs}ms`)
    el.setAttribute('data-reveal-state', 'visible')
    observer?.unobserve(el)
    const timer = window.setTimeout(() => {
      timers.delete(timer)
      if (el.getAttribute('data-reveal-state') === 'visible') {
        el.setAttribute('data-reveal-state', 'done')
        el.style.removeProperty('--reveal-delay')
      }
    }, delayMs + 640)
    timers.add(timer)
  }

  function observeRevealTargets() {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(revealSelector))
    if (!targets.length) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const el of targets) {
        el.setAttribute('data-reveal-state', 'done')
      }
      return
    }

    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          const entering = entries
            .filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)
            .map((entry) => entry.target as HTMLElement)
            .sort((a, b) => {
              const ra = a.getBoundingClientRect()
              const rb = b.getBoundingClientRect()
              return Math.abs(ra.top - rb.top) > 12 ? ra.top - rb.top : ra.left - rb.left
            })

          const isNarrow = window.innerWidth < 768
          const cap = isNarrow ? Math.min(maxStaggerIndex, 3) : maxStaggerIndex
          const step = isNarrow ? Math.min(staggerMs, 35) : staggerMs

          entering.forEach((el, idx) => {
            if (el.getAttribute('data-reveal-state') !== 'pending') return
            const delay = Math.min(idx, cap) * step
            markRevealed(el, delay)
          })
        },
        {
          threshold: 0.02,
          rootMargin: '0px 0px 48px 0px',
        },
      )
    }

    const viewportHeight = window.innerHeight || 900
    const initialInView: HTMLElement[] = []

    for (const el of targets) {
      const state = el.getAttribute('data-reveal-state')
      if (state === 'visible' || state === 'done') continue

      const rect = el.getBoundingClientRect()
      if (rect.width === 0 && rect.height === 0) continue

      if (rect.top < viewportHeight * 0.94 && rect.bottom > 0) {
        el.setAttribute('data-reveal-state', 'pending')
        initialInView.push(el)
      } else {
        el.setAttribute('data-reveal-state', 'pending')
        observer.observe(el)
      }
    }

    if (initialInView.length) {
      const isNarrow = window.innerWidth < 768
      const cap = isNarrow ? Math.min(maxStaggerIndex, 3) : maxStaggerIndex
      const step = isNarrow ? Math.min(staggerMs, 35) : staggerMs

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          initialInView.forEach((el, idx) => {
            if (el.getAttribute('data-reveal-state') !== 'pending') return
            const delay = Math.min(idx, cap) * step
            markRevealed(el, delay)
          })
        })
      })
    }
  }

  function scheduleRefresh() {
    if (refreshRaf) return
    refreshRaf = window.requestAnimationFrame(() => {
      refreshRaf = 0
      observeRevealTargets()
    })
  }

  const canHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
  if (canHover) {
    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true })
  }

  if (typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.addedNodes.length > 0) {
          scheduleRefresh()
          return
        }
      }
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })
  }

  scheduleRefresh()

  sharedController = {
    refresh: scheduleRefresh,
    destroy() {
      if (canHover) {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerleave', handlePointerLeave)
      }
      if (rafId) window.cancelAnimationFrame(rafId)
      if (refreshRaf) window.cancelAnimationFrame(refreshRaf)
      observer?.disconnect()
      mutationObserver?.disconnect()
      for (const timer of timers) window.clearTimeout(timer)
      timers.clear()
      clearActiveCard()
      sharedController = null
    },
  }

  return sharedController
}

export function useSurfaceMotion(
  _containerRef?: Ref<HTMLElement | null>,
  _options: SurfaceMotionOptions = {},
) {
  function refresh() {
    if (typeof window === 'undefined') return
    nextTick(() => {
      sharedController?.refresh()
    })
  }
  return { refresh }
}
