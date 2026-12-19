const smax = (a, b, k) => -smin(-a, -b, k)
const CAB = (x, y, z, e = 0) => smax(smax(Math.abs(x) - .75 - e + (y - .95) * .42, y - 1.42 - e, .1), smax(z - 1 - e + (y - .95) * 1.25, -1.5 - e + (y - .95) * .9 - z, .1), .1) * .8
const KIT = {
  car(m, tint, plate, o = {}) {
    const glass = {mat: "plastic", tint: [.012, .014, .016]}, body = {mat: o.old ? "paint" : "plastic", tint}, dark = {mat: "plastic", tint: [.03, .03, .03]}
    m.blob((x, y, z) => {
      const a = Math.abs(x), q = Math.abs(z), top = z > 1 ? 1 - (z - 1) * .14 : 1
      let d = smax(smax(a - .85 + .07 * (q / 2.2) ** 4, smax(y - top, .28 - y, .08), .12), q - 2.18 + .5 * (y - .62) ** 2, .14)
      d = smin(d, CAB(x, y, z), .07)
      return smax(d, -Math.max(Math.hypot(y - .32, q - 1.33) - .385, .5 - a), .03)
    }, [-1, .16, -2.35], [1, 1.56, 2.35], .046, (p, n) => {
      const a = Math.abs(p[0]), side = Math.abs(n[0]) > .5
      if (p[1] > 1.03 && p[1] < 1.35 && n[1] < .85 && (side ? Math.abs(p[2] + .22) > .05 && p[2] < .62 - (p[1] - 1.03) && p[2] > -1.15 + (p[1] - 1.03) * .7 : a < .6 - (p[1] - 1) * .3)) return glass
      return p[1] < .36 ? dark : body
    })
    for (const s of [-1, 1]) for (const z of [-1.33, 1.33]) m.at(s * .72, .32, z, 0, () => {
      m.lathe([[0, -.1], [.25, -.1], [.315, -.07], [.32, 0], [.315, .07], [.25, .1], [.2, .1]], {mat: "plastic", tint: [.04, .04, .042]}, 24)
      for (const k of [-1, 1]) m.at(0, k * .085, 0, 0, () => m.lathe([[.2, k * .01], [.17, k * .02], [.06, k * .005], [0, k * .02]], {mat: "steel"}, 18))
    }, 0, Math.PI / 2)
    for (const s of [-1, 1]) {
      m.box(s * .6, .7, 2.03, .34, .13, .12, {mat: "plastic", tint: [1, .9, .72], glow: o.lights ? 9 : .0, lamp: o.lights, bev: .03})
      m.box(s * .63, .74, -2.06, .3, .12, .1, {mat: "plastic", tint: [.5, .02, .02], glow: o.lights ? 1.4 : 0, lamp: o.lights, bev: .02})
      m.box(s * .9, 1, .62, .17, .12, .08, {...body, bev: .03})
      for (const z of [-.75, .25]) m.box(s * .855, .88, z, .03, .025, .16, {mat: "steel", bev: .008})
    }
    m.box(0, .36, 2.1, 1.5, .16, .12, {...dark, bev: .04})
    m.box(0, .36, -2.1, 1.5, .16, .12, {...dark, bev: .04})
    m.box(0, .62, 2.1, .7, .14, .06, {...dark, bev: .01})
    for (const k of [-1, 1]) m.at(0, .44, k * 2.172, k < 0 ? Math.PI : 0, () => m.quad([-.22, 0, 0], [.22, 0, 0], [.22, .12, 0], [-.22, .12, 0], {sheet: 2, fit: plate}, [0, 0, 1]))
  },
  tarp(m) {
    m.blob((x, y, z) => {
      const a = Math.abs(x), q = Math.abs(z)
      let d = smax(a - .95 - (1 - y) * .07, smax(y - 1.07, q - 2.28 - (1 - y) * .06, .14), .14)
      d = smin(d, CAB(x, y, z, .07), .35)
      return Math.max(d + Math.sin((x + z) * 11 + Math.sin(y * 5) * 1.4) * .014 * clamp(1.3 - y, .15, 1) + Math.sin(z * 23 - y * 8) * .006, .02 - y) * .8
    }, [-1.2, -.04, -2.55], [1.2, 1.64, 2.55], .05, () => ({mat: "cloth", tint: [.16, .2, .25]}))
    for (const z of [-1.2, .3, 1.5]) m.pipe([[-1.03, .1, z], [-.96, 1, z], [-.7, 1.1, z]], .008, {mat: "cloth", tint: [.5, .42, .3]})
  },
  pump(m, x, z) {
    m.at(x, .14, z, 0, () => {
      m.box(0, 0, 0, .78, 1.62, .48, {mat: "paint", tint: [.62, .58, .5], bev: .02})
      m.box(0, 1.62, 0, .86, .3, .5, {mat: "paint", tint: [.42, .06, .04], bev: .03})
      for (const s of [-1, 1]) {
        m.box(0, 1.02, s * .242, .54, .42, .02, {mat: "plastic", tint: [.03, .035, .035], bev: .006})
        m.at(0, 1.1, s * .256, s < 0 ? Math.PI : 0, () => m.quad([-.22, 0, 0], [.22, 0, 0], [.22, .28, 0], [-.22, .28, 0], {sheet: 2, fit: [.5, 0, 1, .32]}, [0, 0, 1]))
        m.box(s * .42, .86, 0, .07, .24, .12, {mat: "plastic", tint: [.05, .05, .05], bev: .01})
        m.pipe([[s * .44, .9, .08], [s * .58, .5, .16], [s * .6, .16, .1], [s * .5, .1, -.04], [s * .42, .5, -.14]], .017, {mat: "plastic", tint: [.03, .03, .03]})
      }
    })
  },
  shelf(m, x, z, ry, n, seed) {
    const r = seeded(seed)
    m.at(x, 0, z, ry, () => {
      m.box(0, 0, -.2, n, 1.65, .03, {mat: "paint", tint: [.5, .48, .42]})
      for (const s of [-1, 1]) m.box(s * n / 2, 0, 0, .03, 1.65, .42, {mat: "paint", tint: [.5, .48, .42]})
      for (let i = 0; i < 4; i++) {
        const y = .1 + i * .4
        m.box(0, y, 0, n - .03, .025, .42, {mat: "paint", tint: [.6, .57, .5], bev: .005})
        for (let u = -n / 2 + .12; u < n / 2 - .1;) {
          const w = .11 + r() * .12, h = .14 + r() * .15, k = Math.floor(r() * 16)
          if (r() > .24) {
            const d = r() * .08, t = [[.45, .12, .06], [.5, .4, .14], [.1, .22, .32], [.12, .28, .16]][k % 4]
            if (k > 11) m.cyl(u + w / 2, y + .025, d, w * .42, h, {mat: "steel", tint: t.map(v => v * 1.5)}, 12)
            else {
              m.box(u + w / 2, y + .025, d, w - .012, h, .16, {mat: "paper", tint: t, uv: [.05, .02], bev: .004})
              m.quad([u + .008, y + .03, d + .083], [u + w - .008, y + .03, d + .083], [u + w - .008, y + .02 + h, d + .083], [u + .008, y + .02 + h, d + .083], {sheet: 1, fit: [k % 4 / 4, Math.floor(k / 4) / 4, k % 4 / 4 + .25, Math.floor(k / 4) / 4 + .25]}, [0, 0, 1])
            }
          }
          u += w + r() * .02
        }
      }
    })
  }
}
const STATION = {
  id: "station",
  pages: 5,
  creep: [
    w => w.steps("boot", 4, 3.6, .62, 1.2),
    w => w.S.play("w_majid", {p: w.behind(.8, 1.6, -.5), vol: 1.6}),
    w => w.S.play("nails", {p: [28, .9, 10], vol: 2.6}),
    w => w.S.play("knock", {p: w.behind(5, 1.2), vol: 1.6}),
    w => {
      w.blink(1.2)
      w.S.play("bow", {vol: .5})
    },
    w => w.S.play("w_leave", {p: w.behind(1.2, 1.5, .6), vol: 1.7}),
    w => w.S.play("metal", {p: w.behind(8, .6, 2), vol: 1.1, rate: .6}),
    w => w.S.play("breathman", {p: w.behind(1, 1.6), vol: 1}).stop(1.2)
  ],
  humans: ["man"],
  cast: {majid: ["ماجد", "Majid"], man: ["أبو سلطان", "Abu Sultan"], cop: ["العمليات", "Dispatch"]},
  build(w) {
    const m = w.mesh, {pl} = w, F = w.flags, S = w.S
    const inn = {tint: [.72, .66, .52], dado: 1.1, low: [.34, .22, .14], skirt: [.1, .07, .05]}, tile = {mat: "tile", tint: [.62, .58, .48], wet: .25}, R = (id, x, z, ww, d, o) => ({id, x, z, w: ww, d, h: 3, wall: inn, floor: tile, ceil: {mat: "ceil", tint: [.74, .7, .6]}, ...o})
    w.sheet(0, c => {
      label(c, "محطة الشمال", 0, 0, 512, 128, "#7a1c12", "#f0dfb4", 70)
      label(c, "بقالة  شاي  زيوت", 0, 128, 512, 96, "#e2cf9d", "#4a1a12", 48)
      label(c, "مغسلة وكراج", 0, 224, 512, 96, "#254047", "#e6d7ae", 50)
      label(c, "ممنوع\nالدخول", 0, 320, 192, 192, "#8f1f14", "#f1e4c4", 48)
      label(c, "لا يوجد\nبنزين", 192, 320, 160, 192, "#d8c694", "#3a1a10", 40)
      label(c, "الرياض\n780 كم", 352, 320, 160, 192, "#0d5a38", "#eef0e6", 36)
      worn(c, 120, 3)
    })
    w.sheet(1, c => {
      ;["شاي", "هيل", "بسكوت", "سكر", "رز", "تمر", "قهوة", "ملح", "حليب", "زيت", "جبن", "كيك", "ماي", "عصير", "تونة", "صابون"].forEach((t, i) => {
        const k = [["#b23a1c", "#f5e3b0"], ["#1d5a3a", "#f2e6c0"], ["#d99a24", "#3b1a0c"], ["#2a4f7a", "#f1ead6"], ["#efe2c0", "#8a2416"]][i % 5]
        label(c, t, i % 4 * 128, Math.floor(i / 4) * 128, 128, 128, k[0], k[1], 40)
        c.strokeStyle = k[1]
        c.lineWidth = 5
        c.strokeRect(i % 4 * 128 + 10, Math.floor(i / 4) * 128 + 10, 108, 108)
      })
    })
    w.sheet(2, c => {
      label(c, "أ ب د 4271", 0, 0, 256, 80, "#e9e6da", "#151515", 40)
      label(c, "ن ص ر 1907", 0, 80, 256, 80, "#e9e6da", "#151515", 40)
      label(c, "000.00", 256, 0, 256, 160, "#101713", "#7d8f5c", 64)
      c.fillStyle = "#e6dcc2"
      c.fillRect(0, 176, 256, 336)
      c.textAlign = "center"
      c.fillStyle = "#a01c12"
      c.font = "700 60px Plex,sans-serif"
      c.fillText("مفقود", 128, 232)
      c.fillStyle = "#6d5a44"
      c.fillRect(62, 262, 132, 140)
      c.fillStyle = "#2b2019"
      c.beginPath()
      c.ellipse(128, 322, 30, 38, 0, 0, TAU)
      c.ellipse(128, 410, 56, 52, 0, Math.PI, TAU)
      c.fill()
      c.fillStyle = "#2b2320"
      c.font = "700 34px Plex,sans-serif"
      c.fillText("ناصر", 128, 440)
      c.font = "600 20px Plex,sans-serif"
      c.fillText("آخر اتصال: طريق الشمال", 128, 474)
      worn(c, 46, 12)
    })
    w.lay({
      rooms: [
        {id: "yard", x: 0, z: 0, w: 36, d: 34, h: 0, sky: true, yard: true, surf: "sand", floor: {mat: "sand"}, wall: {mat: "wall", tint: [.62, .5, .36], dado: .7, low: [.3, .1, .06]}},
        R("shop", 10, 6, 8, 7), R("stock", 10, 2, 5, 4, {wall: {mat: "concrete"}, floor: {mat: "concrete"}}), R("office", 15, 2, 3, 4), R("room", 18, 6, 4, 5, {floor: {mat: "rug"}}),
        R("garage", 25, 5, 7, 9, {h: 3.4, wall: {mat: "concrete", tint: [.8, .75, .68]}, floor: {mat: "concrete", wet: .6, tint: [.6, .58, .55]}, ceil: {mat: "rust"}}), R("wc", 3, 8, 3, 3, {h: 2.6, wall: {mat: "tile", tint: [.6, .66, .6]}, surf: "bare"})
      ],
      doors: [
        {x: 13, z: 13, s: "n", id: "shop", glass: true, mat: "steel", tint: [.6, .6, .6], frame: [.3, .3, .3]}, {x: 12, z: 6, s: "n", id: "stock", mat: "wood", tint: [.5, .4, .32]}, {x: 15, z: 4, s: "w", id: "office", locked: true, mat: "wood", tint: [.42, .3, .22]},
        {x: 18, z: 8, s: "w", id: "room", mat: "wood", tint: [.5, .4, .32], creak: "creak"}, {x: 20, z: 6, s: "n", id: "back", tint: [.3, .34, .32], creak: "creak2"}, {x: 10, z: 3, s: "w", id: "side", tint: [.34, .26, .2], flip: 1, creak: "creak2"},
        {x: 25, z: 9, s: "w", id: "garage", locked: true, tint: [.3, .12, .08], creak: "creak"}, {x: 6, z: 9, s: "w", id: "wc", flip: 1, tint: [.3, .4, .38]}
      ],
      wins: [10, 11, 15, 16].map(x => ({x, z: 13, s: "n", lo: .75, hi: 2.35})).concat([{x: 22, z: 8, s: "w", bars: true}])
    })
    for (const [x, z, a, b] of [[18, -.2, 36, .5], [18, 34.2, 36, .5], [-.2, 17, .5, 34], [36.2, 17, .5, 34]]) w.solid(x, z, a, b)

    w.shops = [12, 16].map((x, i) => w.lamp({p: [x, 2.82, 9.5], c: [5.2, 4.7, 3.4], r: 9, cone: .05, flick: i * .35}))
    for (const [i, x] of [12, 16].entries()) {
      m.box(x, 2.93, 9.5, .2, .06, 1.3, {mat: "paint", tint: [.6, .6, .55]})
      m.box(x, 2.9, 9.5, .1, .03, 1.2, {mat: "plastic", glow: 7, tint: [1, .9, .66], lamp: w.shops[i].i + 1})
    }
    const bulb = (x, y, z, c, o) => {
      const l = w.lamp({p: [x, y - .12, z], c, r: 7, cone: .02, ...o})
      m.rod([x, y + .6, z], [x, y + .06, z], .006, DARKER)
      m.at(x, y, z, 0, () => m.lathe([[0, -.05], [.035, -.03], [.04, .01], [.015, .06], [0, .07]], {mat: "plastic", glow: 10, tint: [1, .66, .34], lamp: l.i + 1}, 10))
      return l
    }
    w.lstock = bulb(12.5, 2.35, 4, [2.6, 1.6, .8], {flick: .3})
    w.loff = bulb(16.6, 2.35, 4, [2.6, 1.8, 1], {})
    w.lroom = bulb(20, 2.35, 8.5, [2.8, 1.5, .7], {})
    w.lgar = bulb(28.5, 2.7, 9.5, [3.2, 2.1, 1.2], {on: 0, r: 9})
    w.canopy = [14, 18.4].map((x, i) => w.lamp({p: [x, 4.5, 21.4], c: [17, 11.5, 5.6], r: 13, cone: .22, flick: i ? .5 : 0}))
    for (const [i, x] of [14, 18.4].entries()) m.box(x, 4.56, 21.4, 1.2, .05, .3, {mat: "plastic", glow: 7, tint: [1, .86, .6], lamp: w.canopy[i].i + 1})
    w.pole = w.lamp({p: [23.4, 6.3, 25], d: [-.15, -1, -.2], c: [34, 17, 5], r: 17, cone: .3, free: true})
    w.sign = w.lamp({p: [13.6, 4.5, 14.4], d: [0, -.9, .35], c: [6, 1.4, .8], r: 8, cone: -.1, flick: .25})
    w.head = w.lamp({p: [19.6, .75, 22.6], d: [1, -.05, 0], c: [34, 29, 20], r: 18, cone: .84, free: true, on: 1})
    w.man = w.figure("man")
    w.man.run = "walk"
    const lamp = w.part(m => {
      const steel = {mat: "steel", tint: [.1, .1, .1]}
      m.rod([0, 0, -.06], [0, 0, .13], .019, steel, 12)
      m.rod([0, 0, .12], [0, 0, .19], .032, steel, 14)
      m.at(0, 0, .192, 0, () => m.lathe([[.028, 0], [0, .001]], {mat: "plastic", glow: 30, tint: [1, .92, .75]}, 12), Math.PI / 2)
    }, {on: false, ghost: true})
    w.man.after = () => {
      const M = w.man, q = M.where("finger3-1.R")
      M.torch = w.eye.on > 0 && !w.flags.grab
      lamp.on = M.on && M.torch
      M.grip = q
      lamp.m = M4.put(...q, M.ry, .08)
    }
    w.eye = w.lamp({p: [0, 1.1, 0], d: [0, 0, 1], c: [26, 23, 17], r: 17, cone: .87, free: true, on: 0})
    w.cops = [[1, .04, .03], [.05, .12, 1]].map((c, i) => w.lamp({p: [10 + i * 1.2, 2.2, 30], d: [.1, .02, -1], c: c.map(v => v * 60), r: 26, cone: .1, on: 0, free: true, pulse: 5 + i * .7}))

    m.quad([8, 0, 27], [24.6, 0, 27], [24.6, 0, 14.2], [8, 0, 14.2], {mat: "concrete", tint: [.75, .66, .55], wet: .12}, [0, 1, 0])
    m.quad([0, .004, 33], [36, .004, 33], [36, .004, 28.4], [0, .004, 28.4], {mat: "concrete", tint: [.2, .19, .18]}, [0, 1, 0])
    for (let x = .5; x < 36; x += 3) m.quad([x, .009, 30.8], [x + 1.6, .009, 30.8], [x + 1.6, .009, 30.65], [x, .009, 30.65], {mat: "paint", tint: [.7, .55, .2]}, [0, 1, 0])
    m.box(16, 4.6, 21, 11.5, .62, 7, {mat: "paint", tint: [.68, .62, .5], bev: .03})
    for (const s of [-1, 1]) m.box(16, 4.72, 21 + s * 3.5, 11.5, .3, .03, {mat: "paint", tint: [.45, .07, .04]})
    for (const x of [12, 20]) {
      m.box(x, 0, 20, .34, 4.6, .34, {mat: "paint", tint: [.6, .54, .44], bev: .03})
      w.solid(x, 20, .4, .4, true)
    }
    m.box(16, 0, 20, 7.2, .14, 1.05, {mat: "concrete", tint: [.9, .85, .7], bev: .03})
    w.solid(16, 20, 7.2, 1.05)
    KIT.pump(m, 14.2, 20)
    KIT.pump(m, 17.8, 20)
    PROP.sign(m, 0, 14.2, 1.62, 20.27, 0, .3, .3, [.375, .625, .6875, 1])
    m.at(17.2, 0, 22.6, Math.PI / 2, () => KIT.car(m, [.5, .49, .46], [0, 0, .5, .156], {lights: w.head.i + 1}))
    w.solid(17.2, 22.6, 4.4, 1.8)

    m.box(14, 3, 13.16, 8.3, .95, .16, {mat: "paint", tint: [.3, .08, .05], bev: .02})
    PROP.sign(m, 0, 13.6, 3.06, 13.27, 0, 4, .82, [0, 0, 1, .25], {glow: .32, lamp: w.sign.i + 1})
    PROP.sign(m, 0, 16.2, .12, 13.11, 0, 1.6, .5, [0, .25, 1, .4375])
    PROP.sign(m, 0, 28.5, 2.75, 14.12, 0, 3.2, .6, [0, .4375, 1, .625])
    for (let i = 0; i < 26; i++) m.box(28.5, .02 + i * .1, 14.1, 4.2, .085, .05, {mat: "rust", tint: [1.3, 1.1, .9], bev: .02})
    PROP.sign(m, 0, 24.9, 1.5, 11.2, -Math.PI / 2, .5, .5, [0, .625, .375, 1])
    m.cyl(5, 0, 26, .11, 7, {mat: "rust"})
    m.cyl(23.4, 0, 25.4, .08, 6.6, {mat: "rust"})
    m.box(23.4, 6.4, 25.1, .24, .1, .7, {mat: "plastic", glow: 14, tint: [1, .5, .16], lamp: w.pole.i + 1})
    m.box(5, 4.7, 26, 2.6, 1.6, .3, {mat: "paint", tint: [.4, .1, .06], bev: .03})
    PROP.sign(m, 0, 5, 5.1, 26.17, 0, 2.4, .7, [0, 0, 1, .25])
    PROP.sign(m, 0, 5, 5.1, 25.83, Math.PI, 2.4, .7, [0, 0, 1, .25])
    m.at(32, 0, 27.6, 0, () => {
      for (const x of [-.7, .7]) m.cyl(x, 0, 0, .04, 2.4, {mat: "steel"})
      PROP.sign(m, 0, 0, 1.4, -.05, Math.PI, 1.7, 1.3, [.6875, .625, 1, 1])
    })
    const tires = (x, z, n) => {
      for (let i = 0; i < n; i++) m.at(x + Math.sin(i * 9) * .04, .11 + i * .2, z + Math.cos(i * 7) * .04, i, () => m.lathe([[.2, -.09], [.3, -.1], [.33, -.05], [.33, .05], [.3, .1], [.2, .09], [.2, -.09]], {mat: "plastic", tint: [.045, .045, .045]}, 20))
      w.solid(x, z, .66, .66)
    }
    tires(24, 13.2, 4)
    tires(23.4, 12.6, 2)
    tires(31.2, 12.8, 5)
    const drum = (x, z, t) => {
      m.at(x, 0, z, x, () => {
        m.lathe([[0, 0], [.28, 0], [.28, .28], [.295, .3], [.28, .32], [.28, .58], [.295, .6], [.28, .62], [.28, .88], [.25, .88], [.25, .86], [0, .86]], {mat: "rust", tint: t}, 20)
      })
      w.solid(x, z, .58, .58)
    }
    drum(8.9, 12, [1.2, 1.4, 1.6])
    drum(9, 11.2, [1.5, 1, .8])
    drum(31.3, 6, [1.2, 1.3, 1.5])
    drum(7.4, 18, [1.4, 1.1, .8])

    KIT.shelf(m, 12, 8.9, 0, 2.6, 4)
    KIT.shelf(m, 12, 8.47, Math.PI, 2.6, 6)
    w.solid(12, 8.68, 2.65, .9, false)
    KIT.shelf(m, 10.32, 11.2, Math.PI / 2, 2, 9)
    w.solid(10.32, 11.2, .46, 2)
    m.box(16.3, 0, 9.4, .6, .98, 2.4, {mat: "wood", tint: [.7, .55, .42], bev: .012})
    m.box(16.27, .98, 9.4, .74, .04, 2.5, {mat: "wood", tint: [.95, .8, .6], bev: .01})
    w.solid(16.3, 9.4, .7, 2.45)
    m.at(16.25, 1.02, 9.9, -Math.PI / 2 - .2, () => {
      m.box(0, 0, 0, .38, .14, .34, {...IVORY, bev: .02})
      m.at(0, .14, .02, 0, () => m.box(0, 0, 0, .34, .03, .22, {mat: "plastic", tint: [.1, .1, .1]}), -.4)
      m.box(0, .16, -.12, .28, .13, .06, {...IVORY, bev: .015})
    })
    PROP.phone(m, 16.2, 1.02, 9.05, -Math.PI / 2)
    m.box(17.75, 0, 11.8, .46, 2, 1.1, {mat: "paint", tint: [.66, .64, .58], bev: .02})
    w.solid(17.7, 11.8, .6, 1.15)
    PROP.sign(m, 2, 13.5, 1.15, 6.09, 0, .5, .66, [0, .344, .5, 1], {bare: true})
    PROP.sign(m, 0, 17.91, 1.7, 7.4, -Math.PI / 2, .5, .5, [.375, .625, .6875, 1])
    PROP.papers(m, 14, .003, 10.8, 5, 1.4, 3)

    KIT.shelf(m, 13.6, 2.35, 0, 2, 14)
    w.solid(13.6, 2.35, 2, .5)
    PROP.cabinet(m, 14.65, 5.5, -Math.PI / 2, .85, 2, .55, [.34, .3, .24])
    w.solid(14.65, 5.45, .6, .85)
    m.box(11.2, 0, 2.5, .6, .42, .45, {mat: "paper", tint: [.5, .36, .22], bev: .01})
    m.box(11.2, .42, 2.5, .5, .012, .36, {mat: "steel", tint: [.5, .46, .36]})
    const r = seeded(5)
    for (let i = 0; i < 26; i++) m.at(11.2 + (r() - .5) * .4, .436 + r() * .02, 2.5 + (r() - .5) * .28, r() * 6, () => {
      m.box(0, 0, 0, .012, .005, .05, STEEL)
      m.box(0, 0, -.04, .03, .01, .04, {mat: "plastic", tint: r() > .5 ? [.03, .03, .03] : [.3, .05, .04], bev: .004})
    })
    w.solid(11.2, 2.5, .62, .48)

    PROP.desk(m, 16.6, 2.5, 0, 1.5, .65)
    w.solid(16.9, 2.4, 2.1, .9)
    PROP.chair(m, 16.5, 3.4, Math.PI, [.2, .1, .06])
    m.at(17, .765, 2.42, -.2, () => {
      m.box(0, 0, 0, .36, .16, .24, {mat: "steel", tint: [.25, .25, .25], bev: .01})
      m.box(-.06, .04, .122, .16, .08, .01, {mat: "plastic", tint: [1, .5, .12], glow: 3, lamp: w.loff.i + 1})
      for (const x of [.08, .13]) m.at(x, .08, .13, 0, () => m.lathe([[.016, -.012], [.014, .012], [0, .012]], DARKER, 10), Math.PI / 2)
      m.rod([.15, .16, -.08], [.15, .75, -.12], .004, STEEL)
      m.pipe([[-.16, .05, .12], [-.2, .0, .2], [-.28, .02, .18]], .006, DARKER)
      m.box(-.3, 0, .2, .06, .04, .1, {...DARKER, bev: .012})
    })
    PROP.cabinet(m, 15.5, 5.6, Math.PI, .6, 1.3, .5, [.3, .34, .3], {rows: 4, cols: 1})
    w.solid(15.5, 5.6, .6, .5)

    PROP.bed(m, 21.4, 7.2, 0, [.5, .4, .3], true)
    w.solid(21.4, 7.2, .95, 2)
    m.box(18.8, 0, 10.5, 1, .6, .55, {mat: "wood", tint: [.6, .5, .4]})
    w.solid(18.8, 10.5, 1, .55)
    PROP.crt(m, 18.65, .6, 10.55, Math.PI + .2, 1.6, w.lroom.i + 1)
    m.box(21.6, 0, 10.5, .6, .7, .6, {mat: "paint", tint: [.5, .48, .42]})
    w.solid(21.6, 10.5, .6, .6)
    m.at(21.6, .72, 10.45, .6, () => {
      m.lathe([[0, 0], [.1, 0], [.11, .06], [.07, .15], [.03, .17], [.02, .2], [0, .2]], {mat: "steel", tint: [.5, .5, .5]}, 16)
      m.pipe([[.1, .05, 0], [.16, .1, 0], [.19, .16, 0]], .012, STEEL)
      m.pipe([[-.06, .15, 0], [-.04, .25, 0], [.04, .25, 0], [.06, .15, 0]], .007, DARKER)
    })
    PROP.cabinet(m, 18.35, 6.6, Math.PI / 2, .9, 2, .55, [.36, .26, .18])
    w.solid(18.35, 6.6, .55, .9)
    for (let i = 0; i < 5; i++) m.rod([21.9, 1.6, 9.3 + i * .12], [21.85, 1.57, 9.3 + i * .12], .006, STEEL)

    m.at(28.5, 0, 9.6, 0, () => KIT.car(m, [.26, .035, .03], [0, .156, .5, .3125], {old: true}))
    w.solid(28.5, 9.6, 1.85, 4.5)
    w.tarp = w.part(KIT.tarp)
    w.tarp.m = M4.put(28.5, 0, 9.6, 0)
    m.box(31.5, 0, 9.5, .7, .85, 3.4, {mat: "wood", tint: [.5, .42, .36]})
    w.solid(31.5, 9.5, .7, 3.4)
    for (let i = 0; i < 9; i++) PROP.sign(m, 2, 31.9, 1.15 + Math.floor(i / 3) * .28, 8.5 + i % 3 * .62, -Math.PI / 2, .46, .13, i % 2 ? [0, 0, .5, .156] : [0, .156, .5, .3125])
    w.can = w.part(m => {
      m.box(0, 0, 0, .3, .36, .17, {mat: "paint", tint: [.5, .05, .03], bev: .03})
      m.pipe([[-.1, .36, 0], [-.1, .43, 0], [.06, .43, 0], [.06, .36, 0]], .014, {mat: "paint", tint: [.5, .05, .03]})
      m.cyl(.11, .36, 0, .03, .05, DARKER)
    })
    w.can.m = M4.put(31.4, .86, 10.6, 1.4)
    m.at(8.4, 0, 4.6, 0, () => {
      m.box(0, .12, 0, .7, .6, 1.1, {mat: "paint", tint: [.5, .36, .08], bev: .03})
      m.box(0, .72, .1, .5, .1, .6, {mat: "rust", bev: .02})
      m.pipe([[.1, .75, -.4], [.1, 1.1, -.45], [.1, 1.15, -.65]], .035, {mat: "rust"})
      for (const z of [-.5, .5]) m.rod([-.36, .06, z], [.36, .06, z], .03, STEEL)
    })
    w.solid(8.4, 4.6, .75, 1.15)
    PROP.sink(m, 3.4, 10.4, Math.PI / 2)
    m.pipe([[8, 0, 14.1], [8, 3.4, 14.1], [8, 4.2, 18], [10.3, 4.6, 19]], .012, DARKER)

    const {note} = w
    note("n1", [13.5, 1.48, 6.12], ["مفقود", "Missing"], ["ناصر، 29 سنة\nطلع من الرياض قبل سنة ولا وصل.\nسيارته كامري عنابية، لوحة ن ص ر 1907.\nآخر اتصال منه كان من محطة على طريق الشمال.\nاللي يعرف عنه شي يكلم أخوه.", "Nasir, 29\nHe left Riyadh a year ago and never arrived.\nHe drove a dark red Camry, plate 1907.\nHis last call came from a station on the northern road.\nIf you know anything, call his brother."], () => F.in)
    note("n2", [11.2, .46, 2.5], ["كرتون مفاتيح", "A box of keys"], ["مفاتيح سيارات، فوق العشرين.\nكل مفتاح مربوط عليه ورقة صغيرة، مكتوب فيها تاريخ ورقم.\nآخر ورقة عليها تاريخ الأسبوع الماضي.", "Car keys, more than twenty of them.\nEach one has a small tag with a date and a number.\nThe last tag is from last week."], () => F.at >= 1, {label: ["شوف داخل الكرتون", "Look in the box"]})
    note("n3", [16.02, .55, 2.85], ["درج البطاقات", "The drawer of cards"], ["بطاقات هوية ورخص، مرتبة مثل ورق اللعب.\nوجيه ما تعرفها، وكلهم يبتسمون للصورة.\nوالسابعة من فوق: ناصر.", "Identity cards and licences, stacked like a deck.\nFaces you do not know, all smiling for the photo.\nThe seventh from the top: Nasir."], () => F.at >= 1, {label: ["افتح الدرج", "Open the drawer"]})
    note("n4", [16.5, .8, 2.45], ["دفتر الحساب", "The ledger"], ["كامري عنابية، راحت قطع، 9 آلاف\nهايلكس أبيض، راح كامل، 31 ألف\nاكسنت، ما تسوى، بالرمل\n\nملاحظة: لا تاخذ اللي معهم عيال", "Red Camry, sold for parts, 9 thousand\nWhite Hilux, sold whole, 31 thousand\nAccent, worth nothing, in the sand\n\nNote: never the ones with children"], () => F.at >= 1)
    note("n5", [28.5, 1.1, 11.2], ["ورقة بيد ناصر", "A page in Nasir's hand"], ["ماجد، إذا لقيتها\nالرجال اللي هنا يقول مافيه بنزين. كذاب، شفت العداد مليان.\nأخذ جوالي يقول يشحنه وما رجعه.\nقل لأمي إني كنت جاي.", "Majid, if you find this\nThe man here says there is no fuel. He is lying, I saw the gauge and it is full.\nHe took my phone to charge it and never gave it back.\nTell mother I was on my way."], () => F.car, {reach: 2.2})

    const seat = w.part(m => PROP.chair(m, 0, 0, 0, [.2, .1, .06]))
    w.haunt(seat, [[14.6, 11.9, 2.6], [15.2, 7.2, -1.2], [11.4, 5.2, 1.9], [14.4, 8, 3]])
    const dummy = w.part(m => {
      PROP.drape(m, [[-.2, -.14], [.2, -.14], [.2, .14], [-.2, .14], [-.2, -.14]], 0, 1.45, [.3, .25, .18], 18)
      m.at(0, 1.6, 0, 0, () => m.lathe([[0, -.16], [.09, -.12], [.12, 0], [.1, .12], [0, .16]], {mat: "cloth", tint: [.42, .36, .27]}))
    })
    w.haunt(dummy, [[26.2, 13.2, .4], [23.8, 7.4, 1.6], [7.6, 13.2, -.6], [19, 15.6, 3]])
    Object.assign(pl, {x: 13.6, z: 23.2, yaw: 0, has: true, torch: false})
    Object.assign(w, {amb: [.011, .008, .005], fog: [.011, .0062, .0028], dens: .042, mist: .42, wind: [1.1, .05, .35], dust: 1400, surf: "hard", grime: .8, mirror: true, expo: 1.45})
    w.gale = S.play("noise", {vol: .16, rate: .32, loop: true})
    w.gale2 = S.play("air", {vol: .4, rate: .7, loop: true})
    w.kettle = S.play("kettle", {p: [21.6, .9, 10.4], vol: 0, loop: true})
    w.gen = S.play("gen", {p: [8.4, .6, 4.6], vol: .7, loop: true})
  },
  spots: [[12.5, 10.4], [12.4, 4.4], [8.8, 2.2], [8.2, 14.6], [15, 17], [22.6, 15], [23.6, 10], [23, 4], [20.5, 4.2], [20, 8.6], [15, 11.4]],
  wake(w, x, z, i, calm = 2) {
    const F = w.flags
    Object.assign(F, {hunt: true, caught: false, mode: "walk", spot: i, idle: calm, aware: 0, nerve: 0, sure: false, way: null, wayAt: 0})
    w.man.put(x, z, 0)
    w.man.on = true
    w.eye.on = 1
  },
  enter(w, k, first) {
    const {pl, flags: F, doors: D} = w
    F.at = k
    w.hold = false
    w.fear = 0
    w.slow = 1
    w.hid = w.only = null
    if (k >= 1) {
      F.in = 1
      w.kettle.set(0)
    }
    if (k === 1 && first) {
      w.man.on = false
      w.eye.on = 0
      Object.assign(pl, {x: 14.6, z: 10.4, yaw: 0})
    }
    if (k >= 2) {
      F.n3 = F.n4 = 1
      D.office.locked = false
      w.power = 0
      w.gen.set(0)
      if (first) {
        F.car = F.key = 0
        w.tarp.on = w.can.on = true
        D.garage.locked = true
        Object.assign(pl, {x: 16.4, z: 3.9, yaw: Math.PI, torch: false, duck: false})
        for (const d of w.allDoors) d.set(0, true)
        D.office.set(1, true)
      }
    }
    if (k >= 3) {
      F.car = F.fuel = 1
      F.run = F.poured = F.pour = F.radio = F.warm = 0
      D.garage.locked = false
      w.tarp.on = w.can.on = false
      w.cops.forEach(l => l.on = 0)
      if (first) {
        w.head.on = 0
        Object.assign(pl, {x: 26.2, z: 11.5, yaw: -1.5, torch: false, duck: false})
      }
    }
    if (first && w.dark > .9) w.fade(0, 2.5)
  },
  tick(w, dt, now) {
    const {pl, flags: F, man: M, S} = w, inside = w.roomAt(pl.x, pl.z)?.id !== "yard"
    F.clock = now
    w.mirror = inside
    w.mist += ((inside ? .3 : .42) - w.mist) * Math.min(1, dt * 2)
    w.gale.set((inside ? .05 : .16) * (1 + .4 * Math.sin(now * .37) * Math.sin(now * .83)))
    w.gale2.set(inside ? .12 : .4)
    if (w.eye.on) {
      const s = Math.sin(M.ry), c = Math.cos(M.ry), q = Math.sin(now * 1.3) * .1
      const g = M.grip || [M.p[0], 1.1, M.p[2]]
      const h = F.grab && M.where("head"), from = [pl.x + c * .12, 1.56, pl.z - s * .12]
      w.eye.p = h ? from : [g[0] + s * .24, g[1], g[2] + c * .24]
      w.eye.d = V3.norm(h ? h.map((v, i) => v - from[i]) : [Math.sin(M.ry + q), -.1 + Math.sin(now * 2.1) * .02, Math.cos(M.ry + q)])
      w.eye.moved = true
    }
    if (!F.hunt) return
    const far = M.far, dx = pl.x - M.p[0], dz = pl.z - M.p[2], ahead = (dx * Math.sin(M.ry) + dz * Math.cos(M.ry)) / (far || 1), range = pl.torch ? 14 : pl.duck ? 5 : 9, sees = !w.hid && far < range && (ahead > .55 || far < 1.5 && !pl.duck) && w.clear([M.p[0], 1, M.p[2]], [pl.x, 1, pl.z], .2), chase = F.mode === "chase"
    w.fear += ((chase ? .55 : 0) + clamp(1 - far / 9, 0, 1) * .4 - w.fear) * Math.min(1, dt * 2)
    M.run = chase ? "chase" : "walk"
    if (w.hid && far < 2.4 && now > (F.tease || 0)) {
      F.tease = now + 7
      S.play(["nails", "knock", "breathman"][Math.floor(now) % 3], {p: [M.p[0], 1.2, M.p[2]], vol: 1.6}).stop(1.4)
      if (Math.random() > .4) S.play("w_see", {p: [M.p[0], 1.6, M.p[2]], vol: 1.9, at: 1.2})
    }
    F.aware = clamp(F.aware + (sees ? dt * (2.6 - 1.8 * far / range) : -dt * .35), 0, 1.2)
    const set = (mode, to) => {
      if (mode !== F.mode) {
        if (mode === "chase") {
          S.play("roar", {p: [M.p[0], 1.6, M.p[2]], vol: 1.5})
          S.sting(.8)
          w.blink(.5)
          tune("hunt")
          w.say("man", ["وين رايح؟", "تعال، ما خلصنا كلامنا", "شفتك"][Math.floor(now) % 3], ["Where are you going?", "Come back, we were still talking", "I see you"][Math.floor(now) % 3])
        }
        if (F.mode === "chase") tune("station")
      }
      Object.assign(F, {mode, to, wayAt: 0})
    }
    if (F.aware > .75) {
      F.seenAt = now
      if (!chase) set("chase")
    }
    if (F.mode === "chase") {
      if (sees) F.last = [pl.x, pl.z]
      F.to = now - F.seenAt < 1.5 && !w.hid ? [pl.x, pl.z] : F.last
      if (now - F.seenAt > 5) {
        set("seek", F.last)
        F.idle = 0
      }
    } else if (w.noise && w.noise.at > (F.heard || 0) && !w.hid && Math.hypot(w.noise.x ?? pl.x, w.noise.z ?? pl.z) >= 0) {
      F.heard = w.noise.at
      const p = w.noise.x ? [w.noise.x, w.noise.z] : [pl.x, pl.z]
      if (Math.hypot(p[0] - M.p[0], p[1] - M.p[2]) < w.noise.r * (w.clear([M.p[0], 1, M.p[2]], [p[0], 1, p[1]], .3) ? 1 : .6)) {
        if (F.mode === "walk") S.play("coughman", {p: [M.p[0], 1.6, M.p[2]], vol: .8})
        set("seek", p)
        F.idle = .6
      }
    }
    if (F.idle > 0 && F.mode !== "chase") {
      F.idle -= dt
      M.put(M.p[0], M.p[2], M.ry + Math.sin(now * 1.1) * dt * .9)
    } else {
      const to = F.mode === "walk" ? STATION.spots[F.spot % STATION.spots.length] : F.to
      if (now > F.wayAt) {
        F.way = w.nav([M.p[0], M.p[2]], to)
        F.wayAt = now + (F.mode === "chase" ? .35 : .9)
      }
      let t = F.way?.[0]
      while (t && Math.hypot(t[0] - M.p[0], t[1] - M.p[2]) < .3) {
        F.way.shift()
        t = F.way[0]
      }
      if (t) {
        const a = t[0] - M.p[0], b = t[1] - M.p[2], l = Math.hypot(a, b) || 1, s = Math.min(l, dt * (F.mode === "chase" ? 2.95 : F.mode === "seek" ? 1.7 : 1.15)), turn = Math.atan2(Math.sin(Math.atan2(a, b) - M.ry), Math.cos(Math.atan2(a, b) - M.ry))
        M.put(M.p[0] + a / l * s, M.p[2] + b / l * s, M.ry + turn * Math.min(1, dt * 6))
        F.gait = (F.gait || 0) + s
        F.step = (F.step || 0) + s
        if (F.step > .78) {
          F.step = 0
          S.play((w.roomAt(M.p[0], M.p[2])?.id === "yard" ? "sand" : "boot") + (1 + Math.floor(Math.random() * 4)), {p: [M.p[0], .1, M.p[2]], vol: F.mode === "chase" ? 1.5 : 1, rate: .8})
        }
        for (const d of w.allDoors) if (Math.hypot(d.mid[0] - M.p[0], d.mid[2] - M.p[2]) < 1 && !d.to) d.open(true)
      } else if (F.mode === "walk") {
        F.spot++
        F.idle = 1.6
      } else if (F.mode === "seek") {
        set("walk")
        F.idle = 3
      }
    }
    if (w.hid) {
      if (F.spied !== w.hid) {
        F.spied = w.hid
        const n = w.hid.item.uses
        if (n === 2) w.say("man", "هالدولاب صار بيتك", "That cupboard is your home now")
        if (n > 2) {
          w.say("man", "أعرف وين تنخش", "I know where you hide")
          set("seek", [w.hid.x, w.hid.z])
          F.sure = true
          F.idle = 1.5
        }
      }
      F.nerve = far < 2.6 && !w.quiet ? (F.nerve || 0) + dt : Math.max(0, (F.nerve || 0) - dt * 2)
      if (F.nerve > 3.2 || F.sure && far < 1.5 || far < 3.4 && now - (w.gasped ?? -9) < .5) F.caught = true
    } else F.sure = false
    if (w.hid && F.mode === "chase" && now - w.hid.at < 1 && now - F.seenAt < .8 && far < 7) F.caught = true
    if (far < .95 && !w.hid) F.caught = true
  },
  *hunted(w, k, make) {
    const {pl, flags: F, man: M, S} = w
    for (;;) {
      const had = new Set(w.items)
      w.nook([14.35, 1.1, 5.45], [14.33, 5.45, -Math.PI / 2])
      w.nook([18.64, 1.1, 6.6], [18.68, 6.6, Math.PI / 2])
      const g = make(w)
      for (;;) {
        const r = g.next()
        if (r.done) {
          w.items = w.items.filter(i => had.has(i))
          return
        }
        const v = r.value, until = F.clock + v
        yield typeof v === "number" ? () => F.caught || F.clock >= until : dt => F.caught || v(dt)
        if (F.caught) break
      }
      F.hunt = F.caught = false
      F.lost = 1
      w.out()
      w.drop()
      w.hold = true
      const f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)]
      pl.pitch = .1
      M.act = "lunge"
      M.cut = true
      M.put(pl.x + f[0] * .78, pl.z + f[1] * .78, Math.atan2(-f[0], -f[1]))
      pl.torch = false
      F.grab = true
      w.eye.on = .22
      S.play("roar", {vol: 1.6})
      S.play("grab", {vol: 1.4})
      w.shake = 1.6
      w.fear = .55
      yield 1.1
      w.dark = 1
      w.shake = 0
      w.eye.on = 1
      F.grab = false
      M.act = "auto"
      S.play("floor", {vol: 1})
      tune("station")
      yield 1.6
      yield w.say("man", "قلت لك الكراج لا تقربه", "I told you to stay away from the garage")
      w.items = w.items.filter(i => had.has(i))
      STATION.enter(w, k, true)
    }
  },
  story: [
    function* (w) {
      const {pl, flags: F, S, man: M} = w, name = () => w.roomAt(pl.x, pl.z)?.id
      tune("station")
      w.dark = 1
      w.hold = true
      yield 1
      yield w.say("", "طريق الشمال، الساعة 3:20 الفجر", "The northern road, 3:20 in the morning")
      yield w.say("", "العاصفة سكرت الطريق، والبنزين خلص", "The storm has closed the road, and the tank is empty")
      w.title(["المحطة", "The Station"], ["الفصل الأول، العاصفة", "Chapter one, the storm"])
      yield w.fade(0, 3)
      w.hold = false
      w.hint("WASD والماوس، وF للكشاف، وC للانحناء", "WASD and mouse, F for the light, C to crouch")
      yield 2
      yield w.say("majid", "محطة مفتوحة. الحمد لله", "A station, and it is open. Thank God")
      w.goal("ادخل المحل وشوف أحد", "Go into the shop and find someone")
      let slept = false
      const bed = w.item([16.6, 1.02, 23.5], ["نم في السيارة لين الصبح", "Sleep in the car until morning"], () => slept = true, {r: .25})
      w.kettle.set(.5)
      yield () => slept || name() === "shop"
      if (slept) {
        w.hold = true
        S.play("slam", {vol: .5})
        yield w.say("majid", "بنام ساعة، والصبح أعبي وأمشي", "One hour of sleep. In the morning I fuel up and go")
        yield w.fade(1, 2.5)
        S.play("boot1", {p: w.behind(2, .1), vol: 1})
        S.play("boot2", {p: w.behind(1.4, .1), vol: 1.2, at: .9})
        yield 2.4
        S.play("knock", {vol: 1.4})
        yield 1.8
        yield w.say("man", "نايم؟ زين. النايم ما يتعب", "Asleep? Good. The sleeping ones are no trouble")
        S.play("grind", {vol: .8, rate: .6}).stop(2)
        yield 2.6
        yield w.say("", "صحيت والدنيا ظلام، وفوق السيارة غطا", "You wake in the dark, and there is a cover over the car")
        S.play("pound", {vol: 1.5})
        w.award(4)
        yield 2
        return w.end({title: w.L("السيارة الثالثة", "The third car"), text: w.L("لقيت نهاية مخفية. ابدأ من جديد وادخل المحل", "You found a hidden ending. Start again and go into the shop"), win: false})
      }
      bed.on = false
      yield 1
      yield w.say("majid", "السلام عليكم؟ فيه أحد؟", "Hello? Is anyone here?")
      yield 2.5
      yield w.say("majid", "الإبريق يغلي، يعني صاحبه قريب", "The kettle is boiling, so he cannot be far")
      F.in = 1
      w.goal("شوف الورقة اللي على الجدار", "Look at the poster on the wall")
      yield () => F.n1 && !w.reading
      yield w.say("majid", "سنة وأنا أعلق هالورقة يا ناصر", "A year of hanging up this poster, Nasir")
      const b = [pl.x - Math.sin(pl.yaw) * 2.1, pl.z + Math.cos(pl.yaw) * 2.1]
      M.put(b[0], clamp(b[1], 10, 11.9), 0)
      M.look(pl.x, pl.z)
      M.on = true
      S.play("boot2", {p: [b[0], 0, b[1]], vol: 1.2})
      yield .6
      S.play("ear", {p: [b[0], 1.7, b[1]], vol: 1.6})
      let q = 0
      yield (dt = .016) => M.seen || (q += dt) > 7
      w.hold = true
      if (!M.seen) yield (dt = .016) => {
        const d = Math.atan2(Math.sin(Math.atan2(M.p[0] - pl.x, pl.z - M.p[2]) - pl.yaw), Math.cos(Math.atan2(M.p[0] - pl.x, pl.z - M.p[2]) - pl.yaw))
        pl.yaw += d * Math.min(1, dt * 12)
        return Math.abs(d) < .1
      }
      S.sting(1.1)
      S.play("boom", {vol: .8})
      w.hold = true
      w.fear = .6
      yield 1
      w.fear = 0
      yield w.say("man", "وعليكم السلام. خوفتك؟", "And peace to you. Did I scare you?")
      yield w.say("majid", "لا، بس السيارة وقفت وأبي بنزين", "No, my car died and I need fuel")
      yield w.say("man", "البنزين خلص. الصهريج ما يجي إلا الصبح", "There is none. The tanker only comes in the morning")
      yield w.ask(["وش تقول له؟", "What do you say?"], [["تعرف اللي بالصورة؟", "Do you know the man in the photo?"], ["مشكور، بنتظر الصبح", "Thanks, I will wait for morning"]])
      if (w.lastPick === 0) {
        yield w.say("man", "يمرون علي ناس كثير، وما أحفظ الوجيه", "Many people pass through. I do not keep faces")
        yield 1
        yield w.say("man", "بس هذا كان مؤدب", "That one was polite, though")
      } else yield w.say("man", "البيت بيتك", "My home is yours")
      yield w.say("man", "بجيب لك شاي. والكراج لا تقربه، فيه كلب ما يعرفك", "I will bring you tea. And stay away from the garage, there is a dog that does not know you")
      w.hold = false
      F.way = w.nav([M.p[0], M.p[2]], [20, 8.6])
      const end = F.clock + 14
      yield () => {
        const t = F.way[0]
        if (!t || F.clock > end) return true
        const a = t[0] - M.p[0], b = t[1] - M.p[2], l = Math.hypot(a, b) || 1
        M.put(M.p[0] + a / l * .022, M.p[2] + b / l * .022, Math.atan2(a, b))
        if (l < .1) F.way.shift()
        F.step = (F.step || 0) + .022
        if (F.step > .75) {
          F.step = 0
          S.play("boot" + (1 + Math.floor(Math.random() * 4)), {p: [M.p[0], 0, M.p[2]], vol: 1})
        }
        if (M.p[0] > 16.9) w.doors.room.open(true)
        return false
      }
      M.on = false
      w.doors.room.open(false)
      w.doors.room.locked = true
    },
    function* (w) {
      const {pl, flags: F, S, doors: D} = w
      w.title(["المحطة", "The Station"], ["الفصل الثاني، الشاي", "Chapter two, the tea"])
      D.room.locked = true
      yield 1
      yield w.say("majid", "ما أذكر سمعت كلب", "I do not remember hearing a dog")
      w.goal("جوالك بدون شبكة، جرب تلفون المحل", "No signal. Try the shop phone")
      w.also(function* () {
        const M = w.man
        yield 5
        M.act = "stand"
        M.put(15.5, 13.75, Math.PI)
        M.on = true
        S.play("knock", {p: [15.5, 1.5, 13], vol: 1.5})
        yield () => M.seen && M.far < 6 || F.at > 1 || w.power < 1
        S.play("stab", {vol: .9})
        yield .9
        w.blink(.8)
        yield .4
        M.on = false
        M.act = "auto"
      })
      let ok = 0
      const ph = w.item([16.2, 1.1, 9.05], ["ارفع السماعة", "Pick up"], () => {
        ph.on = false
        ok = 1
        S.play("plug", {p: ph.p, vol: .5})
      }, {r: .16})
      yield () => ok
      yield 1
      yield w.say("majid", "السلك مقصوص قص", "The cord has been cut")
      w.goal("المكتب فيه لاسلكي، مفتاحه عند الصندوق", "There is a radio in the office. The key is by the till")
      const k = w.item([16.25, 1.12, 9.9], ["خذ مفتاح المكتب", "Take the office key"], () => {
        k.on = false
        ok = 2
        D.office.locked = false
        S.play("keys", {p: k.p})
      }, {r: .2})
      yield () => ok === 2
      w.goal("المكتب ورا المستودع", "The office is behind the stockroom")
      yield () => w.roomAt(pl.x, pl.z)?.id === "office"
      yield w.say("majid", "اللاسلكي شغال، بس أول وش هذي الدفاتر؟", "The radio works. But what are these books?")
      w.goal("فتش المكتب", "Search the desk")
      yield () => F.n3 && !w.reading
      yield w.say("majid", "ناصر. هذي بطاقة ناصر", "Nasir. This is Nasir's card")
      w.goal("اقرأ دفتر الحساب", "Read the ledger")
      yield () => F.n4 && !w.reading
      yield 1.4
      w.power = 0
      w.gen.set(0)
      S.play("slam", {p: [8.4, 1, 4.6], vol: 1.4, rate: .6})
      w.fear = .5
      yield 2.6
      S.play("dooropen", {p: [18, 1, 8.5], vol: 1})
      yield 1
      yield w.say("man", "ماجد؟ الشاي برد", "Majid? Your tea is getting cold")
      yield .4
      S.play("w_come", {p: [18, 1.5, 9], vol: 2.2})
      yield 1.2
      yield w.say("majid", "ما قلت له اسمي", "I never told him my name")
    },
    w => STATION.hunted(w, 2, function* (w) {
      const {pl, flags: F, S, doors: D} = w
      w.title(["المحطة", "The Station"], ["الفصل الثالث، الكراج", "Chapter three, the garage"])
      D.room.locked = false
      w.head.on = 0
      STATION.wake(w, 14.5, 11.4, 0, 5)
      w.hint("انحنِ بـC عشان ما يسمعك، والدواليب تنخش فيها", "Crouch with C to stay quiet. You can hide in cupboards")
      w.goal("اطلع من باب المستودع، ومفتاح الكراج بغرفته", "Leave by the stockroom side door. The garage key is in his room")
      const k = w.item([21.88, 1.56, 9.55], ["خذ مفتاح الكراج", "Take the garage key"], () => {
        k.on = false
        F.key = 1
        D.garage.locked = false
        S.play("keys", {p: k.p, vol: .6})
      }, {r: .25})
      yield () => F.key
      w.goal("روح للكراج", "Get to the garage")
      yield () => w.roomAt(pl.x, pl.z)?.id === "garage"
      yield w.say("majid", "مافيه كلب", "There is no dog")
      const t = w.item([27.6, .9, 10], ["ارفع الغطا", "Pull off the cover"], () => {
        t.on = w.tarp.on = false
        F.car = 1
        w.lamps.forEach(l => l.dirty = true)
        S.play("cloth", {p: t.p, vol: 1.4})
      }, {r: .7, reach: 2.4})
      w.goal("شوف وش تحت الغطا", "See what is under the cover")
      yield () => F.car
      S.sting(.8)
      S.play("pound", {p: [27.6, .7, 9], vol: 1.5, at: .5})
      yield 2.4
      yield w.say("majid", "سيارة ناصر", "Nasir's car")
      w.award(0)
      const c = w.item([31.4, 1.05, 10.6], ["خذ جالون البنزين", "Take the fuel can"], () => {
        c.on = w.can.on = false
        F.fuel = 1
        S.play("metal", {p: c.p, vol: .5})
      }, {r: .25})
      w.goal("فيه جالون بنزين على الطاولة", "There is a fuel can on the bench")
      yield () => F.fuel
      yield w.say("majid", "كان يقول البنزين خلص", "He said there was no fuel")
    }),
    w => STATION.hunted(w, 3, function* (w) {
      const {pl, flags: F, S, man: M} = w
      w.title(["المحطة", "The Station"], ["الفصل الأخير، الطريق", "Final chapter, the road"])
      STATION.wake(w, 13.2, 10.5, 0, 12)
      w.goal("عبّ سيارتك واهرب، أو شغل المولد وبلّغ من لاسلكي المكتب", "Fuel your car and run, or start the generator and call it in from the office radio")
      const fill = w.item([15.5, .95, 23.2], () => F.poured ? ["اركب السيارة", "Get in the car"] : ["عبّ البنزين", "Pour the fuel"], () => {
        if (F.poured) return F.run = 1
        if (F.pour) return
        F.pour = F.clock
        S.play("motor", {p: fill.p, vol: .25, rate: 1.6}).stop(6)
        w.noise = {at: F.clock + .1, r: 9}
      }, {r: .5, reach: 2.1})
      const gen = w.item([8.4, .8, 4.6], ["شغل المولد", "Start the generator"], () => {
        gen.on = false
        F.warm = F.clock
        S.play("click", {p: gen.p, vol: .6})
        w.goal("المولد يشتغل بعد شوي وصوته بيجيبه، انخش أو سبقه للمكتب", "It will roar in a moment and bring him here. Hide, or beat him to the office")
      }, {r: .4, reach: 2.1})
      const radio = w.item([17, .9, 2.5], () => w.power ? ["كلم العمليات", "Call dispatch"] : ["اللاسلكي يبي كهرباء", "The radio needs power"], () => {
        if (!w.power) return S.play("plug", {p: radio.p, vol: .4})
        radio.on = false
        F.radio = 1
      }, {r: .25})
      let said = false
      yield () => {
        if (F.pour && !F.poured && F.clock - F.pour > 6) {
          if (Math.hypot(pl.x - 15.5, pl.z - 23.2) < 3) F.poured = 1
          else F.pour = 0
        }
        if (F.warm && !w.power && F.clock - F.warm > 9) {
          w.power = 1
          w.gen.set(.7)
          S.play("slam", {p: gen.p, vol: .8, rate: .7})
          w.noise = {at: F.clock + .1, r: 60, x: 8.9, z: 6}
        }
        if (F.poured && !said) {
          said = true
          w.goal("اركب السيارة", "Get in the car")
        }
        return F.run || F.radio
      }
      if (F.run) {
        F.hunt = false
        w.eye.on = 0
        S.play("slam", {vol: .6})
        S.play("motor", {vol: .8, rate: .8, loop: true}).stop(9)
        w.head.on = 1
        yield w.fade(1, 2)
        w.hold = true
        M.on = false
        yield 1
        yield w.say("majid", "طلعت وما التفت وراي", "I drove and I did not look back")
        yield w.say("", "الصبح رجعت الشرطة معه للمحطة. المحل فاضي، والكراج فاضي، والرمل ساوى كل شي", "In the morning the police came back with him. The shop was empty, the garage was empty, and the sand had covered everything")
        yield w.say("", "وعلى الطاولة كاس شاي، للحين دافي", "On the counter stood a glass of tea, still warm")
        if (!F.lost) w.award(2)
        w.save(3)
        tune("station")
        return w.end({title: w.L("هربت", "You got away"), text: w.L("بس هو بعد. فيه نهاية ثانية من اللاسلكي", "So did he. The radio leads to another ending"), win: true})
      }
      S.play("click", {vol: .8})
      yield w.say("majid", "ألو؟ أنا في محطة الشمال. صاحبها يقتل المسافرين", "Hello? I am at the North Station. The owner is killing travellers")
      yield w.say("cop", "سمعناك. عندك دليل؟", "We hear you. Do you have proof?")
      yield w.say("majid", "بطاقاتهم قدامي، وسيارة أخوي في الكراج", "Their cards are in front of me, and my brother's car is in the garage")
      yield w.say("cop", "الدورية قريبة. انخش ولا تطلع له", "A patrol is close. Hide, and do not face him")
      w.goal("انخش لين توصل الدورية", "Stay hidden until the patrol arrives")
      w.noise = {at: F.clock + .1, r: 60, x: 12.5, z: 10}
      yield 32
      w.cops.forEach(l => l.on = 1)
      yield w.say("cop", "اطلع ويدينك فوق", "Come out with your hands up")
      F.hunt = false
      w.eye.on = 0
      tune("")
      w.fear = 0
      M.put(15.4, 17, 0)
      w.slow = 1
      if (w.hid) w.out()
      w.goal("اطلع لهم", "Go out to them")
      yield () => w.roomAt(pl.x, pl.z)?.id === "yard"
      yield w.say("man", "كنت بسوي لك شاي بس", "I was only going to make you tea")
      yield 2
      yield w.fade(1, 3)
      w.hold = true
      yield w.say("", "لقوا 23 سيارة تحت الرمل، ورجع كل اسم لأهله", "They found 23 cars under the sand, and every name went home to its family")
      yield w.say("majid", "ناصر وصل يمه. تأخر سنة، بس وصل", "Nasir made it home, mother. A year late, but he made it")
      if (!F.lost) w.award(2)
      w.award(3)
      w.save(0)
      w.end({title: w.L("وصل ناصر", "Nasir came home"), text: w.L("بلّغت عنه، وانتهت المحطة", "You called it in, and the station is finished"), win: true})
    })
  ]
}
GAMES.station = api => walker(api, STATION)
MENU.station = pickUp("station", () => STATION.story, ["البس سماعات وطفّ النور. رعب وتخفّي بقصة كاملة", "Wear headphones and turn off the light. A full horror and stealth story"])
