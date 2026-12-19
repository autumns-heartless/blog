<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion } from './useRainTransition'

interface Wave {
  x: number
  y: number
  createdAt: number
  strength: number
}

const MAX_WAVES = 10
const LIFETIME_SEC = 2.8
const FRAME_INTERVAL_MS = 1000 / 30

const canvasRef = ref<HTMLCanvasElement | null>(null)
const enabled = ref(false)

let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let vertexBuffer: WebGLBuffer | null = null
let waves: Wave[] = []
let rafId = 0
let paused = false
let destroyed = false
let lastFrameTime = 0
let lastMoveX = -999
let lastMoveY = -999
let lastMoveTime = 0
const packedWaves = new Float32Array(MAX_WAVES * 4)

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

  uniform vec2 u_resolution;
  uniform vec4 u_waves[${MAX_WAVES}];

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 slope = vec2(0.0);
    float activity = 0.0;

    for (int i = 0; i < ${MAX_WAVES}; i++) {
      vec4 wave = u_waves[i];
      if (wave.w <= 0.001) continue;

      vec2 delta = (v_uv - wave.xy) * aspect;
      float dist = length(delta);
      float front = 0.014 + wave.z * 0.16;
      float width = 0.025 + wave.z * 0.015;
      float offset = dist - front;

      if (abs(offset) > width * 3.0) continue;

      float envelope = exp(-(offset * offset) / (width * width)) * exp(-wave.z * 1.55);
      float phase = offset * 140.0;
      // Analytic derivative of sin(phase) * envelope for physical water-surface normal
      float dWave = (cos(phase) * 140.0 - sin(phase) * (2.0 * offset / (width * width))) * envelope;
      vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);
      slope += dir * dWave * wave.w * 0.0022;
      activity += envelope * wave.w;
    }

    if (activity <= 0.001) discard;

    vec3 normal = normalize(vec3(-slope, 1.0));
    vec3 light = normalize(vec3(-0.5, 0.7, 1.2));
    float highlight = max(0.0, pow(max(dot(normal, light), 0.0), 28.0) - pow(light.z, 28.0));
    float crest = smoothstep(0.06, 0.45, length(slope));

    // Restrained hard opacity cap (max 0.23) for subtle glossy liquid feel
    float alpha = clamp((highlight * 0.42 + crest * 0.10) * min(activity, 1.0), 0.0, 0.23);
    if (alpha <= 0.002) discard;

    vec3 color = mix(vec3(0.32, 0.77, 0.85), vec3(0.84, 0.99, 1.0), min(highlight * 3.0, 1.0));
    gl_FragColor = vec4(color, alpha);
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

function resize() {
  const canvas = canvasRef.value
  if (!canvas || !gl) return
  // Cap at 1x DPR for low GPU cost on translucent full-viewport overlay
  const dpr = Math.min(window.devicePixelRatio || 1, 1)
  const w = Math.max(1, Math.floor(window.innerWidth * dpr))
  const h = Math.max(1, Math.floor(window.innerHeight * dpr))
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  gl.viewport(0, 0, canvas.width, canvas.height)
}

function pushWave(clientX: number, clientY: number, strength: number) {
  if (paused || destroyed || !gl) return
  const ux = Math.min(1, Math.max(0, clientX / Math.max(window.innerWidth, 1)))
  const uy = Math.min(1, Math.max(0, clientY / Math.max(window.innerHeight, 1)))
  if (waves.length >= MAX_WAVES) {
    waves.shift()
  }
  waves.push({
    x: ux,
    y: uy,
    createdAt: performance.now(),
    strength,
  })
  startLoop()
}

function handlePointerMove(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  const now = performance.now()
  const dx = event.clientX - lastMoveX
  const dy = event.clientY - lastMoveY
  const dist = Math.hypot(dx, dy)
  if (now - lastMoveTime < 45 || dist < 18) return
  lastMoveX = event.clientX
  lastMoveY = event.clientY
  lastMoveTime = now
  const strength = Math.min(0.85, 0.4 + dist / 180)
  pushWave(event.clientX, event.clientY, strength)
}

function handlePointerDown(event: PointerEvent) {
  pushWave(event.clientX, event.clientY, 1.0)
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  paused = document.hidden
  if (paused) {
    stopLoop()
  } else if (waves.length > 0) {
    startLoop()
  }
}

function render(now: number) {
  rafId = 0
  if (destroyed || paused || !gl || !program || !canvasRef.value) return

  if (now - lastFrameTime < FRAME_INTERVAL_MS) {
    rafId = window.requestAnimationFrame(render)
    return
  }
  lastFrameTime = now

  const alive: Wave[] = []
  packedWaves.fill(0)
  let slot = 0

  for (const w of waves) {
    const age = (now - w.createdAt) * 0.001
    if (age >= LIFETIME_SEC) continue
    alive.push(w)
    if (slot < MAX_WAVES) {
      const base = slot * 4
      packedWaves[base] = w.x
      packedWaves[base + 1] = w.y
      packedWaves[base + 2] = age
      packedWaves[base + 3] = w.strength
      slot++
    }
  }
  waves = alive

  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)

  if (slot > 0) {
    gl.useProgram(program)
    gl.uniform2f(
      gl.getUniformLocation(program, 'u_resolution'),
      canvasRef.value.width,
      canvasRef.value.height,
    )
    gl.uniform4fv(gl.getUniformLocation(program, 'u_waves'), packedWaves)
    gl.drawArrays(gl.TRIANGLES, 0, 6)
    rafId = window.requestAnimationFrame(render)
  }
}

function startLoop() {
  if (rafId || paused || destroyed || !gl) return
  rafId = window.requestAnimationFrame(render)
}

function stopLoop() {
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  if (prefersReducedMotion()) return

  enabled.value = true
  window.requestAnimationFrame(() => {
    const canvas = canvasRef.value
    if (!canvas || destroyed) return

    const context =
      canvas.getContext('webgl', {
        alpha: true,
        antialias: false,
        depth: false,
        premultipliedAlpha: false,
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

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    paused = document.hidden
  })
})

onBeforeUnmount(() => {
  destroyed = true
  stopLoop()
  waves = []
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerdown', handlePointerDown)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
  if (gl) {
    if (vertexBuffer) gl.deleteBuffer(vertexBuffer)
    if (program) gl.deleteProgram(program)
    gl = null
    program = null
    vertexBuffer = null
  }
})
</script>

<template>
  <canvas v-if="enabled" ref="canvasRef" class="jn-ripple-overlay" aria-hidden="true"></canvas>
</template>

<style scoped lang="scss">
.jn-ripple-overlay {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 24;
  pointer-events: none;
}
</style>
