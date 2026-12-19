<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { JiangnanScene } from './scenes'
import { isConstrainedNetwork, resolveSceneImage } from './scenes'
import { loadSceneImage, registerLoadedImage } from './imageCache'
import { prefersReducedMotion } from './useRainTransition'

const props = defineProps<{
  scenes: JiangnanScene[]
  activeIndex: number
  transitionDurationMs?: number
}>()

const emit = defineEmits<{
  transitionEnd: []
  backdropReady: []
}>()

const heroImgRef = ref<HTMLImageElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const webglReady = ref(false)
const heroLoaded = ref(false)
const reducedMotion = ref(false)
const effectState = ref<'idle' | 'transition'>('idle')
const outgoingIndex = ref<number | null>(null)
const transitionProgress = ref(1)
const panX = ref(0)
const panY = ref(0)

const currentScene = computed(() => props.scenes[props.activeIndex] ?? props.scenes[0])
const outgoingScene = computed(() =>
  outgoingIndex.value !== null ? props.scenes[outgoingIndex.value] ?? null : null,
)
const constrainedNet = ref(isConstrainedNetwork())
const currentSrcset = computed(() =>
  constrainedNet.value
    ? undefined
    : `${currentScene.value.mobileImage} 768w, ${currentScene.value.image} 1248w`,
)
const preferredHeroSrc = computed(() =>
  constrainedNet.value ? currentScene.value.mobileImage : currentScene.value.image,
)
const lqipStyle = computed(() => ({
  backgroundImage: `url(${currentScene.value.lqip})`,
}))
const stageTransformStyle = computed(() => {
  if (reducedMotion.value) return {}
  return {
    transform: `translate3d(${panX.value.toFixed(2)}px, ${panY.value.toFixed(
      2,
    )}px, 0) scale(1.025)`,
  }
})

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_texFrom;
  uniform sampler2D u_texTo;
  uniform vec2 u_resolution;
  uniform vec2 u_fromSize;
  uniform vec2 u_toSize;
  uniform float u_progress;
  uniform float u_time;
  uniform vec2 u_rippleOrigin;

  vec2 coverUv(vec2 uv, vec2 canvasRes, vec2 texRes) {
    float canvasAspect = canvasRes.x / max(canvasRes.y, 1.0);
    float texAspect = texRes.x / max(texRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (canvasAspect > texAspect) {
      scale.y = texAspect / canvasAspect;
    } else {
      scale.x = canvasAspect / texAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 delta = (v_uv - u_rippleOrigin) * aspect;
    float reach = length(max(u_rippleOrigin, 1.0 - u_rippleOrigin) * aspect);
    float radius = u_progress * max(1.5, reach + 0.24) - 0.12;
    float distanceToWave = length(delta) - radius;

    // Restrained Gaussian wavefront packet matching natural optical water refraction
    float envelope = sin(u_progress * 3.14159265);
    float front = exp(-distanceToWave * distanceToWave * 150.0);
    float blend = u_progress <= 0.0
      ? 0.0
      : (u_progress >= 1.0 ? 1.0 : 1.0 - smoothstep(-0.08, 0.08, distanceToWave));

    vec2 displacement =
      normalize(delta + vec2(0.0001)) * sin(distanceToWave * 65.0) * 0.024 * front * envelope;
    vec2 dispUv = vec2(displacement.x / max(aspect.x, 0.1), displacement.y);

    // Subtle living water breathing sway in lower pond region
    float waterBreath = smoothstep(0.52, 0.98, v_uv.y);
    vec2 ambientSway = vec2(
      sin(v_uv.y * 18.0 + u_time * 0.8) * 0.0012,
      cos(v_uv.x * 14.0 + u_time * 0.6) * 0.0009
    ) * waterBreath;

    vec2 uvFrom = coverUv(clamp(v_uv + dispUv + ambientSway, 0.002, 0.998), u_resolution, u_fromSize);
    vec2 uvTo = coverUv(clamp(v_uv - dispUv * 0.7 + ambientSway, 0.002, 0.998), u_resolution, u_toSize);

    vec3 colFrom = texture2D(u_texFrom, uvFrom).rgb;
    vec3 colTo = texture2D(u_texTo, uvTo).rgb;
    vec3 color = mix(colFrom, colTo, blend);

    // Whisper-subtle teal water glint along the narrow wavefront (max 7.5%)
    float glint = front * 0.075 * envelope;
    color += vec3(0.35, 0.80, 0.78) * glint;

    // Gentle misty Jiangnan veil over distant eaves
    float mist = 0.5 + 0.5 * sin(v_uv.x * 3.0 + u_time * 0.2 + sin(v_uv.y * 2.2 - u_time * 0.14));
    float upperMist = smoothstep(0.76, 0.06, v_uv.y);
    color = mix(color, vec3(0.46, 0.61, 0.62), mist * 0.055 * (0.4 + 0.6 * upperMist));

    // Deep celadon-ink atmospheric scrim for effortless text contrast
    float leftScrim = smoothstep(0.78, 0.02, v_uv.x);
    float bottomScrim = smoothstep(0.28, 1.0, v_uv.y);
    float topScrim = smoothstep(0.22, 0.0, v_uv.y);
    vec3 deepInk = vec3(0.043, 0.105, 0.118);

    color = mix(color, deepInk, leftScrim * 0.58);
    color = mix(color, deepInk, bottomScrim * 0.30);
    color = mix(color, deepInk, topScrim * 0.24);

    gl_FragColor = vec4(color, 1.0);
  }
`

let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let vertexBuffer: WebGLBuffer | null = null
let rafId = 0
let paused = false
let destroyed = false
let startTime = 0
let transitionStart = 0
let pausedAt = 0
let isTransitioning = false
let fallbackTransitionTimer: number | null = null
let nextPreloadTimer: number | null = null
let readyEmitted = false
let fromIndex = props.activeIndex
let toIndex = props.activeIndex

let pointerOrigin: [number, number] = [0.53, 0.62]
let lockedOrigin: [number, number] = [0.53, 0.62]

interface TextureEntry {
  texture: WebGLTexture
  width: number
  height: number
  loaded: boolean
}

const textures = new Map<number, TextureEntry>()

function getTransitionDuration(): number {
  return props.transitionDurationMs ?? 3000
}

function notifyBackdropReady() {
  if (readyEmitted) return
  readyEmitted = true
  emit('backdropReady')
}

function scheduleNextScenePreload(currentIdx: number) {
  if (destroyed || typeof window === 'undefined' || props.scenes.length <= 1) return
  if (nextPreloadTimer !== null) {
    window.clearTimeout(nextPreloadTimer)
    nextPreloadTimer = null
  }
  const nextIdx = (currentIdx + 1) % props.scenes.length
  if (textures.get(nextIdx)?.loaded) return

  // Strictly preload ONLY the upcoming scene after the current scene is painted & browser is idle
  nextPreloadTimer = window.setTimeout(() => {
    nextPreloadTimer = null
    if (destroyed || document.hidden) return
    const run = () => {
      if (!destroyed && !document.hidden) {
        loadSceneTexture(nextIdx)
      }
    }
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 2200 })
    } else {
      run()
    }
  }, 1600)
}

function compileShader(
  context: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = context.createShader(type)
  if (!shader) return null
  context.shaderSource(shader, source)
  context.compileShader(shader)
  if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
    context.deleteShader(shader)
    return null
  }
  return shader
}

function createPlaceholderTexture(context: WebGLRenderingContext): TextureEntry | null {
  const texture = context.createTexture()
  if (!texture) return null
  context.bindTexture(context.TEXTURE_2D, texture)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR)
  context.texImage2D(
    context.TEXTURE_2D,
    0,
    context.RGBA,
    1,
    1,
    0,
    context.RGBA,
    context.UNSIGNED_BYTE,
    new Uint8Array([14, 30, 33, 255]),
  )
  return { texture, width: 16, height: 9, loaded: false }
}

function uploadImageToEntry(index: number, entry: TextureEntry, img: HTMLImageElement) {
  if (!gl || destroyed) return
  gl.bindTexture(gl.TEXTURE_2D, entry.texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
  entry.width = img.naturalWidth || 1344
  entry.height = img.naturalHeight || 756
  entry.loaded = true
  if (index === props.activeIndex) {
    heroLoaded.value = true
    webglReady.value = true
    notifyBackdropReady()
    scheduleNextScenePreload(index)
  }
}

function loadSceneTexture(index: number, alreadyLoadedImg?: HTMLImageElement | null) {
  if (!gl || destroyed) return
  const existing = textures.get(index)
  if (existing?.loaded) {
    if (index === props.activeIndex) {
      webglReady.value = true
      notifyBackdropReady()
      scheduleNextScenePreload(index)
    }
    return
  }

  const scene = props.scenes[index]
  if (!scene) return

  let entry = existing
  if (!entry) {
    const created = createPlaceholderTexture(gl)
    if (!created) return
    textures.set(index, created)
    entry = created
  }

  const url = resolveSceneImage(scene)
  if (alreadyLoadedImg && alreadyLoadedImg.complete && alreadyLoadedImg.naturalWidth > 0) {
    registerLoadedImage(alreadyLoadedImg.currentSrc || url, alreadyLoadedImg)
    registerLoadedImage(url, alreadyLoadedImg)
    uploadImageToEntry(index, entry, alreadyLoadedImg)
    return
  }

  loadSceneImage(url)
    .then((img) => {
      if (!gl || destroyed || !entry) return
      uploadImageToEntry(index, entry, img)
    })
    .catch(() => {
      // Keep SSR hero / LQIP fallback cleanly on load error
    })
}

function handleHeroImgLoad(event: Event) {
  const img = event.target as HTMLImageElement | null
  heroLoaded.value = true
  if (img && img.complete && img.naturalWidth > 0) {
    const url = resolveSceneImage(currentScene.value)
    registerLoadedImage(img.currentSrc || url, img)
    registerLoadedImage(url, img)
    if (gl && props.activeIndex === 0 && !textures.get(0)?.loaded) {
      loadSceneTexture(0, img)
    }
  }
  notifyBackdropReady()
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas || !gl) return
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const width = Math.max(1, Math.floor(window.innerWidth * dpr))
  const height = Math.max(1, Math.floor(window.innerHeight * dpr))
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  gl.viewport(0, 0, canvas.width, canvas.height)
}

function finishTransition() {
  isTransitioning = false
  fromIndex = toIndex
  outgoingIndex.value = null
  transitionProgress.value = 1
  effectState.value = 'idle'
  scheduleNextScenePreload(toIndex)
  emit('transitionEnd')
}

function renderFrame(now: number) {
  if (destroyed || paused || !gl || !program) return

  const elapsed = (now - startTime) * 0.001
  let easedProgress = 1.0
  if (isTransitioning) {
    const raw = Math.min(1, Math.max(0, (now - transitionStart) / getTransitionDuration()))
    if (raw >= 1) {
      easedProgress = 1.0
      finishTransition()
    } else {
      easedProgress = raw * raw * (3 - 2 * raw)
      transitionProgress.value = easedProgress
    }
  }

  const fromEntry = textures.get(fromIndex) ?? textures.get(toIndex)
  const toEntry = textures.get(toIndex) ?? fromEntry
  if (fromEntry && toEntry) {
    gl.useProgram(program)

    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, fromEntry.texture)
    gl.uniform1i(gl.getUniformLocation(program, 'u_texFrom'), 0)

    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, toEntry.texture)
    gl.uniform1i(gl.getUniformLocation(program, 'u_texTo'), 1)

    const canvas = canvasRef.value
    gl.uniform2f(
      gl.getUniformLocation(program, 'u_resolution'),
      canvas?.width ?? 1,
      canvas?.height ?? 1,
    )
    gl.uniform2f(gl.getUniformLocation(program, 'u_fromSize'), fromEntry.width, fromEntry.height)
    gl.uniform2f(gl.getUniformLocation(program, 'u_toSize'), toEntry.width, toEntry.height)
    gl.uniform1f(gl.getUniformLocation(program, 'u_progress'), easedProgress)
    gl.uniform1f(gl.getUniformLocation(program, 'u_time'), elapsed)
    gl.uniform2f(gl.getUniformLocation(program, 'u_rippleOrigin'), lockedOrigin[0], lockedOrigin[1])

    gl.drawArrays(gl.TRIANGLES, 0, 6)
  }

  rafId = window.requestAnimationFrame(renderFrame)
}

function startLoop() {
  if (destroyed || paused || rafId || !gl) return
  rafId = window.requestAnimationFrame(renderFrame)
}

function stopLoop() {
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
}

function updatePointerOrigin(event: PointerEvent) {
  if (reducedMotion.value || paused || event.pointerType === 'touch') return
  const width = Math.max(window.innerWidth, 1)
  const height = Math.max(window.innerHeight, 1)
  const ux = Math.min(1, Math.max(0, event.clientX / width))
  const uy = Math.min(1, Math.max(0, event.clientY / height))
  pointerOrigin = [ux, uy]

  const target = event.target as HTMLElement | null
  if (target?.closest('button, input, form, a')) return
  const nx = ux * 2 - 1
  const ny = uy * 2 - 1
  panX.value = nx * -5
  panY.value = ny * -4
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  if (document.hidden) {
    paused = true
    pausedAt = performance.now()
    stopLoop()
  } else {
    if (paused && pausedAt > 0 && isTransitioning) {
      transitionStart += performance.now() - pausedAt
    }
    paused = false
    pausedAt = 0
    if (!reducedMotion.value && gl) {
      startLoop()
    }
  }
}

watch(
  () => props.activeIndex,
  (nextIndex, prevIndex) => {
    if (nextIndex === prevIndex) return
    if (fallbackTransitionTimer !== null) {
      window.clearTimeout(fallbackTransitionTimer)
      fallbackTransitionTimer = null
    }

    if (!gl || reducedMotion.value) {
      fromIndex = nextIndex
      toIndex = nextIndex
      outgoingIndex.value = prevIndex
      transitionProgress.value = 1
      effectState.value = 'transition'
      fallbackTransitionTimer = window.setTimeout(() => {
        fallbackTransitionTimer = null
        finishTransition()
      }, 900)
      return
    }

    loadSceneTexture(nextIndex)
    fromIndex = toIndex
    toIndex = nextIndex
    outgoingIndex.value = fromIndex
    lockedOrigin = [pointerOrigin[0], pointerOrigin[1]]
    transitionProgress.value = 0
    transitionStart = performance.now()
    isTransitioning = true
    effectState.value = 'transition'
    if (!paused) startLoop()
  },
)

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion.value = prefersReducedMotion()

  const domImg = heroImgRef.value
  if (domImg && domImg.complete && domImg.naturalWidth > 0) {
    heroLoaded.value = true
    notifyBackdropReady()
  }

  if (reducedMotion.value) return

  const canvas = canvasRef.value
  if (!canvas) return

  const context =
    canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: 'default',
    }) || (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null)

  if (!context) return
  gl = context

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  if (!vs || !fs) {
    gl = null
    return
  }

  program = gl.createProgram()
  if (!program) {
    gl = null
    return
  }

  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.deleteShader(vs)
  gl.deleteShader(fs)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    program = null
    gl = null
    return
  }

  vertexBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  )

  const posLoc = gl.getAttribLocation(program, 'a_pos')
  gl.enableVertexAttribArray(posLoc)
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

  resizeCanvas()
  fromIndex = props.activeIndex
  toIndex = props.activeIndex
  // Reuse the SSR-discovered <img> immediately if already decoded, avoiding any duplicate fetch
  loadSceneTexture(props.activeIndex, domImg)

  startTime = performance.now()
  window.addEventListener('resize', resizeCanvas, { passive: true })
  window.addEventListener('pointermove', updatePointerOrigin, { passive: true })
  window.addEventListener('pointerdown', updatePointerOrigin, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  paused = document.hidden
  if (!paused) startLoop()
})

onBeforeUnmount(() => {
  destroyed = true
  stopLoop()
  if (fallbackTransitionTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(fallbackTransitionTimer)
    fallbackTransitionTimer = null
  }
  if (nextPreloadTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(nextPreloadTimer)
    nextPreloadTimer = null
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', resizeCanvas)
    window.removeEventListener('pointermove', updatePointerOrigin)
    window.removeEventListener('pointerdown', updatePointerOrigin)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
  if (gl) {
    textures.forEach((entry) => gl?.deleteTexture(entry.texture))
    textures.clear()
    if (vertexBuffer) gl.deleteBuffer(vertexBuffer)
    if (program) gl.deleteProgram(program)
    gl = null
    program = null
    vertexBuffer = null
  }
})
</script>

<template>
  <div
    class="jn-backdrop"
    :data-scene="currentScene.id"
    :data-effect="effectState"
    aria-hidden="true"
  >
    <div class="jn-backdrop__stage" :style="stageTransformStyle">
      <!-- 0ms instant blurred LQIP layer eliminates blank dark void on first paint -->
      <div class="jn-backdrop__lqip" :style="lqipStyle"></div>

      <!-- SSR-rendered LCP hero image discovered immediately by browser preload scanner -->
      <img
        ref="heroImgRef"
        class="jn-backdrop__hero"
        :class="{ 'is-loaded': heroLoaded }"
        :src="preferredHeroSrc"
        :srcset="currentSrcset"
        sizes="100vw"
        width="1248"
        height="702"
        fetchpriority="high"
        decoding="async"
        alt=""
        @load="handleHeroImgLoad"
      />

      <canvas
        v-if="!reducedMotion"
        ref="canvasRef"
        class="jn-backdrop__canvas"
        :class="{ 'is-ready': webglReady }"
      ></canvas>
    </div>

    <div class="jn-backdrop__tones">
      <div
        v-if="outgoingScene"
        class="jn-backdrop__tone"
        :style="{
          backgroundImage: outgoingScene.toneGradient,
          opacity: (1 - transitionProgress).toFixed(3),
        }"
      ></div>
      <div
        class="jn-backdrop__tone"
        :style="{
          backgroundImage: currentScene.toneGradient,
          opacity: transitionProgress.toFixed(3),
        }"
      ></div>
    </div>

    <div class="jn-backdrop__scrim"></div>
  </div>
</template>

<style scoped lang="scss">
.jn-backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: #0b191c;
}

.jn-backdrop__stage {
  position: absolute;
  inset: 0;
  will-change: transform;
  transition: transform 0.7s ease-out;
}

.jn-backdrop__lqip {
  position: absolute;
  inset: -24px;
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  filter: blur(22px) saturate(1.08);
  transform: scale(1.06);
}

.jn-backdrop__hero {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  display: block;
  opacity: 1;
}

.jn-backdrop__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 0.45s ease;

  &.is-ready {
    opacity: 1;
  }
}

.jn-backdrop__tones {
  position: absolute;
  inset: 0;
  isolation: isolate;
  pointer-events: none;
}

.jn-backdrop__tone {
  position: absolute;
  inset: 0;
  mix-blend-mode: plus-lighter;
}

.jn-backdrop__scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 76% 36%, rgba(227, 181, 110, 0.06), transparent 44%),
    linear-gradient(
      96deg,
      rgba(9, 22, 25, 0.78) 0%,
      rgba(12, 29, 32, 0.52) 44%,
      rgba(12, 29, 32, 0.24) 76%,
      rgba(9, 22, 25, 0.42) 100%
    ),
    linear-gradient(180deg, rgba(9, 22, 25, 0.44) 0%, transparent 24%, rgba(9, 22, 25, 0.68) 100%);
}

@media (prefers-reduced-motion: reduce) {
  .jn-backdrop__stage {
    transition: none;
    transform: none !important;
  }
}
</style>
