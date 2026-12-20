import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import * as geometry from '../docs/inspiration/canvas/geometry.js'

const { fit, toWorld, zoomAt, positionsFor, layout } = geometry

test('缩放锚点一直指向同一世界坐标，适配后的内容中心落在可用空间中心', () => {
  const rect = { x: -80, y: 125, width: 600, height: 960 }
  const view = { x: 300, y: 90, width: 900, height: 480 }
  const camera = fit(rect, view)
  assert.deepEqual(toWorld({ x: 750, y: 330 }, camera), { x: 220, y: 605 })
  for (const scale of [0.125, 0.5, 1, 2.5]) {
    const anchor = { x: 310, y: 171 }
    assert.deepEqual(toWorld(anchor, zoomAt(camera, anchor, scale)), toWorld(anchor, camera))
  }
})

test('默认布局避开人工位置，新增卡片可重复排布，按类型聚合独立于岛屿拖动', () => {
  const cards = [
    { id: 'photo', kind: '图片', boardId: '甲', position: { x: 244, y: 0 } },
    ...Array.from({ length: 12 }, (_, i) => ({
      id: String(i),
      kind: '文字',
      boardId: i < 6 ? '甲' : '乙',
    })),
  ]
  for (const mobile of [true, false]) {
    const original = layout(cards, ['甲', '乙'], false, mobile)
    assert.deepEqual(layout(cards, ['甲', '乙'], false, mobile), original)
    const positions = Object.values(original.positions)
    assert.equal(positions.length, cards.length)
    for (const [i, a] of positions.entries()) {
      for (const b of positions.slice(i + 1)) {
        const w = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)
        const h = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
        assert.ok(w < 10 || h < 10)
      }
    }
    const moved = { 0: { x: 1000, y: 300 } }
    const before = positionsFor(original, moved)
    const cluster = layout(cards, ['图片', '文字'], true, mobile)
    assert.notDeepEqual(positionsFor(cluster, { 0: { x: -40, y: 50 } }), before)
    assert.deepEqual(positionsFor(original, moved), before)
    assert.deepEqual(positionsFor(original, {}), original.positions)
    assert.notEqual(original.positions[0].x, 1000)
  }
})

test('移动端搜索将跨岛命中项集中到一列，不修改发布位置', () => {
  const cards = [0, 1].map((i) => ({
    id: String(i),
    kind: '代码',
    position: { x: i * 2000, y: 0 },
  }))
  const { positions } = geometry.searchLayout(cards, true)
  assert.ok(Math.abs(positions[0].x - positions[1].x) < 10)
  assert.ok(positions[1].y > positions[0].height)
  assert.equal(cards[1].position.x, 2000)
})

test('按下后滑出阈值再拖回、取消和双指都不打开详情，单击与双击互斥', async () => {
  const require = createRequire(import.meta.url)
  const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
  const file = new URL('../docs/inspiration/canvas/useCanvas.ts', import.meta.url)
  const { code } = await transformWithEsbuild(await readFile(file, 'utf8'), 'useCanvas.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  let timer
  let cleanup
  const vue = {
    ref: (value) => ({ value }),
    onBeforeUnmount: (fn) => {
      cleanup = fn
    },
  }
  const window = {
    setTimeout: (fn) => {
      timer = fn
      return 1
    },
    clearTimeout: () => {
      timer = undefined
    },
  }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    window,
    cancelAnimationFrame() {},
    require: (name) => (name === 'vue' ? vue : geometry),
  })
  const log = []
  const surface = {
    value: { getBoundingClientRect: () => ({ left: 40, top: 60 }), setPointerCapture() {} },
  }
  const c = module.exports.useCanvas(
    surface,
    { value: true },
    {
      position: () => ({ x: 0, y: 0 }),
      move: (_, p) => log.push(p.x),
      open: () => log.push('打开'),
      focus: () => log.push('聚焦'),
      minZoom: () => 0.1,
    },
  )
  const card = { dataset: { id: 'test' }, focus() {} }
  const event = (x, type = 'pointerup', pointerId = 1) => ({
    target: { closest: (s) => (s === '.scrap' ? card : null) },
    button: 0,
    clientX: x,
    clientY: 100,
    timeStamp: 10,
    pointerId,
    type,
  })
  c.begin(event(50))
  c.move(event(56))
  c.end(event(50))
  assert.deepEqual(log, [6, 0])
  assert.equal(timer, undefined)
  c.begin(event(50))
  c.end(event(53, 'pointercancel'))
  c.begin(event(50))
  c.begin(event(60, 'pointerdown', 2))
  c.end(event(50))
  c.end(event(60, 'pointerup', 2))
  assert.equal(timer, undefined)
  const tap = () => {
    c.begin(event(50))
    c.end(event(53))
  }
  tap()
  tap()
  assert.equal(timer, undefined)
  assert.deepEqual(log, [6, 0, '聚焦'])
  tap()
  timer()
  assert.deepEqual(log, [6, 0, '聚焦', '打开'])
  tap()
  cleanup()
  assert.equal(timer, undefined)
})
