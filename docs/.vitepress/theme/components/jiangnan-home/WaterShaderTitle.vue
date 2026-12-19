<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { JiangnanScene } from './scenes'
import { resolveSceneImage } from './scenes'
import { loadSceneImage } from './imageCache'
import { prefersReducedMotion } from './useRainTransition'

const props = defineProps<{
  eyebrow: string
  line1: string
  line2: string
  scene: JiangnanScene
  ready: boolean
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const shaderActive = ref(false)

let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let vertexBuffer: WebGLBuffer | null = null
let textTexture: WebGLTexture | null = null
let bgTexture: WebGLTexture | null = null
let textCanvas: HTMLCanvasElement | null = null
let rafId = 0
let idleHandle = 0
let paused = false
let destroyed = false
let initialized = false
let resizeObserver: ResizeObserver | null = null
let texelX = 1 / 512
let texelY = 1 / 160
let startTime = 0
let pointerTarget = { x: 0.35, y: 0.45 }
let pointerCurrent = { x: 0.35, y: 0.45 }

const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTextTex;
  uniform sampler2D uBgTex;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uTexel;

  void main() {
    vec4 center = texture2D(uTextTex, vUv);
    float alpha = center.a;
    if (alpha < 0.015) discard;

    float aL = texture2D(uTextTex, vUv - vec2(uTexel.x * 2.2, 0.0)).a;
    float aR = texture2D(uTextTex, vUv + vec2(uTexel.x * 2.2, 0.0)).a;
    float aU = texture2D(uTextTex, vUv - vec2(0.0, uTexel.y * 2.2)).a;
    float aD = texture2D(uTextTex, vUv + vec2(0.0, uTexel.y * 2.2)).a;

    vec2 grad = vec2(aR - aL, aD - aU);
    float edgeMag = clamp(length(grad) * 1.45, 0.0, 1.0);
    float innerCore = smoothstep(0.15, 0.85, alpha);

    float wave1 = sin(vUv.x * 16.0 - uTime * 1.35 + vUv.y * 6.0);
    float wave2 = cos(vUv.y * 13.0 + uTime * 1.05 - vUv.x * 8.0);
    vec2 flow = vec2(wave1, wave2) * 0.014;

    float distToPointer = distance(vUv, uPointer);
    float pointerGlow = exp(-distToPointer * distToPointer * 9.5);

    vec2 refractUv = clamp(
      vec2(0.32 + vUv.x * 0.48, 0.22 + vUv.y * 0.42) + grad * 0.035 + flow,
      0.01,
      0.99
    );
    vec3 refractedScene = texture2D(uBgTex, refractUv).rgb;
    vec3 waterBody = mix(refractedScene * 1.45 + vec3(0.22, 0.36, 0.37), vec3(0.84, 0.94, 0.94), 0.56);

    float sweep = smoothstep(0.68, 1.0, sin((vUv.x * 3.8 - vUv.y * 1.4) - uTime * 0.72) * 0.5 + 0.5);
    vec3 rimColor = mix(vec3(0.76, 0.96, 0.96), vec3(0.95, 0.89, 0.74), sweep * 0.28);

    float dirRim = clamp(dot(normalize(grad + vec2(0.0001)), normalize(vec2(-0.65, -0.75))), 0.0, 1.0);
    vec3 finalCol = waterBody;
    finalCol += rimColor * edgeMag * (0.42 + dirRim * 0.38);
    finalCol += vec3(0.84, 0.97, 0.97) * sweep * 0.14 * innerCore;
    finalCol += vec3(0.92, 0.98, 0.96) * pointerGlow * 0.24;

    gl_FragColor = vec4(finalCol, alpha * 0.96);
  }
`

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

function createLinearTexture(context: WebGLRenderingContext): WebGLTexture | null {
  const tex = context.createTexture()
  if (!tex) return null
  context.bindTexture(context.TEXTURE_2D, tex)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR)
  context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR)
  return tex
}

function paintTitleCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number,
  line1: string,
  line2: string,
) {
  canvas.width = Math.max(2, Math.floor(width * dpr))
  canvas.height = Math.max(2, Math.floor(height * dpr))
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.scale(dpr, dpr)
  ctx.textBaseline = 'top'
  ctx.textAlign = 'left'
  ctx.fillStyle = '#ffffff'

  const serifStack =
    '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif'
  const size1 = Math.min(Math.max(width * 0.095, 34), 56)
  const size2 = Math.min(Math.max(width * 0.068, 24), 40)

  ctx.font = `600 ${size1}px ${serifStack}`
  ctx.fillText(line1, 2, 4)

  ctx.font = `500 ${size2}px ${serifStack}`
  ctx.fillText(line2, 2, size1 + 16)
}

function loadBgImage(scene: JiangnanScene) {
  if (!gl || !bgTexture || destroyed) return
  const url = resolveSceneImage(scene)
  loadSceneImage(url)
    .then((img) => {
      if (!gl || !bgTexture || destroyed) return
      gl.bindTexture(gl.TEXTURE_2D, bgTexture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    })
    .catch(() => {
      // Keep fallback tint
    })
}

function syncSize() {
  if (destroyed || !gl || !canvasRef.value || !containerRef.value || !textCanvas || !textTexture) {
    return
  }
  const rect = containerRef.value.getBoundingClientRect()
  const width = Math.max(260, Math.round(rect.width))
  const height = Math.max(108, Math.round(rect.height))
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75)

  const pxW = Math.max(2, Math.floor(width * dpr))
  const pxH = Math.max(2, Math.floor(height * dpr))
  canvasRef.value.width = pxW
  canvasRef.value.height = pxH
  gl.viewport(0, 0, pxW, pxH)

  paintTitleCanvas(textCanvas, width, height, dpr, props.line1, props.line2)
  gl.bindTexture(gl.TEXTURE_2D, textTexture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas)

  texelX = 1 / Math.max(1, pxW)
  texelY = 1 / Math.max(1, pxH)
}

function renderFrame(now: number) {
  if (destroyed) return
  rafId = window.requestAnimationFrame(renderFrame)
  if (paused || !gl || !program || !textTexture || !bgTexture) return

  pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.08
  pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.08

  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.useProgram(program)

  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, textTexture)
  gl.uniform1i(gl.getUniformLocation(program, 'uTextTex'), 0)

  gl.activeTexture(gl.TEXTURE1)
  gl.bindTexture(gl.TEXTURE_2D, bgTexture)
  gl.uniform1i(gl.getUniformLocation(program, 'uBgTex'), 1)

  gl.uniform1f(gl.getUniformLocation(program, 'uTime'), (now - startTime) * 0.001)
  gl.uniform2f(gl.getUniformLocation(program, 'uPointer'), pointerCurrent.x, pointerCurrent.y)
  gl.uniform2f(gl.getUniformLocation(program, 'uTexel'), texelX, texelY)

  gl.drawArrays(gl.TRIANGLES, 0, 6)
}

function handlePointerMove(event: PointerEvent) {
  const el = containerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return
  pointerTarget.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  pointerTarget.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  paused = document.hidden
}

function initShader() {
  if (initialized || destroyed || typeof window === 'undefined') return
  if (prefersReducedMotion()) return
  const container = containerRef.value
  const canvas = canvasRef.value
  if (!container || !canvas) return

  initialized = true

  const context =
    canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      depth: false,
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

  const posLoc = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(posLoc)
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

  textCanvas = document.createElement('canvas')
  textTexture = createLinearTexture(gl)
  bgTexture = createLinearTexture(gl)
  if (!textTexture || !bgTexture) return

  gl.bindTexture(gl.TEXTURE_2D, bgTexture)
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([26, 62, 65, 255]),
  )

  syncSize()
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!destroyed) syncSize()
    })
  }

  loadBgImage(props.scene)

  resizeObserver = new ResizeObserver(() => syncSize())
  resizeObserver.observe(container)

  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  paused = document.hidden

  shaderActive.value = true
  startTime = performance.now()
  rafId = window.requestAnimationFrame(renderFrame)
}

function scheduleShaderInit() {
  if (initialized || destroyed || typeof window === 'undefined') return
  if (prefersReducedMotion()) return
  if ('requestIdleCallback' in window) {
    idleHandle = window.requestIdleCallback(() => initShader(), { timeout: 1200 })
  } else {
    idleHandle = window.setTimeout(() => initShader(), 120)
  }
}

watch(
  () => props.scene.id,
  () => {
    loadBgImage(props.scene)
  },
)

watch(
  () => props.ready,
  (isReady) => {
    if (isReady) scheduleShaderInit()
  },
)

onMounted(() => {
  if (typeof window === 'undefined') return
  // Defer WebGL takeover until hero backdrop is ready (with short fallback) so SSR CSS title paints at 0ms
  if (props.ready) {
    scheduleShaderInit()
  } else {
    idleHandle = window.setTimeout(() => scheduleShaderInit(), 900)
  }
})

onBeforeUnmount(() => {
  destroyed = true
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
  if (idleHandle && typeof window !== 'undefined') {
    if ('cancelIdleCallback' in window) {
      window.cancelIdleCallback(idleHandle)
    } else {
      window.clearTimeout(idleHandle)
    }
    idleHandle = 0
  }
  resizeObserver?.disconnect()
  resizeObserver = null
  if (typeof window !== 'undefined') {
    window.removeEventListener('pointermove', handlePointerMove)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
  if (gl) {
    if (textTexture) gl.deleteTexture(textTexture)
    if (bgTexture) gl.deleteTexture(bgTexture)
    if (vertexBuffer) gl.deleteBuffer(vertexBuffer)
    if (program) gl.deleteProgram(program)
    gl = null
    program = null
    vertexBuffer = null
    textTexture = null
    bgTexture = null
  }
  textCanvas = null
})
</script>

<template>
  <div class="jn-title-wrap">
    <p class="jn-title-eyebrow">
      <span class="jn-seal-dot" aria-hidden="true"></span>
      <span>{{ eyebrow }}</span>
    </p>
    <div ref="containerRef" class="jn-title-stage" :class="{ 'is-shader': shaderActive }">
      <canvas ref="canvasRef" class="jn-title-canvas" aria-hidden="true"></canvas>
      <h1 class="jn-title-fallback" :class="{ 'is-sr-only': shaderActive }">
        <span class="jn-title-line1">{{ line1 }}</span>
        <span class="jn-title-line2">{{ line2 }}</span>
      </h1>
    </div>
  </div>
</template>

<style scoped lang="scss">
.jn-title-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.jn-title-eyebrow {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  letter-spacing: 0.24em;
  color: rgba(214, 232, 232, 0.82);
  font-weight: 400;
}

.jn-seal-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: #b84336;
  box-shadow: 0 0 10px rgba(184, 67, 54, 0.65);
  flex-shrink: 0;
}

.jn-title-stage {
  position: relative;
  width: 100%;
  min-height: 118px;
}

.jn-title-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.45s ease;
}

.jn-title-stage.is-shader .jn-title-canvas {
  opacity: 1;
}

.jn-title-fallback {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', 'SimSun', Georgia,
    serif;
  line-height: 1.24;
  letter-spacing: 0.04em;
  font-weight: 600;
  background: linear-gradient(120deg, #f0f8f8 0%, #b5e0de 46%, #e7f4f2 78%, #ebd5b0 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 14px rgba(126, 204, 200, 0.24));
  transition: opacity 0.45s ease;

  &.is-sr-only {
    opacity: 0;
    pointer-events: none;
    user-select: text;
  }
}

.jn-title-line1 {
  font-size: clamp(34px, 4.4vw, 56px);
}

.jn-title-line2 {
  font-size: clamp(23px, 2.8vw, 38px);
  font-weight: 500;
  letter-spacing: 0.06em;
}
</style>
