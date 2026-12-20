const rgb3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const ease = t => t * t * (3 - 2 * t)
const pose = (x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) => {
  const m = M4.put(x, y, z, ry, rx, rz)
  for (let i = 0; i < 3; i++) {
    m[i] *= sx
    m[4 + i] *= sy
    m[8 + i] *= sz
  }
  return m
}
const SDF = {
  el(p, x, y, z, a, b, c) {
    const u = (p[0] - x) / a, v = (p[1] - y) / b, w = (p[2] - z) / c, k = Math.sqrt(u * u + v * v + w * w), q = Math.sqrt(u * u / a / a + v * v / b / b + w * w / c / c)
    return q < 1e-6 ? -Math.min(a, b, c) : k * (k - 1) / q
  },
  cap(p, a, b, r, s = r) {
    const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], u = p[0] - a[0], v = p[1] - a[1], w = p[2] - a[2], t = clamp((u * x + v * y + w * z) / (x * x + y * y + z * z), 0, 1)
    return Math.hypot(u - x * t, v - y * t, w - z * t) - r - (s - r) * t
  },
  min(a, b, k) {
    const h = Math.max(k - Math.abs(a - b), 0) / k
    return Math.min(a, b) - h * h * k * .25
  }
}

function sculpt(fn) {
  const data = [], stack = [M4.id()], ink = {}
  let m = stack[0]
  const me = {
    at(x, y, z, f, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
      stack.push(m = M4.mul(m, pose(x, y, z, ry, rx, rz, sx, sy, sz)))
      f()
      stack.pop()
      m = stack[stack.length - 1]
    },
    v(p, n, c, mat = 0) {
      const q = typeof c === "string" ? ink[c] ||= rgb3(c) : c, s = [0, 4, 8].map(i => m[i] ** 2 + m[i + 1] ** 2 + m[i + 2] ** 2), a = n[0] / s[0], b = n[1] / s[1], d = n[2] / s[2], nx = m[0] * a + m[4] * b + m[8] * d, ny = m[1] * a + m[5] * b + m[9] * d, nz = m[2] * a + m[6] * b + m[10] * d, l = Math.hypot(nx, ny, nz) || 1
      data.push(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14], nx / l, ny / l, nz / l, q[0], q[1], q[2], mat)
    },
    tri(a, b, c, col, mat, n = V3.norm(V3.cross(b.map((v, i) => v - a[i]), c.map((v, i) => v - a[i])))) {
      for (const p of [a, b, c]) me.v(p, n, col, mat)
    },
    quad(a, b, c, d, col, mat, n) {
      me.tri(a, b, c, col, mat, n)
      me.tri(a, c, d, col, mat, n)
    },
    box(x, y, z, w, hh, d, col, mat = 0, r = .03, seg = 2) {
      const s = [w / 2, hh / 2, d / 2], e = Math.min(r, s[0], s[1], s[2]) * .999, q = s.map(v => v - e), line = i => {
        const o = []
        for (let k = 0; k <= seg; k++) o.push(-s[i] + e * (1 - Math.cos(k / seg * Math.PI / 2)))
        return [...o, ...o.map(v => -v).reverse()]
      }
      for (let i = 0; i < 3; i++) {
        const j = (i + 1) % 3, k = (i + 2) % 3, A = line(j), B = line(k)
        for (const g of [-1, 1]) for (let a = 0; a < A.length - 1; a++) for (let b = 0; b < B.length - 1; b++) {
          const f = (u, v) => {
            const p = []
            p[i] = s[i] * g
            p[j] = u
            p[k] = v
            const c = p.map((o, t) => clamp(o, -q[t], q[t])), n = V3.norm(p.map((o, t) => o - c[t]))
            return [c.map((o, t) => o + n[t] * e + [x, y + s[1], z][t]), n]
          }, c = [f(A[a], B[b]), f(A[a + 1], B[b]), f(A[a + 1], B[b + 1]), f(A[a], B[b + 1])]
          for (const t of g > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) me.v(...c[t], col, mat)
        }
      }
    },
    lathe(prof, col, mat = 0, {seg = 24, from = 0, to = TAU, zs = 1, sharp = 0} = {}) {
      const N = prof.length, dir = i => {
        const [a, b] = [prof[i], prof[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]
      }
      for (let i = 0; i < N - 1; i++) {
        const d = dir(i), soft = j => {
          if (sharp || j < 0 || j > N - 2) return d
          const e = dir(j)
          return d[0] * e[0] + d[1] * e[1] < .35 ? d : [d[0] + e[0], d[1] + e[1]]
        }, A = soft(i - 1), B = soft(i + 1), c = prof[i][2] || col, e = prof[i + 1][2] || c
        for (let j = 0; j < seg; j++) {
          const a = from + (to - from) * j / seg, b = from + (to - from) * (j + 1) / seg, P = (q, t, n, k) => [[Math.sin(t) * q[0], q[1], Math.cos(t) * q[0] * zs], V3.norm([Math.sin(t) * n[0], n[1], Math.cos(t) * n[0] / zs]), k, mat], w = [P(prof[i], a, A, c), P(prof[i], b, A, c), P(prof[i + 1], b, B, e), P(prof[i + 1], a, B, e)]
          for (const t of [0, 1, 2, 0, 2, 3]) me.v(...w[t])
        }
      }
    },
    ball(x, y, z, a, col, mat = 0, b = a, c = a, seg = 18) {
      const k = seg >> 1
      me.at(x, y, z, () => me.lathe(Array.from({length: k + 1}, (_, i) => {
        const t = -Math.PI / 2 + i / k * Math.PI
        return [i % k ? Math.cos(t) : 0, Math.sin(t)]
      }), col, mat, {seg}), 0, 0, 0, a, b, c)
    },
    cyl(x, y, z, r, hh, col, mat = 0, top = r, seg = 18) {
      const e = Math.min(.02, r * .25, hh * .25)
      me.at(x, y, z, () => me.lathe([[0, 0], [r - e, 0], [r, e], [top, hh - e], [Math.max(0, top - e), hh], [0, hh]], col, mat, {seg}))
    },
    tube(pts, r, col, mat = 0, seg = 8, flat = 1) {
      const R = typeof r === "function" ? r : () => r
      let up = [0, 1, 0]
      const ring = pts.map((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = V3.norm(b.map((v, k) => v - a[k]))
        if (Math.abs(V3.dot(d, up)) > .97) up = Math.abs(d[0]) < .8 ? [1, 0, 0] : [0, 0, 1]
        const x = V3.norm(V3.cross(up, d)), y = V3.cross(d, x), q = R(i / (pts.length - 1))
        up = y
        return Array.from({length: seg}, (_, j) => {
          const t = j / seg * TAU, c = Math.cos(t), s = Math.sin(t), n = V3.norm(x.map((v, k) => v * c + y[k] * s / flat))
          return [p.map((v, k) => v + (x[k] * c + y[k] * s * flat) * q), n]
        })
      })
      for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < seg; j++) {
        const k = (j + 1) % seg, w = [ring[i][j], ring[i][k], ring[i + 1][k], ring[i + 1][j]]
        for (const t of [0, 1, 2, 0, 2, 3]) me.v(...w[t], col, mat)
      }
      for (const g of [0, 1]) for (let j = 1; j < seg - 1; j++) {
        const q = ring[g ? pts.length - 1 : 0], [a, b] = g ? [pts[pts.length - 1], pts[pts.length - 2]] : [pts[0], pts[1]], n = V3.norm(a.map((v, k) => v - b[k]))
        for (const t of g ? [0, j, j + 1] : [0, j + 1, j]) me.v(q[t][0], n, col, mat)
      }
    },
    blob(f, lo, hi, step, paint) {
      const q = mesher()
      q.v = (p, n, u, o) => me.v(p, n, o[0], o[1])
      const near = new Map, B = step * 4
      q.blob((x, y, z) => {
        const i = Math.floor(x / B), j = Math.floor(y / B), l = Math.floor(z / B), k = (i + 512) * 1048576 + (j + 512) * 1024 + l + 512
        let d = near.get(k)
        if (d === undefined) near.set(k, d = f([(i + .5) * B, (j + .5) * B, (l + .5) * B]))
        return Math.abs(d) > B * 1.9 ? d : f([x, y, z])
      }, lo, hi, step, paint)
    },
    field(x0, z0, x1, z1, nx, nz, f, paint) {
      const g = [], e = (x1 - x0) / nx * .5
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz, p = [x, f(x, z), z], n = V3.norm([f(x - e, z) - f(x + e, z), e * 2, f(x, z - e) - f(x, z + e)])
        g.push([p, n, ...paint(p, n)])
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const a = j * (nx + 1) + i
        for (const k of [a, a + nx + 1, a + nx + 2, a, a + nx + 2, a + 1]) me.v(...g[k])
      }
    }
  }
  fn(me)
  return {data: new Float32Array(data), n: data.length / 10}
}

const MOODS = {
  dawn: {sun: [-.55, .2, -.8], sc: [3.6, 1.9, 1.05], zen: [.13, .2, .44], hor: [.98, .56, .42], amb: [.38, .42, .66], gnd: [.36, .24, .2], fog: [.0045, 1.2, .16], cloud: [.46, .8], star: .12, glow: 1.5, expo: 1, sat: 1.1, ray: .5},
  day: {sun: [-.45, .74, -.5], sc: [3.1, 2.75, 2.2], zen: [.07, .2, .55], hor: [.5, .68, .88], amb: [.44, .56, .8], gnd: [.4, .32, .23], fog: [.0024, .5, .1], cloud: [.46, .95], star: 0, glow: .7, expo: .92, sat: 1.1, ray: .25},
  gold: {sun: [.62, .24, -.75], sc: [4.4, 2.35, 1], zen: [.1, .17, .4], hor: [1.02, .54, .26], amb: [.36, .36, .56], gnd: [.42, .25, .16], fog: [.0046, 1, .12], cloud: [.5, .9], star: 0, glow: 1.6, expo: .98, sat: 1.12, ray: .6},
  dusk: {sun: [.7, .1, -.7], sc: [2.5, 1, .72], zen: [.06, .065, .24], hor: [.74, .3, .34], amb: [.3, .26, .5], gnd: [.2, .14, .2], fog: [.005, 1, .12], cloud: [.5, .85], star: .55, glow: 1.6, expo: 1.15, sat: 1.12, ray: .5},
  night: {sun: [-.4, .62, -.66], sc: [.36, .5, .86], zen: [.008, .016, .06], hor: [.045, .075, .17], amb: [.055, .085, .18], gnd: [.03, .035, .07], fog: [.004, 1, .12], cloud: [.36, .5], star: 1, glow: 1, expo: 1.5, sat: 1.06, ray: .2}
}
const mixMood = (a, b, t) => Object.fromEntries(Object.keys(a).map(k => [k, Array.isArray(a[k]) ? lerp3(a[k], b[k] || a[k], t) : a[k] + ((b[k] ?? a[k]) - a[k]) * t]))
const onScreen = (VP, p, W, H) => {
  const w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]
  return w <= 0 ? null : [((VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12]) / w * .5 + .5) * W, (.5 - (VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13]) / w * .5) * H, w]
}
