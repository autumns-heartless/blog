<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface Game {
  rank: number
  appid: number
  name: string | null
  image: string | null
  currentPlayers: number
  peakPlayers: number
  url: string
}

interface Leaderboard {
  updatedAt: string
  fetchedAt: string
  stale: boolean
  metadataIncomplete: boolean
  games: Game[]
}

const board = ref<Leaderboard | null>(null)
const busy = ref(false)
const error = ref('')
const hidden = ref(false)
const displayLimit = ref(25)
const checkedAt = ref('')
const brokenImages = ref(new Set<number>())
const visibleGames = computed(() => board.value?.games.slice(0, displayLimit.value) || [])
const missingNames = computed(() => visibleGames.value.some((game) => !game.name))
const formatNumber = new Intl.NumberFormat('zh-CN')
const formatDate = new Intl.DateTimeFormat('zh-CN', {
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})
const dateLabel = (value: string) => formatDate.format(new Date(value))

let timer: ReturnType<typeof setTimeout> | undefined
let controller: AbortController | undefined
let disposed = false

function schedule() {
  clearTimeout(timer)
  if (!disposed && !document.hidden) timer = setTimeout(refresh, 60_000)
}

async function refresh() {
  if (busy.value || disposed) return
  clearTimeout(timer)
  busy.value = true
  controller = new AbortController()
  const timeout = setTimeout(() => controller?.abort(), 25_000)
  try {
    const response = await fetch('/api/steam/mostplayed?limit=100', {
      signal: controller.signal,
    })
    if (!response.ok) throw new Error('Steam unavailable')
    const result = await response.json()
    if (
      !Array.isArray(result.games) ||
      !Number.isFinite(Date.parse(result.updatedAt)) ||
      !Number.isFinite(Date.parse(result.fetchedAt))
    ) {
      throw new Error('Invalid leaderboard response')
    }
    if (disposed) return
    board.value = result
    checkedAt.value = new Date().toISOString()
    error.value = result.stale ? 'Steam 暂时无法更新，正在显示上次成功获取的榜单。' : ''
  } catch {
    if (!disposed) {
      error.value = board.value
        ? '本次更新失败，已保留上次成功获取的榜单。稍后会自动重试。'
        : '暂时无法获取 Steam 榜单，请稍后重试。'
    }
  } finally {
    clearTimeout(timeout)
    controller = undefined
    busy.value = false
    schedule()
  }
}

function visibilityChanged() {
  hidden.value = document.hidden
  if (document.hidden) clearTimeout(timer)
  else void refresh()
}

onMounted(() => {
  document.documentElement.classList.add('steam-leaderboard-active')
  hidden.value = document.hidden
  document.addEventListener('visibilitychange', visibilityChanged)
  if (!document.hidden) void refresh()
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('steam-leaderboard-active')
  disposed = true
  clearTimeout(timer)
  controller?.abort()
  document.removeEventListener('visibilitychange', visibilityChanged)
})
</script>

<template>
  <section class="steam-board" aria-labelledby="steam-title">
    <header class="board-heading">
      <h1 id="steam-title">Steam 最热玩游戏榜</h1>
      <p class="board-intro">看看大家此刻都在玩什么。按 Steam 当前在线人数排列，收录前 100 名。</p>
    </header>

    <div class="board-toolbar">
      <label class="limit-label">
        显示
        <select v-model="displayLimit" aria-label="显示游戏数量">
          <option :value="10">前 10 名</option>
          <option :value="25">前 25 名</option>
          <option :value="50">前 50 名</option>
          <option :value="100">前 100 名</option>
        </select>
      </label>
      <div class="refresh-controls">
        <span class="refresh-note">{{ hidden ? '后台已暂停刷新' : '每 60 秒检查更新' }}</span>
        <button type="button" :disabled="busy" @click="refresh">
          {{ busy ? '正在更新…' : '刷新榜单' }}
        </button>
      </div>
    </div>

    <div v-if="board" class="data-times">
      <span>
        Steam 数据时间：
        <time :datetime="board.updatedAt">{{ dateLabel(board.updatedAt) }}</time>
      </span>
      <span>
        本站检查时间：
        <time :datetime="checkedAt">{{ dateLabel(checkedAt) }}</time>
      </span>
    </div>

    <p v-if="error" class="board-warning" role="status">{{ error }}</p>
    <p v-if="missingNames" class="metadata-note">
      部分游戏名称暂不可用，已显示对应的 Steam App ID。排名与人数以最近成功获取的数据为准。
    </p>

    <div v-if="!board" class="board-empty" role="status" :aria-busy="busy">
      <template v-if="busy">正在获取 Steam 榜单…</template>
      <template v-else>
        <p>榜单暂未加载成功</p>
        <button type="button" @click="refresh">重新加载</button>
      </template>
    </div>
    <p v-else-if="!board.games.length" class="board-empty" role="status">
      Steam 暂未返回榜单数据，请稍后刷新。
    </p>
    <table v-else class="games-table" :aria-busy="busy">
      <caption class="sr-only">Steam 当前在线人数前 {{ displayLimit }} 名游戏</caption>
      <thead>
        <tr>
          <th scope="col" class="rank-cell">排名</th>
          <th scope="col">游戏</th>
          <th scope="col" class="number-cell">当前在线</th>
          <th scope="col" class="number-cell peak-cell">今日峰值</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="game in visibleGames" :key="game.appid">
          <td class="rank-cell">{{ game.rank }}</td>
          <td class="game-cell">
            <a :href="game.url" target="_blank" rel="noopener noreferrer" class="game-link">
              <img
                v-if="game.image && !brokenImages.has(game.appid)"
                :src="game.image"
                alt=""
                width="92"
                height="35"
                loading="lazy"
                @error="brokenImages.add(game.appid)"
              />
              <span v-else class="cover-placeholder" aria-hidden="true">{{ game.appid }}</span>
              <span class="game-name">
                {{ game.name || `Steam 游戏（${game.appid}）` }}
                <span class="sr-only">（在新标签页打开 Steam 商店）</span>
              </span>
            </a>
          </td>
          <td class="number-cell current-cell">
            <span>{{ formatNumber.format(game.currentPlayers) }}</span>
            <span class="mobile-peak">峰值 {{ formatNumber.format(game.peakPlayers) }}</span>
          </td>
          <td class="number-cell peak-cell">{{ formatNumber.format(game.peakPlayers) }}</td>
        </tr>
      </tbody>
    </table>

    <footer class="board-footer">
      <p>
        数据来自
        <a
          href="https://store.steampowered.com/charts/mostplayed/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Steam 官方榜单
          <span class="sr-only">（在新标签页打开）</span>
        </a>
        。 每分钟检查一次；Steam 数据按其发布周期更新，可能存在延迟。
      </p>
      <p>时间按你的设备时区显示。切回此页面时会自动检查更新。</p>
    </footer>
  </section>
</template>

<style scoped>
/* Keep existing floating widgets off the table; other routes retain them. */
:global(html.steam-leaderboard-active .playback-button),
:global(html.steam-leaderboard-active .lyrics),
:global(html.steam-leaderboard-active #oml2d-stage),
:global(html.steam-leaderboard-active #oml2d-statusBar),
:global(html.steam-leaderboard-active #oml2d-tips),
:global(html.steam-leaderboard-active #oml2d-menus) {
  display: none !important;
}

.steam-board {
  width: 100%;
  margin: 8px auto 32px;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.board-heading h1 {
  margin: 0 0 16px;
  font-size: clamp(26px, 4vw, 36px);
  line-height: 1.3;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.board-intro,
.board-footer,
.data-times,
.refresh-note,
.metadata-note {
  color: var(--vp-c-text-2);
}

.board-intro {
  margin: 0;
  line-height: 1.8;
}

.board-toolbar,
.refresh-controls,
.limit-label {
  display: flex;
  align-items: center;
  gap: 12px;
}

.board-toolbar {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin: 32px 0 16px;
}

.steam-board button,
.steam-board select {
  min-height: 40px;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}

.steam-board select {
  padding-right: 28px;
  appearance: auto;
}

.steam-board button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.steam-board button:disabled {
  cursor: wait;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}

.steam-board :is(a, button, select):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.data-times {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  margin-bottom: 20px;
  font-size: 13px;
  line-height: 1.8;
}

.refresh-note,
.metadata-note,
.board-footer {
  font-size: 13px;
}

.board-warning {
  padding: 12px 16px;
  border: 1px solid var(--vp-c-warning-1);
  border-radius: 8px;
  color: var(--vp-c-warning-1);
  background: var(--vp-c-warning-soft);
}

.board-empty {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 16px;
  min-height: 240px;
  text-align: center;
}

.games-table {
  table-layout: fixed;
  margin: 0;
  border-collapse: collapse;
  font-size: 14px;
}

.games-table th,
.games-table td {
  padding: 16px 12px;
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  background: transparent;
  vertical-align: middle;
}

.games-table th {
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  text-align: left;
}

.games-table tr {
  border: 0;
  background: transparent;
}

.games-table tbody tr:hover {
  background: var(--vp-c-bg-soft);
}

.games-table .rank-cell {
  width: 56px;
  padding-left: 0;
  color: var(--vp-c-text-2);
}

.games-table .number-cell {
  width: 136px;
  text-align: right;
}

.games-table .current-cell {
  font-weight: 600;
}

.game-link {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.game-link img,
.cover-placeholder {
  flex: 0 0 92px;
  width: 92px;
  height: 35px;
  border-radius: 4px;
  object-fit: cover;
}

.cover-placeholder {
  display: grid;
  place-items: center;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 11px;
}

.game-name {
  min-width: 0;
  overflow-wrap: anywhere;
  line-height: 1.6;
}

.mobile-peak {
  display: none;
}

.board-footer {
  margin-top: 24px;
  line-height: 1.8;
}

.board-footer p {
  margin: 4px 0;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 640px) {
  .board-toolbar {
    align-items: flex-start;
    margin-top: 24px;
  }

  .refresh-controls {
    gap: 8px;
  }

  .refresh-note {
    display: none;
  }

  .steam-board button,
  .steam-board select {
    min-height: 44px;
  }

  .games-table th,
  .games-table td {
    padding: 14px 4px;
  }

  .games-table .rank-cell {
    width: 32px;
  }

  .games-table .number-cell {
    width: 100px;
    padding-right: 0;
  }

  .games-table .peak-cell {
    display: none;
  }

  .game-link {
    align-items: flex-start;
    flex-direction: column;
    gap: 6px;
  }

  .game-link img,
  .cover-placeholder {
    flex: none;
    width: 72px;
    height: 28px;
  }

  .game-name {
    font-size: 13px;
  }

  .mobile-peak {
    display: block;
    margin-top: 4px;
    color: var(--vp-c-text-2);
    font-size: 11px;
    font-weight: 400;
    white-space: nowrap;
  }
}
</style>
