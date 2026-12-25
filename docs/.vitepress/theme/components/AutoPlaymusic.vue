<template>
  <div>
    <audio ref="musicPlayer" loop preload="none" @timeupdate="checkLyrics">
      <source :src="audioSource" type="audio/mp3" />
      Your browser does not support the audio element.
    </audio>
    <button @click="togglePlayback" class="playback-button">
      {{ isPlaying ? '🎵 暂停' : '▶️ 播放' }}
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
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  min-height: 44px;
  padding: 0 14px;
  background-color: #2e7d32;
  color: white;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  position: fixed;
  bottom: 24px;
  right: 112px;
  z-index: 18;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  transition: transform 0.18s ease, background-color 0.18s ease;
}

.playback-button:hover {
  background-color: #388e3c;
  transform: translateY(-1px);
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
  color: rgba(102, 172, 88, 0.65);
  font-weight: bold;
  left: 0;
  z-index: 17;
  padding: 0 40px;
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
