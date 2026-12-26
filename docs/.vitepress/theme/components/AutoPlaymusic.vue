<template>
  <div>
    <audio ref="musicPlayer" loop preload="none" @timeupdate="checkLyrics">
      <source :src="audioSource" type="audio/mp3" />
      Your browser does not support the audio element.
    </audio>
    <button
      type="button"
      @click="togglePlayback"
      class="playback-button"
      :aria-pressed="isPlaying"
      :aria-label="isPlaying ? '暂停背景音乐' : '播放背景音乐'"
    >
      <svg
        v-if="isPlaying"
        class="playback-icon"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="3.5" y="3" width="3" height="10" rx="1" />
        <rect x="9.5" y="3" width="3" height="10" rx="1" />
      </svg>
      <svg v-else class="playback-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M4.5 3.2 12.6 8l-8.1 4.8V3.2Z" />
      </svg>
      <span>{{ isPlaying ? '暂停' : '播放' }}</span>
    </button>
    <div class="lyrics">{{ displayedLyric }}</div>
  </div>
</template>

<script>
export default {
  name: 'MusicPlayer',
  data() {
    return {
      audioSource: '/audio/black.mp3', // 这里放你的音频文件路径
      isPlaying: false,
      lyrics: [],
      currentLyricIndex: 0,
      displayedLyric: '',
      lyricsRequest: null,
      lyricsLoaded: false,
    }
  },

  beforeUnmount() {
    this.lyricsRequest?.abort()
    this.$refs.musicPlayer?.pause()
  },

  methods: {
    togglePlayback() {
      const player = this.$refs.musicPlayer
      if (!player.paused) {
        player.pause()
        this.isPlaying = false
      } else {
        if (!this.lyricsLoaded && !this.lyricsRequest) this.loadLyrics('/audio/black.lrc')
        player
          .play()
          .then(() => {
            this.isPlaying = true
          })
          .catch((error) => {
            console.log('播放被阻止:', error)
          })
      }
    },

    loadLyrics(lyricsPath) {
      const request = new AbortController()
      this.lyricsRequest = request
      return fetch(lyricsPath, { signal: request.signal })
        .then((response) => response.text())
        .then((text) => {
          this.lyrics = this.parseLyrics(text)
          this.lyricsLoaded = true
          this.checkLyrics()
        })
        .catch((error) => {
          if (error.name !== 'AbortError') console.warn('歌词暂时无法加载。')
        })
        .finally(() => {
          if (this.lyricsRequest === request) this.lyricsRequest = null
        })
    },

    parseLyrics(text) {
      const lines = text.split('\n')
      const pattern = /\[(\d{2}):(\d{2})\.(\d{2,3})]/
      return lines
        .map((line) => {
          const results = pattern.exec(line)
          if (results) {
            const time =
              parseInt(results[1]) * 60 * 1000 + // minutes
              parseInt(results[2]) * 1000 + // seconds
              parseInt(results[3].padEnd(3, '0')) // milliseconds
            return { time, text: line.replace(pattern, '').trim() }
          }
        })
        .filter((entry) => entry) // filter out null entries
    },

    checkLyrics() {
      const player = this.$refs.musicPlayer
      if (!player) {
        return
      }
      const currentTime = player.currentTime * 1000 // convert to milliseconds
      const index = this.lyrics.findIndex((line) => line.time > currentTime)
      this.currentLyricIndex = (index === -1 ? this.lyrics.length : index) - 1
      this.displayedLyric = this.lyrics[this.currentLyricIndex]?.text || ''
    },
  },
}
</script>

<style>
/* Add your styles here */
</style>

<style scoped>
.playback-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  border-radius: 999px;
  min-height: 44px;
  padding: 0 15px;
  background-color: var(--evo-panel, var(--vp-c-bg-elv, #fffdf9));
  color: var(--evo-text, var(--vp-c-text-1));
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  position: fixed;
  bottom: 24px;
  left: 20px;
  z-index: 42;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.16);
  transition: transform 0.18s ease, border-color 0.2s ease, color 0.2s ease,
    background-color 0.2s ease;
}

.playback-icon {
  width: 13px;
  height: 13px;
  color: var(--evo-info, var(--vp-c-brand-1));
  flex: none;
}

.playback-button:hover {
  border-color: var(--evo-info, var(--vp-c-brand-1));
  color: var(--evo-info, var(--vp-c-brand-1));
  transform: translateY(-2px);
}

.playback-button:active {
  transform: translateY(0) scale(0.97);
}

.playback-button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.lyrics {
  position: fixed;
  bottom: 20px;
  width: 100%;
  text-align: center;
  color: var(--vp-c-brand-1);
  opacity: 0.78;
  font-weight: 600;
  left: 0;
  z-index: 17;
  padding: 0 140px;
  pointer-events: none;
}

/* 移动端不再右下角悬浮遮挡正文、表格或目录，改为收在文末静态展示 */
@media (max-width: 768px) {
  .playback-button {
    position: static;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 12px 0 4px;
    box-shadow: none;
  }

  .lyrics {
    position: static;
    padding: 4px 0 0;
    text-align: left;
    font-size: 13px;
  }
}

/* 其他样式... */
</style>
