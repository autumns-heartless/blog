/* Global elastic sliding tab & top-navbar underline controller.
 * Any container with `data-elastic-tabs="underline" | "pill"` gets a spring-physics
 * sliding indicator that tracks the active `[aria-pressed="true"]` / `[aria-selected="true"]`
 * / `.active` item with zero per-component boilerplate.
 */

export interface ElasticTabsController {
  refresh: () => void
  destroy: () => void
}

let sharedTabs: ElasticTabsController | null = null

export function mountGlobalElasticTabs(): ElasticTabsController {
  if (typeof window === 'undefined') {
    return { refresh() {}, destroy() {} }
  }
  if (sharedTabs) {
    sharedTabs.refresh()
    return sharedTabs
  }

  let syncTimer = 0
  let mutationObserver: MutationObserver | null = null
  let resizeObserver: ResizeObserver | null = null
  const observedContainers = new WeakSet<HTMLElement>()
  let hoveredNavItem: HTMLElement | null = null
  const readyTimers = new Set<number>()

  function armReady(el: HTMLElement, attr: string) {
    if (el.hasAttribute(attr)) return
    const timer = window.setTimeout(() => {
      readyTimers.delete(timer)
      el.setAttribute(attr, 'true')
    }, 24)
    readyTimers.add(timer)
  }

  function updateTabGroup(container: HTMLElement) {
    const active = container.querySelector<HTMLElement>(
      '[aria-pressed="true"], [aria-selected="true"], .is-active, .active',
    )
    if (!active) {
      container.style.setProperty('--tab-opacity', '0')
      return
    }

    const cRect = container.getBoundingClientRect()
    const aRect = active.getBoundingClientRect()
    if (aRect.width === 0 || aRect.height === 0) {
      container.style.setProperty('--tab-opacity', '0')
      return
    }

    const x = aRect.left - cRect.left + container.scrollLeft
    const y = aRect.top - cRect.top + container.scrollTop
    container.style.setProperty('--tab-x', `${x.toFixed(2)}px`)
    container.style.setProperty('--tab-y', `${y.toFixed(2)}px`)
    container.style.setProperty('--tab-w', `${aRect.width.toFixed(2)}px`)
    container.style.setProperty('--tab-h', `${aRect.height.toFixed(2)}px`)
    container.style.setProperty('--tab-opacity', '1')

    armReady(container, 'data-elastic-ready')
  }

  function updateNavbarIndicator(target?: HTMLElement | null) {
    const navMenu = document.querySelector<HTMLElement>('.VPNavBarMenu')
    if (!navMenu) return

    if (window.innerWidth < 768) {
      navMenu.style.setProperty('--nav-ind-o', '0')
      return
    }

    const candidate =
      target ||
      navMenu.querySelector<HTMLElement>(
        '.VPNavBarMenuLink.active, .VPNavBarMenuGroup.active > .button',
      )

    if (!candidate || !navMenu.contains(candidate)) {
      navMenu.style.setProperty('--nav-ind-o', '0')
      armReady(navMenu, 'data-nav-ind-ready')
      return
    }

    const menuRect = navMenu.getBoundingClientRect()
    const itemRect = candidate.getBoundingClientRect()
    if (itemRect.width === 0) {
      navMenu.style.setProperty('--nav-ind-o', '0')
      return
    }

    const inset = 10
    const width = Math.max(16, itemRect.width - inset * 2)
    const x = itemRect.left - menuRect.left + (itemRect.width - width) / 2
    navMenu.style.setProperty('--nav-ind-x', `${x.toFixed(2)}px`)
    navMenu.style.setProperty('--nav-ind-w', `${width.toFixed(2)}px`)
    navMenu.style.setProperty('--nav-ind-o', '1')

    armReady(navMenu, 'data-nav-ind-ready')
  }

  function syncAll() {
    syncTimer = 0
    const groups = document.querySelectorAll<HTMLElement>('[data-elastic-tabs]')
    groups.forEach((group) => {
      if (resizeObserver && !observedContainers.has(group)) {
        observedContainers.add(group)
        resizeObserver.observe(group)
      }
      updateTabGroup(group)
    })
    updateNavbarIndicator(hoveredNavItem)
  }

  function scheduleSync() {
    if (syncTimer) return
    // Deterministic macrotask after Vue's microtask DOM flush; never stalls when rAF is throttled.
    syncTimer = window.setTimeout(syncAll, 0)
  }

  function handleTabClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null
    if (target?.closest?.('[data-elastic-tabs]')) {
      scheduleSync()
    }
  }

  function handleNavPointerOver(event: PointerEvent) {
    const target = event.target as HTMLElement | null
    const navMenu = document.querySelector<HTMLElement>('.VPNavBarMenu')
    if (!navMenu || !target || !navMenu.contains(target)) {
      if (hoveredNavItem) {
        hoveredNavItem = null
        updateNavbarIndicator(null)
      }
      return
    }
    const item = target.closest<HTMLElement>('.VPNavBarMenuLink, .VPNavBarMenuGroup > .button')
    if (item && item !== hoveredNavItem) {
      hoveredNavItem = item
      updateNavbarIndicator(item)
    }
  }

  function handleNavPointerLeave() {
    if (hoveredNavItem) {
      hoveredNavItem = null
      updateNavbarIndicator(null)
    }
  }

  const canHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
  if (canHover) {
    document.addEventListener('pointerover', handleNavPointerOver, { passive: true })
    document.addEventListener('pointerleave', handleNavPointerLeave, { passive: true })
  }
  document.addEventListener('click', handleTabClick, { passive: true })
  window.addEventListener('resize', scheduleSync, { passive: true })

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleSync)
  }

  if (typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (
          m.type === 'childList' ||
          m.attributeName === 'aria-pressed' ||
          m.attributeName === 'aria-selected' ||
          m.attributeName === 'class'
        ) {
          scheduleSync()
          return
        }
      }
    })
    mutationObserver.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['aria-pressed', 'aria-selected', 'class'],
    })
  }

  syncAll()
  if (document.fonts?.ready) {
    document.fonts.ready.then(scheduleSync).catch(() => {})
  }

  sharedTabs = {
    refresh: scheduleSync,
    destroy() {
      if (canHover) {
        document.removeEventListener('pointerover', handleNavPointerOver)
        document.removeEventListener('pointerleave', handleNavPointerLeave)
      }
      document.removeEventListener('click', handleTabClick)
      window.removeEventListener('resize', scheduleSync)
      if (syncTimer) window.clearTimeout(syncTimer)
      for (const t of readyTimers) window.clearTimeout(t)
      readyTimers.clear()
      resizeObserver?.disconnect()
      mutationObserver?.disconnect()
      sharedTabs = null
    },
  }

  return sharedTabs
}
