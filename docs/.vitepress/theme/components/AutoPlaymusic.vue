<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

interface TrackItem {
  id: string
  title: string
  artist: string
  src: string
  lrc?: string
}

interface LyricLine {
  time: number
  text: string
}

const tracks: TrackItem[] = [
  {
    id: 'black',
    title: '夜雨黑胶 · 站内伴读曲',
    artist: '秋天没有心 · BGM',
    src: '/audio/black.mp3',
    lrc: '/audio/black.lrc',
  },
]

const audioRef = ref<HTMLAudioElement | null>(null)
const dockRef = ref<HTMLElement | null>(null)
const expanded = ref(false)
const isPlaying = ref(false)
const trackIndex = ref(0)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.75)
const muted = ref(false)
const lyrics = ref<LyricLine[]>([])
const displayedLyric = ref('')
const statusNote = ref('')

let lyricsController: AbortController | null = null
const loadedLrcIds = new Set<string>()
let statusTimer: ReturnType<typeof setTimeout> | undefined

const currentTrack = computed(() => tracks[trackIndex.value] || tracks[0])
const audioSrc = computed(() => withBase(currentTrack.value.src))
const progressPct = computed(() => {
  if (!duration.value || !Number.isFinite(duration.value)) return 0
  return Math.min(100, Math.max(0, (currentTime.value / duration.value) * 100))
})

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function parseLyrics(text: string): LyricLine[] {
  const pattern = /\[(\d{2}):(\d{2})\.(\d{2,3})]/
  return text
    .split('\n')
    .map((line) => {
      const m = pattern.exec(line)
      if (!m) return null
      const time =
        parseInt(m[1], 10) * 60 * 1000 +
        parseInt(m[2], 10) * 1000 +
        parseInt(m[3].padEnd(3, '0'), 10)
      return { time, text: line.replace(pattern, '').trim() }
    })
    .filter((entry): entry is LyricLine => Boolean(entry && entry.text))
}

async function ensureLyrics() {
  const track = currentTrack.value
  if (!track.lrc || loadedLrcIds.has(track.id)) return
  lyricsController?.abort()
  lyricsController = new AbortController()
  try {
    const res = await fetch(withBase(track.lrc), { signal: lyricsController.signal })
    if (!res.ok) return
    const text = await res.text()
    lyrics.value = parseLyrics(text)
    loadedLrcIds.add(track.id)
    updateLyric()
  } catch {
    // ignore abort or missing lyric
  }
}

function updateLyric() {
  if (!lyrics.value.length) {
    displayedLyric.value = ''
    return
  }
  const ms = currentTime.value * 1000
  const idx = lyrics.value.findIndex((line) => line.time > ms)
  const activeIdx = (idx === -1 ? lyrics.value.length : idx) - 1
  displayedLyric.value = lyrics.value[activeIdx]?.text || ''
}

function showNote(msg: string) {
  statusNote.value = msg
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => {
    statusNote.value = ''
  }, 2400)
}

async function togglePlayback() {
  const player = audioRef.value
  if (!player) return
  if (!player.paused) {
    player.pause()
    isPlaying.value = false
    return
  }
  player.volume = muted.value ? 0 : volume.value
  void ensureLyrics()
  try {
    await player.play()
    isPlaying.value = true
  } catch {
    isPlaying.value = false
    showNote('浏览器限制了播放，请再点一次试试')
  }
}

function switchTrack(step: number) {
  if (tracks.length <= 1) {
    const player = audioRef.value
    if (player) {
      player.currentTime = 0
      if (isPlaying.value) void player.play().catch(() => {})
    }
    showNote('当前歌单共 1 首，已重头播放')
    return
  }
  trackIndex.value = (trackIndex.value + step + tracks.length) % tracks.length
  lyrics.value = []
  displayedLyric.value = ''
  currentTime.value = 0
  duration.value = 0
  const player = audioRef.value
  if (player) {
    player.load()
    if (isPlaying.value) {
      void ensureLyrics()
      void player.play().catch(() => {
        isPlaying.value = false
      })
    }
  }
}

function onSeek(event: Event) {
  const player = audioRef.value
  const value = Number((event.target as HTMLInputElement).value)
  if (!player || !Number.isFinite(value)) return
  player.currentTime = value
  currentTime.value = value
  updateLyric()
}

function onVolumeChange(event: Event) {
  const player = audioRef.value
  const value = Number((event.target as HTMLInputElement).value)
  if (!Number.isFinite(value)) return
  volume.value = value
  muted.value = value === 0
  if (player) player.volume = value
}

function toggleMute() {
  const player = audioRef.value
  muted.value = !muted.value
  if (player) player.volume = muted.value ? 0 : volume.value
}

function onTimeUpdate() {
  const player = audioRef.value
  if (!player) return
  currentTime.value = player.currentTime || 0
  if (Number.isFinite(player.duration) && player.duration > 0) {
    duration.value = player.duration
  }
  updateLyric()
}

function onLoadedMetadata() {
  const player = audioRef.value
  if (!player) return
  if (Number.isFinite(player.duration) && player.duration > 0) {
    duration.value = player.duration
  }
}

function onOutsideClick(event: PointerEvent) {
  if (expanded.value && dockRef.value && !dockRef.value.contains(event.target as Node)) {
    expanded.value = false
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && expanded.value) {
    expanded.value = false
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', onOutsideClick)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  lyricsController?.abort()
  clearTimeout(statusTimer)
  document.removeEventListener('pointerdown', onOutsideClick)
  document.removeEventListener('keydown', onKeydown)
  audioRef.value?.pause()
})
</script>

<template>
  <div class="vinyl-island-host" data-pagefind-ignore>
    <aside
      ref="dockRef"
      class="vinyl-island"
      :class="{ 'is-open': expanded, 'is-playing': isPlaying }"
      aria-label="站内音乐播放器"
    >
      <audio
        ref="audioRef"
        :src="audioSrc"
        loop
        preload="none"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMetadata"
        @pause="isPlaying = false"
        @play="isPlaying = true"
      />

      <!-- Top compact capsule bar (always visible) -->
      <div class="island-bar">
        <button
          type="button"
          class="vinyl-play-trigger"
          :aria-pressed="isPlaying"
          :aria-label="isPlaying ? '暂停背景音乐' : '播放背景音乐'"
          @click.stop="togglePlayback"
        >
          <span class="vinyl-disc" :class="{ spinning: isPlaying }" aria-hidden="true">
            <span class="vinyl-groove"></span>
            <span class="vinyl-core"></span>
          </span>
        </button>

        <button
          type="button"
          class="island-summary"
          :aria-expanded="expanded"
          aria-label="展开或收起音乐面板"
          @click="expanded = !expanded"
        >
          <span class="island-title">
            {{ isPlaying && displayedLyric ? displayedLyric : currentTrack.title }}
          </span>
          <span class="island-wave" :class="{ active: isPlaying }" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
          </span>
        </button>

        <button
          v-if="expanded"
          type="button"
          class="island-close"
          aria-label="收起播放器"
          @click="expanded = false"
        >
          ×
        </button>
      </div>

      <!-- Expanded Dynamic Island body (staggered width-first, height-80ms-later) -->
      <div class="island-panel" :aria-hidden="!expanded">
        <div class="island-meta">
          <div>
            <strong class="track-name">{{ currentTrack.title }}</strong>
            <p class="track-sub">
              {{
                statusNote || (isPlaying && displayedLyric ? displayedLyric : currentTrack.artist)
              }}
            </p>
          </div>
          <span class="track-time">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
        </div>

        <label class="scrub-wrap" aria-label="播放进度">
          <span class="scrub-track">
            <span class="scrub-fill" :style="{ width: `${progressPct}%` }"></span>
          </span>
          <input
            type="range"
            min="0"
            :max="duration || 100"
            step="0.5"
            :value="currentTime"
            class="scrub-input"
            @input="onSeek"
          />
        </label>

        <div class="island-controls">
          <div class="ctrl-left">
            <button
              type="button"
              class="ctrl-btn"
              aria-label="上一首或重播"
              @click="switchTrack(-1)"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M3.5 3.5h1.5v9H3.5zm9 0v9L6 8l6.5-4.5Z" />
              </svg>
            </button>
            <button
              type="button"
              class="ctrl-btn ctrl-primary"
              :aria-label="isPlaying ? '暂停' : '播放'"
              @click="togglePlayback"
            >
              <svg v-if="isPlaying" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3.5" y="3" width="3" height="10" rx="1" />
                <rect x="9.5" y="3" width="3" height="10" rx="1" />
              </svg>
              <svg v-else viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4.5 3.2 12.6 8l-8.1 4.8V3.2Z" />
              </svg>
            </button>
            <button
              type="button"
              class="ctrl-btn"
              aria-label="下一首或重播"
              @click="switchTrack(1)"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M11 3.5h1.5v9H11zm-7.5 0L10 8l-6.5 4.5v-9Z" />
              </svg>
            </button>
          </div>

          <div class="ctrl-volume">
            <button
              type="button"
              class="ctrl-btn"
              :aria-label="muted ? '取消静音' : '静音'"
              @click="toggleMute"
            >
              <svg
                v-if="muted || volume === 0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M2.5 6h2.6L8.5 3v10L5.1 10H2.5V6Z" />
                <path d="m11 6 3 4m0-4-3 4" stroke-linecap="round" />
              </svg>
              <svg
                v-else
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M2.5 6h2.6L8.5 3v10L5.1 10H2.5V6Z" />
                <path d="M11 5.6a3.4 3.4 0 0 1 0 4.8" stroke-linecap="round" />
              </svg>
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              :value="muted ? 0 : volume"
              aria-label="音量调节"
              class="vol-slider"
              @input="onVolumeChange"
            />
          </div>
        </div>
      </div>
    </aside>

    <!-- Subtle floating lyric subtitle when playing in collapsed mode -->
    <div
      v-if="isPlaying && !expanded && displayedLyric"
      class="island-floating-lyric"
      aria-live="off"
    >
      {{ displayedLyric }}
    </div>
  </div>
</template>

<style scoped>
.vinyl-island {
  --island-bg: color-mix(in srgb, var(--evo-panel, var(--vp-c-bg-elv, #fffdf9)) 90%, transparent);
  --island-text: var(--evo-text, var(--vp-c-text-1));
  --island-muted: var(--evo-muted, var(--vp-c-text-2));
  --island-accent: var(--evo-info, var(--vp-c-brand-1, #946822));
  --island-line: var(--evo-line, var(--vp-c-divider));

  position: fixed;
  left: 20px;
  bottom: 22px;
  z-index: 44;
  width: 176px;
  height: 46px;
  border-radius: 24px;
  border: 1px solid var(--island-line);
  background: var(--island-bg);
  color: var(--island-text);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  overflow: hidden;
  /* Collapse: height shrinks first, width follows 70ms later */
  transition: height 0.26s cubic-bezier(0.22, 1, 0.36, 1) 0ms,
    width 0.3s cubic-bezier(0.22, 1, 0.36, 1) 70ms, border-radius 0.28s ease,
    border-color 0.22s ease, box-shadow 0.24s ease;
}

.vinyl-island:hover,
.vinyl-island.is-playing {
  border-color: color-mix(in srgb, var(--island-accent) 48%, transparent);
}

.vinyl-island.is-open {
  width: min(328px, calc(100vw - 32px));
  height: 174px;
  border-radius: 20px;
  box-shadow: 0 22px 48px -16px rgba(0, 0, 0, 0.52),
    0 0 0 1px color-mix(in srgb, var(--island-accent) 28%, transparent);
  /* Expand: Apple Dynamic Island stagger — widen first, expand height 80ms later */
  transition: width 0.32s cubic-bezier(0.34, 1.24, 0.64, 1) 0ms,
    height 0.34s cubic-bezier(0.34, 1.24, 0.64, 1) 80ms, border-radius 0.28s ease,
    border-color 0.22s ease, box-shadow 0.24s ease;
}

.island-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 10px 0 6px;
}

.vinyl-play-trigger {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  flex: none;
  transition: transform 0.16s ease;
}

.vinyl-play-trigger:active {
  transform: scale(0.92);
}

.vinyl-disc {
  position: relative;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: radial-gradient(circle, #2a241d 0 38%, #15120f 40% 100%);
  border: 1px solid color-mix(in srgb, var(--island-accent) 55%, transparent);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.32);
  animation: vinyl-spin 5.4s linear infinite;
  animation-play-state: paused;
}

.vinyl-disc.spinning {
  animation-play-state: running;
}

.vinyl-groove {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--island-accent) 45%, transparent);
}

.vinyl-core {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--island-accent);
  box-shadow: inset 0 0 0 2.5px #141210;
}

@keyframes vinyl-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.island-summary {
  flex: 1;
  min-width: 0;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 0 4px 0 0;
  cursor: pointer;
  text-align: left;
}

.island-title {
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.island-wave {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
  flex: none;
}

.island-wave i {
  display: block;
  width: 2px;
  height: 4px;
  border-radius: 99px;
  background: var(--island-accent);
  opacity: 0.55;
}

.island-wave.active i {
  opacity: 1;
  animation: eq-bounce 0.9s ease-in-out infinite;
}

.island-wave.active i:nth-child(2) {
  animation-delay: 0.22s;
}

.island-wave.active i:nth-child(3) {
  animation-delay: 0.44s;
}

@keyframes eq-bounce {
  0%,
  100% {
    height: 4px;
  }
  50% {
    height: 12px;
  }
}

.island-close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background: transparent;
  color: var(--island-muted);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.island-close:hover {
  color: var(--island-text);
  background: color-mix(in srgb, var(--island-accent) 12%, transparent);
}

.island-panel {
  padding: 4px 14px 14px;
  opacity: 0;
  transform: translateY(6px);
  pointer-events: none;
  transition: opacity 0.2s ease 0ms, transform 0.22s ease 0ms;
}

.vinyl-island.is-open .island-panel {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
  transition: opacity 0.22s ease 130ms, transform 0.24s ease 130ms;
}

.island-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.track-name {
  display: block;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.3;
}

.track-sub {
  margin: 3px 0 0;
  font-size: 11.5px;
  color: var(--island-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 196px;
}

.track-time {
  font-size: 11px;
  color: var(--island-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.scrub-wrap {
  position: relative;
  display: block;
  margin: 12px 0 10px;
  height: 16px;
  cursor: pointer;
}

.scrub-track {
  position: absolute;
  left: 0;
  right: 0;
  top: 6px;
  height: 4px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--island-accent) 18%, transparent);
  overflow: hidden;
}

.scrub-fill {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: var(--island-accent);
}

.scrub-input {
  position: absolute;
  inset: 0;
  width: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.island-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ctrl-left,
.ctrl-volume {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ctrl-btn {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid transparent;
  background: transparent;
  color: var(--island-text);
  cursor: pointer;
  transition: transform 0.16s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.ctrl-btn svg {
  width: 14px;
  height: 14px;
}

.ctrl-btn:hover {
  background: color-mix(in srgb, var(--island-accent) 14%, transparent);
  color: var(--island-accent);
}

.ctrl-btn:active {
  transform: scale(0.92);
}

.ctrl-primary {
  width: 36px;
  height: 36px;
  background: var(--island-accent);
  color: var(--evo-bg, #0a0908);
}

.ctrl-primary:hover {
  background: var(--island-accent);
  color: var(--evo-bg, #0a0908);
  filter: brightness(1.08);
}

.vol-slider {
  width: 66px;
  accent-color: var(--island-accent);
  cursor: pointer;
}

.vinyl-island :focus-visible {
  outline: 2px solid var(--island-accent);
  outline-offset: 2px;
}

.island-floating-lyric {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 36;
  max-width: min(480px, calc(100vw - 260px));
  padding: 5px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--evo-panel, var(--vp-c-bg-elv)) 82%, transparent);
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  backdrop-filter: blur(10px);
  color: var(--evo-info, var(--vp-c-brand-1));
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}

@media (max-width: 768px) {
  .vinyl-island {
    left: 14px;
    bottom: 18px;
    width: 46px;
    height: 46px;
  }

  .vinyl-island:not(.is-open) .island-summary {
    display: none;
  }

  .vinyl-island:not(.is-open) .island-bar {
    padding: 0;
    justify-content: center;
  }

  .vinyl-island.is-open .island-bar {
    padding: 0 10px 0 6px;
  }

  .island-floating-lyric {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .vinyl-island,
  .vinyl-disc,
  .island-wave.active i,
  .island-panel {
    animation: none !important;
    transition: none !important;
  }
}
</style>
