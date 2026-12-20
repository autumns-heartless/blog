import { onBeforeUnmount, ref, type Ref } from 'vue'
import { moved, zoomAt } from './geometry.js'
import type { Point } from './cards'

type Camera = Point & { scale: number }
type Drag = {
  id: string
  start: Point
  origin: Point
  last: Point
  time: number
  velocity: Point
  active: boolean
}
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const middle = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })

export function useCanvas(
  surface: Ref<HTMLElement | undefined>,
  reduced: Ref<boolean>,
  actions: {
    position: (id: string) => Point
    move: (id: string, point: Point) => void
    open: (id: string) => void
    focus: (id: string) => void
    center: () => Point
    minZoom: () => number
  },
) {
  const camera = ref<Camera>({ x: 0, y: 0, scale: 1 })
  const dragging = ref('')
  const raised = ref('')
  const pointers = new Map<number, Point>()
  let gesture: Drag | undefined
  let frame = 0
  let tap: { id: string; point: Point; timer: number } | undefined

  function cancelTap() {
    if (tap) window.clearTimeout(tap.timer)
    tap = undefined
  }
  function travel(target: Camera, animate = true) {
    cancelAnimationFrame(frame)
    if (!animate || reduced.value) {
      camera.value = target
      return
    }
    const from = camera.value
    const start = performance.now()
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - start) / 520))
      const eased = 1 - (1 - t) ** 4
      camera.value = {
        x: from.x + (target.x - from.x) * eased,
        y: from.y + (target.y - from.y) * eased,
        scale: from.scale + (target.scale - from.scale) * eased,
      }
      if (t < 1 && !reduced.value) frame = requestAnimationFrame(tick)
      else camera.value = target
    }
    frame = requestAnimationFrame(tick)
  }
  function zoom(factor: number, anchor = actions.center()) {
    const scale = Math.min(3, Math.max(actions.minZoom(), camera.value.scale * factor))
    travel(zoomAt(camera.value, anchor, scale), false)
  }
  function local(event: MouseEvent) {
    const rect = surface.value!.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }
  function wheel(event: WheelEvent) {
    if (pointers.size) return
    cancelTap()
    const dy = event.deltaY * (event.deltaMode ? 16 : 1)
    zoom(
      Math.exp(-Math.max(-250, Math.min(250, dy)) * (event.ctrlKey ? 0.008 : 0.0016)),
      local(event),
    )
  }
  function begin(event: PointerEvent) {
    const target = event.target as HTMLElement
    if (event.button !== 0 || target.closest('button,a,input,textarea,select')) return
    cancelAnimationFrame(frame)
    const point = local(event)
    pointers.set(event.pointerId, point)
    surface.value!.setPointerCapture(event.pointerId)
    if (pointers.size > 1) {
      gesture = undefined
      dragging.value = ''
      cancelTap()
      return
    }
    const card = target.closest<HTMLElement>('.scrap')
    const id = card?.dataset.id || ''
    if (tap && tap.id !== id) cancelTap()
    ;(card || surface.value)!.focus({ preventScroll: true })
    if (id) raised.value = id
    gesture = {
      id,
      start: point,
      origin: id ? actions.position(id) : camera.value,
      last: point,
      time: event.timeStamp,
      velocity: { x: 0, y: 0 },
      active: false,
    }
  }
  function move(event: PointerEvent) {
    if (!pointers.has(event.pointerId)) return
    const point = local(event)
    const previous = pointers.get(event.pointerId)!
    pointers.set(event.pointerId, point)
    if (pointers.size === 2) {
      const other = [...pointers].find(([id]) => id !== event.pointerId)![1]
      const old = middle(previous, other)
      const next = middle(point, other)
      zoom(distance(point, other) / Math.max(1, distance(previous, other)), old)
      camera.value.x += next.x - old.x
      camera.value.y += next.y - old.y
      return
    }
    const drag = gesture
    if (!drag || (!drag.active && !moved(drag.start, point))) return
    cancelTap()
    drag.active = true
    dragging.value = drag.id || 'pan'
    const scale = drag.id ? camera.value.scale : 1
    const p = {
      x: drag.origin.x + (point.x - drag.start.x) / scale,
      y: drag.origin.y + (point.y - drag.start.y) / scale,
    }
    if (drag.id) actions.move(drag.id, p)
    else camera.value = { ...p, scale: camera.value.scale }
    const dt = Math.max(8, event.timeStamp - drag.time)
    drag.velocity = { x: (point.x - drag.last.x) / dt, y: (point.y - drag.last.y) / dt }
    drag.time = event.timeStamp
    drag.last = point
  }
  function end(event: PointerEvent) {
    if (!pointers.has(event.pointerId)) return
    const point = local(event)
    const accepted = event.type === 'pointerup'
    const drag = gesture
    if (accepted && drag && distance(point, drag.last)) move(event)
    pointers.delete(event.pointerId)
    gesture = undefined
    dragging.value = ''
    if (!accepted || !drag) return
    const { id, velocity } = drag
    if (drag.active) {
      if (id && !reduced.value && event.timeStamp - drag.time < 70) {
        const final = actions.position(id)
        const coast = (v: number) => Math.max(-26, Math.min(26, v * 32)) / camera.value.scale
        actions.move(id, { x: final.x + coast(velocity.x), y: final.y + coast(velocity.y) })
      }
    } else if (id) {
      const twice = tap?.id === id && distance(tap.point, point) < 18
      cancelTap()
      if (twice) actions.focus(id)
      else
        tap = {
          id,
          point,
          timer: window.setTimeout(() => {
            tap = undefined
            actions.open(id)
          }, 310),
        }
    }
  }
  function stop() {
    cancelTap()
    cancelAnimationFrame(frame)
    gesture = undefined
    pointers.clear()
    dragging.value = ''
  }
  onBeforeUnmount(stop)
  return { camera, dragging, raised, travel, zoom, wheel, begin, move, end, stop }
}
