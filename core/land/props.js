const ripple = (x, z) => Math.sin(x * .9 + Math.sin(z * .7) * 1.3) * .5 + Math.sin(z * 1.3 + x * .4) * .3 + Math.sin(x * 2.3 - z * 1.9) * .2
const hash2 = (x, z) => {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const noise2 = (x, z) => {
  const i = Math.floor(x), j = Math.floor(z), u = ease(x - i), v = ease(z - j)
  return (hash2(i, j) * (1 - u) + hash2(i + 1, j) * u) * (1 - v) + (hash2(i, j + 1) * (1 - u) + hash2(i + 1, j + 1) * u) * v
}
const duneAt = (x, z) => {
  const a = noise2(x * .021 + 4, z * .021), b = noise2(x * .05 + 9, z * .043 + 3), r = 1 - Math.abs(noise2(x * .028 + z * .012, z * .03 + 7) * 2 - 1)
  return a * 7 + b * 2.2 + r * r * 5 - 6
}
const SCENERY = {
  palm: once(() => sculpt(q => {
    const r = seeded(5), H = 6.2, at = t => [Math.sin(t * 1.5) * .55, t * H, Math.sin(t * 2.2) * .18]
    q.tube(Array.from({length: 25}, (_, i) => at(i / 24)), t => .21 - t * .07 + (Math.round(t * 24) % 2) * .022, "#7a5a3e", MT.wood, 10)
    const [x, y, z] = at(1)
    q.ball(x, y, z, .24, "#6b4a2e", MT.wood, .34)
    for (let i = 0; i < 17; i++) {
      const a = i * 2.399, lift = 1.15 - i / 17 * 1.75, len = 2.5 + r() * .5, rib = Array.from({length: 11}, (_, k) => {
        const u = k / 10, g = lift - u * 1.9, o = len * (u * .92)
        return [x + Math.sin(a) * o * Math.cos(lift * .45), y + .12 + o * Math.sin(lift) * .8 - u * u * (1.6 + g * .02), z + Math.cos(a) * o * Math.cos(lift * .45)]
      })
      q.tube(rib, t => .032 * (1 - t * .8), "#6f7d3c", MT.leaf, 5)
      const side = [Math.cos(a), 0, -Math.sin(a)]
      for (let k = 1; k < 30; k++) {
        const u = k / 30, j = Math.min(9, Math.floor(u * 10)), p = lerp3(rib[j], rib[j + 1], u * 10 - j), d = V3.norm(rib[j + 1].map((v, n) => v - rib[j][n])), L = .62 * Math.sin(Math.min(1, u * 1.25 + .16) * Math.PI * .93) + .1
        for (const s of [-1, 1]) {
          const tip = p.map((v, n) => v + side[n] * s * L * .82 + d[n] * L * .62 + (n === 1 ? -L * .3 : 0)), w = d.map(v => v * .034)
          q.tri(p.map((v, n) => v - w[n]), p.map((v, n) => v + w[n]), tip, ["#5f8a3a", "#527c36", "#6f963f"][(i + k) % 3], MT.leaf, V3.norm([side[0] * s * -.25, 1, side[2] * s * -.25]))
        }
      }
    }
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7 + .4, bx = x + Math.sin(a) * .42, bz = z + Math.cos(a) * .42
      q.tube([[x, y, z], [bx, y - .08, bz], [bx * 1.02, y - .42, bz * 1.02]], .02, "#c98a2c", MT.matte, 5)
      for (let k = 0; k < 16; k++) q.ball(bx + (r() - .5) * .24, y - .34 - r() * .46, bz + (r() - .5) * .24, .045, ["#a8521f", "#c96f22", "#8a3a18"][k % 3], MT.paint, .062, .045, 6)
    }
  })),
  rock: once(() => sculpt(q => {
    const f = p => SDF.el(p, 0, .3, 0, 1, .72, .8) + ripple(p[0] * 2.4 + p[1], p[2] * 2.4) * .09 + ripple(p[0] * 5, p[1] * 5 + p[2] * 3) * .035
    q.blob(f, [-1.3, -.5, -1.1], [1.3, 1.3, 1.1], .13, () => ["#c08a5c", MT.rock])
  })),
  mesa: once(() => sculpt(q => {
    const f = p => {
      const w = 1 + .1 * Math.sin(p[1] * 9) + .05 * Math.sin(p[1] * 23), r = Math.hypot(p[0] / 1, p[2] / .8) - (.82 - p[1] * .16) * w + ripple(p[0] * 2.2, p[2] * 2.2) * .14 + ripple(p[0] * 6, p[2] * 6 + p[1]) * .035
      return Math.max(r, p[1] - 1.5 - ripple(p[0] * 2, p[2] * 2) * .06, -p[1] - .2)
    }
    q.blob(f, [-1.5, -.35, -1.4], [1.5, 1.8, 1.4], .1, p => [p[1] > 1.4 ? "#e0a878" : "#c47a50", MT.rock])
  })),
  arch: once(() => sculpt(q => {
    const f = p => {
      const a = Math.atan2(p[1], p[0]), r = Math.hypot(p[0] / 1, p[1] / 1.1), w = .3 + .07 * Math.sin(a * 5 + 1) + (p[1] < .2 ? .12 : 0)
      return Math.max(Math.hypot(r - 1.15, p[2] * .85) - w + ripple(p[0] * 3, p[1] * 3 + p[2] * 3) * .07, -p[1] - .25)
    }
    q.blob(f, [-1.8, -.35, -.7], [1.8, 1.9, .7], .085, () => ["#c98255", MT.rock])
  })),
  barjeel: once(() => sculpt(q => {
    const C = "#d9b58a", D = "#b98d62"
    q.lathe([[1.5, 0], [1.42, .6], [1.3, 6.4]], C, MT.mud, {seg: 4, sharp: 1, from: Math.PI / 4, to: TAU + Math.PI / 4})
    q.box(0, 6.4, 0, 2.15, .18, 2.15, "#e9cda4", MT.mud, .05)
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) q.box(x * .88, 6.5, z * .88, .3, 2.6, .3, C, MT.mud, .03)
    for (let i = 0; i < 4; i++) q.at(0, 0, 0, () => {
      for (const x of [-.4, 0, .4]) q.box(x, 6.5, .9, .13, 2.5, .16, C, MT.mud, .02)
      for (const x of [-.6, -.2, .2, .6]) q.lathe([[0, 0], [.14, 0]], D, MT.mud, {seg: 4})
      q.box(0, 8.7, .9, 1.7, .4, .2, C, MT.mud, .03)
    }, i * Math.PI / 2)
    q.box(0, 6.5, 0, 1.45, 2.4, .12, D, MT.mud, .01)
    q.box(0, 6.5, 0, .12, 2.4, 1.45, D, MT.mud, .01)
    q.box(0, 9, 0, 2.25, .2, 2.25, "#e9cda4", MT.mud, .05)
    for (let i = 0; i < 4; i++) q.at(0, 0, 0, () => {
      for (let k = 0; k < 5; k++) q.lathe([[.17, 9.2], [.17, 9.28], [0, 9.62]], "#e9cda4", MT.mud, {seg: 4, from: Math.PI / 4, to: TAU + Math.PI / 4, sharp: 1}) || 0
    }, i * Math.PI / 2)
    for (const x of [-.9, -.45, 0, .45, .9]) for (const z of [-.98, .98]) {
      q.lathe([[0, 0], [0, 0]], C, MT.mud, {seg: 3})
      q.at(x, 9.2, z, () => q.lathe([[.18, 0], [0, .36]], "#e9cda4", MT.mud, {seg: 4, sharp: 1}))
      q.at(z, 9.2, x, () => q.lathe([[.18, 0], [0, .36]], "#e9cda4", MT.mud, {seg: 4, sharp: 1}))
    }
    for (const y of [2.2, 4.6]) for (const s of [-1, 1]) for (const k of [-.6, 0, .6]) {
      q.tube([[k, y, s * .8], [k, y + .02, s * 1.75]], .06, "#5e3f28", MT.wood, 7)
      q.tube([[s * .8, y + .25, k], [s * 1.75, y + .27, k]], .06, "#5e3f28", MT.wood, 7)
    }
  })),
  house: once(() => sculpt(q => {
    const C = "#dcb98e"
    q.box(0, -1, 0, 5, 4.2, 4, C, MT.mud, .12)
    q.box(0, 3.1, 0, 5.15, .45, 4.15, "#e7c99f", MT.mud, .06)
    for (let i = 0; i < 9; i++) for (const z of [-2, 2]) q.at(-2.4 + i * .6, 3.55, z, () => q.lathe([[.28, 0], [0, .42]], "#e7c99f", MT.mud, {seg: 4, sharp: 1}))
    for (let i = 0; i < 7; i++) for (const x of [-2.5, 2.5]) q.at(x, 3.55, -1.8 + i * .6, () => q.lathe([[.28, 0], [0, .42]], "#e7c99f", MT.mud, {seg: 4, sharp: 1}))
    q.box(0, 0, 2, 1.05, 2, .12, "#4d3220", MT.wood, .02)
    q.box(0, 0, 2.04, .9, 1.9, .12, "#2c7a78", MT.wood, .02)
    for (const x of [-.22, .22]) for (const y of [.35, 1.05]) q.box(x, y, 2.11, .32, .55, .03, "#25696a", MT.wood, .02)
    for (const x of [-1.65, 1.65]) {
      q.box(x, 1.15, 2, .75, .95, .1, "#5e3f28", MT.wood, .02)
      q.box(x, 1.22, 2.03, .6, .8, .08, "#ffcf7d", MT.glow, .01)
      for (const k of [-.15, .15]) q.box(x + k, 1.2, 2.08, .035, .84, .03, "#4d3220", MT.wood, .01)
      q.box(x, 1.6, 2.08, .64, .035, .03, "#4d3220", MT.wood, .01)
    }
    for (let i = 0; i < 6; i++) q.tube([[-2 + i * .8, 2.85, 1.7], [-2 + i * .8, 2.86, 2.4]], .065, "#5e3f28", MT.wood, 7)
  })),
  lantern: once(() => sculpt(q => {
    q.lathe([[0, 0], [.13, 0], [.15, .03], [.12, .07]], "#8a5c2a", MT.metal, {seg: 8})
    q.lathe([[.1, .06], [.125, .18], [.1, .32]], "#ffc56a", MT.glow, {seg: 8})
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU
      q.tube([[Math.sin(a) * .112, .06, Math.cos(a) * .112], [Math.sin(a) * .138, .18, Math.cos(a) * .138], [Math.sin(a) * .112, .33, Math.cos(a) * .112]], .009, "#8a5c2a", MT.metal, 5)
    }
    q.lathe([[.15, .32], [.13, .37], [.05, .46], [.03, .5], [0, .52]], "#8a5c2a", MT.metal, {seg: 8})
    q.tube(Array.from({length: 13}, (_, i) => [Math.sin(i / 12 * TAU) * .05, .56 + Math.cos(i / 12 * TAU) * .05, 0]), .008, "#8a5c2a", MT.metal, 5)
  })),
  tent: once(() => sculpt(q => {
    const f = (x, z) => 2.05 - Math.abs(z) * .42 - Math.abs(Math.sin(x * 1.05)) * -.14 - Math.pow(Math.abs(x) / 3.4, 3) * .5
    q.field(-3.4, -2.6, 3.4, 2.1, 48, 24, f, p => [Math.abs((p[2] + 9) % .95 - .47) < .12 ? "#e9dcc4" : Math.abs((p[2] + 9) % .95 - .47) < .2 ? "#8c2f2a" : "#2f221d", MT.cloth])
    q.quad([-3.4, 0, -2.6], [3.4, 0, -2.6], [3.4, f(3.4, -2.6), -2.6], [-3.4, f(-3.4, -2.6), -2.6], "#3a2a22", MT.cloth, [0, 0, 1])
    for (const x of [-3, -1.5, 0, 1.5, 3]) {
      q.tube([[x, 0, 2.05], [x, f(x, 2.05) + .05, 2.05]], .04, "#7a5636", MT.wood, 7)
      q.tube([[x, f(x, 2.05), 2.05], [x * 1.1, 0, 3.9]], .011, "#cdb48a", MT.matte, 5)
    }
    q.box(0, 0, -.2, 6, .03, 3.6, "#9c3330", MT.rug, .01)
    for (const x of [-2.2, -.8, .8, 2.2]) q.box(x, .03, -1.9, 1.2, .34, .5, "#a33a34", MT.rug, .12)
  })),
  jar: once(() => sculpt(q => q.lathe([[0, 0], [.16, 0], [.26, .12], [.31, .34], [.24, .56], [.13, .68], [.16, .76], [.12, .76], [.1, .6], [0, .6]], "#b4693f", MT.mud, {seg: 22}))),
  fire: once(() => sculpt(q => {
    for (let i = 0; i < 9; i++) q.ball(Math.sin(i * .698) * .42, .06, Math.cos(i * .698) * .42, .13, "#75675c", MT.rock, .1, .12, 10)
    for (let i = 0; i < 5; i++) q.tube([[Math.sin(i * 1.256) * .32, .06, Math.cos(i * 1.256) * .32], [Math.sin(i * 1.256 + 3) * .07, .3, Math.cos(i * 1.256 + 3) * .07]], .045, "#4b2f20", MT.wood, 7)
    q.ball(0, .05, 0, .2, "#ff7a2a", MT.glow, .06)
  })),
  shrub: once(() => sculpt(q => {
    const r = seeded(9)
    for (let i = 0; i < 70; i++) {
      const a = r() * TAU, l = .35 + r() * .5, o = r() * .3, x = Math.sin(a), z = Math.cos(a), b = [x * .06, 0, z * .06], w = [z * .016, 0, -x * .016]
      q.tri(b.map((v, k) => v - w[k]), b.map((v, k) => v + w[k]), [x * (o + .1), l, z * (o + .1)], ["#8d9a52", "#a3a45c", "#76883f"][i % 3], MT.grass, [x * .3, .9, z * .3])
    }
  })),
  bird: once(() => sculpt(q => {
    q.ball(0, 0, 0, .05, "#f7f5f0", MT.matte, .045, .16, 10)
    for (const s of [-1, 1]) {
      q.tri([0, .01, .05], [0, .01, -.05], [s * .3, .07, -.01], "#f7f5f0", MT.leaf, [0, 1, 0])
      q.tri([s * .3, .07, -.01], [s * .14, .035, -.06], [s * .5, .02, -.1], "#8d8d94", MT.leaf, [0, 1, 0])
    }
  }))
}
const flames = (s, x, y, z, t, k = 1) => {
  for (let i = 0; i < 9; i++) {
    const p = (t * 1.3 + i / 9) % 1, a = i * 2.4 + t
    s.puff(x + Math.sin(a) * .1 * k * (1 - p), y + p * .75 * k, z + Math.cos(a) * .1 * k * (1 - p), (.2 - p * .14) * k, lerp3([3.4, 1.5, .35], [2.2, .35, .06], p), .8 * (1 - p), 1)
  }
  s.lamp([x, y + .5 * k, z], 9 * k, [5, 2.5, 1].map(v => v * (.9 + Math.sin(t * 13) * .08 + Math.sin(t * 7.3) * .06)))
}
