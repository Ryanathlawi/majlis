const smax = (a, b, k) => -smin(-a, -b, k)
const CAB = (x, y, z, e = 0) => smax(smax(Math.abs(x) - .75 - e + (y - .95) * .42, y - 1.42 - e, .1), smax(z - 1 - e + (y - .95) * 1.25, -1.5 - e + (y - .95) * .9 - z, .1), .1) * .8
const KIT = {
  car(m, tint, plate, o = {}) {
    const glass = {mat: "plastic", tint: [.012, .014, .016]}, body = {mat: o.old ? "paint" : "plastic", tint}, dark = {mat: "plastic", tint: [.03, .03, .03]}
    m.blob((x, y, z) => {
      const a = Math.abs(x), q = Math.abs(z), top = z > 1 ? 1 - (z - 1) * .14 : 1
      let d = smax(smax(a - .85 + .07 * (q / 2.2) ** 4, smax(y - top, .28 - y, .08), .12), q - 2.18 + .5 * (y - .62) ** 2, .14)
      d = smin(d, smax(CAB(x, y, z), .6 - y, .05), .07)
      return smax(d, -Math.max(Math.hypot(y - .32, q - 1.33) - .385, .5 - a), .03)
    }, [-1, .16, -2.35], [1, 1.56, 2.35], o.step || .046, (p, n) => {
      const a = Math.abs(p[0]), side = Math.abs(n[0]) > .5
      if (p[1] > 1.03 && p[1] < 1.35 && n[1] < .85 && (side ? Math.abs(p[2] + .22) > .05 && p[2] < .62 - (p[1] - 1.03) && p[2] > -1.15 + (p[1] - 1.03) * .7 : a < .6 - (p[1] - 1) * .3)) return glass
      return p[1] < .3 ? dark : body
    })
    for (const s of [-1, 1]) for (const z of [-1.33, 1.33]) m.at(s * .72, .32, z, 0, () => {
      m.lathe([[0, -.1], [.25, -.1], [.315, -.07], [.32, 0], [.315, .07], [.25, .1], [.2, .1]], {mat: "plastic", tint: [.04, .04, .042]}, 24)
      for (const k of [-1, 1]) m.at(0, k * .085, 0, 0, () => m.lathe([[.2, k * .01], [.17, k * .02], [.06, k * .005], [0, k * .02]], {mat: "steel"}, 18))
    }, 0, Math.PI / 2)
    for (const s of [-1, 1]) {
      m.box(s * .6, .7, 2.12, .34, .13, .12, {mat: "plastic", tint: [1, .9, .72], glow: o.lights ? 9 : .0, lamp: o.lights, bev: .03})
      m.box(s * .6, .74, -2.13, .34, .12, .1, {mat: "plastic", tint: [.5, .02, .02], glow: o.lights ? 1.4 : 0, lamp: o.lights, bev: .02})
      m.box(s * .9, 1, .62, .17, .12, .08, {...body, bev: .03})
      for (const z of [-.75, .25]) m.box(s * .855, .88, z, .03, .025, .16, {mat: "steel", bev: .008})
    }
    const seal = {mat: "plastic", tint: [.02, .02, .022]}, out = (f, q) => {
      while (q < 2.4 && CAB(...f(q)) < 0) q += .004
      return f(q + .004)
    }
    for (const s of [-1, 1]) {
      const at = (y, z) => out(q => [s * q, y, z], .4), end = (y, k) => out(q => [s * (.6 - (y - 1) * .3), y, k * q], .5)
      for (const [a, b] of [[[1.03, .62], [1.35, .3]], [[1.03, -1.15], [1.35, -.93]], [[1.03, -1.15], [1.03, .62]], [[1.35, -.93], [1.35, .3]]]) for (let i = 0; i < 4; i++) {
        const p = k => at(a[0] + (b[0] - a[0]) * k / 4, a[1] + (b[1] - a[1]) * k / 4)
        m.rod(p(i), p(i + 1), .016, seal)
      }
      for (const k of [-1, 1]) for (let i = 0; i < 4; i++) m.rod(end(1.03 + i * .08, k), end(1.11 + i * .08, k), .018, seal)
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
  real: true,
  humans: ["gharib", "salem"],
  cast: {badr: ["بدر", "Badr"], gharib: ["العامل", "The attendant"], salem: ["سالم", "Salem"], owner: ["صاحب المحطة", "The owner"], cop: ["الدورية", "Patrol"]},
  creep: [
    w => w.S.play("click", {p: [16, 2.6, 10], vol: .5, rate: .6}),
    w => w.S.play("metal", {p: [30, .6, 8], vol: .5, rate: .7}),
    w => w.S.play("floor", {p: [20, 2.8, 8], vol: .6}),
    w => w.S.play("creak2", {p: [13.5, 1, 4], vol: .4, rate: .8})
  ],
  cams: [
    [["الساحة", "Forecourt"], [8.6, 3.9, 15.2], [.62, -.36, .7], 1.05],
    [["ورا المحطة", "Back lot"], [25.4, 3, 3.6], [-.8, -.3, -.5], 1.1],
    [["المخزن", "Storeroom"], [31.6, 2.6, 3.6], [-.72, -.55, -.62], 1.15],
    [["الممر", "Hallway"], [25.7, 2.6, 5.2], [-1, -.2, -.02], .9]
  ],
  plates(c, litres) {
    ;["ب د ر ٢٢١٠", "ر ح ل ٤٠٧١", "س ف ر ١٩٦٦", "د ر ب ٣٣٠٨", "ع و د ٥٥٢٠"].forEach((t, i) => label(c, t, 0, i * 80, 256, 80, "#e9e6da", "#151515", 38))
    label(c, litres.toFixed(2), 256, 0, 256, 160, "#0d1411", litres ? "#b9e08a" : "#52604a", 62)
    c.fillStyle = "#e9e2cf"
    c.fillRect(256, 160, 256, 352)
    c.fillStyle = "#6f8f97"
    c.fillRect(312, 182, 144, 168)
    c.fillStyle = "#8c8578"
    c.beginPath()
    c.ellipse(384, 366, 66, 62, 0, Math.PI, TAU)
    c.fill()
    c.fillStyle = "#a9794f"
    c.beginPath()
    c.ellipse(384, 262, 32, 42, 0, 0, TAU)
    c.fill()
    c.fillStyle = "#e6e2d8"
    c.beginPath()
    c.ellipse(384, 290, 30, 32, 0, 0, Math.PI)
    c.ellipse(384, 236, 33, 22, 0, Math.PI, TAU)
    c.fill()
    c.fillStyle = "#2a2018"
    c.fillRect(370, 258, 7, 4)
    c.fillRect(391, 258, 7, 4)
    c.fillStyle = "#e9e2cf"
    c.fillRect(256, 350, 256, 162)
    c.textAlign = "center"
    c.fillStyle = "#1d1a16"
    c.font = "700 44px Plex,sans-serif"
    c.fillText("سالم", 384, 392)
    c.font = "600 25px Plex,sans-serif"
    c.fillText("عامل الليل", 384, 438)
    c.fillText("٢٢ سنة معنا", 384, 474)
  },
  build(w) {
    const m = w.mesh, {pl, S, flags: F} = w
    const inn = {mat: "wall", tint: [.78, .76, .68], dado: 1.1, low: [.30, .42, .44], skirt: [.14, .13, .12]}, out = {mat: "wall", tint: [.66, .6, .5], dado: .5, low: [.36, .16, .11]}, raw = {mat: "concrete", tint: [.62, .58, .52]}
    const tile = {mat: "tile", tint: [.66, .64, .58], wet: .2}, slab = {mat: "concrete", tint: [.5, .48, .44]}, sand = {mat: "sand", tint: [.62, .54, .42]}
    const R = (id, x, z, ww, d, o = {}) => ({id, x, z, w: ww, d, h: 3, wall: inn, floor: tile, ceil: {mat: "ceil", tint: [.76, .75, .7]}, ...o})
    w.sheet(0, c => {
      label(c, "محطة الكيلو ٩٠", 0, 0, 512, 128, "#163c46", "#efe6cf", 66)
      label(c, "بقالة  قهوة  زيوت", 0, 128, 512, 96, "#e4dcc6", "#173840", 46)
      label(c, "ورشة ومغسلة", 0, 224, 512, 96, "#7c2417", "#f0e4c8", 50)
      label(c, "للعاملين\nفقط", 0, 320, 192, 192, "#8f1f14", "#f1e4c4", 46)
      label(c, "مفتوح\n٢٤ ساعة", 192, 320, 160, 192, "#0f5132", "#f2efe0", 36)
      label(c, "الرياض\n٢١٠ كم", 352, 320, 160, 192, "#0d5a38", "#eef0e6", 36)
      worn(c, 60, 3)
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
    w.sheet(2, c => STATION.plates(c, 0))
    w.sheet(3, c => c.fillRect(0, 0, 512, 512))
    w.lay({
      rooms: [
        {id: "yard", x: 0, z: 14, w: 36, d: 20, h: 0, sky: true, yard: true, surf: "sand", floor: sand, wall: out},
        R("alley", 0, 4, 6, 10, {sky: true, h: 2.6, wall: out, floor: sand, surf: "sand"}),
        R("back", 0, -6, 28, 10, {sky: true, h: 2.6, wall: out, floor: sand, surf: "sand"}),
        R("shop", 10, 6, 8, 8), R("office", 18, 10, 4, 4), R("hall", 6, 4, 20, 2), R("room", 18, 6, 4, 4, {floor: {mat: "rug", tint: [.34, .3, .36]}}),
        R("cold", 6, 6, 4, 5, {h: 2.5, wall: {mat: "steel", tint: [.62, .65, .66]}, floor: {mat: "concrete", tint: [.5, .52, .53], wet: .5}, ceil: {mat: "steel", tint: [.5, .52, .53]}}),
        R("wc", 6, 11, 4, 3, {h: 2.6, wall: {mat: "tile", tint: [.6, .66, .64]}, surf: "bare"}),
        R("side", 22, 6, 4, 8, {wall: raw, floor: slab}),
        R("garage", 26, 4, 8, 10, {h: 3.6, wall: raw, floor: {...slab, wet: .35}, ceil: {mat: "rust"}}),
        R("store", 28, 0, 4, 4, {h: 2.8, wall: raw, floor: slab, ceil: {mat: "concrete", tint: [.5, .47, .43]}})
      ],
      doors: [
        {x: 13, z: 14, s: "n", id: "shop", glass: true, mat: "steel", tint: [.6, .6, .6], frame: [.3, .3, .3]},
        {x: 14, z: 6, s: "n", id: "hall", mat: "wood", tint: [.46, .36, .28], flip: 1},
        {x: 18, z: 12, s: "w", id: "office", mat: "wood", tint: [.4, .3, .22]},
        {x: 10, z: 8, s: "w", id: "coldA", mat: "steel", tint: [.6, .62, .62], locked: true},
        {x: 6, z: 9, s: "w", id: "coldB", mat: "steel", tint: [.6, .62, .62], locked: true},
        {x: 6, z: 12, s: "w", id: "wc", tint: [.34, .44, .44], flip: 1},
        {x: 10, z: 4, s: "n", id: "back", tint: [.3, .36, .36], creak: "creak2"},
        {x: 19, z: 6, s: "n", id: "room", mat: "wood", tint: [.46, .36, .28], creak: "creak"},
        {x: 23, z: 6, s: "n", id: "side", tint: [.4, .4, .38], flip: 1},
        {x: 26, z: 4, s: "w", id: "garage", tint: [.36, .2, .14], creak: "creak2"},
        {x: 27, z: 14, s: "n", id: "gfront", tint: [.36, .2, .14]},
        {x: 29, z: 4, s: "n", id: "store", tint: [.3, .3, .3], locked: true, shut: true}
      ],
      open: [0, 1, 2, 3, 4, 5].flatMap(x => [{x, z: 4, s: "n"}, {x, z: 14, s: "n"}]),
      wins: [10, 11, 15, 16].map(x => ({x, z: 14, s: "n", lo: .75, hi: 2.35})).concat([{x: 20, z: 14, s: "n", bars: true, lo: 1.2}])
    })
    for (const [x, z, a, b] of [[18, 34.2, 36, .5], [-.2, 24, .5, 20], [36.2, 24, .5, 20], [35, 13.9, 2.2, .3]]) w.solid(x, z, a, b, a < 3)
    m.box(35, 0, 13.9, 2, 2.6, .18, {mat: "wall", tint: out.tint})
    m.quad([-60, -.05, 90], [96, -.05, 90], [96, -.05, -60], [-60, -.05, -60], sand, [0, 1, 0])
    const r = seeded(90)
    for (let i = 0; i < 190; i++) {
      const a = r() * TAU, e = .12 + r() * 1.2, q = [18 + Math.cos(a) * Math.cos(e) * 74, Math.sin(e) * 74, 14 + Math.sin(a) * Math.cos(e) * 74], s = .05 + r() ** 4 * .2
      m.box(...q, s, s, s, {mat: "plastic", tint: r() > .7 ? [1, .8, .6] : [.75, .85, 1], glow: 1.5 + r() * 4})
    }
    for (let i = 0; i < 9; i++) m.box(-50 + i * 17, 5.2, 58 + i % 2 * 3, .35, .18, .35, {mat: "plastic", tint: [1, .62, .26], glow: 10})

    const tube = (x, y, z, o = {}) => {
      const l = w.lamp({p: [x, y - .16, z], c: [5, 5, 4.4], r: 9, cone: .05, ...o}), s = o.side
      m.box(x, y - .07, z, s ? 1.3 : .2, .06, s ? .2 : 1.3, {mat: "paint", tint: [.62, .62, .6]})
      m.box(x, y - .1, z, s ? 1.2 : .07, .04, s ? .07 : 1.2, {mat: "plastic", glow: 7, tint: V3.norm(l.c), lamp: l.i + 1})
      return l
    }
    w.canopy = [13.6, 18.6].map(x => w.lamp({p: [x, 4.45, 22.4], c: [25, 23.5, 20], r: 14, cone: .2}))
    w.shops = [12.4, 16].map(x => tube(x, 3, 10))
    w.halls = [10, 20.5].map(x => tube(x, 3, 5, {side: true, c: [3.6, 3.7, 3.2], r: 8}))
    w.lOff = w.lamp({p: [21.1, 1.16, 12.9], d: [-.25, -1, -.1], c: [3.4, 2.2, 1], r: 5, cone: .25})
    w.lRoom = HOUSE.bulb(w, 20, 2.4, 8)
    w.lCold = tube(8, 2.5, 8.5, {c: [2.6, 3.6, 4.4], r: 7})
    w.lGar = tube(30, 3.6, 9, {c: [4.6, 4.4, 3.6], r: 10, flick: .12})
    w.lStore = HOUSE.bulb(w, 30, 2.3, 1.8, {free: true, c: [2.2, 1.3, .6]})
    w.lBack = w.lamp({p: [17, 2.9, 3.6], d: [0, -.75, -.65], c: [13, 8, 3.4], r: 13, cone: .1})
    m.box(17, 2.9, 3.8, .3, .16, .24, {mat: "plastic", tint: [1, .66, .3], glow: 8, lamp: w.lBack.i + 1})
    w.moon = w.lamp({p: [6, 26, 40], d: [.42, -1, -.72], c: [130, 165, 230], r: 58, cone: .55, free: true})
    w.head = w.lamp({p: [19.6, .75, 23.8], d: [1, -.06, .02], c: [30, 27, 20], r: 18, cone: .84, free: true})
    w.cop = w.lamp({p: [-50, 2, 31], d: [0, -.1, 1], c: [20, 2, 2], r: 22, cone: -.2, free: true, on: 0})
    for (const [i, x] of [13.6, 18.6].entries()) m.box(x, 4.56, 22.4, 1.2, .05, .34, {mat: "plastic", glow: 8, tint: [1, .96, .84], lamp: w.canopy[i].i + 1})

    m.quad([7, .002, 28.6], [26, .002, 28.6], [26, .002, 14], [7, .002, 14], {mat: "concrete", tint: [.62, .6, .55], wet: .1}, [0, 1, 0])
    m.quad([-60, .004, 34], [96, .004, 34], [96, .004, 29.4], [-60, .004, 29.4], {mat: "concrete", tint: [.17, .17, .175]}, [0, 1, 0])
    for (let x = -58; x < 96; x += 4) m.quad([x, .009, 31.8], [x + 2, .009, 31.8], [x + 2, .009, 31.66], [x, .009, 31.66], {mat: "paint", tint: [.75, .72, .62]}, [0, 1, 0])
    m.box(16, 4.6, 22.4, 12, .62, 7.4, {mat: "paint", tint: [.74, .73, .68], bev: .03})
    for (const s of [-1, 1]) m.box(16, 4.72, 22.4 + s * 3.7, 12, .32, .03, {mat: "paint", tint: [.06, .24, .28]})
    for (const x of [11.4, 20.6]) {
      m.box(x, 0, 21, .34, 4.6, .34, {mat: "paint", tint: [.7, .69, .64], bev: .03})
      w.solid(x, 21, .4, .4, true)
    }
    m.box(16, 0, 21, 7.2, .14, 1.05, {mat: "concrete", tint: [.86, .84, .76], bev: .03})
    w.solid(14.2, 21, .95, .6, true)
    w.solid(17.8, 21, .95, .6, true)
    KIT.pump(m, 14.2, 21)
    KIT.pump(m, 17.8, 21)
    w.ride = w.part(q => KIT.car(q, [.16, .19, .23], [0, 0, .5, .15625], {lights: w.head.i + 1, step: .026}))
    w.ride.m = M4.put(17.2, 0, 23.8, Math.PI / 2)
    w.dash = w.part(q => {
      const c = {mat: "cloth", tint: [.11, .1, .09], bev: .03}, d = {mat: "plastic", tint: [.045, .045, .048], bev: .04}
      q.box(.82, .2, .38, .42, .56, 1.6, d)
      q.box(.66, .76, 0, .2, .07, .42, {...d, bev: .03})
      q.box(.1, 1.3, .38, 1.1, .05, 1.6, c)
      q.box(.64, 1.25, .38, .08, .07, 1.6, d)
      q.box(.6, 1.17, .38, .03, .07, .2, d)
      for (const z of [-.42, 1.18]) {
        q.rod([.98, .72, z], [.6, 1.28, z], .035, d)
        q.box(.1, .2, z, 1.5, .56, .08, d)
        q.box(-.15, .7, z, .08, .62, .07, d)
      }
      q.at(.5, .7, 0, 0, () => {
        for (let i = 0; i < 24; i++) {
          const p = k => [-.06 * Math.sin(k * TAU / 24) + .03, .17 * Math.sin(k * TAU / 24), .18 * Math.cos(k * TAU / 24)]
          q.rod(p(i), p(i + 1), .014, d)
        }
        q.rod([.03, 0, -.17], [.03, 0, .17], .013, d)
        q.rod([.03, 0, 0], [.2, -.06, 0], .03, d)
      })
    }, {on: false})
    w.cabin = w.part(q => {
      const c = {mat: "cloth", tint: [.11, .1, .09], bev: .03}, d = {mat: "plastic", tint: [.05, .05, .052], bev: .02}
      q.box(17.2, 1.4, 23.8, 2.6, .05, 1.7, c)
      for (const z of [22.98, 24.62]) {
        q.box(17.2, .3, z, 2.8, .7, .09, d)
        q.box(17.2, 1.34, z, 2.6, .07, .07, d)
        for (const x of [16, 17.06, 18.4]) q.box(x, .98, z, .08, .42, .07, d)
        q.box(17.6, .9, z + (z < 23.8 ? .07 : -.07), .34, .05, .05, d)
      }
      for (const x of [16.15, 18.35]) q.box(x, .3, 23.8, .22, .95, 1.5, c)
      q.box(17.2, .2, 23.8, 2.4, .2, 1.6, c)
    }, {on: false})
    w.mine = w.solid(17.2, 23.8, 4.4, 1.8, true)
    for (const [i, x, ry, t] of [[1, 7.4, .08, [.55, .54, .5]], [2, 13.2, -.05, [.3, .07, .06]], [4, 21.4, .1, [.12, .2, .3]]]) {
      m.at(x, 0, -3.2, ry, () => KIT.car(m, t, [0, i * .15625, .5, (i + 1) * .15625], {old: i === 2}))
      w.solid(x, -3.2, 2, 4.5, true)
    }
    w.jeep = w.part(q => {
      KIT.car(q, [.66, .66, .64], [0, 3 * .15625, .5, 4 * .15625], {lights: w.cop.i + 1})
      for (const [x, t] of [[-.34, [1, .04, .03]], [.34, [.05, .14, 1]]]) q.box(x, 1.47, -.15, .56, .11, .24, {mat: "plastic", tint: t, glow: 12, lamp: w.cop.i + 1, bev: .02})
    }, {on: false})

    m.box(14, 3.05, 14.16, 8.3, .95, .16, {mat: "paint", tint: [.05, .16, .19], bev: .02})
    PROP.sign(m, 0, 13.6, 3.1, 14.27, 0, 4, .84, [0, 0, 1, .25], {glow: .14, lamp: w.canopy[0].i + 1})
    PROP.sign(m, 0, 16, .12, 14.11, 0, 1.7, .5, [0, .25, 1, .4375])
    PROP.sign(m, 0, 30.4, 2.85, 14.12, 0, 3.4, .62, [0, .4375, 1, .625])
    PROP.sign(m, 0, 12.4, 1.45, 14.1, 0, .42, .5, [.375, .625, .6875, 1])
    for (let i = 0; i < 26; i++) m.box(30.6, .02 + i * .1, 14.1, 4.4, .085, .05, {mat: "rust", tint: [1.2, 1.1, 1], bev: .02})
    m.cyl(4.6, 0, 27, .11, 7, {mat: "steel"})
    m.box(4.6, 4.7, 27, 2.8, 1.7, .3, {mat: "paint", tint: [.06, .2, .24], bev: .03})
    PROP.sign(m, 0, 4.6, 5.15, 27.17, 0, 2.6, .72, [0, 0, 1, .25], {glow: .14, lamp: w.canopy[0].i + 1})
    m.at(32, 0, 28.6, 0, () => {
      for (const x of [-.7, .7]) m.cyl(x, 0, 0, .04, 2.4, {mat: "steel"})
      PROP.sign(m, 0, 0, 1.4, -.05, Math.PI, 1.7, 1.3, [.6875, .625, 1, 1])
    })
    const tires = (x, z, n) => {
      for (let i = 0; i < n; i++) m.at(x + Math.sin(i * 9) * .04, .11 + i * .2, z + Math.cos(i * 7) * .04, i, () => m.lathe([[.2, -.09], [.3, -.1], [.33, -.05], [.33, .05], [.3, .1], [.2, .09], [.2, -.09]], {mat: "plastic", tint: [.045, .045, .045]}, 20))
      w.solid(x, z, .66, .66)
    }
    const drum = (x, z, t) => {
      m.at(x, 0, z, x, () => m.lathe([[0, 0], [.28, 0], [.28, .28], [.295, .3], [.28, .32], [.28, .58], [.295, .6], [.28, .62], [.28, .88], [.25, .88], [.25, .86], [0, .86]], {mat: "rust", tint: t}, 20))
      w.solid(x, z, .58, .58)
    }
    const shelf = (x, z, ry, n, seed) => {
      KIT.shelf(m, x, z, ry, n, seed)
      Math.abs(Math.sin(ry)) > .5 ? w.solid(x, z, .46, n, true) : w.solid(x, z, n, .46, true)
    }
    const box = (x, y, z, a, b, c) => m.box(x, y, z, a, b, c, {mat: "paper", tint: [.5, .37, .23], bev: .008})
    tires(25.2, 14.7, 4)
    tires(1, 6, 3)
    tires(33.2, 5, 5)
    drum(24.4, 14.6, [1.2, 1.4, 1.6])
    drum(1, 12.6, [1.4, 1.1, .8])
    drum(26.6, -.4, [1.5, 1, .8])
    drum(33.4, 12.8, [1.2, 1.3, 1.5])

    KIT.shelf(m, 12.6, 9.92, 0, 2.4, 4)
    KIT.shelf(m, 12.6, 9.48, Math.PI, 2.4, 6)
    w.solid(12.6, 9.7, 2.45, .9, true)
    shelf(10.32, 11.9, Math.PI / 2, 2.6, 9)
    shelf(11.6, 6.32, 0, 2.2, 21)
    m.box(16.5, 0, 10.3, .6, .98, 2.6, {mat: "wood", tint: [.62, .52, .42], bev: .012})
    m.box(16.47, .98, 10.3, .74, .04, 2.7, {mat: "wood", tint: [.9, .8, .64], bev: .01})
    w.solid(16.5, 10.3, .7, 2.65)
    m.at(16.45, 1.02, 10.3, -Math.PI / 2 - .2, () => {
      m.box(0, 0, 0, .38, .14, .34, {...IVORY, bev: .02})
      m.at(0, .14, .02, 0, () => m.box(0, 0, 0, .34, .03, .22, {mat: "plastic", tint: [.1, .1, .1]}), -.4)
      m.box(0, .16, -.12, .28, .13, .06, {...IVORY, bev: .015})
    })
    PROP.phone(m, 16.4, 1.02, 11.2, -Math.PI / 2)
    m.at(16, 0, 6.42, 0, () => {
      m.box(0, 0, 0, 2.2, 2.1, .66, {mat: "paint", tint: [.1, .11, .12], bev: .015})
      m.box(0, .2, .322, 2.06, 1.7, .02, {mat: "plastic", tint: [.62, .8, .86], glow: .55, lamp: w.shops[1].i + 1})
      for (let i = 0; i < 4; i++) {
        m.box(0, .24 + i * .42, .36, 2.04, .02, .06, STEEL)
        for (let j = 0; j < 17; j++) m.cyl(-.96 + j * .12, .26 + i * .42, .36, .038, .17 + (i + j) % 3 * .03, {mat: "plastic", tint: [[.5, .06, .04], [.07, .3, .13], [.6, .5, .12], [.1, .2, .42]][(j >> 1) + i & 3]}, 8)
      }
      for (const x of [-1.04, 0, 1.04]) m.box(x, .18, .41, .05, 1.76, .04, STEEL)
    })
    w.solid(16, 6.42, 2.2, .7, true)
    PROP.sign(m, 2, 17.9, 1.5, 8.2, -Math.PI / 2, .5, .68, [.5, .3125, 1, 1])
    PROP.sign(m, 0, 14.95, 1.5, 6.09, 0, .4, .4, [0, .625, .375, 1])

    PROP.desk(m, 21.3, 12, -Math.PI / 2, 1.9, .75)
    w.solid(21.4, 12, 1, 2)
    PROP.chair(m, 20.3, 11.4, Math.PI / 2 + .5, [.1, .1, .11])
    m.at(21.5, .765, 11.8, -Math.PI / 2, () => {
      m.box(0, 0, -.06, .26, .03, .22, DARKER)
      m.box(0, .03, -.06, .56, .46, .34, {...DARKER, bev: .03})
      w.tv = [0, .05]
    })
    w.screen = w.part(q => {
      q.quad([-.25, 0, 0], [.25, 0, 0], [.25, .38, 0], [-.25, .38, 0], {sheet: 3, fit: [0, 0, 1, 1], glow: 1.3, lamp: 0}, [0, 0, 1])
    })
    w.screen.m = M4.put(21.36 - .032, .84, 11.8, -Math.PI / 2)
    m.at(21.1, .765, 12.9, 0, () => {
      m.cyl(0, 0, 0, .07, .02, DARKER)
      m.rod([0, .02, 0], [.12, .42, 0], .008, STEEL)
      m.at(.0, .4, 0, 0, () => m.lathe([[.075, -.04], [.03, .05], [0, .06]], {mat: "paint", tint: [.1, .28, .22]}, 14))
    })
    PROP.phone(m, 21.2, .765, 11.15, -Math.PI / 2)
    PROP.cabinet(m, 18.6, 10.5, Math.PI / 2, .9, 2, .6, [.36, .4, .4])
    w.solid(18.55, 10.5, .65, .95, true)
    PROP.cabinet(m, 21.6, 13.6, Math.PI, .7, 1.2, .5, [.3, .34, .3], {rows: 4, cols: 1})
    PROP.papers(m, 21.1, .768, 12.35, 5, .22, 3)

    PROP.bed(m, 21.4, 8.2, 0, [.4, .42, .5], true)
    w.solid(21.4, 8.2, .95, 2)
    PROP.cabinet(m, 18.36, 8.6, Math.PI / 2, 1, 2, .6, [.36, .27, .19])
    w.solid(18.4, 8.6, .6, 1, true)
    HOUSE.table(m, 20.1, 9.6, 0, .9, .5, .6, [.5, .4, .3])
    w.solid(20.1, 9.6, .9, .5)
    PROP.crt(m, 19.9, .6, 9.65, Math.PI + .1)
    HOUSE.dallah(m, 20.42, .6, 9.5, .7, 1)
    for (let i = 0; i < 4; i++) m.rod([21.95, 1.6, 6.5 + i * .14], [21.88, 1.57, 6.5 + i * .14], .006, STEEL)

    for (const z of [6.5, 10.5]) m.at(8, 0, z, 0, () => {
      for (const y of [.35, .95, 1.55]) m.box(0, y, 0, 3, .03, .5, STEEL)
      for (const x of [-1.48, 1.48]) for (const q of [-.23, .23]) m.rod([x, 0, q], [x, 1.9, q], .016, STEEL)
      for (let i = 0; i < 13; i++) box(-1.3 + i % 5 * .62, [.38, .98, 1.58][i % 3], 0, .4, .22 + i % 4 * .04, .36)
    })
    w.solid(8, 6.4, 3.05, .7, true)
    w.solid(8, 10.6, 3.05, .7, true)

    PROP.sink(m, 9.6, 12.4, -Math.PI / 2)
    m.box(8.6, 0, 13.4, .05, 2, 1.1, {mat: "paint", tint: [.36, .44, .44]})
    w.solid(8.6, 13.4, .08, 1.1, true)
    m.box(7.5, 0, 13.6, .44, .4, .56, {mat: "plastic", tint: [.72, .72, .7], bev: .08})

    for (const [x, z, n] of [[23, 12.9, 3], [24.9, 12.4, 4], [25.2, 9, 2], [22.6, 9.6, 3]]) {
      for (let i = 0; i < n; i++) box(x + i % 2 * .07, i * .42, z, .62, .4, .55)
      w.solid(x, z, .7, .62, n > 3)
    }

    m.at(30.2, 0, 10.2, 0, () => KIT.car(m, [.4, .33, .16], [0, 2 * .15625, .5, 3 * .15625], {old: true}))
    w.solid(30.2, 10.2, 1.85, 4.5, true)
    m.box(33.5, 0, 9.4, .7, .85, 3.4, {mat: "wood", tint: [.5, .42, .36]})
    w.solid(33.5, 9.4, .7, 3.4)
    for (let i = 0; i < 7; i++) m.rod([33.9, 1.5, 8.2 + i * .34], [33.88, 1.2 - i % 3 * .08, 8.2 + i * .34], .014, STEEL)
    PROP.cabinet(m, 26.45, 12.6, Math.PI / 2, .9, 2, .6, [.24, .3, .36])
    w.solid(26.4, 12.6, .6, .95, true)
    shelf(31.2, 4.32, 0, 2.4, 31)

    for (let i = 0; i < 5; i++) box(31.4, i % 3 * .4, .5 + (i > 2) * .62, .6, .38, .54)
    w.solid(31.4, .8, .7, 1.2)
    m.box(28.7, .02, 1, 1, .05, 1.7, {mat: "cloth", tint: [.3, .28, .25], bev: .02})
    m.cyl(29.5, 0, .5, .035, .17, {mat: "plastic", tint: [.3, .5, .6]}, 10)

    m.at(6.12, 1.1, 5, Math.PI / 2, () => {
      m.box(0, 0, 0, .72, .86, .14, {mat: "paint", tint: [.4, .42, .42], bev: .012})
      m.box(0, .06, .075, .62, .72, .01, {mat: "paint", tint: [.14, .15, .16]})
    })
    w.levers = [["المضخات", -.2], ["الرئيسي", 0], ["الإنارة", .2]].map(([, u], i) => {
      const p = w.part(q => q.box(0, -.02, 0, .07, .16, .06, {mat: "plastic", tint: [[.7, .5, .08], [.6, .06, .04], [.75, .74, .7]][i], bev: .01}))
      p.up = v => p.m = M4.put(6.24, 1.48 + (v ? .07 : -.07), 5 - u, Math.PI / 2, v ? -.3 : .3)
      p.up(1)
      p.at = [6.28, 1.5, 5 - u]
      return p
    })
    m.pipe([[6.4, 2.72, 4.12], [25.8, 2.72, 4.12]], .018, STEEL)
    m.pipe([[17, 2.72, 4.12], [17, 1.5, 4.12]], .012, STEEL)
    m.box(17, 1.36, 4.12, .09, .14, .05, {...IVORY, bev: .008})
    m.cyl(16.2, .62, 4.2, .075, .5, {mat: "paint", tint: [.55, .04, .03]}, 14)
    m.cyl(16.2, 1.12, 4.2, .03, .07, DARKER, 10)
    PROP.sign(m, 0, 21.6, 1.45, 5.91, Math.PI, .42, .5, [.375, .625, .6875, 1])
    w.torch = w.part(q => {
      q.rod([0, .03, 0], [.2, .03, 0], .02, DARKER)
      q.rod([.19, .03, 0], [.25, .03, 0], .032, DARKER, 12)
    })
    w.torch.m = M4.put(16.9, .5, 9.6, 1)
    m.box(17.1, .46, 9.6, .5, .03, 1, {mat: "wood", tint: [.5, .42, .34]})
    const keys = q => {
      PROP.ring(q, .022, .002, STEEL, 12)
      q.box(0, -.075, 0, .004, .06, .016, {mat: "steel", tint: [.9, .7, .3]})
      q.box(.006, -.07, .012, .004, .05, .014, STEEL)
    }
    w.key = w.part(keys)
    w.key.m = M4.put(21.86, 1.56, 6.64, 0)
    w.hose = w.part(q => {
      q.pipe([[18.22, 1.04, 21.1], [18.5, .55, 21.7], [18.7, .5, 22.4], [18.76, .86, 22.82]], .017, {mat: "plastic", tint: [.03, .03, .03]})
      q.rod([18.76, .86, 22.82], [18.76, .88, 22.96], .022, STEEL)
      q.box(18.76, .8, 22.74, .05, .13, .16, {mat: "plastic", tint: [.06, .3, .12], bev: .012})
    }, {on: false})

    w.man = Object.assign(w.figure("gharib"), {ease: .5, shine: .7, mood: 0, shoe: "boot", on: false})
    w.it = w.man
    w.old = Object.assign(w.figure("salem"), {ease: .6, shine: .7, seatY: .14, mood: .3, shoe: "bare", on: false})
    w.surfAt = (x, z) => {
      const id = w.roomAt(x, z)?.id
      return id === "yard" && x > 7 && x < 26 && z < 28.6 || z > 29.4 || /garage|store|side|cold/.test(id) ? "boot" : id === "room" ? "rug" : null
    }
    const {note} = w
    note("n1", [16.35, 1.04, 9.4], ["جدول المناوبة", "Night shift rota"], ["عامل الليل سالم، لحاله من العشا إلى الفجر.\nعمره سبعين، ونظره على قده. لا تتعبونه.\nإذا احتاج شي يدق على صاحب المحطة.\nما عندنا عامل ثاني في الليل.", "The night attendant is Salem, alone from evening to dawn.\nHe is seventy and his sight is weak. Go easy on him.\nIf he needs anything he calls the owner.\nWe have no other night attendant."])
    note("n2", [21.05, .78, 12.5], ["تعميم الدوريات", "A patrol notice"], ["إلى محطات الطريق السريع.\nرجال طويل يلبس لبس العمال ويستقبل المسافرين في آخر الليل.\nمؤدب ويبتسم، ويطلب مفتاح السيارة.\nثلاث محطات في شهرين، وكل مرة يختفي العامل معهم.\nلا تواجهونه لحالكم.", "To all highway stations.\nA tall man dresses as the attendant and greets travellers late at night.\nHe is polite, he smiles, and he asks for the car key.\nThree stations in two months, and the attendant always disappears too.\nDo not face him alone."])
    note("n3", [19.75, .62, 9.45], ["دفتر سالم", "Salem's notebook"], ["دق الباب رجال طويل وقال عطشان.\nقال سيارته واقفة على الطريق وفيها أخوه.\nطلعت أشوف، ما لقيت إلا سيارة بيضا وفوقها لمبات مطفية.\nقلت له وين أخوك؟ قال أخوي دايم على الطريق.", "A tall man knocked and said he was thirsty.\nHe said his car had stopped on the road with his brother in it.\nI went to look and saw only a white car with dark lights on its roof.\nI asked where his brother was. He said, my brother is always on the road."])
    note("n4", [7.3, 1.32, 5.9], ["ورقة الكهربائي", "The electrician's sheet"], ["إذا طفت الكهرب كلها رجّعها بالترتيب.\nالرئيسي أول، الأحمر.\nبعده الإنارة، الأبيض.\nوالمضخات آخر شي، الأصفر.\nإذا غلطت يطيح القاطع وصوته يوصل للشارع.", "If all the power goes, bring it back in order.\nThe main first, the red one.\nThen the lights, the white one.\nAnd the pumps last, the yellow one.\nGet it wrong and the breaker trips, loud enough to hear from the road."], null, {reach: 2.2})
    note("n5", [12.1, .95, -2.6], ["ورقة في السيارة الحمرا", "A paper in the red car"], ["أنا أستناهم في المحطة، وأخوي يوقفهم على الطريق.\nاللي يهرب مني ما يهرب منه.\nركبنا لمبات الدورية على السيارة البيضا.\nباقي اللوحة، لوحتها خصوصي، د ر ب ٣٣٠٨.\nما أحد ينتبه للوحة.", "I wait for them at the station, and my brother stops them on the road.\nWhoever gets away from me does not get away from him.\nWe fitted patrol lights to the white car.\nOnly the plate is left, it is a private one, 3308.\nNobody ever notices the plate."])
    PROP.papers(m, 16.35, 1.022, 9.4, 1, 0, 5)
    m.at(7.3, 1.2, 5.91, Math.PI, () => m.quad([-.11, 0, 0], [.11, 0, 0], [.11, .3, 0], [-.11, .3, 0], {mat: "paper", fit: [0, 0, 1, 1]}, [0, 0, 1]))
    PROP.papers(m, 19.75, .602, 9.45, 1, 0, 7)
    PROP.papers(m, 12.16, .99, -2.6, 1, 0, 9)

    w.nooks = [
      w.nook([18.9, 1.1, 10.5], [18.72, 10.5, Math.PI / 2]),
      w.nook([18.7, 1.1, 8.6], [18.5, 8.6, Math.PI / 2]),
      w.nook([26.8, 1.1, 12.6], [26.6, 12.6, Math.PI / 2]),
      w.nook([8.62, 1.1, 13.1], [9.15, 13.4, -Math.PI / 2], ["انخش ورا الحاجز", "Hide behind the stall"])
    ]
    w.car = w.item([16.6, .95, 24.75], () => F.drive ? ["اركب وامش", "Get in and drive"] : w.hid ? ["اطلع من السيارة", "Get out of the car"] : F.hideCar ? ["انسدح داخل السيارة", "Lie down in the car"] : ["شف السيارة", "Check the car"], () => {
      if (F.drive) return F.go = 1
      if (w.hid) {
        S.play("doorclose", {p: w.car.p, vol: .5, rate: 1.3})
        return w.out()
      }
      if (!F.hideCar) return w.say("badr", "المفتاح في السيارة، بس الخزان فاضي", "The key is in the car, but the tank is empty")
      S.play("doorclose", {p: w.car.p, vol: .4, rate: 1.2})
      w.hid = {x: pl.x, z: pl.z, at: w.now, item: w.car}
      w.only = w.car
      Object.assign(pl, {x: 17.2, z: 23.9, yaw: 0, pitch: .12, torch: false, duck: true})
    }, {r: .5, on: false, reach: 2.4})
    w.car.bare = true

    Object.assign(pl, {x: 15.4, z: 25.4, yaw: -.1, has: false, torch: false})
    Object.assign(w, {mist: .1, dust: 0, grime: .75, expo: 1.5, amb: [.012, .015, .022], fog: [.0012, .0017, .0028], dens: .006, wind: [0, 0, 0]})
    w.fridge = S.play("hum", {p: [16, .8, 6.6], vol: .16, loop: true})
    w.tick_ = S.play("clock", {p: [19.8, 2, 13.8], vol: .45, loop: true})
    Object.assign(F, {mode: "off", sus: 0, cam: 0, hear: 0, litres: 0})
  },
  step(w) {
    w.flags.trod = w.now
  },
  lock(w, d, v) {
    d.locked = d.e.shut = v
    w.grid = null
  },
  off(w) {
    const M = w.man
    Object.assign(M, {on: false, path: null, mood: 1, act: "auto", run: "walk", gaze: null, sp: 0})
    Object.assign(w.flags, {mode: "off", sus: 0, hear: 0, then: null})
  },
  prowl(w, x, z) {
    const M = w.man
    Object.assign(M, {on: true, act: "auto", run: "walk", mood: 1, path: null, sp: 0})
    M.put(x, z)
    Object.assign(w.flags, {mode: "rest", until: w.now + 3, sus: 0, hear: 0, lost: 0, talk: w.now + 7})
  },
  walk(w, x, z, o = {}) {
    let k = false
    Object.assign(w.man, {path: null, act: "auto", run: "walk"})
    Object.assign(w.flags, {mode: "go", goal: [x, z], pace: o.pace || 1.25, wait: o.wait || 0, pose: o.pose || "stand", turn: o.turn, then: () => k = true})
    return () => k || w.flags.grabbed
  },
  tick(w, dt, now) {
    const {pl, flags: F, man: M, old: O, S, doors: D} = w, room = w.roomAt(pl.x, pl.z)?.id
    if (D.shop.to && !F.bell) S.play("bell", {p: [13.5, 2.3, 13.7], vol: .55, rate: 1.5})
    F.bell = D.shop.to
    w.torch.on = !pl.has
    w.key.on = !F.key
    w.fridge.set(w.power ? .3 : 0)
    if (O.on) O.gaze = O.far < 5 ? null : [O.p[0] + Math.sin(O.ry) * 3, 1.2, O.p[2] + Math.cos(O.ry) * 3]
    const near = M.on && F.mode !== "script" ? clamp(1 - M.far / 8, 0, 1) * (w.hid || F.mode === "chase" ? 1 : .55) : 0
    w.fear += (Math.max(near, F.dread || 0) - w.fear) * Math.min(1, dt * 2)
    if (F.tv && room === "office" && Math.hypot(pl.x - 21.3, pl.z - 11.8) < 3.4) STATION.film(w, now)
    w.screen.on = !!F.tv
    const lie = !!w.hid && w.hid.item === w.car
    w.cabin.on = lie
    w.ride.on = !lie && !F.away
    w.expo += ((w.hid && !w.power ? 4 : 1.5) - w.expo) * Math.min(1, dt * 1.2)
    if (!w.hold && !w.reading && !w.asking) STATION.mind(w, dt, now)
  },
  film(w, now) {
    const {flags: F, cam, E, flash} = w, cv = E.canvas
    if (now < (F.shot || 0) || cv.width < 200) return
    F.shot = now + .45
    const [name, p, d, fov] = STATION.cams[F.cam], keep = {p: cam.p, d: cam.d, roll: cam.roll, fov: cam.fov}, c0 = flash.c, g = [w.mist, w.expo, w.fear, w.dark, w.amb, w.mirror]
    Object.assign(cam, {p, d: V3.norm(d), roll: 0, fov})
    flash.c = [0, 0, 0]
    Object.assign(w, {mist: 0, expo: 2.6, fear: 0, dark: 0, amb: [.05, .05, .05], mirror: false})
    E.draw(w, cv.width, cv.height, now % 1000)
    w.sheet(3, c => {
      const k = Math.min(cv.width / 4, cv.height / 3)
      c.drawImage(cv, (cv.width - k * 4) / 2, (cv.height - k * 3) / 2, k * 4, k * 3, 0, 0, 512, 512)
      c.globalCompositeOperation = "color"
      c.fillStyle = "#77807c"
      c.fillRect(0, 0, 512, 512)
      c.globalCompositeOperation = "source-over"
      c.fillStyle = "rgba(0,0,0,.2)"
      for (let y = 0; y < 512; y += 6) c.fillRect(0, y, 512, 2)
      c.fillStyle = "#e8efe9"
      c.font = "700 34px Plex,sans-serif"
      c.textAlign = "left"
      c.fillText(`0${F.cam + 1}  03:${String(14 + Math.floor(now / 60)).padStart(2, "0")}:${String(Math.floor(now % 60)).padStart(2, "0")}`, 20, 44)
      c.textAlign = "right"
      c.fillText(w.L(...name), 492, 494)
    })
    Object.assign(cam, keep)
    flash.c = c0
    ;[w.mist, w.expo, w.fear, w.dark, w.amb, w.mirror] = g
  },
  beat: {
    in: [[14.3, 12.6], [12.4, 8.1], [17.4, 10.4], [8, 5], [20.5, 5], [20, 7.2], [20, 12.6], [24, 8], [27.4, 8.2], [32.2, 7], [14, 2], [3, 8]],
    out: [[10, 18], [22, 17], [27.5, 17], [13.5, 15.4], [3, 12], [24, 25], [13.5, 12.6], [30, 20]]
  },
  mind(w, dt, now) {
    const {pl, flags: F, man: M, S} = w
    if (!M.on || F.mode === "off" || F.mode === "script") return
    const dx = pl.x - M.p[0], dz = pl.z - M.p[2], los = !w.hid && w.clear([M.p[0], 1, M.p[2]], [pl.x, 1, pl.z], .3), face = (dx * Math.sin(M.ry) + dz * Math.cos(M.ry)) / (M.far || 1)
    const easy = Math.max(.5, 1 - .12 * (F.hits || 0)), reach = easy * (pl.duck ? 4.6 : 9) * (pl.torch && pl.has ? 1.35 : w.power ? 1 : .7), sees = !F.tame && los && (M.far < 1.2 || face > .3 && M.far < reach)
    if (sees && F.mode !== "chase") F.sus += dt * (M.far < 3.4 ? 2.4 : pl.duck ? .7 : 1.15)
    else F.sus = Math.max(0, F.sus - dt * .3)
    if (los) F.lastSaw = sees ? now : F.lastSaw
    const n = w.noise
    if (n && n.at > (F.heard || 0) && now - n.at < .3) {
      F.heard = n.at
      const q = [n.x ?? pl.x, n.z ?? pl.z]
      if (/rest|beat|look/.test(F.mode) && !w.hid && Math.hypot(q[0] - M.p[0], q[1] - M.p[2]) < n.r * easy * (los ? 1.15 : .8)) {
        if (F.mode !== "look" && now > (F.said || 0)) {
          F.said = now + 9
          STATION.talk(w, 1)
        }
        Object.assign(F, {mode: "look", goal: q})
        M.path = null
      }
    }
    if (F.sus > 1 && F.mode !== "chase") {
      F.sus = 1
      STATION.chase(w)
    }
    const at = Math.hypot(F.goal?.[0] - M.p[0], F.goal?.[1] - M.p[2])
    if (F.mode === "chase" && now < F.t0) {
      M.act = "stand"
      const q = Math.atan2(dx, dz) - M.ry
      M.put(M.p[0], M.p[2], M.ry + Math.atan2(Math.sin(q), Math.cos(q)) * Math.min(1, dt * 6))
    } else if (F.mode === "chase") {
      Object.assign(M, {act: "auto", run: "run"})
      if (los) F.goal = [pl.x, pl.z]
      if (los && M.far < .95) return STATION.grab(w)
      if (w.hid && now - F.lastSaw < 1.6 && Math.hypot(w.hid.x - M.p[0], w.hid.z - M.p[2]) < 1.4) return STATION.grab(w)
      if (w.hid && now - F.lastSaw < 1.6) F.goal = [w.hid.x, w.hid.z]
      if (at > .5 && MAMAR.toward(w, ...F.goal, dt, F.fast || 2.85)) return F.lost = now
      if (now - F.lost < .4) return
      Object.assign(M, {run: "walk", act: "search", path: null})
      Object.assign(F, {mode: "rest", until: now + 4.5, sus: 0, hear: 0})
    } else if (F.mode === "look") {
      Object.assign(M, {act: "auto", run: "walk"})
      if (at > .6 && MAMAR.toward(w, ...F.goal, dt, 1.75)) return
      M.act = "search"
      Object.assign(F, {mode: "rest", until: now + 4, hear: 0})
    } else if (F.mode === "go") {
      M.act = "auto"
      if (at > .3 && MAMAR.toward(w, ...F.goal, dt, F.pace)) return
      const q = F.turn === undefined ? 0 : Math.atan2(Math.sin(F.turn - M.ry), Math.cos(F.turn - M.ry))
      if (Math.abs(q) > .08) return M.put(M.p[0], M.p[2], M.ry + Math.sign(q) * Math.min(Math.abs(q), dt * 2.2))
      M.act = F.pose
      F.hush ??= now + F.wait
      if (w.hid && M.far < 1.9 && STATION.ears(w, dt)) return
      if (now < F.hush) return
      F.hush = undefined
      F.mode = "script"
      M.act = "auto"
      F.then?.()
    } else if (F.mode === "rest") {
      if (M.act === "auto") M.act = "listen"
      if (w.hid && M.far < 1.9 && STATION.ears(w, dt)) return
      if (now < F.until) return
      const list = STATION.beat[F.zone || "in"], [x, z] = list[Math.floor(Math.random() * list.length)]
      M.path = null
      F.turns = (F.turns || 0) + 1
      const close = easy > .7 && F.turns % 3 === 0 && list.reduce((a, b) => Math.hypot(b[0] - pl.x, b[1] - pl.z) < Math.hypot(a[0] - pl.x, a[1] - pl.z) ? b : a)
      Object.assign(F, {mode: "beat", goal: close || [x, z], hear: 0})
    } else {
      Object.assign(M, {act: "auto", run: "walk"})
      if (at > .4 && MAMAR.toward(w, ...F.goal, dt, 1.2)) {
        if (now > F.talk && M.far < 13) {
          F.talk = now + 17 + Math.random() * 8
          STATION.talk(w, 0)
        }
        return
      }
      M.act = Math.random() > .5 ? "search" : "listen"
      Object.assign(F, {mode: "rest", until: now + 2.2 + Math.random() * 2, hear: 0})
    }
  },
  ears(w, dt) {
    const F = w.flags
    F.hear = w.quiet ? Math.max(0, F.hear - dt * .5) : F.hear + dt
    if (F.hear < 3 && !(w.gasped > w.now - .1)) return false
    STATION.grab(w)
    return true
  },
  talk(w, k) {
    const F = w.flags, i = F.line = ((F.line ?? -1) + 1) % 4
    if (F.mute) return
    k ? w.say("gharib", ["سمعت صوتك، سمعتك", "هذا إنت يا بدر؟"][i % 2], ["I heard you", "Is that you, Badr?"][i % 2]) : w.say("gharib", ["يا بدر؟ سيارتك جاهزة", "ما له داعي تنخش. أبي أساعدك", "الليل طويل يا بدر، خل نخلص", "كلهم ركضوا. وكلهم تعبوا"][i], ["Badr? Your car is ready", "There is no need to hide. I only want to help", "It is a long night, Badr. Let us finish", "They all ran. And they all got tired"][i])
  },
  chase(w) {
    const {flags: F, man: M, S, pl} = w
    Object.assign(F, {mode: "chase", t0: w.now + .75, goal: [pl.x, pl.z], lost: w.now, lastSaw: w.now})
    M.path = null
    S.play("bow2", {vol: .5})
    S.tone(58, 1.6, .25, "sine", 44)
  },
  grab(w) {
    const {pl, flags: F, man: M, S} = w
    if (F.grabbed) return
    F.grabbed = true
    F.mode = "script"
    w.mem.lost = 1
    F.hits = (F.hits || 0) + 1
    w.also(function* () {
      w.drop()
      w.hold = true
      w.cut()
      if (w.hid) w.out()
      pl.duck = false
      const a = Math.atan2(M.p[0] - pl.x, -(M.p[2] - pl.z)), t = w.now
      Object.assign(M, {act: "lunge", mood: 1})
      w.expo = w.power ? 1.5 : 6
      S.play("grab", {vol: 1.3})
      S.play("gasp", {vol: 1})
      S.play("cloth", {vol: 1.1, rate: 1.3})
      S.sting(.7)
      w.shake = 1.1
      yield dt => {
        const k = .86 - Math.min(1, (w.now - t) / .5) * .2
        pl.yaw += Math.atan2(Math.sin(a - pl.yaw), Math.cos(a - pl.yaw)) * Math.min(1, dt * 14)
        pl.pitch += (.06 - pl.pitch) * Math.min(1, dt * 12)
        M.put(pl.x + Math.sin(a) * k, pl.z - Math.cos(a) * k, Math.atan2(-Math.sin(a), Math.cos(a)))
        return w.now > t + 1
      }
      w.dark = 1
      w.shake = 0
      S.play("hit", {vol: .8, rate: .8})
      STATION.off(w)
      yield 1.4
      const [x, z, yaw] = F.safe
      Object.assign(pl, {x, z, yaw, pitch: 0, vx: 0, vz: 0, run: 1})
      w.allDoors.forEach(d => d.set(0, true))
      F.back?.()
      F.grabbed = false
      yield w.fade(0, 1.6)
      w.hold = false
    })
  },
  enter(w, k, first) {
    const {pl, flags: F, doors: D, man: M, old: O} = w
    F.tame = k === 0
    F.grabbed = false
    F.hits = 0
    if (k === 1) {
      w.power = 0
      w.canopy.forEach(l => l.on = 0)
      w.head.on = 0
      STATION.off(w)
      STATION.lock(w, D.shop, true)
      w.car.on = true
      F.tv = 1
      Object.assign(O, {on: true, act: "sit"})
      O.put(28.75, 1, .5)
      w.levers.forEach(l => l.up(0))
      if (first) Object.assign(pl, {x: 14.6, z: 11.6, yaw: Math.PI / 2})
    }
    if (k === 2) {
      pl.has = true
      F.key = 1
      F.tv = 0
      STATION.off(w)
      STATION.lock(w, D.store, false)
      D.store.set(0, true)
      if (first) Object.assign(pl, {x: 29.6, z: 2.6, yaw: -.5, torch: true})
    }
    if (k === 3) {
      w.power = F.tv = F.up = 1
      w.canopy.forEach(l => l.on = 1)
      w.levers.forEach(l => l.up(1))
      STATION.lock(w, D.shop, false)
      STATION.off(w)
      O.act = "auto"
      O.put(20.3, 11.8, Math.PI / 2)
      if (first) Object.assign(pl, {x: 8, z: 5, yaw: Math.PI / 2, torch: false})
    }
  },
  story: [
    function* (w) {
      const {pl, flags: F, man: M, S, doors: D} = w, once = (...a) => MAMAR.once(w, ...a), room = () => w.roomAt(pl.x, pl.z)?.id
      w.dark = 1
      w.hold = true
      const run = S.play("motor", {vol: .3, loop: true, rate: .8})
      w.say("badr", "الساعة ثلاث الفجر، ولمبة البنزين شغالة من ساعة", "Three in the morning, and the fuel light has been on for an hour")
      yield 3
      run.stop(.25)
      yield .8
      S.play("doorclose", {vol: .7, rate: 1.1})
      yield .6
      w.fade(0, 2.5)
      yield 1.6
      w.title(["المحطة", "The Station"], ["الفصل الأول، وقفة بنزين", "Chapter one, a stop for fuel"])
      w.hold = false
      yield 2.4
      yield w.say("badr", "الحمد لله، محطة فاتحة", "Thank God, a station that is open")
      w.hint("WASD والماوس عشان تمشي، وE للتفاعل، وC للانحناء", "WASD and mouse to walk, E to use, C to crouch")
      w.goal("عبّ السيارة من المضخة", "Fill the car at the pump")
      yield once([17.8, 1.2, 21.3], ["عبّ بنزين", "Pump fuel"], {r: .3, fn: () => S.play("click", {vol: .8})})
      yield .7
      yield w.say("badr", "المضخة طافية. أشوف العامل داخل", "The pump is off. I will find the attendant inside")
      w.goal("ادخل البقالة ودور العامل", "Go into the shop and find the attendant")
      yield () => room() === "shop"
      yield 1.2
      yield w.say("badr", "السلام عليكم؟ فيه أحد؟", "Hello? Is anyone here?")
      const t0 = w.now
      yield () => w.now > t0 + 2.5 && Math.hypot(pl.x - 17.4, pl.z - 10.4) < 4.6 || w.now > t0 + 14
      Object.assign(M, {act: "counter", mood: 0, on: true})
      M.put(17.35, 10.3, -Math.PI / 2, -1.35)
      S.play("cloth", {p: [17.2, .8, 10.3], vol: .6})
      const t1 = w.now
      yield () => {
        M.put(17.35, 10.3, -Math.PI / 2, -1.35 * (1 - smooth01((w.now - t1) / 1.5)))
        return w.now > t1 + 1.6
      }
      M.act = "counter"
      yield .5
      yield w.say("gharib", "يا هلا، يا هلا. نوّرت المحطة", "Welcome. You light up the place")
      w.goal("كلّم العامل", "Talk to the attendant")
      const look = w.item([17.1, 1.36, 10.3], ["شف بدلته", "Look at his uniform"], () => {
        look.on = false
        F.saw = 1
        w.award(0)
        w.say("badr", "مكتوب على صدره سالم، والبنطلون قصير عليه", "The tag on his chest says Salem, and the trousers are too short for him")
      }, {r: .2, reach: 2.6})
      yield once([16.5, 1.12, 9.95], ["كلّم العامل", "Talk to the attendant"], {r: .3, reach: 2.6})
      yield w.say("badr", "هلا فيك. عبّ لي فل لو سمحت", "Good evening. Fill it up, please")
      yield w.say("gharib", "أبشر. جاي لحالك؟", "Of course. Did you come alone?")
      yield w.ask(["جاي لحالك؟", "Did you come alone?"], [["إيه، لحالي", "Yes, alone"], ["لا، أخوي نايم في السيارة", "No, my brother is asleep in the car"], ["ليه تسأل؟", "Why do you ask?"]])
      if (w.lastPick === 0) yield w.say("gharib", "زين. الطريق فاضي الليلة", "Good. The road is empty tonight")
      else if (w.lastPick === 1) yield w.say("gharib", "غريبة. شفتك نازل لحالك", "Strange. I saw you get out alone")
      else yield w.say("gharib", "سؤال بس. الليل طويل", "Just a question. It is a long night")
      yield .6
      yield w.say("gharib", "كم سعر اللتر الحين؟", "How much is a litre these days?")
      yield w.say("badr", "إنت اللي تشتغل هنا", "You are the one who works here")
      yield .8
      yield w.say("gharib", "صح. صح. نسيت", "Right. Right. I forgot")
      yield w.say("gharib", "عطني المفتاح، أقرّبها من المضخة الثانية. هذي خربانة", "Give me the key and I will move it to the other pump. This one is broken")
      w.goal("عطه مفتاح السيارة", "Give him the car key")
      yield once([16.5, 1.12, 10.1], ["حط المفتاح على الطاولة", "Put the key on the counter"], {r: .3, reach: 2.6, fn: () => S.play("keys", {p: [16.5, 1, 10.1], vol: .9})})
      look.on = false
      yield .5
      yield w.say("gharib", "خذ راحتك. ولا تروح ورا", "Take your time. And do not go out back")
      w.goal(null)
      M.mood = 0
      yield STATION.walk(w, 17.4, 12.6)
      yield STATION.walk(w, 13.5, 12.8, {pace: 1.35})
      yield STATION.walk(w, 13.5, 16.4, {pace: 1.35})
      D.shop.open(false, .5)
      w.also(function* () {
        yield STATION.walk(w, 13.1, 24.6, {pace: 1.5})
        yield STATION.walk(w, 15.1, 25.2, {pace: 1.5, turn: Math.PI})
      })
      yield 2.4
      w.goal("التلفون يدق، رد عليه", "The phone is ringing, answer it")
      yield w.ring([16.4, 1.06, 11.2])
      w.goal(null)
      yield w.say("owner", "سالم! وينك يا رجال؟ من العصر أدق عليك", "Salem! Where are you? I have been calling since the afternoon")
      yield w.say("badr", "أنا زبون. العامل طلع عند السيارة", "I am a customer. The attendant went out to the car")
      yield w.say("owner", "طلع؟ سالم عمره سبعين سنة، ما يطلع إلا بعكازه", "Went out? Salem is seventy. He does not go out without his stick")
      yield w.say("badr", "اللي هنا أطول مني، وعمره أربعين", "The man here is taller than me, and about forty")
      yield 1
      yield w.say("owner", "يا ولدي، ما عندي عامل غير سالم. اطلع من المحطة الحين", "Son, I have no attendant but Salem. Get out of that station now")
      S.play("plug", {p: [16.4, 1.06, 11.2], vol: .8})
      w.canopy.forEach(l => l.on = 0)
      w.head.on = 0
      S.play("clunk", {p: [14, 3, 16], vol: .7})
      STATION.off(w)
      Object.assign(M, {on: true, act: "stand", mood: 1, cut: true})
      M.put(15.55, 14.55, Math.PI)
      F.mode = "script"
      yield .7
      w.say("badr", "ألو؟ ألو؟", "Hello? Hello?")
      yield 1.2
      for (const t of [0, .35, .7]) S.play("tok", {p: [15.5, 1.5, 14], vol: 1, at: t})
      const t2 = w.now
      yield () => M.seen && Math.cos(pl.yaw - Math.atan2(M.p[0] - pl.x, pl.z - M.p[2])) > .86 || w.now > t2 + 7
      S.tone(70, 2.2, .25, "sine", 52)
      w.fear = .5
      yield 2.1
      w.power = 0
      S.play("clunk", {p: [6.5, 1.5, 5], vol: 1.1, rate: .8})
      yield .9
      M.cut = false
      STATION.off(w)
      yield 1
    },
    function* (w) {
      const {pl, flags: F, man: M, S, doors: D} = w, once = (...a) => MAMAR.once(w, ...a), room = () => w.roomAt(pl.x, pl.z)?.id
      w.dark = 0
      w.title(["مين سالم؟", "Who is Salem?"], ["الفصل الثاني", "Chapter two"])
      F.safe = [14.6, 11.6, Math.PI / 2]
      F.back = null
      yield 1.2
      S.play("keys", {p: D.shop.mid, vol: 1.1})
      S.play("unlock", {p: D.shop.mid, vol: 1.1, at: .5})
      yield 1.4
      w.from = {gharib: [13.5, 1.6, 15]}
      yield w.say("gharib", "يا بدر، السيارة جاهزة", "Badr, the car is ready")
      yield .7
      yield w.say("badr", "أنا ما قلت له اسمي", "I never told him my name")
      w.goal("خذ الكشاف من تحت الطاولة", "Take the torch from under the counter")
      yield once([16.95, .55, 9.6], ["خذ الكشاف", "Take the torch"], {r: .3, reach: 2.4, fn() {
        pl.has = true
        w.flashOn(true)
      }})
      w.hint("زر F يشغل الكشاف ويطفيه. والنور يخليه يشوفك من بعيد", "F turns the torch on and off. The light lets him see you from further away")
      yield .8
      yield w.say("badr", "قفل الباب علي. المكتب فيه شاشة شغالة", "He locked me in. There is a screen on in the office")
      w.goal("ادخل المكتب وشف الكاميرات", "Go into the office and check the cameras")
      yield () => room() === "office"
      F.safe = [19.4, 12.4, Math.PI / 2]
      Object.assign(M, {on: true, act: "stand", mood: 1})
      M.put(15.1, 25.2, Math.PI)
      F.mode = "script"
      let flips = 0
      const tv = w.item([21.3, 1.02, 11.8], ["بدّل الكاميرا", "Switch camera"], () => {
        F.cam = (F.cam + 1) % 4
        F.shot = 0
        flips++
        S.play("click", {p: tv.p, vol: .6})
      }, {r: .25})
      yield () => flips > 0 && F.cam === 2
      Object.assign(M, {act: "stand"})
      M.put(16.8, -.6, 0)
      yield 1.6
      yield w.say("badr", "فيه شايب محبوس في المخزن. هذا سالم", "There is an old man locked in the storeroom. That must be Salem")
      w.goal("تابع بقية الكاميرات", "Check the rest of the cameras")
      yield () => F.cam === 3 || F.cam === 1
      if (F.cam === 1) {
        yield 2.2
        yield w.say("badr", "هو ورا المحطة. ويطالع الكاميرا", "He is out back, and he is looking at the camera")
      }
      M.put(10.5, 3.2, 0)
      const enterIt = function* () {
        tv.on = false
        F.cam = 3
        F.shot = 0
        M.put(10.5, 3.2, 0)
        M.on = true
        yield STATION.walk(w, 10.6, 5, {pace: 1.1, turn: Math.PI / 2, wait: .8})
        w.say("badr", "دخل من الباب الخلفي", "He came in through the back door")
        w.goal("انخش في الدولاب قبل لا يوصل", "Hide in the cupboard before he gets here")
        w.hint("اكتم نفسك بزر Space إذا وقف قريب منك", "Hold your breath with Space when he stops near you")
        F.dread = .5
        yield STATION.walk(w, 14.5, 5, {pace: .9})
        if (F.grabbed) return false
        yield STATION.walk(w, 14.5, 8.4, {pace: 1.1, wait: 2.2, pose: "search"})
        if (F.grabbed) return false
        yield STATION.walk(w, 17.3, 12.5, {pace: 1.1})
        if (F.grabbed) return false
        yield STATION.walk(w, 20.5, 11.9, {pace: 1, turn: Math.PI / 2, wait: .8})
        if (F.grabbed) return false
        w.from = null
        yield w.say("gharib", "شفتني في الكاميرا؟ أنا أحب أشوف الناس فيها بعد", "Did you see me on the camera? I like watching people on it too")
        if (F.grabbed) return false
        F.tv = 0
        S.play("click", {p: [21.3, 1, 11.8], vol: .9, rate: .7})
        yield .8
        yield STATION.walk(w, 19.7, 11.1, {pace: 1.2, turn: -Math.PI / 2 - .5, wait: 2.6, pose: "listen"})
        if (F.grabbed) return false
        yield w.say("gharib", "الأبواب مقفلة يا بدر. خذ وقتك", "The doors are locked, Badr. Take your time")
        yield STATION.walk(w, 17.3, 12.5, {pace: 1.1})
        if (F.grabbed) return false
        yield STATION.walk(w, 14.5, 7.6, {pace: 1.2})
        if (F.grabbed) return false
        yield STATION.walk(w, 11, 5, {pace: 1.2})
        return !F.grabbed
      }
      while (!(yield* enterIt())) {
        yield () => !w.hold
        F.tv = 1
        yield 1.5
      }
      F.dread = 0
      tv.on = false
      w.goal("اطلع من الدولاب", "Step out of the cupboard")
      yield () => !w.hid
      yield w.say("badr", "أكيد مفتاح المخزن في غرفة سالم", "The storeroom key must be in Salem's room")
      w.goal("دور مفتاح المخزن في غرفة سالم، من الممر", "Find the storeroom key in Salem's room, off the hallway")
      F.zone = "in"
      STATION.prowl(w, 8, 5)
      F.back = () => STATION.prowl(w, 8, 5)
      yield once([21.8, 1.5, 6.64], ["خذ مفتاح المخزن", "Take the storeroom key"], {r: .25, fn() {
        F.key = 1
        S.play("keys", {vol: .7})
        w.noise = {at: w.now, r: 4}
      }})
      F.safe = [20.2, 7.6, Math.PI]
      STATION.lock(w, D.store, false)
      D.store.name = ["افتح المخزن", "Open the storeroom"]
      w.goal("وصل الكراج وافتح المخزن لسالم", "Reach the garage and unlock the storeroom for Salem")
      yield () => room() === "store" && pl.z < 3.4 && !w.hold && F.mode !== "chase"
      D.store.open(false, .4)
      STATION.off(w)
      w.goal(null)
    },
    function* (w) {
      const {pl, flags: F, man: M, old: O, S, doors: D} = w
      w.dark = 0
      D.store.name = null
      w.title(["عامل الليل", "The night attendant"], ["الفصل الثالث", "Chapter three"])
      F.safe = [29.6, 2.6, -.5]
      F.back = null
      w.from = null
      yield 1.6
      yield w.say("salem", "لا تقرب! خذ اللي تبي وخلني", "Stay back! Take what you want and leave me")
      yield w.say("badr", "أنا مو هو. أنا زبون، اسمي بدر", "I am not him. I am a customer. My name is Badr")
      yield w.say("salem", "الله جابك يا ولدي. أخذ بدلتي وعكازي ورماني هنا من البارح", "God sent you, my son. He took my uniform and my stick and threw me in here last night")
      yield w.say("badr", "مفتاحي في السيارة، بس ما فيها بنزين", "My key is in the car, but there is no fuel in it")
      yield w.say("salem", "خلاه لك طعم. يبيك تروح لها في الظلام", "He left it as bait. He wants you to go to it in the dark")
      yield w.say("salem", "الكهرب عند الباب الخلفي، آخر الممر. شغلها والمضخة تشتغل", "The breakers are by the back door, at the end of the hallway. Turn them on and the pump will work")
      yield w.say("salem", "وأنا بروح المكتب، أراقبه في الكاميرات وأكلمك من سماعة الساحة", "I will go to the office, watch him on the cameras and talk to you over the yard speaker")
      w.goal("رجّع الكهرب من آخر الممر. الترتيب في ورقة الكهربائي", "Restore the power at the end of the hallway. The order is on the electrician's sheet")
      F.zone = "in"
      F.back = () => STATION.prowl(w, 14.3, 10)
      F.back()
      w.also(function* () {
        yield () => w.roomAt(pl.x, pl.z)?.id !== "store" && O.far > 5 && !O.seen
        O.act = "auto"
        O.put(20.3, 11.8, Math.PI / 2)
      })
      let up = []
      const order = [1, 2, 0], names = [["ارفع الأصفر", "Push up the yellow one"], ["ارفع الأحمر", "Push up the red one"], ["ارفع الأبيض", "Push up the white one"]]
      w.levers.forEach((l, i) => {
        const it = w.item(l.at, names[i], () => {
          l.up(1)
          up.push(i)
          it.on = false
          S.play("clunk", {p: l.at, vol: .9})
          w.noise = {at: w.now, r: 6}
          if (up.every((v, j) => v === order[j])) return
          w.also(function* () {
            yield .5
            S.play("slam", {p: l.at, vol: 1.1, rate: 1.3})
            w.levers.forEach(q => q.up(0))
            up = []
            lever.forEach(q => q.on = true)
            w.noise = {at: w.now, r: 40}
            w.say("badr", "طاح القاطع. الترتيب غلط", "The breaker tripped. Wrong order")
          })
        }, {r: .07, reach: 1.7})
        ;(w.lever ||= []).push(it)
      })
      const lever = w.lever
      yield () => up.length === 3 && up.every((v, j) => v === order[j]) && !F.grabbed
      STATION.off(w)
      yield .4
      F.up = 1
      w.power = 1
      w.canopy.forEach(l => l.on = 1)
      S.play("clunk", {p: [14, 3, 16], vol: .8})
      yield .8
      w.from = {salem: [13.6, 2.8, 13.5]}
      yield w.say("salem", "بدر، أنا في المكتب. هو طلع للساحة اللي ورا، والباب الأمامي فتحته لك", "Badr, I am in the office. He went out to the back lot, and I have unlocked the front door for you")
    },
    function* (w) {
      const {pl, flags: F, man: M, old: O, S, doors: D} = w, once = (...a) => MAMAR.once(w, ...a), room = () => w.roomAt(pl.x, pl.z)?.id
      w.dark = 0
      const horn = {salem: [13.6, 3.6, 18]}
      w.from = horn
      w.title(["فل التانكي", "A full tank"], ["الفصل الأخير", "The last chapter"])
      F.safe = [13.5, 12.6, Math.PI]
      F.back = null
      F.hideCar = 1
      F.mute = 1
      yield 1
      w.goal("اطلع للسيارة وعبّها من المضخة", "Go out to the car and fill it at the pump")
      const nozzle = w.item([18.76, .92, 22.7], () => F.hose ? ["علّق المسدس", "Hang up the nozzle"] : ["عبّ السيارة", "Fill the car"], () => {
        F.hose = F.hose ? 0 : 1
        S.play("plug", {p: nozzle.p, vol: .7})
      }, {r: .4, reach: 2.2})
      const full = 46
      w.also(function* () {
        let was = -1, flow = null
        while (F.litres < full) {
          const on = F.hose && !w.hid && !w.hold && Math.hypot(pl.x - 18.4, pl.z - 22.5) < 2.2
          if (F.hose && !on) {
            F.hose = 0
            S.play("plug", {p: nozzle.p, vol: .5})
          }
          if (on) {
            F.litres = Math.min(full, F.litres + .25)
            flow ||= S.play("tap", {p: [18.7, .8, 22.8], vol: .16, rate: .6, loop: true})
          } else if (flow) {
            flow.stop()
            flow = null
          }
          w.hose.on = !!F.hose
          if (Math.floor(F.litres) !== was) {
            was = Math.floor(F.litres)
            w.sheet(2, c => STATION.plates(c, F.litres))
          }
          yield .25
        }
        flow?.stop()
        w.hose.on = F.hose = false
        nozzle.on = false
        S.play("clunk", {p: nozzle.p, vol: .9, rate: 1.4})
      })
      yield () => F.litres > 3
      w.hint("لا تبعد عن السيارة وهي تعبي. وإذا حذرك سالم انسدح داخلها", "Stay by the car while it fills. When Salem warns you, lie down inside it")
      const visit = function* (from, path, look) {
        F.dread = .45
        Object.assign(M, {on: true, act: "auto", mood: 1, path: null})
        M.put(...from)
        for (const p of path) {
          yield STATION.walk(w, ...p, {pace: 1.35})
          if (F.grabbed) return false
        }
        yield STATION.walk(w, ...look, {pace: 1.1, turn: Math.atan2(17.2 - look[0], 23.9 - look[1]), wait: 4.5, pose: "search"})
        if (F.grabbed) return false
        yield STATION.walk(w, ...path[path.length - 1], {pace: 1.4})
        if (F.grabbed) return false
        yield STATION.walk(w, ...from, {pace: 1.5})
        if (F.grabbed) return false
        F.dread = 0
        STATION.off(w)
        return true
      }
      yield () => F.litres > 9
      const again = function* () {
        yield () => !w.hold
        F.dread = 0
        yield 2
        w.goal("ارجع للسيارة وكمّل التعبئة", "Get back to the car and keep filling")
        yield () => Math.hypot(pl.x - 18.4, pl.z - 22.5) < 4
        yield 1.5
      }
      for (;;) {
        w.say("salem", "بدر، طلع من باب الكراج. جايك من يمينك، انخش", "Badr, he came out of the garage door. He is coming from your right. Hide")
        w.goal("انسدح داخل السيارة", "Lie down inside the car")
        yield 1.5
        if (yield* visit([27.5, 15.2], [[25, 19.4]], [17.7, 22.3])) break
        yield* again()
      }
      w.say("salem", "راح. كمّل يا ولدي", "He is gone. Carry on, son")
      w.goal("كمّل التعبئة", "Keep filling")
      yield () => F.litres > 24
      for (;;) {
        w.say("salem", "هو في الممر اللي على يسارك. انخش!", "He is in the alley on your left. Hide!")
        w.goal("انسدح داخل السيارة", "Lie down inside the car")
        yield 1.5
        if (yield* visit([3, 12.6], [[6.6, 19.6], [11.6, 25.6]], [16.5, 22.3])) break
        yield* again()
      }
      w.say("salem", "باقي شوي. أشوفه راجع جوا", "Nearly there. I can see him going back inside")
      w.goal("كمّل التعبئة", "Keep filling")
      yield () => F.litres > 37
      yield w.say("salem", "بدر، الباب. هو عند الباب", "Badr, the door. He is at the door")
      S.play("slam", {p: [18, 1, 12.5], vol: 1.1})
      S.play("glass", {p: [20, 1, 12], vol: .9, at: .6})
      yield .7
      S.play("plug", {p: [13.6, 3.6, 18], vol: 1})
      w.from = null
      O.act = "sit"
      O.put(15.2, 12.2, Math.PI * .9)
      Object.assign(M, {on: true, act: "stand", mood: 1})
      M.put(17.35, 10.3, -Math.PI / 2)
      F.mode = "script"
      yield 1.4
      yield w.say("badr", "سالم؟ سالم!", "Salem? Salem!")
      yield () => F.litres >= full
      F.drive = 1
      w.goal("تعبّت. اركب وامش، أو ارجع لسالم", "The tank is full. Drive away, or go back for Salem")
      yield () => F.go || room() === "shop"
      if (F.go) {
        w.hold = true
        S.play("doorclose", {vol: .7})
        S.play("motor", {vol: .45, loop: true, rate: .8, at: .6}).stop(8)
        w.head.on = 1
        yield w.fade(1, 2.4)
        STATION.off(w)
        yield 1
        yield w.say("badr", "ما وقفت. ولا طالعت في المراية", "I did not stop. I did not look in the mirror")
        yield .8
        yield w.say("badr", "بعد شهر وقفت في محطة ثانية. العامل كان يبتسم، ولابس ثوب سالم", "A month later I stopped at another station. The attendant was smiling, and he was wearing Salem's clothes")
        if (!w.mem.lost) w.award(2)
        return w.end({title: w.L("مشيت لحالك", "You left alone"), text: w.L("وصلت بيتك، وسالم ما وصل. فيه نهاية ثانية إذا رجعت له", "You made it home and Salem did not. Going back for him leads somewhere else"), win: false})
      }
      F.drive = 0
      w.car.on = false
      w.save(3)
      F.back = null
      w.goal(null)
      yield .6
      yield w.say("gharib", "كنت أدري إنك بترجع. الطيبين يرجعون", "I knew you would come back. The kind ones do")
      yield w.say("salem", "غرفة التبريد يا بدر! لها بابين!", "The cold room, Badr! It has two doors!")
      for (;;) {
        STATION.lock(w, D.coldA, false)
        STATION.lock(w, D.coldB, false)
        D.coldA.set(1)
        D.coldB.set(1)
        w.goal("خله يلحقك في غرفة التبريد، واطلع من الباب الثاني وسكّره", "Make him follow you through the cold room, leave by the other door and shut it")
        yield .8
        STATION.chase(w)
        F.fast = 2.5
        const inCold = () => w.roomAt(M.p[0], M.p[2])?.id === "cold"
        let shut = false
        yield () => {
          if (F.grabbed) return true
          F.goal = [pl.x, pl.z]
          F.lost = w.now
          if (pl.x < 5.8 && inCold() && M.p[0] > 6.5 && !D.coldB.to) shut = true
          if (pl.x < 5.6 && inCold() && M.p[0] < 6.6) D.coldB.open(true, 1.4)
          return shut
        }
        if (shut) break
        yield () => !w.hold
        F.safe = [13.5, 12.6, 0]
        Object.assign(M, {on: true, act: "stand", mood: 1})
        M.put(17.35, 10.3, -Math.PI / 2)
        F.mode = "script"
        yield 1
      }
      F.mode = "script"
      M.act = "pound"
      M.put(6.75, 9.5, -Math.PI / 2)
      D.coldB.slam()
      D.coldA.set(0, true)
      S.play("slam", {p: D.coldA.mid, vol: 1})
      S.play("locked", {p: D.coldB.mid, vol: 1.1, at: .3})
      STATION.lock(w, D.coldA, true)
      STATION.lock(w, D.coldB, true)
      w.goal(null)
      w.also(function* () {
        for (let i = 0; i < 4; i++) {
          S.play("pound", {p: D.coldB.mid, vol: 1.2 - i * .2, rate: .9})
          yield 1.3
        }
      })
      yield 2
      yield w.say("salem", "قفلت الباب الثاني! ما يطلع", "I bolted the other door! He cannot get out")
      w.award(3)
      yield 2.4
      M.act = "stand"
      w.from = {gharib: [6.3, 1.6, 9.5]}
      yield w.say("gharib", "يا بدر، افتح. الجو بارد هنا", "Badr. Open up, it is cold in here")
      yield 1.2
      yield w.say("gharib", "ما عليه. أخوي بيلقاك على الطريق", "Never mind. My brother will find you on the road")
      w.from = null
      O.act = "auto"
      O.put(15.4, 25.6, Math.PI * .6)
      F.drive = 1
      w.car.on = true
      w.goal("سالم عند السيارة. اركب وامشوا", "Salem is at the car. Get in and drive")
      yield () => F.go
      w.hold = true
      w.goal(null)
      S.play("doorclose", {vol: .7})
      S.play("doorclose", {vol: .5, at: .7})
      const engine = S.play("motor", {vol: .4, loop: true, rate: .8, at: 1})
      w.head.on = 1
      yield w.fade(1, 2.2)
      STATION.off(w)
      O.on = false
      yield 1.2
      yield w.say("salem", "اثنين وعشرين سنة في هالمحطة، وأول مرة أحد يرجع لي", "Twenty-two years at that station, and this is the first time anyone came back for me")
      yield w.say("badr", "نكلم الشرطة أول ما نلقى إرسال", "We will call the police as soon as we get a signal")
      yield 1
      Object.assign(pl, {x: 25.2, z: 32.4, yaw: Math.PI / 2, pitch: 0, duck: true, torch: false})
      w.lag[0] = pl.yaw
      w.canopy.forEach(l => l.on = 0)
      w.power = 0
      w.jeep.on = true
      w.jeep.m = M4.put(34.2, 0, 31.2, -Math.PI / 2 + .35)
      Object.assign(w.cop, {p: [32.2, 1.9, 31.2], on: 1, pulse: 5, dirty: true, moved: true})
      Object.assign(w.head, {p: [27, .75, 32.4], d: [1, -.04, -.06], dirty: true, moved: true})
      w.mine.off = F.away = true
      w.dash.on = true
      w.dash.m = M4.put(25.2, 0, 32.4, 0)
      engine.set(.2)
      yield w.fade(0, 2)
      yield .8
      w.from = {cop: [32, 1.6, 31.2]}
      yield w.say("cop", "وقّف على اليمين، وانزل من السيارة", "Pull over to the right and step out of the car")
      yield w.say("salem", "الحمد لله، هذي الدورية", "Thank God, it is the patrol")
      if (Object.keys(w.mem.notes || {}).length < 5) {
        yield w.say("badr", "فيه شي غلط، بس ما أدري وش هو", "Something is wrong, but I do not know what")
        yield w.ask(["الدورية تأشر لك توقف", "The patrol signals you to stop"], [["وقّف", "Stop"], ["لا توقف", "Do not stop"]], 9)
      } else {
        yield w.say("badr", "لوحتها خصوصي. نفس اللوحة اللي في الورقة", "It has a private plate. The same plate as on the paper")
        yield w.ask(["الدورية تأشر لك توقف", "The patrol signals you to stop"], [["وقّف", "Stop"], ["هذا أخوه. لا توقف", "That is his brother. Do not stop"]], 12)
      }
      const told = Object.keys(w.mem.notes || {}).length >= 5
      if (w.lastPick === 0) {
        engine.stop(.4)
        yield 1
        yield w.say("cop", "يا هلا. نوّرتوا الطريق", "Welcome. You light up the road")
        yield .5
        yield w.fade(1, 1.2)
        yield 1.2
        if (!w.mem.lost) w.award(2)
        return w.end({title: w.L("على اليمين", "Pulled over"), text: told ? w.L("عرفت اللوحة، ومع كذا وقفت له", "You knew the plate, and you stopped for him anyway") : w.L("طلعت من المحطة، وما انتبهت للوحة. الأوراق الخمس تقول لك مين هو", "You got out of the station but missed the plate. The five papers tell you who he is"), win: false})
      }
      engine.set(.6)
      yield w.say("badr", "تمسّك يا سالم", "Hold on, Salem")
      yield w.fade(1, 1.4)
      yield 1.5
      if (told) {
        yield w.say("badr", "وصلنا نقطة التفتيش الحقيقية، وعطيتهم رقم اللوحة والورقة", "We reached the real checkpoint, and I gave them the plate number and the paper")
        yield w.say("salem", "مسكوهم الاثنين قبل أذان الفجر", "They caught them both before the dawn prayer")
        w.award(4)
      } else yield w.say("badr", "لما رجعت الشرطة للمحطة، كان باب التبريد مفتوح من برا", "When the police went back to the station, the cold room door was open from the outside")
      if (!w.mem.lost) w.award(2)
      w.save(0)
      w.end(told ? {title: w.L("انتبهت للوحة", "You noticed the plate"), text: w.L("رجع سالم لأهله، وانمسك الأخوين", "Salem went home to his family, and both brothers were caught"), win: true} : {title: w.L("ما خليته", "You did not leave him"), text: w.L("طلعت إنت وسالم، بس أخوه فتح له الباب. الأوراق الخمس توصلك لنهاية أحسن", "You and Salem got out, but his brother let him go. The five papers lead to a better ending"), win: true})
    }
  ]
}
GAMES.station = api => walker(api, STATION)
MENU.station = pickUp("station", () => STATION.story, ["البس سماعات. محطة هادية آخر الليل، وعامل يبتسم ولابس بدلة مو حقته", "Wear headphones. A quiet station late at night, and a smiling attendant in a uniform that is not his"])
