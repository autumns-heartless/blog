import { computed, nextTick, reactive, type Ref, watch } from 'vue'

export type SkinPolarity = 'light' | 'dark'

export interface SiteSkinDef {
  id:
    | 'xuan-gold'
    | 'studio-cinnabar'
    | 'jiangnan-celadon'
    | 'lacquer-gold'
    | 'obsidian-cobalt'
    | 'night-pine'
  name: string
  shortName: string
  tagline: string
  polarity: SkinPolarity
  swatches: [string, string, string]
}

export interface CustomPaletteInput {
  id: string
  name: string
  group?: string
  swatches: [string, string, string]
}

export interface CustomPaletteState extends CustomPaletteInput {
  polarity: SkinPolarity
  vars: Record<string, string>
}

export const SITE_SKINS: SiteSkinDef[] = [
  {
    id: 'xuan-gold',
    name: '宣纸鎏金',
    shortName: '宣纸',
    tagline: '暖纸微光 · 东方书卷',
    polarity: 'light',
    swatches: ['#f8f5ef', '#fffdf9', '#b84b2e'],
  },
  {
    id: 'studio-cinnabar',
    name: '书房朱砂',
    shortName: '书房',
    tagline: '奶油纸底 · 墨黑焦橙',
    polarity: 'light',
    swatches: ['#f3eee3', '#111111', '#d9541e'],
  },
  {
    id: 'jiangnan-celadon',
    name: '江南青瓷',
    shortName: '青瓷',
    tagline: '天青米白 · 黛青清透',
    polarity: 'light',
    swatches: ['#f3f7f6', '#fbfefd', '#1d5c63'],
  },
  {
    id: 'lacquer-gold',
    name: '黑漆鎏金',
    shortName: '黑漆',
    tagline: '温润炭漆 · 香槟鎏金',
    polarity: 'dark',
    swatches: ['#0a0908', '#12100e', '#d9b675'],
  },
  {
    id: 'obsidian-cobalt',
    name: '深空曜石',
    shortName: '曜石',
    tagline: '极客深空 · 钴蓝高光',
    polarity: 'dark',
    swatches: ['#090b10', '#11151e', '#5b8cff'],
  },
  {
    id: 'night-pine',
    name: '暮夜松林',
    shortName: '松林',
    tagline: '深松低蓝 · 琥珀暖灯',
    polarity: 'dark',
    swatches: ['#0b1413', '#121f1d', '#e0a458'],
  },
]

export const SKIN_STORAGE_KEY = 'blog:site-skin'
export const SKIN_LIGHT_KEY = 'blog:site-skin-light'
export const SKIN_DARK_KEY = 'blog:site-skin-dark'
export const CUSTOM_PALETTE_KEY = 'blog:site-custom-palette'

const DEFAULT_LIGHT_SKIN: SiteSkinDef['id'] = 'xuan-gold'
const DEFAULT_DARK_SKIN: SiteSkinDef['id'] = 'lacquer-gold'

const CUSTOM_VAR_KEYS = [
  '--evo-bg',
  '--evo-panel',
  '--evo-surface',
  '--evo-text',
  '--evo-ink',
  '--evo-muted',
  '--evo-accent',
  '--evo-accent-soft',
  '--evo-accent-ink',
  '--evo-info',
  '--evo-info-soft',
  '--evo-line',
  '--evo-nav-bg',
  '--evo-glow',
  '--evo-code-bg',
  '--evo-code-color',
  '--evo-badge-bg',
  '--evo-badge-text',
  '--evo-badge-border',
  '--evo-highlight-text',
] as const

export const skinState = reactive<{
  skinId: SiteSkinDef['id']
  lastLightId: SiteSkinDef['id']
  lastDarkId: SiteSkinDef['id']
  customPalette: CustomPaletteState | null
  initialized: boolean
}>({
  skinId: DEFAULT_DARK_SKIN,
  lastLightId: DEFAULT_LIGHT_SKIN,
  lastDarkId: DEFAULT_DARK_SKIN,
  customPalette: null,
  initialized: false,
})

let boundIsDark: Ref<boolean> | null = null
let syncingInternally = false

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6)
  return [
    parseInt(full.slice(0, 2), 16) || 0,
    parseInt(full.slice(2, 4), 16) || 0,
    parseInt(full.slice(4, 6), 16) || 0,
  ]
}

function toHex(r: number, g: number, b: number) {
  return (
    '#' +
    [r, g, b]
      .map((n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0'))
      .join('')
  )
}

function mixHex(hexA: string, hexB: string, weightB: number) {
  const [r1, g1, b1] = parseHex(hexA)
  const [r2, g2, b2] = parseHex(hexB)
  const w = clamp(weightB, 0, 1)
  return toHex(r1 + (r2 - r1) * w, g1 + (g2 - g1) * w, b1 + (b2 - b1) * w)
}

function rgbaFromHex(hex: string, alpha: number) {
  const [r, g, b] = parseHex(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function relativeLuminance(hex: string) {
  const [r, g, b] = parseHex(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(hexA: string, hexB: string) {
  const l1 = relativeLuminance(hexA)
  const l2 = relativeLuminance(hexB)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

function ensureReadableColor(candidate: string, bg: string, isLightBg: boolean, minContrast = 4.2) {
  let color = candidate
  const target = isLightBg ? '#111111' : '#f7f5f0'
  for (let i = 0; i < 10; i++) {
    if (contrastRatio(color, bg) >= minContrast) return color
    color = mixHex(color, target, 0.22)
  }
  return color
}

export function buildCustomPaletteVars(input: CustomPaletteInput): CustomPaletteState {
  const [bgRaw, midRaw, accentRaw] = input.swatches
  const isLight = relativeLuminance(bgRaw) > 0.34
  const polarity: SkinPolarity = isLight ? 'light' : 'dark'

  const bg = bgRaw
  const panel = isLight ? mixHex(bg, '#ffffff', 0.62) : mixHex(bg, '#ffffff', 0.065)
  const surface = isLight ? mixHex(bg, midRaw, 0.07) : mixHex(bg, '#ffffff', 0.115)
  const text = isLight
    ? ensureReadableColor(mixHex(midRaw, '#161310', 0.72), bg, true, 9.5)
    : ensureReadableColor(mixHex(midRaw, '#f5f1e8', 0.78), bg, false, 9.5)
  const muted = mixHex(text, bg, isLight ? 0.38 : 0.34)
  const info = ensureReadableColor(midRaw, panel, isLight, 4.4)
  const accent = ensureReadableColor(accentRaw, bg, isLight, 3.1)
  const accentInk = relativeLuminance(accent) > 0.42 ? '#14110e' : '#ffffff'
  const line = rgbaFromHex(info, isLight ? 0.24 : 0.26)

  const vars: Record<string, string> = {
    '--evo-bg': bg,
    '--evo-panel': panel,
    '--evo-surface': surface,
    '--evo-text': text,
    '--evo-ink': text,
    '--evo-muted': muted,
    '--evo-accent': accent,
    '--evo-accent-soft': rgbaFromHex(accent, isLight ? 0.12 : 0.16),
    '--evo-accent-ink': accentInk,
    '--evo-info': info,
    '--evo-info-soft': rgbaFromHex(info, isLight ? 0.11 : 0.14),
    '--evo-line': line,
    '--evo-nav-bg': rgbaFromHex(bg, isLight ? 0.88 : 0.85),
    '--evo-glow': rgbaFromHex(accent, isLight ? 0.08 : 0.1),
    '--evo-code-bg': rgbaFromHex(info, isLight ? 0.09 : 0.13),
    '--evo-code-color': ensureReadableColor(info, panel, isLight, 4.8),
    '--evo-badge-bg': rgbaFromHex(info, isLight ? 0.1 : 0.13),
    '--evo-badge-text': ensureReadableColor(info, panel, isLight, 4.6),
    '--evo-badge-border': rgbaFromHex(info, 0.3),
    '--evo-highlight-text': relativeLuminance(info) > 0.42 ? '#14110e' : '#ffffff',
  }

  return {
    ...input,
    polarity,
    vars,
  }
}

export function findSkin(id: string | null | undefined): SiteSkinDef | undefined {
  return SITE_SKINS.find((s) => s.id === id)
}

export const activeSkin = computed(
  () => findSkin(skinState.skinId) || SITE_SKINS.find((s) => s.id === DEFAULT_DARK_SKIN)!,
)

export const activePolarity = computed<SkinPolarity>(() =>
  skinState.customPalette ? skinState.customPalette.polarity : activeSkin.value.polarity,
)

export const activeDisplaySwatches = computed<[string, string, string]>(() =>
  skinState.customPalette ? skinState.customPalette.swatches : activeSkin.value.swatches,
)

export const activeDisplayName = computed(() =>
  skinState.customPalette ? skinState.customPalette.name : activeSkin.value.name,
)

export const activeShortName = computed(() =>
  skinState.customPalette ? '试穿' : activeSkin.value.shortName,
)

function clearCustomDomVars() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  for (const key of CUSTOM_VAR_KEYS) root.style.removeProperty(key)
}

function applyDomState(skinId: SiteSkinDef['id'], custom: CustomPaletteState | null) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  clearCustomDomVars()

  if (custom) {
    root.dataset.skin = 'custom'
    root.dataset.skinCustom = custom.id
    for (const [k, v] of Object.entries(custom.vars)) {
      root.style.setProperty(k, v)
    }
  } else {
    root.dataset.skin = skinId
    delete root.dataset.skinCustom
  }

  const targetDark = (custom ? custom.polarity : findSkin(skinId)?.polarity) === 'dark'
  if (boundIsDark) {
    syncingInternally = true
    boundIsDark.value = targetDark
    void nextTick(() => {
      syncingInternally = false
    })
  } else {
    root.classList.toggle('dark', targetDark)
  }
}

function persistState() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(SKIN_STORAGE_KEY, skinState.skinId)
    window.localStorage.setItem(SKIN_LIGHT_KEY, skinState.lastLightId)
    window.localStorage.setItem(SKIN_DARK_KEY, skinState.lastDarkId)
    if (skinState.customPalette) {
      window.localStorage.setItem(CUSTOM_PALETTE_KEY, JSON.stringify(skinState.customPalette))
    } else {
      window.localStorage.removeItem(CUSTOM_PALETTE_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

function canUseViewTransition() {
  return (
    typeof document !== 'undefined' &&
    'startViewTransition' in document &&
    window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches
  )
}

async function runWithRadialTransition(
  mutate: () => void,
  origin?: { clientX?: number; clientY?: number } | MouseEvent,
) {
  if (!canUseViewTransition()) {
    mutate()
    return
  }

  const x =
    typeof origin?.clientX === 'number' && origin.clientX > 0
      ? origin.clientX
      : window.innerWidth - 96
  const y = typeof origin?.clientY === 'number' && origin.clientY > 0 ? origin.clientY : 32
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  document.documentElement.classList.add('skin-transitioning')
  try {
    // @ts-expect-error View Transitions API
    const transition = document.startViewTransition(async () => {
      mutate()
      await nextTick()
    })
    await transition.ready
    document.documentElement.animate(
      {
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
      },
      {
        duration: 300,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
      },
    )
    await transition.finished
  } catch {
    // Fallback already applied inside mutate()
  } finally {
    document.documentElement.classList.remove('skin-transitioning')
  }
}

export async function applySkin(
  id: SiteSkinDef['id'],
  event?: MouseEvent | { clientX?: number; clientY?: number },
) {
  const def = findSkin(id)
  if (!def) return
  if (!skinState.customPalette && skinState.skinId === id) return

  await runWithRadialTransition(() => {
    skinState.skinId = def.id
    skinState.customPalette = null
    if (def.polarity === 'light') skinState.lastLightId = def.id
    else skinState.lastDarkId = def.id
    applyDomState(def.id, null)
    persistState()
  }, event)
}

export async function togglePolarity(event?: MouseEvent | { clientX?: number; clientY?: number }) {
  const nextId = activePolarity.value === 'dark' ? skinState.lastLightId : skinState.lastDarkId
  await applySkin(nextId, event)
}

export async function applyCustomPalette(
  input: CustomPaletteInput,
  event?: MouseEvent | { clientX?: number; clientY?: number },
) {
  const built = buildCustomPaletteVars(input)
  await runWithRadialTransition(() => {
    skinState.customPalette = built
    applyDomState(skinState.skinId, built)
    persistState()
  }, event)
}

export async function clearCustomPalette(
  event?: MouseEvent | { clientX?: number; clientY?: number },
) {
  if (!skinState.customPalette) return
  await runWithRadialTransition(() => {
    skinState.customPalette = null
    applyDomState(skinState.skinId, null)
    persistState()
  }, event)
}

export function initSiteSkin(isDarkRef: Ref<boolean>) {
  boundIsDark = isDarkRef
  if (typeof window === 'undefined') return

  if (!skinState.initialized) {
    try {
      const savedLight = findSkin(window.localStorage.getItem(SKIN_LIGHT_KEY))
      if (savedLight?.polarity === 'light') skinState.lastLightId = savedLight.id

      const savedDark = findSkin(window.localStorage.getItem(SKIN_DARK_KEY))
      if (savedDark?.polarity === 'dark') skinState.lastDarkId = savedDark.id

      const savedSkin = findSkin(window.localStorage.getItem(SKIN_STORAGE_KEY))
      if (savedSkin) {
        skinState.skinId = savedSkin.id
      } else {
        skinState.skinId = isDarkRef.value ? DEFAULT_DARK_SKIN : DEFAULT_LIGHT_SKIN
      }

      const rawCustom = window.localStorage.getItem(CUSTOM_PALETTE_KEY)
      if (rawCustom) {
        const parsed = JSON.parse(rawCustom) as Partial<CustomPaletteState>
        if (
          parsed &&
          typeof parsed.id === 'string' &&
          typeof parsed.name === 'string' &&
          Array.isArray(parsed.swatches) &&
          parsed.swatches.length === 3
        ) {
          skinState.customPalette = buildCustomPaletteVars({
            id: parsed.id,
            name: parsed.name,
            group: parsed.group,
            swatches: parsed.swatches as [string, string, string],
          })
        }
      }
    } catch {
      skinState.skinId = isDarkRef.value ? DEFAULT_DARK_SKIN : DEFAULT_LIGHT_SKIN
    }

    skinState.initialized = true
    applyDomState(skinState.skinId, skinState.customPalette)

    watch(isDarkRef, (darkVal) => {
      if (syncingInternally) return
      const currentPol = activePolarity.value
      if ((darkVal && currentPol === 'dark') || (!darkVal && currentPol === 'light')) return
      const nextId = darkVal ? skinState.lastDarkId : skinState.lastLightId
      skinState.skinId = nextId
      skinState.customPalette = null
      applyDomState(nextId, null)
      persistState()
    })
  } else {
    applyDomState(skinState.skinId, skinState.customPalette)
  }
}
