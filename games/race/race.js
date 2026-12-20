const TRACKS = [
  {name: ["الكثبان", "The Dunes"], ground: "#e0a765", shade: "#c98a49", road: "#4b4148", edge: "#fff3e0", kerb: "#d8463c", line: "#ffd27a", deco: "palm", p: [[150, 300], [180, 125], [390, 85], [520, 200], [690, 95], [845, 160], [840, 395], [660, 470], [500, 350], [350, 465], [185, 455]]},
  {name: ["ليل المدينة", "City Night"], ground: "#0d1330", shade: "#141d45", road: "#1d2340", edge: "#37e0ff", kerb: "#ff3d9a", line: "#ffffff", deco: "block", night: 1, p: [[110, 290], [150, 115], [400, 90], [550, 185], [710, 85], [860, 160], [835, 305], [655, 315], [590, 425], [440, 480], [370, 330], [250, 300], [235, 450], [125, 440]]},
  {name: ["الساحل", "The Coast"], ground: "#e9cf9a", shade: "#2aa6b8", road: "#55606b", edge: "#ffffff", kerb: "#1f8fb0", line: "#fff3b0", deco: "sea", p: [[110, 280], [190, 110], [480, 85], [770, 105], [865, 235], [760, 340], [790, 470], [590, 485], [480, 310], [350, 215], [275, 340], [330, 475], [160, 440]]}
]
function route(p) {
  const raw = []
  for (let i = 0; i < p.length; i++) {
    const [a, b, d, e] = [-1, 0, 1, 2].map(k => p[(i + k + p.length) % p.length])
    for (let j = 0; j < 30; j++) {
      const t = j / 30
      raw.push([0, 1].map(k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t)))
    }
  }
  const out = [raw[0]]
  let left = 8
  for (let i = 0; i < raw.length; i++) {
    let [x, y] = raw[i]
    const n = raw[(i + 1) % raw.length]
    let d = Math.hypot(n[0] - x, n[1] - y)
    while (d >= left) {
      x += (n[0] - x) * left / d
      y += (n[1] - y) * left / d
      d -= left
      left = 8
      out.push([x, y])
    }
    left -= d
  }
  out.pop()
  return out.map((q, i) => {
    const a = out[(i - 2 + out.length) % out.length], b = out[(i + 2) % out.length]
    return {x: q[0], y: q[1], a: Math.atan2(b[1] - a[1], b[0] - a[0])}
  })
}
const ROAD = 78

const RACE = {
  S: .22, CREW: ["hamad", "salem", "khaled", "yaqoub"], FANS: ["saad", "jori", "layla", "father"],
  sky: ["gold", "night", "day"],
  base: [(x, z) => 1.5 * Math.sin(x * .1 + .5) * Math.cos(z * .085) + noise2(x * .05, z * .05) * 2, (x, z) => .8 * Math.sin(x * .05) * Math.cos(z * .06), (x, z) => 1.1 * Math.sin(x * .075 + 1) * Math.cos(z * .07) + 1.5],
  jeep: once(() => {
    const D = "#1b1c22", M = "#8f959f"
    return {
      paint: sculpt(q => {
        const C = "#ffffff"
        q.box(0, .55, -.05, 1.62, .46, 3.5, C, MT.paint, .13, 3)
        q.at(0, .94, 1.12, () => q.box(0, 0, 0, 1.42, .24, 1.3, C, MT.paint, .1, 3), 0, .07)
        q.box(0, 1.16, 1.02, .5, .1, .7, C, MT.paint, .05, 3)
        q.box(0, .92, -1.36, 1.56, .34, .8, C, MT.paint, .1, 3)
        for (const g of [-1, 1]) {
          q.box(g * .76, .92, -.2, .12, .3, 1.6, C, MT.paint, .05, 3)
          for (const z of [1.16, -1.2]) q.tube(Array.from({length: 13}, (_, i) => [g * .9, .52 + Math.sin(i / 12 * Math.PI) * .6, z + Math.cos(i / 12 * Math.PI) * .64]), .15, C, MT.paint, 10, .42)
        }
      }),
      trim: sculpt(q => {
        for (const g of [-1, 1]) {
          q.tube([[g * .72, 1.16, .5], [g * .62, 1.72, .24]], .035, D, MT.paint, 7)
          q.tube([[g * .74, 1.1, -.9], [g * .66, 1.95, -.82], [g * .55, 2.08, -.8], [0, 2.1, -.8]], .048, D, MT.paint, 8)
          q.tube([[g * .64, 2.02, -.82], [g * .7, 1.2, -1.66]], .042, D, MT.paint, 8)
          q.box(g * .36, .82, -.52, .5, .16, .5, "#3b2a26", MT.cloth, .06, 3)
          q.at(g * .36, .92, -.76, () => q.box(0, 0, 0, .5, .66, .13, "#4b342d", MT.cloth, .06, 3), 0, -.16)
          q.at(g * .5, .82, 1.8, () => q.ball(0, 0, 0, .15, "#fff3cf", MT.glow, .15, .07, 16))
          q.tube(Array.from({length: 17}, (_, i) => [g * .5 + Math.sin(i / 16 * TAU) * .16, .82 + Math.cos(i / 16 * TAU) * .16, 1.82]), .022, M, MT.metal, 6)
          q.box(g * .62, .84, -1.82, .2, .16, .05, "#ff2a1c", MT.glow, .02)
          q.box(g * .86, .4, -.02, .16, .08, 1.5, D, MT.paint, .03)
          q.tube([[g * .5, .4, -1.6], [g * .5, .42, -1.98]], .055, M, MT.metal, 9)
        }
        q.tube([[-.62, 1.72, .24], [.62, 1.72, .24]], .035, D, MT.paint, 7)
        q.box(0, .48, 1.86, 1.66, .18, .18, D, MT.paint, .06, 3)
        q.tube([[-.5, .62, 1.9], [-.42, .98, 1.96], [.42, .98, 1.96], [.5, .62, 1.9]], .035, D, MT.paint, 8)
        for (let i = -3; i <= 3; i++) q.box(i * .085, .68, 1.69, .035, .3, .05, D, MT.paint, .01)
        q.box(0, .48, -1.86, 1.6, .16, .14, D, MT.paint, .05, 3)
        for (let i = -2; i <= 2; i++) q.ball(i * .2, 2.18, -.76, .075, "#fff3cf", MT.glow, .075, .045, 12)
        q.tube([[-.5, 2.12, -.79], [.5, 2.12, -.79]], .03, D, MT.paint, 7)
        q.tube(Array.from({length: 17}, (_, i) => [Math.sin(i / 16 * TAU) * .19, 1.2 + Math.cos(i / 16 * TAU) * .17, .02 + Math.cos(i / 16 * TAU) * .07]), .02, D, MT.paint, 7)
        q.tube([[0, 1.2, .02], [0, 1.1, .4]], .025, D, MT.paint, 7)
        q.box(0, 1, .42, 1.4, .2, .16, "#2b2320", MT.cloth, .06, 3)
        q.tube([[-.7, 1.2, -1.6], [-.7, 2.9, -1.7]], t => .016 - t * .008, D, MT.paint, 5)
        q.box(0, 1.26, -1.35, 1.1, .3, .6, "#7a5636", MT.rug, .1, 3)
      }),
      flag: sculpt(q => {
        const f = x => [0, Math.sin(x * 7) * .08 * x, -x]
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * .8, b = (i + 1) / 6 * .8, A = f(a), B = f(b)
          q.quad([A[1], a * .16, A[2]], [B[1], b * .16, B[2]], [B[1], .42 - b * .16, B[2]], [A[1], .42 - a * .16, A[2]], "#ffffff", MT.cloth, [1, 0, 0])
        }
      }),
      wheel: sculpt(q => q.at(0, 0, 0, () => {
        q.lathe([[0, -.15], [.27, -.15], [.31, -.19], [.45, -.18], [.5, -.1], [.5, .1], [.45, .18], [.31, .19], [.27, .15], [0, .15]], "#17181c", MT.matte, {seg: 28})
        for (let i = 0; i < 18; i++) q.at(0, 0, 0, () => q.box(0, -.05 + (i % 2 ? .08 : -.08), .5, .1, .15, .06, "#101114", MT.matte, .015), i / 18 * TAU)
        for (const g of [-1, 1]) {
          q.lathe(g > 0 ? [[.27, .16], [.25, .155], [0, .155]] : [[0, -.155], [.25, -.155], [.27, -.16]], "#3a3d45", MT.metal, {seg: 24})
          for (let i = 0; i < 6; i++) q.at(0, 0, 0, () => q.box(0, g * .165 - .02, .14, .07, .04, .24, "#c8ccd4", MT.metal, .012), i / 6 * TAU)
          q.ball(0, g * .17, 0, .06, "#c8ccd4", MT.metal, .03, .06, 12)
        }
      }, 0, 0, Math.PI / 2))
    }
  }),
  put(s, u, t, k = {}) {
    const b = RACE.jeep(), c = rgb3(u.color), M = pose(u.X, u.h + (u.bounce || 0), u.Z, Math.PI / 2 - u.a, u.pitch, 0, 1.22), B = M4.mul(M, pose(0, Math.sin(t * 31 + u.i) * .006, 0, 0, 0, u.roll))
    s.put(b.paint, B, c)
    s.put(b.trim, B)
    for (const [x, z, f] of [[-.9, 1.16, 1], [.9, 1.16, 1], [-.9, -1.2, 0], [.9, -1.2, 0]]) s.put(b.wheel, M4.mul(M, pose(x, .5 - Math.min(.16, u.air || 0), z, f ? -u.steer * .42 : 0, u.spin)))
    s.put(b.flag, M4.mul(B, pose(-.7, 2.4, -1.68, Math.sin(t * 5 + u.i) * .4)), c)
    folk(s, RACE.CREW[u.i], M4.mul(B, pose(0, .6, -.34)), {t, seed: u.i, sit: 1, act: u.rank === 1 ? "cheer" : "hold", look: -u.steer * .5 + (k.look || 0), mood: 1})
    s.puff(u.X, u.h + .06, u.Z, 2.2, [0, 0, 0], .2)
    const f = [Math.cos(u.a), Math.sin(u.a)]
    if (u.boost) {
      for (const o of [-.61, .61]) for (let i = 0; i < 7; i++) {
        const b = 2.45 + i * .2 * (1 + Math.sin(t * 60 + i) * .15)
        s.puff(u.X - f[0] * b - f[1] * o, u.h + .5, u.Z - f[1] * b + f[0] * o, .24 - i * .026, lerp3([1.2, 3.4, 7], [2.6, .8, .3], i / 6), .8, 1)
      }
      s.lamp([u.X - f[0] * 3.2, u.h + .8, u.Z - f[1] * 3.2], 8, [.8, 2.2, 4.5])
    }
    if (s.mood.star < .4) return
    const p = [u.X + f[0] * 2.1, u.h + 1.3, u.Z + f[1] * 2.1]
    s.lamp(p, 34, [9, 7.6, 5.2], [f[0], -.1, f[1]], .86)
    s.puff(p[0] + f[0] * .3, p[1] - .2, p[2] + f[1] * .3, .7, [1.2, 1, .7], .5, 1)
  },
  lampost: once(() => sculpt(q => {
    q.tube([[0, 0, 0], [0, 5.4, 0], [0, 6, .5], [0, 6.1, 1.7]], t => .11 - t * .05, "#39406a", MT.metal, 8)
    q.box(0, 6, 1.9, .34, .08, .9, "#ffdca0", MT.glow, .03)
    q.box(0, 0, 0, .4, .5, .4, "#39406a", MT.metal, .06)
  })),
  sign: once(() => sculpt(q => {
    for (const x of [-.9, .9]) q.tube([[x, 0, 0], [x, 1, 0]], .05, "#6c7078", MT.metal, 6)
    q.box(0, .75, 0, 2.5, .95, .08, "#f5f2ea", MT.paint, .03)
    for (const g of [-1, 1]) for (let i = -1; i <= 1; i++) for (const e of [-1, 1]) q.quad([i * .75 - .3, 1.22, g * .045], [i * .75 + .02, 1.22, g * .045], [i * .75 - .22, 1.22 + e * .4, g * .045], [i * .75 - .54, 1.22 + e * .4, g * .045], "#d8352c", MT.paint, [0, 0, g])
  })),
  gate: once(() => sculpt(q => {
    for (const x of [-10.5, 10.5]) {
      q.box(x, -1, 0, 1.1, 7.4, 1.1, "#c9402f", MT.paint, .1)
      q.box(x, 0, 0, 1.5, .9, 1.5, "#2a2230", MT.paint, .1)
      for (let i = 0; i < 4; i++) q.box(x, 1.4 + i * 1.2, 0, 1.16, .3, 1.16, "#f5ead2", MT.paint, .04)
    }
    q.box(0, 5.5, 0, 22, 1.7, .7, "#2a2230", MT.paint, .08)
    for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++) for (const g of [-1, 1]) q.quad(...[[-.43, 0], [.43, 0], [.43, .62], [-.43, .62]].map(([a, b]) => [-9.9 + i * .86 + a, 5.72 + j * .64 + b, g * .37]), (i + j) % 2 ? "#f5f2ea" : "#17161c", MT.paint, [0, 0, g])
    for (let i = 0; i < 5; i++) q.ball(-3 + i * 1.5, 5.3, -.2, .22, "#ffcf6a", MT.glow, .22, .12, 12)
  })),
  tower: [0, 1, 2].map(v => once(() => sculpt(q => {
    const r = seeded(v * 9 + 3), H = [15, 24, 10][v], w = [6.4, 5.2, 8][v], C = ["#2a3566", "#343f7a", "#3b3660"][v], hues = ["#ffd27a", "#ffe6b0", "#7fd6ff"]
    q.box(0, -2, 0, w, H + 2, w, C, MT.mud, .1)
    q.box(0, H, 0, w * .8, .7, w * .8, C, MT.mud, .06)
    if (v === 1) {
      q.tube([[0, H, 0], [0, H + 6, 0]], t => .18 - t * .14, "#8a90b8", MT.metal, 6)
      q.ball(0, H + 6, 0, .22, "#ff5a6e", MT.glow)
    }
    for (let a = 0; a < 4; a++) q.at(0, 0, 0, () => {
      for (let y = 1; y < H - 1; y += 1.7) for (let x = -w / 2 + .8; x < w / 2 - .5; x += 1.25) {
        const on = r() > .42
        q.quad([x - .34, y, w / 2 + .03], [x + .34, y, w / 2 + .03], [x + .34, y + 1, w / 2 + .03], [x - .34, y + 1, w / 2 + .03], on ? rgb3(hues[Math.floor(r() * 3)]).map(c => c * (.62 + r() * .3)) : "#141a38", on ? MT.glow : MT.glass, [0, 0, 1])
      }
      if (v === 2) q.box(0, H - 1.1, w / 2, w * .8, .5, .14, ["#ff4fa0", "#37e0ff"][a % 2], MT.glow, .05)
    }, a * Math.PI / 2)
  }))),
  mark: once(() => sculpt(q => q.quad([-.16, 0, -.6], [.16, 0, -.6], [.16, 0, .6], [-.16, 0, .6], "#ffffff", MT.matte, [0, 1, 0]))),
  worlds: [],
  world(E, i) {
    if (RACE.worlds[i]?.E === E) return RACE.worlds[i]
    const tr = TRACKS[i], way = route(tr.p), N = way.length, S = RACE.S, base = RACE.base[i], s = E.scene(), r = seeded(i * 7 + 5), CELL = 6, GW = 296, GH = 230, near = new Float32Array(GW * GH), kind = tr.deco, posts = []
    for (let b = 0; b < GH; b++) for (let a = 0; a < GW; a++) {
      let m = 1e9
      for (let k = 0; k < N; k += 2) m = Math.min(m, (way[k].x - a * CELL + 400) ** 2 + (way[k].y - b * CELL + 400) ** 2)
      near[b * GW + a] = Math.sqrt(m)
    }
    const gap = (x, y) => {
      const a = clamp((x + 400) / CELL, 0, GW - 1.01), b = clamp((y + 400) / CELL, 0, GH - 1.01), p = Math.floor(a), q = Math.floor(b), u = a - p, v = b - q, k = q * GW + p
      return (near[k] * (1 - u) + near[k + 1] * u) * (1 - v) + (near[k + GW] * (1 - u) + near[k + GW + 1] * u) * v
    }
    const inside = (x, y) => {
      let o = false
      for (let k = 0, j = N - 1; k < N; j = k++) if (way[k].y > y !== way[j].y > y && x < (way[j].x - way[k].x) * (y - way[k].y) / (way[j].y - way[k].y) + way[k].x) o = !o
      return o
    }
    const wide = (X, Z, d) => {
      const off = ease(clamp((d - ROAD / 2 - 10) / 62, 0, 1)), h = base(X, Z)
      if (!off) return h
      if (kind === "palm") return h + off * (duneAt(X * 1.3 + 40, Z * 1.3) * .62 + 2.4) + ease(clamp((d - 150) / 260, 0, 1)) * 9
      if (kind === "sea") return inside(X / S + 480, Z / S + 282) ? h + off * noise2(X * .12, Z * .12) * 2.2 : h - off * 4.6
      return h
    }
    const ground = (X, Z) => wide(X, Z, gap(X / S + 480, Z / S + 282)), at = q => [(q.x - 480) * S, (q.y - 282) * S]
    const ink = {palm: [[.9, .64, .4], [.84, .56, .34]], block: [[.17, .19, .34], [.2, .22, .4]], sea: [[.95, .84, .62], [.9, .78, .55]]}[kind]
    s.fix(sculpt(q => q.field(-190, -140, 190, 140, 236, 174, (X, Z) => {
      const d = gap(X / S + 480, Z / S + 282)
      return wide(X, Z, d) - .24 * (1 - clamp((d - ROAD / 2 - 2) / 8, 0, 1))
    }, p => {
      const c = lerp3(ink[0], ink[1], noise2(p[0] * .06, p[2] * .06)), d = gap(p[0] / S + 480, p[2] / S + 282)
      if (kind === "sea" && d > 62 && p[1] > 1.2) return [lerp3(c, [.44, .56, .26], clamp((d - 62) / 30, 0, 1) * (.5 + noise2(p[0] * .3, p[2] * .3) * .5)), MT.sand]
      return [c, kind === "block" ? MT.tile : MT.sand]
    })), M4.id())
    s.fix(sculpt(q => {
      const row = way.map(w => {
        const [X, Z] = at(w), nx = -Math.sin(w.a), nz = Math.cos(w.a)
        return o => {
          const x = X + nx * o * S, z = Z + nz * o * S
          return [x, base(x, z) + .03, z]
        }
      }), strip = (a, b, c, mat, up = 0, only = () => true, n = 1) => {
        for (let k = 0; k < N; k++) {
          if (!only(k)) continue
          const A = row[k], B = row[(k + 1) % N], out = Math.abs(a) > Math.abs(b) ? a : b
          if (Math.abs(out) > 30 && n === 1 && [A, B].some(f => {
            const p = f(out)
            return way.some(w => Math.hypot(w.x - p[0] / S - 480, w.y - p[2] / S - 282) < Math.abs(out) - 1.5)
          })) continue
          for (let j = 0; j < n; j++) {
            const u = a + (b - a) * j / n, v = a + (b - a) * (j + 1) / n, P = [A(u), A(v), B(v), B(u)]
            for (const p of P) p[1] += up
            q.quad(...P, typeof c === "function" ? c(k) : c, mat, [0, 1, 0])
          }
        }
      }, R = ROAD / 2
      strip(-R, R, {palm: "#6a5a55", block: "#262b4a", sea: "#6b7480"}[kind], MT.road, 0, undefined, 6)
      for (const g of [-1, 1]) {
        strip(g * R, g * (R + 5), k => k % 4 < 2 ? tr.kerb : "#fbf6ea", kind === "block" ? MT.glow : MT.paint, .05)
        strip(g * (R - 4), g * (R - 2.4), "#fbf6ea", MT.road, .015)
        strip(g * (R + 5), g * (R + 12), {palm: "#c99660", block: "#1b2040", sea: "#e8d3a2"}[kind], kind === "block" ? MT.road : MT.sand, -.02)
      }
      strip(-1.2, 1.2, tr.line, kind === "block" ? MT.glow : MT.road, .015, k => k % 4 < 2)
      for (let j = 0; j < 16; j++) for (let e = 0; e < 3; e++) {
        const a = -R + j * ROAD / 16, b = a + ROAD / 16, f = (o, t) => lerp3(row[0](o), row[1](o), t).map((x, m) => x + (m === 1 ? .03 : 0))
        q.quad(f(a, e * .36), f(b, e * .36), f(b, e * .36 + .36), f(a, e * .36 + .36), (j + e) % 2 ? "#15151a" : "#ffffff", MT.road, [0, 1, 0])
      }
    }), M4.id())
    if (kind === "sea") s.fix(sculpt(q => q.quad([-700, -1.1, -700], [700, -1.1, -700], [700, -1.1, 700], [-700, -1.1, 700], "#1f8f9c", MT.water, [0, 1, 0])), M4.id())
    const on = (m, x, y, k, ry = r() * TAU, sink = .1, c) => {
      const X = (x - 480) * S, Z = (y - 282) * S
      s.fix(m, pose(X, ground(X, Z) - sink, Z, ry, 0, 0, k), c)
    }, scatter = (n, far, f, lim = 900) => {
      for (let k = 0; k < n; k++) {
        const x = r() * 1500 - 270, y = r() * 1050 - 250, d = gap(x, y)
        if (d > far && d < lim) f(x, y, d, k)
      }
    }, [gx, gz] = at(way[0]), spots = [], wet = (x, y) => kind === "sea" && !inside(x, y)
    s.fix(RACE.gate(), pose(gx, base(gx, gz), gz, Math.PI / 2 - way[0].a))
    for (let k = 0, last = -9; k < N; k++) {
      const bend = angle(way[(k + 7) % N].a - way[(k - 7 + N) % N].a)
      if (Math.abs(bend) < .8 || k - last < 6 || k < 8 || k > N - 8) continue
      last = k
      const g = -Math.sign(bend), w = way[k]
      on(RACE.sign(), w.x - Math.sin(w.a) * g * 62, w.y + Math.cos(w.a) * g * 62, 1.1, -w.a + (g > 0 ? Math.PI : 0))
    }
    if (kind === "block") {
      scatter(1500, 92, (x, y, d, k) => {
        const z = .85 + r() * .5 + Math.min(.6, d / 600)
        if (d < 76 + z * 25 || spots.some(p => Math.hypot(p[0] - x, p[1] - y) < 46)) return
        spots.push([x, y])
        on(RACE.tower[k % 3](), x, y, z, Math.floor(r() * 4) * Math.PI / 2, 0, [.8 + r() * .5, .8 + r() * .4, .9 + r() * .4])
      })
      for (let k = 6; k < N; k += 12) {
        const w = way[k], g = k % 24 === 6 ? 1 : -1, x = w.x - Math.sin(w.a) * g * 52, y = w.y + Math.cos(w.a) * g * 52
        if (gap(x, y) < 47) continue
        on(RACE.lampost(), x, y, 1, Math.atan2(Math.sin(w.a) * g, -Math.cos(w.a) * g), 0)
        const [X, Z] = at({x, y})
        posts.push([X, ground(X, Z) + 5.6, Z])
      }
      scatter(80, 62, (x, y) => on(SCENERY.palm(), x, y, .8 + r() * .3), 88)
    } else {
      scatter(kind === "sea" ? 340 : 190, 64, (x, y, d) => wet(x, y) && d > 96 || on(SCENERY.palm(), x, y, .8 + r() * .7, undefined, .15), 420)
      scatter(70, 66, (x, y) => wet(x, y) || on(SCENERY.rock(), x, y, .6 + r() * 1.7, undefined, .3))
      scatter(260, 56, (x, y, d) => wet(x, y) && d > 80 || on(SCENERY.shrub(), x, y, .7 + r() * .9, undefined, .05), 300)
      scatter(120, 100, (x, y) => {
        if (spots.length > 8 || wet(x, y) || spots.some(p => Math.hypot(p[0] - x, p[1] - y) < 60)) return
        spots.push([x, y])
        on([SCENERY.tent, SCENERY.house, SCENERY.barjeel][spots.length % 3](), x, y, 1, undefined, .3)
      }, 220)
      for (let k = 0; k < 11; k++) {
        if (kind === "palm") s.fix(SCENERY.mesa(), pose(Math.sin(k * .57) * (185 + r() * 60), 1, Math.cos(k * .57) * (160 + r() * 60), r() * 6, 0, 0, 20 + r() * 16, 17 + r() * 18, 20 + r() * 16))
        else if (k < 8) s.fix(SCENERY.mesa(), pose(Math.sin(k * .8) * 420, -6, Math.cos(k * .8) * 420, r() * 6, 0, 0, 60, 26 + r() * 20, 50))
      }
    }
    s.mood = MOODS[RACE.sky[i]]
    return RACE.worlds[i] = {E, s, way, N, ground, base, at, gap, tr, posts, night: kind === "block"}
  },
  crowd(s, w, t) {
    const q = w.way[0], [X, Z] = w.at(q), f = [Math.cos(q.a), Math.sin(q.a)]
    RACE.FANS.forEach((who, i) => {
      const g = i % 2 ? 1 : -1, o = 11.9, e = -3.5 - (i >> 1) * 1.5, x = X - f[1] * g * o + f[0] * e, z = Z + f[0] * g * o + f[1] * e
      folk(s, who, pose(x, w.ground(x, z), z, Math.atan2(f[1] * g, -f[0] * g)), {t, seed: i, act: ["cheer", "wave"][(i + Math.floor(t / 3)) % 2], mood: 1})
    })
  },
  lights(s, w, p) {
    for (const q of w.posts) if (Math.hypot(q[0] - p[0], q[2] - p[2]) < 45) s.lamp(q, 17, [5.5, 3.9, 2])
  },
  tilt(w, u) {
    const c = Math.cos(u.a), n = Math.sin(u.a), h = (a, b) => w.ground(u.X + c * a - n * b, u.Z + n * a + c * b)
    return [-Math.atan2(h(1.6, 0) - h(-1.6, 0), 3.2), Math.atan2(h(0, -1.1) - h(0, 1.1), 2.2)]
  }
}

GAMES.race = ({view, ctl, beep, award, opt, L, chime}) => {
  const E = land(), w3 = RACE.world(E, opt.track), {s, way, N, ground} = w3, LAPS = 4, S = RACE.S, g = {score: ""}, fx = [], marks = [], mini = new Path2D
  const DUST = w3.night ? [.16, .18, .3] : opt.track ? [.75, .64, .46] : [.8, .55, .34]
  let wait = 3.6, clock = 0, end = 0, place = 0, beat = 4, now = 0
  way.forEach(q => mini.lineTo(q.x, q.y))
  mini.closePath()
  const cars = TEAM.map((color, i) => {
    const k = N - 5 - i * 4, q = way[k], o = i % 2 ? 15 : -15
    return {i, color, bot: i >= opt.n, x: q.x - Math.sin(q.a) * o, y: q.y + Math.cos(q.a) * o, a: q.a, v: 0, vx: 0, vy: 0, at: k, d: k - N, nitro: 1, lost: 0, off: o * .8, skill: [.89, .92, .88, .935][i], h: 0, vh: 0, air: 0, spin: 0, steer: 0, pitch: 0, roll: 0, lean: 0, tip: 0, squash: 0, bounce: 0, ca: q.a, shake: 0}
  })
  const puff = (x, y, z, n, c, sp = 1, life = .7, r = .4, light = 0) => {
    for (let i = 0; i < n && fx.length < 420; i++) fx.push({p: [x, y, z], v: [(Math.random() - .5) * sp * 2, Math.random() * sp, (Math.random() - .5) * sp * 2], t: 0, life: life * (.7 + Math.random() * .6), r, c, light})
  }
  const body = (u, dt) => {
    u.X = (u.x - 480) * S
    u.Z = (u.y - 282) * S
    const f = ground(u.X, u.Z), [p, r] = RACE.tilt(w3, u)
    if (u.floor === undefined) u.h = u.floor = f
    u.vh -= 25 * dt
    u.h += u.vh * dt
    if (u.h <= f) {
      if (u.air > .28) {
        u.squash = Math.min(.3, -u.vh * .03)
        u.shake = .5
        puff(u.X, f + .2, u.Z, 10, DUST, 3, .9, .6)
        if (!u.bot) beep(90, .07)
      }
      u.vh = dt ? clamp((f - u.floor) / dt, -14, 9) : 0
      u.h = f
      u.air = 0
    } else u.air += dt
    u.floor = f
    const fly = u.air > .12, k = Math.min(1, dt * (fly ? 2.5 : 11))
    u.pitch += ((fly ? clamp(-u.vh * .035, -.3, .3) : p) - u.pitch) * k
    u.lean += (-u.steer * Math.min(1, u.v / 150) * .085 - u.lean) * Math.min(1, dt * 7)
    u.tip += ((fly ? 0 : r) - u.tip) * k
    u.roll = u.lean + u.tip
    u.squash *= Math.exp(-7 * dt)
    u.bounce = -u.squash * Math.cos(now * 22)
    u.spin += u.v * S * dt / .6
    u.shake = Math.max(0, u.shake - dt * 2)
    u.ca = angle(u.ca + angle(Math.atan2(u.vy + Math.sin(u.a) * 30, u.vx + Math.cos(u.a) * 30) - u.ca) * Math.min(1, dt * 5))
  }
  const sorted = () => [...cars].sort((a, b) => (a.rank || 9) - (b.rank || 9) || b.d - a.d)
  const brain = u => {
    const q = way[(u.at + 9 + Math.round(u.v / 26)) % N], tx = q.x - Math.sin(q.a) * u.off, ty = q.y + Math.cos(q.a) * u.off
    const turn = angle(Math.atan2(ty - u.y, tx - u.x) - u.a), far = angle(way[(u.at + 26) % N].a - u.a)
    return {x: clamp(turn * 3.2, -1, 1), y: Math.abs(far) > 1.25 && u.v > 180 ? 1 : 0, a: Math.abs(far) < .25 && u.nitro > .6 || u.boost && Math.abs(far) < .5}
  }
  const drive = (u, dt) => {
    const k = u.bot || u.rank ? brain(u) : ctl(u.i, opt.n)
    if (u.rank) k.a = 0
    const q = way[u.at], gap = Math.hypot(q.x - u.x, q.y - u.y), off = gap > ROAD / 2 + 4
    u.boost = k.a && u.nitro > (u.boost ? 0 : .12)
    u.nitro = clamp(u.nitro + (u.boost ? -.62 : .11) * dt, 0, 1)
    const top = (off ? 100 : 206) * (u.bot ? u.skill : 1) * (u.boost ? 1.42 : 1) * (u.rank ? .6 : 1)
    u.v += (top - u.v) * (u.v > top ? 3.4 : u.boost ? 2.4 : 1.15) * dt
    if (k.y > .4) u.v = Math.max(60, u.v - 420 * dt)
    u.a += k.x * 3.2 * Math.min(1, u.v / 100) * (u.air > .15 ? .45 : 1) * dt
    const grip = 1 - Math.exp(-(off ? 4 : 6.2) * dt)
    u.vx += (Math.cos(u.a) * u.v - u.vx) * grip
    u.vy += (Math.sin(u.a) * u.v - u.vy) * grip
    const slip = Math.abs(angle(Math.atan2(u.vy, u.vx) - u.a))
    u.steer += (k.x - u.steer) * Math.min(1, dt * 9)
    u.x = clamp(u.x + u.vx * dt, -60, 1020)
    u.y = clamp(u.y + u.vy * dt, -40, 600)
    body(u, dt)
    const c = Math.cos(u.a), n = Math.sin(u.a), back = [u.X - c * 1.7, u.h + .25, u.Z - n * 1.7]
    if (!u.air && u.v > 95 && (slip > .3 || off)) {
      for (const o of [-1.05, 1.05]) {
        const X = back[0] - n * o, Z = back[2] + c * o
        marks.push([X, ground(X, Z) + (off ? .03 : .055), Z, Math.PI / 2 - Math.atan2(u.vy, u.vx), off])
      }
      if (marks.length > 360) marks.splice(0, 2)
      if (Math.random() < .55) puff(...back, 1, off || !w3.night ? DUST : [.5, .5, .6], 1.2, .9, off ? .75 : .5)
    } else if (!u.air && u.v > 60 && !w3.night && Math.random() < .3) puff(...back, 1, DUST, .8, .7, .45)
    if (u.boost && !u.was && !u.bot) {
      beep(330, .06)
      u.shake = .35
    }
    u.was = u.boost
    let best = 1e9, step = 0
    for (let j = -8; j < 16; j++) {
      const w = way[(u.at + j + N) % N], e = Math.hypot(w.x - u.x, w.y - u.y)
      if (e < best) [best, step] = [e, j]
    }
    u.at = (u.at + step + N) % N
    const lap = Math.floor(u.d / N)
    u.d += step
    if (!u.bot && !u.rank && Math.floor(u.d / N) > lap && u.d > 0) beep(880, .15)
    u.lost = best > ROAD ? u.lost + dt : 0
    if (u.lost > 1.4) {
      const w = way[u.at]
      Object.assign(u, {x: w.x, y: w.y, a: w.a, v: 40, vx: 0, vy: 0, lost: 0})
      u.floor = undefined
    }
    if (u.d >= LAPS * N && !u.rank) {
      u.rank = ++place
      u.time = clock
      for (const c of TEAM) puff(u.X, u.h + 2.5, u.Z, 9, rgb3(c).map(v => v * 2), 5, 1.6, .16, 1)
      if (!u.bot) chime()
    }
  }
  g.step = dt => {
    now += dt
    E.pace(dt)
    for (const f of fx) {
      f.t += dt
      f.v[1] -= (f.light ? 2 : -.3) * dt
      for (let i = 0; i < 3; i++) f.p[i] += f.v[i] * dt
    }
    for (let i = fx.length; i--;) if (fx[i].t > fx[i].life) fx.splice(i, 1)
    if (wait > 0) {
      wait -= dt
      const n = Math.ceil(wait - .6)
      if (n < beat && n >= 0) beep(n ? 440 : 880, n ? .12 : .35)
      beat = n
      if (wait > .6) return cars.forEach(u => body(u, dt))
    }
    clock += dt
    cars.forEach(u => drive(u, dt))
    for (const a of cars) for (const b of cars) {
      if (a.i >= b.i) continue
      const x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 1
      if (d > 21 || Math.abs(a.h - b.h) > 1.6) continue
      const p = (21 - d) / 2, hit = (a.vx - b.vx) * x / d + (a.vy - b.vy) * y / d
      a.x -= x / d * p
      a.y -= y / d * p
      b.x += x / d * p
      b.y += y / d * p
      if (hit <= 0) continue
      a.vx -= x / d * hit * .8
      a.vy -= y / d * hit * .8
      b.vx += x / d * hit * .8
      b.vy += y / d * hit * .8
      if (hit > 60) {
        puff((a.X + b.X) / 2, a.h + .8, (a.Z + b.Z) / 2, 9, [4, 2.4, .8], 4, .4, .09, 1)
        a.shake = b.shake = .4
        beep(140, .05)
      }
    }
    const human = cars.filter(u => !u.bot)
    if (human.every(u => u.rank) || place === 4) end += dt
    else if (place) end += dt * .12
    if (end > 1.6) finish()
  }
  const finish = () => {
    const list = sorted(), me = list.findIndex(u => !u.bot), pts = opt.pts ? [...opt.pts] : null
    g.over = true
    award(0)
    if (opt.n > 1) award(1)
    if (opt.n === 1 && me === 0) award(2)
    list.forEach((u, i) => {
      if (pts) pts[u.i] += [5, 3, 2, 1][i]
    })
    const who = u => u.bot ? L(...TEAMS[u.i]) : opt.n === 1 ? L("أنت", "You") : L(`اللاعب ${u.i + 1}`, `Player ${u.i + 1}`)
    g.result = {title: opt.n === 1 ? me === 0 ? L("فزت بالسباق", "You won the race") : L(`مركزك ${me + 1}`, `You finished ${["1st", "2nd", "3rd", "4th"][me]}`) : L(`فاز ${who(list[0])}`, `${who(list[0])} wins`), text: list.map((u, i) => `${i + 1} ${who(u)}`).join("   "), win: me === 0}
    if (!pts) return
    if (opt.track < 2) {
      g.result.next = {...opt, track: opt.track + 1, pts}
      g.result.text = L("النقاط  ", "Points  ") + cars.map(u => `${who(u)} ${pts[u.i]}`).join("   ")
    } else {
      const top = [...cars].sort((a, b) => pts[b.i] - pts[a.i] || a.i - b.i)
      g.result.title = !top[0].bot && opt.n === 1 ? L("أنت بطل البطولة", "You are the champion") : L(`بطل البطولة ${who(top[0])}`, `Champion ${who(top[0])}`)
      g.result.text = top.map(u => `${who(u)} ${pts[u.i]}`).join("   ")
      if (opt.n === 1 && !top[0].bot) award(3)
    }
  }
  const eyes = (u, tall) => {
    const c = Math.cos(u.ca), n = Math.sin(u.ca), far = (u.boost ? 8.6 : 7.6) + (tall ? 2 : 0), e = [u.X - c * far, 0, u.Z - n * far], jig = () => (Math.random() - .5) * u.shake * .35, k = ease(clamp((wait - 1.2) / 2.2, 0, 1))
    if (u.rank) return {eye: [u.X + Math.cos(now * .5) * 7, u.h + 2.6, u.Z + Math.sin(now * .5) * 7], at: [u.X, u.h + 1.2, u.Z], fov: .85, focus: [u.X, u.h, u.Z]}
    const y = Math.max(u.h + 3.3, ground(e[0], e[2]) + 1.5)
    u.cy = u.cy === undefined ? y : u.cy + (y - u.cy) * .14
    e[1] = Math.max(u.cy, ground(e[0], e[2]) + 1)
    const side = [u.X + c * 10 - n * 8, u.h + 2.1, u.Z + n * 10 + c * 8], at = [u.X + c * 7, u.h + 1.1, u.Z + n * 7]
    return {eye: lerp3(e, side, k).map(v => v + jig()), at: lerp3(at, [u.X, u.h + 1.1, u.Z], k), fov: (tall ? 1.15 : .92) + clamp(u.v / 206 - .7, 0, .8) * .28, focus: [u.X + c * 9, u.h, u.Z + n * 9], roll: -u.steer * .02}
  }
  const panes = (W, H) => opt.n === 1 ? [[0, 0, 1, 1]] : opt.n === 2 ? W > H ? [[0, 0, .5, 1], [.5, 0, .5, 1]] : [[0, 0, 1, .5], [0, .5, 1, .5]] : [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]]
  g.draw = c => {
    const {W, H} = view, list = sorted(), P = panes(W, H), k = c.getTransform().a, [w, h] = E.size(W * k, H * k)
    s.clear()
    s.t = now
    s.fade = 1
    s.spread = [13, 70]
    cars.forEach(u => RACE.put(s, u, now, {look: Math.sin(now * .7 + u.i * 2) * .2}))
    if (cars.some(u => Math.min(u.at, N - u.at) < 34)) RACE.crowd(s, w3, now)
    for (const m of marks) s.put(RACE.mark(), pose(m[0], m[1], m[2], m[3]), m[4] && !w3.night ? DUST.map(v => v * .82) : [.1, .1, .12])
    for (const f of fx) {
      const p = f.t / f.life
      s.puff(...f.p, f.r * (f.light ? 1 - p * .6 : .6 + p * 1.9), f.c, (f.light ? .9 : .34) * (1 - p), f.light)
    }
    E.open(w, h)
    const lamps = s.lights
    P.forEach(([a, b, d, e], i) => {
      const u = cars[i < opt.n ? i : list[0].i], cam = i < opt.n ? eyes(u, H * e > W * d) : {eye: [u.X + Math.cos(now * .25) * 15, u.h + 9, u.Z + Math.sin(now * .25) * 15], at: [u.X, u.h + 1, u.Z], fov: .8, focus: [u.X, u.h, u.Z]}
      s.lights = [...lamps]
      RACE.lights(s, w3, cam.focus)
      E.render(s, cam, [Math.round(w * a), Math.round(h * b), Math.round(w * d), Math.round(h * e)])
    })
    c.drawImage(E.canvas, 0, 0, W, H)
    if (opt.n > 1) {
      c.fillStyle = "#0b0912"
      if (P[1][0]) c.fillRect(W / 2 - 2, 0, 4, H)
      if (P.at(-1)[1]) c.fillRect(0, H / 2 - 2, W, 4)
    }
    P.forEach(([a, b, d, e], i) => {
      if (i >= opt.n) return
      const u = cars[i], x = W * a, y = H * b, pw = W * d, ph = H * e, q = clamp(Math.min(pw / 900, ph / 520), .55, 1.15), rank = list.indexOf(u) + 1, top = y + (b ? 14 : touchy() ? 96 : 62), at = f => !a && opt.n > 1 ? x + f * q : x + pw - f * q, sx = at(120), sy = y + ph - 52 * q
      c.save()
      c.shadowColor = "rgba(0,0,0,.75)"
      c.shadowBlur = 10
      words(c, rank, at(46), top + 34 * q, 74 * q, u.color, 700)
      words(c, L("المركز", "Place"), at(46), top + 82 * q, 15 * q, "#fff")
      words(c, `${clamp(Math.floor(u.d / N) + 1, 1, LAPS)}/${LAPS}`, at(118), top + 40 * q, 34 * q, "#fff", 700)
      words(c, L("اللفة", "Lap"), at(118), top + 82 * q, 15 * q, "#fff")
      words(c, Math.round(u.v * S * 3.6), sx, sy - 26 * q, 52 * q, "#fff", 700)
      words(c, L("كم في الساعة", "km/h"), sx, sy + 10 * q, 14 * q, "#e9e2d4")
      c.restore()
      box(c, sx - 92 * q, sy + 24 * q, 184 * q, 12 * q, 6 * q, "rgba(8,8,16,.6)")
      if (u.nitro > .03) box(c, sx - 89 * q, sy + 27 * q, 178 * q * u.nitro, 6 * q, 3 * q, u.boost ? "#c9f4ff" : "#55d8ff")
      if (opt.n > 1 || pw < 520) return
      list.forEach((o, j) => {
        const ly = top + 8 + j * 34
        box(c, x + 18, ly, 148, 28, 14, o === u ? "rgba(255,255,255,.22)" : "rgba(8,8,16,.5)")
        disc(c, x + 35, ly + 14, 8, o.color)
        words(c, o === u ? L("أنت", "You") : L(...TEAMS[o.i]), x + 88, ly + 15, 15)
        words(c, j + 1, x + 148, ly + 15, 15, "#ffe6b8", 700)
      })
    })
    const one = opt.n === 1, ms = one ? clamp(W / 5600, .1, .24) : .15, mx = one ? 18 : W / 2 - 480 * ms, my = one ? H - 560 * ms - 20 : opt.n === 2 ? H - 560 * ms - 12 : H / 2 - 280 * ms
    if (opt.n !== 2 || W > H) {
      c.save()
      c.translate(mx, my)
      c.scale(ms, ms)
      if (!one) box(c, -20, 20, 1000, 540, 60, "rgba(8,8,16,.55)")
      c.lineJoin = "round"
      for (const [o, col] of [[54, "rgba(8,8,16,.7)"], [26, "rgba(255,255,255,.85)"]]) {
        c.lineWidth = o
        c.strokeStyle = col
        c.stroke(mini)
      }
      for (const u of [...list].reverse()) {
        disc(c, u.x, u.y, u.bot ? 26 : 36, "#0b0912")
        disc(c, u.x, u.y, u.bot ? 20 : 28, u.color)
      }
      c.restore()
    }
    if (wait <= 0) return
    const n = Math.ceil(wait - .6), p = 1 - (wait - .6) % 1
    c.save()
    c.shadowColor = "#000a"
    c.shadowBlur = 24
    c.globalAlpha = n > 0 ? 1 - p * .5 : wait / .6
    if (n < 4) words(c, n > 0 ? n : L("انطلق", "GO"), W / 2, H * .42, 110 + p * 40, "#fff", 700)
    c.globalAlpha = 1
    if (n > 0) words(c, L("يمين ويسار للدوران، وزر التسريع للنيترو", "Steer left and right, action button for nitro"), W / 2, H * .42 + 108, Math.min(20, W / 22), "#ffe6b8")
    c.restore()
  }
  g.peek = () => ({cars, N, place})
  return g
}

MENU.race = (path, o) => {
  if (path[0] !== "go") return menuOf("race", path, o, {
    text: ["أربع سيارات، ثلاث حلبات، وبطل واحد", "Four cars, three tracks, one champion"],
    picks: players(o.pads).map(p => ({...p, go: ["go", ...p.go]})),
    how: [["التوجيه", "Steer", "الأسهم أو WASD", "Arrows or WASD"], ["النيترو", "Nitro", "مسطرة المسافة أو Enter", "Space or Enter"], ["الفرامل", "Brake", "سهم تحت أو S", "Down or S"], ["اللاعب الثاني", "Second player", "WASD ومسطرة المسافة", "WASD and Space"], ["اللفات", "Laps", "أربع لفات", "Four laps"]]
  })
  const n = path[1]
  return {look: "main", text: ["اختر الحلبة", "Pick a track"], picks: [...TRACKS.map((t, i) => ({label: t.name, sub: [["قفزات فوق الرمل", "Jumps over the sand"], ["أنوار وأبراج", "Lights and towers"], ["شاطئ ونخيل", "Beach and palms"]][i], opt: {n, track: i}})), {label: ["البطولة", "Championship"], sub: ["الثلاث حلبات بالنقاط", "All three tracks for points"], opt: {n, track: 0, pts: [0, 0, 0, 0]}}, {label: ["رجوع", "Back"], go: ["m"]}]}
}
theatre("race", E => {
  const spot = (w, f, o) => {
    const N = w.N, i = Math.floor(f), k = f - i, a = w.way[(i % N + N) % N], b = w.way[((i + 1) % N + N) % N], g = a.a + angle(b.a - a.a) * k
    return {x: a.x + (b.x - a.x) * k - Math.sin(g) * o, y: a.y + (b.y - a.y) * k + Math.cos(g) * o, a: g, turn: angle(w.way[((i + 6) % N + N) % N].a - g)}
  }
  return {
    shots: [11, 11, 11],
    scene: i => RACE.world(E, i).s,
    draw(i, u, t, side, tall) {
      const w = RACE.world(E, i), s = w.s, head = [32, 60, 24][i] + u * 13, all = []
      s.spread = [12, 65]
      for (let j = 0; j < 4; j++) {
        const lane = j % 2 ? 15 : -13, q = spot(w, head - j * 3.4 + Math.sin(u * .7 + j * 2) * 1.1, lane + Math.sin(u * .9 + j) * 5), [X, Z] = w.at(q), n = (j + i) % 4, c = {...q, i: n, color: TEAM[n], X, Z, h: w.ground(X, Z), steer: clamp(q.turn * 1.5, -1, 1), spin: u * 34, air: 0}, [pitch, r] = RACE.tilt(w, c)
        Object.assign(c, {pitch, roll: r - c.steer * .08, a: c.a + c.steer * .16})
        RACE.put(s, c, t, {look: j ? .3 : -.2})
        all.push(c)
        for (let k = 0; k < 16; k++) {
          const p = (u * 1.6 + k / 16) % 1, [x, y] = w.at(spot(w, head - j * 3.4 - .9 - p * 4, lane + (k % 2 ? 5 : -5)))
          s.puff(x + Math.sin(k * 9) * p, w.ground(x, y) + .3 + p * .9, y + Math.cos(k * 7) * p, .4 + p * 1.1, w.night ? [.2, .22, .36] : i ? [.75, .64, .46] : [.85, .58, .36], (w.night ? .12 : .26) * (1 - p))
        }
      }
      const [c, d] = all, e = w.at(i === 1 ? spot(w, head - 14, -4) : spot(w, head + (i ? 4 : 9) - u * .25, i ? -70 : 30)), eye = [e[0], w.ground(...e) + [1.5, 2.6, 3.2][i], e[1]], p = [(c.X + d.X) / 2, (c.h + d.h) / 2 + 1, (c.Z + d.Z) / 2]
      RACE.lights(s, w, p)
      return {eye, at: beside(eye, p, tall ? 0 : side * .23), fov: tall ? 1.1 : .86, focus: p}
    }
  }
})
