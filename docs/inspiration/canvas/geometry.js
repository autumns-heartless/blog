export function toWorld({ x, y }, camera) {
  return { x: (x - camera.x) / camera.scale, y: (y - camera.y) / camera.scale }
}

export function zoomAt(camera, anchor, scale) {
  const point = toWorld(anchor, camera)
  return { x: anchor.x - point.x * scale, y: anchor.y - point.y * scale, scale }
}

export function bounds(rects) {
  const x = Math.min(...rects.map((r) => r.x))
  const y = Math.min(...rects.map((r) => r.y))
  return {
    x,
    y,
    width: Math.max(...rects.map((r) => r.x + r.width)) - x,
    height: Math.max(...rects.map((r) => r.y + r.height)) - y,
  }
}

export function fit(rect, view, limit = 1.5) {
  const scale = Math.min(limit, view.width / rect.width, view.height / rect.height)
  return {
    x: view.x + view.width / 2 - (rect.x + rect.width / 2) * scale,
    y: view.y + view.height / 2 - (rect.y + rect.height / 2) * scale,
    scale,
  }
}

export function moved(start, point) {
  return Math.hypot(point.x - start.x, point.y - start.y) >= 6
}

const stepX = 244
const stepY = 176

// Coordinates supplied by the editor are relative to the island's paper label.
// Reserve these rectangles before filling free cells in publication order.
function arrange(cards, columns, grouped) {
  const placed = []
  const pending = []
  for (const card of cards) {
    const width = card.width ?? (card.kind === '图片' ? 470 : 230)
    const height = card.kind === '图片' ? 330 : 162
    const item = { id: card.id, width, height }
    if (!grouped && card.position) placed.push({ ...item, ...card.position })
    else pending.push(item)
  }
  for (const item of pending) {
    for (let n = 0; ; n++) {
      const x = (n % columns) * stepX
      const y = Math.floor(n / columns) * stepY
      if (x && x + item.width > columns * stepX) continue
      if (
        placed.some(
          (r) =>
            x < r.x + r.width &&
            x + item.width > r.x &&
            y < r.y + r.height &&
            y + item.height > r.y,
        )
      )
        continue
      const offset = placed.length
      placed.push({
        ...item,
        x: x + [0, -6, 4, -3][offset % 4],
        y: y + [0, 8, -4, 2, -7][offset % 5],
      })
      break
    }
  }
  return placed
}

export function layout(cards, names, grouped, compact) {
  const islands = names
    .map((name, index) => {
      const members = cards.filter((card) => (grouped ? card.kind : card.boardId) === name)
      if (!members.length) return null
      const cells = members.reduce((sum, c) => sum + (c.kind === '图片' ? 4 : 1), 0)
      const columns = compact ? Math.min(3, cells) : Math.max(2, Math.ceil(Math.sqrt(cells * 1.24)))
      const items = arrange(members, columns, grouped)
      const box = bounds(items)
      return { name, index, items, box, width: box.width, height: box.height + 84 }
    })
    .filter(Boolean)

  const split = Math.ceil(islands.length / 2)
  const first = !grouped && islands.length === 5 ? 2 : split
  const rows = [islands.slice(0, first), islands.slice(first)].filter((row) => row.length)
  const gap = compact ? 330 : 106
  const rowWidth = (row) => row.reduce((w, group) => w + group.width + gap, 0) - gap
  const span = Math.max(...rows.map(rowWidth))
  const labels = []
  const positions = {}
  let y = 0
  for (const row of rows) {
    let x = (span - rowWidth(row)) / 2
    for (const group of row) {
      const top = y + (group.index % 2 ? 29 : 0)
      labels.push({ x, y: top, width: 400, height: 66, name: group.name, index: group.index })
      for (const item of group.items) {
        positions[item.id] = {
          ...item,
          x: x + item.x - group.box.x,
          y: top + 84 + item.y - group.box.y,
        }
      }
      x += group.width + gap
    }
    y += Math.max(...row.map((group) => group.height)) + (compact ? 620 : 125)
  }
  return { labels, positions }
}

// Sparse matches can span the whole ocean. Pack them without moving the originals.
export function searchLayout(cards, compact) {
  const columns = compact
    ? cards.length <= 3 && !cards.some((c) => c.kind === '图片')
      ? 1
      : 2
    : Math.max(2, Math.ceil(Math.sqrt(cards.length * 1.6)))
  const items = arrange(cards, columns, true)
  return { labels: [], positions: Object.fromEntries(items.map((item) => [item.id, item])) }
}

// Manual changes live in separate layers, so clustering never overwrites island positions.
export function positionsFor(layout, changes) {
  return Object.fromEntries(
    Object.entries(layout.positions).map(([id, rect]) => [id, { ...rect, ...changes[id] }]),
  )
}
