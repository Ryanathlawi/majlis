SCRAP.ink = "#2c241f"
SCRAP.hue = {OLIVE: "#7d7c4d", MUSTARD: "#c7973f", RUST: "#a4553b", STEEL: "#9ea39b", SKIN: "#d6a079", DENIM: "#64727a", WOOD: "#a97b4b", PAPER: "#eadfc7", BROWN: "#7b5a3e", BONE: "#efe3c4", DARK: "#4e4238", GREEN: "#7f8f62"}
SCRAP.pen = (() => {
let seed = 7, g
const INK = SCRAP.ink, R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, J = k => (R() - .5) * 2 * k
function curve(p, closed) {
  const n = p.length, out = [], corner = i => p[(i + n) % n][2], at = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const b = at(i), c = at(i + 1), a = corner(i) ? b : at(i - 1), d = corner(i + 1) ? c : at(i + 2), l = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.max(3, Math.ceil(l / 4))
    for (let j = 0; j < k; j++) {
      const t = j / k, u = t * t, v = u * t
      out.push([0, 1].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v)))
    }
  }
  if (!closed) out.push(p[n - 1].slice(0, 2))
  return out
}
function trace(q, dx = 0, dy = 0) {
  g.beginPath()
  q.forEach(([x, y], i) => i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy))
}
function ink(p, w = 4, {closed = 0, color = INK, taper = 1} = {}) {
  const q = curve(p, closed)
  if (closed) q.push(q[0], q[1])
  const n = q.length, f = R() * 9, s = R() * .05 + .05, L = [], M = []
  q.forEach(([x, y], i) => {
    const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l
    const e = closed || !taper ? 1 : Math.min(1, .25 + Math.min(i, n - 1 - i) / Math.min(9, n / 3)), press = .78 + .3 * Math.sin(i * s * 2 + f) + .14 * Math.sin(i * .31 + f * 3) + (nx * .1 + ny * .16), h = w * e * press / 2, o = Math.sin(i * .17 + f) * .5
    L.push([x + nx * (h + o), y + ny * (h + o)])
    M.push([x - nx * (h - o), y - ny * (h - o)])
  })
  trace([...L, ...M.reverse()])
  g.fillStyle = color
  g.fill()
}
function shape(p, color, {w = 5, shade, light, hatch, off = 1.4, lines = 1} = {}) {
  const q = curve(p, 1)
  trace(q, off, off * .7)
  g.fillStyle = color
  g.fill()
  if (shade || light || hatch) {
    g.save()
    trace(q)
    g.clip()
    if (shade) {
      g.fillStyle = "#3a2a3640"
      trace(curve(shade, 1))
      g.fill()
    }
    if (light) {
      g.fillStyle = "#fff4d838"
      trace(curve(light, 1))
      g.fill()
    }
    if (hatch) for (const [x, y, len, n, gap = 6, a = 2.2] of hatch) for (let i = 0; i < n; i++) ink([[x + i * gap + J(1), y + J(3)], [x + i * gap + Math.cos(a) * len, y + Math.sin(a) * len + J(3)]], 1.7, {color: "#2c241fb0"})
    g.restore()
  }
  if (lines) ink(p, w, {closed: 1})
}
const oval = (x, y, a, b, n = 9, tilt = 0) => Array.from({length: n}, (_, i) => {
  const t = i / n * 6.283, u = Math.cos(t) * a * (1 + J(.03)), v = Math.sin(t) * b * (1 + J(.03))
  return [x + u * Math.cos(tilt) - v * Math.sin(tilt), y + u * Math.sin(tilt) + v * Math.cos(tilt)]
})
const put = (x, y, s, r, f, flip = 1) => {
  g.save()
  g.translate(x, y)
  g.rotate(r)
  g.scale(s * flip, s)
  f()
  g.restore()
}
const line = (w, ...p) => ink(p, w)
const dots = (x, y, a, b, n, s = 1.5, c = INK) => {
  g.fillStyle = c
  for (let i = 0; i < n; i++) {
    g.beginPath()
    g.arc(x + J(a), y + J(b), s * (.5 + R()), 0, 7)
    g.fill()
  }
}
const blob = (p, color) => {
  trace(curve(p, 1))
  g.fillStyle = color
  g.fill()
}
const box = (x, y, w, h, color, o) => shape([[x + J(1), y + J(1), 1], [x + w + J(1), y + J(1), 1], [x + w + J(1), y + h + J(1), 1], [x + J(1), y + h + J(1), 1]], color, o)
const ball = (x, y, a, b, color, o) => shape(oval(x, y, a, b), color, o)
const pip = (x, y, r, c = INK) => {
  g.fillStyle = c
  g.beginPath()
  g.arc(x, y, r, 0, 7)
  g.fill()
}

return {ink, shape, line, dots, oval, put, blob, box, ball, pip, curve, trace, R, J, to(ctx, s) {
  const old = [g, seed]
  g = ctx
  seed = s
  return old
}, back(old) {
  [g, seed] = old
}, get g() {
  return g
}}
})()
SCRAP.cache = new Map
SCRAP.art = (key, fn, frame = 0) => {
  const id = key + "/" + frame
  let o = SCRAP.cache.get(id)
  if (o) return o
  const c = document.createElement("canvas"), W = 480, H = 480
  c.width = W
  c.height = H
  const x = c.getContext("2d", {willReadFrequently: true})
  x.translate(W / 2, H * .75)
  let s = 11 + frame * 977
  for (const q of key) s = (s * 31 + q.charCodeAt(0)) % 2147483000
  const old = SCRAP.pen.to(x, s + 1)
  fn(frame)
  SCRAP.pen.back(old)
  const d = x.getImageData(0, 0, W, H).data
  let [l, t, r, b] = [W, H, 0, 0]
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (d[(j * W + i) * 4 + 3] > 8) [l, t, r, b] = [Math.min(l, i), Math.min(t, j), Math.max(r, i), Math.max(b, j)]
  const cut = document.createElement("canvas")
  cut.width = Math.max(1, r - l + 1)
  cut.height = Math.max(1, b - t + 1)
  cut.getContext("2d").drawImage(c, -l, -t)
  o = {c: cut, x: l - W / 2, y: t - H * .75, w: cut.width, h: cut.height, tint: {}}
  SCRAP.cache.set(id, o)
  return o
}
SCRAP.cut = (o, half, color) => {
  const key = half + (color || "")
  if (o.tint[key]) return o.tint[key]
  const c = document.createElement("canvas"), x = c.getContext("2d"), from = half ? SCRAP.cut(o, half - 1) : o.c
  c.width = Math.max(1, Math.ceil(o.w / 2 ** half))
  c.height = Math.max(1, Math.ceil(o.h / 2 ** half))
  x.drawImage(from, 0, 0, c.width, c.height)
  if (color) {
    x.globalCompositeOperation = "source-atop"
    x.fillStyle = color
    x.fillRect(0, 0, c.width, c.height)
  }
  return o.tint[key] = c
}
SCRAP.stamp = (c, o, x, y, k, r = 0, fx = 1, fy = 1, dye) => {
  c.save()
  c.translate(x, y)
  if (r) c.rotate(r)
  c.scale(k * fx, k * fy)
  const m = c.getTransform(), s = Math.max(Math.hypot(m.a, m.b), Math.hypot(m.c, m.d)), half = s > .5 ? 0 : s > .25 ? 1 : s > .125 ? 2 : 3
  c.drawImage(half || dye ? SCRAP.cut(o, half, dye) : o.c, o.x, o.y, o.w, o.h)
  c.restore()
}
