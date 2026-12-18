const CW = 2560, CH = 1080, PI = Math.PI
let R
const rand = s => () => {
  s = s + 0x6D2B79F5 | 0
  let t = Math.imul(s ^ s >>> 15, 1 | s)
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
  return ((t ^ t >>> 14) >>> 0) / 4294967296
}
const jit = a => (R() - .5) * 2 * a
const N = 512, grid = (() => {
  const r = rand(3), g = new Float32Array(N * N)
  for (let i = 0; i < N * N; i++) g[i] = r()
  return g
})()
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), m = N - 1, p = (i & m), q = (i + 1 & m), r = (j & m) * N, s = (j + 1 & m) * N
  return (grid[r + p] * (1 - a) + grid[r + q] * a) * (1 - b) + (grid[s + p] * (1 - a) + grid[s + q] * a) * b
}
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
function sheet() {
  const k = new OffscreenCanvas(CW, CH), c = k.getContext("2d", {willReadFrequently: true})
  c.translate(CW / 2, CH / 2)
  c.lineCap = c.lineJoin = "round"
  return c
}
function press(paper, plates, seed) {
  const out = new Float32Array(CW * CH * 3), base = rgb(paper)
  for (let i = 0; i < CW * CH; i++) for (let k = 0; k < 3; k++) out[i * 3 + k] = base[k]
  plates.forEach(([color, draw, {dry = .5, rough = 1, mul = 0, off = [0, 0]} = {}], n) => {
    R = rand(seed * 97 + n)
    const c = sheet(), ink = rgb(color), o = n * 131 + seed * 17
    c.fillStyle = c.strokeStyle = "#000"
    draw(c)
    const A = c.getImageData(0, 0, CW, CH).data
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const dx = (noise(x / 34 + o, y / 34) - .5) * 7 * rough + (noise(x / 5, y / 5 + o) - .5) * 3.4 * rough, dy = (noise(x / 34, y / 34 + o + 60) - .5) * 7 * rough + (noise(x / 5 + o + 90, y / 5) - .5) * 3.4 * rough
      const u = Math.round(x + dx - off[0]), v = Math.round(y + dy - off[1])
      if (u < 0 || v < 0 || u >= CW || v >= CH) continue
      let a = A[(v * CW + u) * 4 + 3] / 255
      if (!a) continue
      const patch = noise(x / 150 + o, y / 110 + o), fleck = noise(x / 2.1 + o, y / 2.1) * .62 + noise(x / 7, y / 6 + o) * .38, t = .13 + dry * .2 * patch
      a *= Math.min(1, Math.max(0, (fleck - t) / .07))
      a *= .94 + .06 * noise(x / 60, y / 60 + o)
      const i = (y * CW + x) * 3
      for (let k = 0; k < 3; k++) out[i + k] += ((mul ? out[i + k] * ink[k] / 255 : ink[k]) - out[i + k]) * a
    }
  })
  const k = new OffscreenCanvas(CW, CH), c = k.getContext("2d"), img = c.createImageData(CW, CH)
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const i = y * CW + x, g = 1 + (noise(x / 1.6, y / 1.6) - .5) * .07 + (noise(x / 3 + 7, y / 28) - .5) * .05
    for (let j = 0; j < 3; j++) img.data[i * 4 + j] = out[i * 3 + j] * g
    img.data[i * 4 + 3] = 255
  }
  c.putImageData(img, 0, 0)
  return k
}

function shape(p, open) {
  const q = new Path2D, n = p.length / 2, at = i => open ? [p[Math.max(0, Math.min(n - 1, i)) * 2], p[Math.max(0, Math.min(n - 1, i)) * 2 + 1]] : [p[(i + n) % n * 2], p[(i + n) % n * 2 + 1]]
  q.moveTo(...at(0))
  for (let i = 0; i < n - (open ? 1 : 0); i++) {
    const [a, b, d, e] = [-1, 0, 1, 2].map(k => at(i + k)), s = .17
    q.bezierCurveTo(b[0] + (d[0] - a[0]) * s, b[1] + (d[1] - a[1]) * s, d[0] - (e[0] - b[0]) * s, d[1] - (e[1] - b[1]) * s, d[0], d[1])
  }
  if (!open) q.closePath()
  return q
}
function flat(c, ...p) {
  c.beginPath()
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i] + jit(2), p[i + 1] + jit(2))
  c.closePath()
  c.fill()
}
function dot(c, x, y, r, r2 = r, a = 0) {
  c.beginPath()
  for (let i = 0; i < 26; i++) {
    const t = i / 26 * PI * 2, k = 1 + jit(.018)
    const u = Math.cos(t) * r * k, v = Math.sin(t) * r2 * k
    c.lineTo(x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a))
  }
  c.closePath()
  c.fill()
}
function cut(c, x, y, X, Y, w, bend = 0) {
  const a = Math.atan2(Y - y, X - x) + PI / 2, m = .35 + R() * .25, mx = x + (X - x) * m + Math.cos(a) * bend, my = y + (Y - y) * m + Math.sin(a) * bend, u = Math.cos(a) * w, v = Math.sin(a) * w
  c.beginPath()
  c.moveTo(x, y)
  c.quadraticCurveTo(mx + u, my + v, X, Y)
  c.quadraticCurveTo(mx - u, my - v, x, y)
  c.fill()
}
function carve(c, fn) {
  c.save()
  c.globalCompositeOperation = "destination-out"
  fn(c)
  c.restore()
}
function hatch(c, clip, ang, gap, w, {len = 130, bend = 6, skip = .12, box = 900, x = 0, y = 0} = {}) {
  c.save()
  if (clip) c.clip(clip)
  c.translate(x, y)
  c.rotate(ang)
  for (let j = -box; j < box; j += gap) for (let i = -box + R() * len; i < box; i += len * (.8 + R() * .5)) if (R() > skip) cut(c, i, j + jit(gap * .22), i + len * (.65 + R() * .5), j + jit(gap * .22), w * (.6 + R() * .7), jit(bend))
  c.restore()
}
function line(c, w, p) {
  c.lineWidth = w
  c.stroke(shape(p, true))
}
function rope(c, w, p) {
  const n = p.length / 2
  for (let i = 0; i < n - 1; i++) cut(c, p[i * 2], p[i * 2 + 1], p[i * 2 + 2], p[i * 2 + 3], w)
}
function hand(c, x, y, a, s, f = 1, pinch) {
  c.save()
  c.translate(x, y)
  c.rotate(a)
  c.scale(s * f, s)
  c.fill(shape([-30, 90, -38, 20, -34, -22, 0, -34, 34, -22, 36, 24, 28, 90]))
  const F = pinch ? [[-22, -18, -28, -54, -14, -78, 22], [-3, -26, -4, -64, -6, -88, 23], [17, -22, 18, -58, 4, -84, 22], [32, -8, 34, -42, 22, -64, 19], [-32, 26, -54, -10, -26, -68, 24]] : [[-24, -16, -31, -50, -36, -78, 22], [-4, -24, -6, -64, -9, -98, 23], [17, -22, 19, -62, 20, -92, 22], [33, -8, 40, -40, 45, -66, 19], [-26, 44, -56, 18, -70, -12, 25]]
  for (const [a1, b1, a2, b2, a3, b3, w] of F) line(c, w, [a1, b1, a2, b2, a3, b3])
  c.restore()
}
function palm(c, x, y, s, lean = 0) {
  c.lineWidth = s * .09
  line(c, s * .09, [x, y, x + lean * .4, y - s * .5, x + lean, y - s])
  for (let i = 0; i < 8; i++) {
    const a = -PI * (.02 + i / 7 * .96), X = x + lean + Math.cos(a) * s * .62, Y = y - s + Math.sin(a) * s * .38 + s * .22
    cut(c, x + lean, y - s, X, Y, s * .07, (X > x + lean ? 1 : -1) * -s * .14)
  }
}
const full = (c, y = -540) => c.fillRect(-1280, y, 2560, 1080)
const COVERS = {}
