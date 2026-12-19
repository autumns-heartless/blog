<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { JiangnanScene } from './scenes'
import { prefersReducedMotion } from './useRainTransition'

const props = defineProps<{
  scene: JiangnanScene
  ready: boolean
}>()

interface RainDrop {
  x: number
  y: number
  len: number
  speed: number
  vx: number
  alpha: number
  width: number
  depth: 0 | 1 | 2
}

interface PondRipple {
  x: number
  y: number
  rx: number
  maxRx: number
  speed: number
  alpha: number
  rings: number
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
const enabled = ref(false)

let ctx: CanvasRenderingContext2D | null = null
let drops: RainDrop[] = []
let pondRipples: PondRipple[] = []
let rafId = 0
let paused = false
let destroyed = false
let lastFrame = 0
let rippleSpawnCooldown = 0
let width = 1440
let height = 900

function getLanternHotspot(): { x: number; y: number; r: number } {
  if (props.scene.id === 'osmanthus') {
    return { x: width * 0.78, y: height * 0.62, r: Math.min(width, height) * 0.32 }
  }
  if (props.scene.id === 'pond') {
    return { x: width * 0.86, y: height * 0.36, r: Math.min(width, height) * 0.22 }
  }
  // pavilion default
  return { x: width * 0.71, y: height * 0.42, r: Math.min(width, height) * 0.28 }
}

function createDrop(randomY: boolean): RainDrop {
  const r = Math.random()
  const depth: 0 | 1 | 2 = r < 0.48 ? 0 : r < 0.86 ? 1 : 2
  const intensity = props.scene.rainIntensity ?? 0.55

  if (depth === 0) {
    // Far fine mist-rain threads
    return {
      x: Math.random() * (width + 180) - 90,
      y: randomY ? Math.random() * height : -30 - Math.random() * 140,
      len: 14 + Math.random() * 14,
      speed: 280 + Math.random() * 110,
      vx: -38 - Math.random() * 18,
      alpha: (0.1 + Math.random() * 0.1) * (0.75 + intensity * 0.45),
      width: 0.75,
      depth,
    }
  }
  if (depth === 1) {
    // Mid-ground crisp slanted Jiangnan rain streaks
    return {
      x: Math.random() * (width + 220) - 110,
      y: randomY ? Math.random() * height : -40 - Math.random() * 180,
      len: 26 + Math.random() * 22,
      speed: 470 + Math.random() * 170,
      vx: -68 - Math.random() * 26,
      alpha: (0.16 + Math.random() * 0.16) * (0.75 + intensity * 0.45),
      width: 1.05,
      depth,
    }
  }
  // Occasional soft foreground rain streak
  return {
    x: Math.random() * (width + 240) - 120,
    y: randomY ? Math.random() * height : -60 - Math.random() * 220,
    len: 42 + Math.random() * 28,
    speed: 680 + Math.random() * 210,
    vx: -96 - Math.random() * 34,
    alpha: (0.14 + Math.random() * 0.12) * (0.75 + intensity * 0.45),
    width: 1.35,
    depth,
  }
}

function createPondRipple(): PondRipple {
  // Concentrate perspective ripples across the water / wet stone courtyard zone
  const pondTop = props.scene.id === 'osmanthus' ? 0.74 : 0.56
  const yNorm = pondTop + Math.random() * (0.97 - pondTop)
  const depthScale = 0.55 + ((yNorm - pondTop) / Math.max(0.05, 1 - pondTop)) * 0.85
  return {
    x: width * (0.08 + Math.random() * 0.86),
    y: height * yNorm,
    rx: 1.5,
    maxRx: (16 + Math.random() * 22) * depthScale,
    speed: (22 + Math.random() * 14) * depthScale,
    alpha: 0.24 + Math.random() * 0.18,
    rings: Math.random() > 0.45 ? 2 : 1,
  }
}

function syncDropCount() {
  const areaFactor = Math.min(1.25, Math.max(0.55, (width * height) / (1440 * 900)))
  const intensity = props.scene.rainIntensity ?? 0.55
  const target = Math.round((92 + intensity * 58) * areaFactor)
  while (drops.length < target) {
    drops.push(createDrop(true))
  }
  if (drops.length > target) {
    drops.length = target
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas || !ctx) return
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  width = Math.max(320, window.innerWidth)
  height = Math.max(320, window.innerHeight)
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  syncDropCount()
}

function render(now: number) {
  if (destroyed) return
  rafId = window.requestAnimationFrame(render)
  if (paused || !ctx) return

  const dt = Math.min(0.05, Math.max(0.004, (now - lastFrame) * 0.001))
  lastFrame = now

  ctx.clearRect(0, 0, width, height)

  const lantern = getLanternHotspot()

  // 1. Draw perspective-foreshortened raindrop rings on pond / wet courtyard surface
  rippleSpawnCooldown -= dt
  const spawnInterval =
    props.scene.id === 'osmanthus' ? 0.34 : 0.17 / Math.max(0.45, props.scene.rainIntensity)
  if (rippleSpawnCooldown <= 0 && pondRipples.length < 22) {
    pondRipples.push(createPondRipple())
    rippleSpawnCooldown = spawnInterval * (0.65 + Math.random() * 0.75)
  }

  const aliveRipples: PondRipple[] = []
  for (const r of pondRipples) {
    r.rx += r.speed * dt
    const p = r.rx / r.maxRx
    if (p >= 1) continue

    const fade = Math.pow(1 - p, 1.7)
    const a = r.alpha * fade

    // Subtle raindrop splash dot right at impact start
    if (p < 0.18) {
      ctx.beginPath()
      ctx.arc(r.x, r.y, 1.2 * (1 - p / 0.18), 0, Math.PI * 2)
      ctx.fillStyle = `rgba(222, 244, 243, ${(a * 1.4).toFixed(3)})`
      ctx.fill()
    }

    for (let i = 0; i < r.rings; i++) {
      const rx = r.rx - i * 6.5
      if (rx <= 1.2) continue
      const ry = rx * 0.33
      const ringAlpha = a * (i === 0 ? 1 : 0.55)
      ctx.beginPath()
      ctx.ellipse(r.x, r.y, rx, ry, 0, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(196, 232, 232, ${ringAlpha.toFixed(3)})`
      ctx.lineWidth = i === 0 ? 1 : 0.75
      ctx.stroke()
    }
    aliveRipples.push(r)
  }
  pondRipples = aliveRipples

  // 2. Draw multi-depth slanted Jiangnan rain streaks
  ctx.lineCap = 'round'
  for (let i = 0; i < drops.length; i++) {
    const d = drops[i]
    d.x += d.vx * dt
    d.y += d.speed * dt

    if (d.y - d.len > height || d.x < -140) {
      drops[i] = createDrop(false)
      continue
    }

    // Slightly soften rain directly behind left Hero text so typography stays effortless
    const inTextZone = d.x < width * 0.42 && d.y > height * 0.12 && d.y < height * 0.54
    const textFactor = inTextZone ? 0.52 : 1.0

    // Warm golden rain glint when passing near glowing lantern / window
    const dxL = d.x - lantern.x
    const dyL = d.y - lantern.y
    const distL = Math.hypot(dxL, dyL)
    const warmMix = Math.max(0, 1 - distL / lantern.r)

    const rCol = Math.round(206 + warmMix * 36)
    const gCol = Math.round(232 - warmMix * 16)
    const bCol = Math.round(234 - warmMix * 84)
    const alpha = Math.min(0.46, d.alpha * textFactor * (1 + warmMix * 0.45))

    const normLen = d.len / Math.hypot(d.vx, d.speed)
    const x2 = d.x - d.vx * normLen
    const y2 = d.y - d.speed * normLen

    ctx.beginPath()
    ctx.moveTo(d.x, d.y)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`
    ctx.lineWidth = d.width
    ctx.stroke()
  }
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  paused = document.hidden
  if (!paused) {
    lastFrame = performance.now()
  }
}

watch(
  () => props.scene.id,
  () => {
    if (enabled.value) {
      syncDropCount()
    }
  },
)

onMounted(() => {
  if (typeof window === 'undefined') return
  if (prefersReducedMotion()) return

  enabled.value = true
  window.requestAnimationFrame(() => {
    const canvas = canvasRef.value
    if (!canvas || destroyed) return
    ctx = canvas.getContext('2d')
    if (!ctx) return
    resize()
    // Seed a handful of initial pond ripples so rain atmosphere is immediate on load
    for (let i = 0; i < 7; i++) {
      const r = createPondRipple()
      r.rx = r.maxRx * Math.random() * 0.7
      pondRipples.push(r)
    }
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    paused = document.hidden
    lastFrame = performance.now()
    rafId = window.requestAnimationFrame(render)
  })
})

onBeforeUnmount(() => {
  destroyed = true
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
  drops = []
  pondRipples = []
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', resize)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
  ctx = null
})
</script>

<template>
  <canvas
    v-if="enabled"
    ref="canvasRef"
    class="jn-ambient-rain"
    :class="{ 'is-visible': props.ready }"
    aria-hidden="true"
  ></canvas>
</template>

<style scoped lang="scss">
.jn-ambient-rain {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.65s ease;

  &.is-visible {
    opacity: 1;
  }
}
</style>
