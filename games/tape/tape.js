const MUD = {mat: "wall", tint: [.74, .58, .40]}, GYPS = {mat: "wall", tint: [.80, .74, .62]}, OLD = {mat: "wood", tint: [.62, .5, .4]}, BRASS = {mat: "steel", tint: [.95, .68, .28]}
const HOUSE = {
  bulb(w, x, y, z, o = {}) {
    const l = w.lamp({p: [x, y - .12, z], c: [4.2, 2.5, 1.15], r: 7, cone: .02, ...o})
    w.mesh.rod([x, 2.7, z], [x, y, z], .005, DARKER)
    w.mesh.at(x, y - .06, z, 0, () => w.mesh.lathe([[0, -.05], [.032, -.03], [.037, .01], [.015, .06], [0, .07]], {mat: "plastic", glow: 9, tint: [1, .66, .34], lamp: l.i + 1}, 10))
    return l
  },
  beams(m, x0, x1, z0, z1, across) {
    const y = 2.72, o = {mat: "wood", tint: [.5, .4, .32]}
    for (let q = (across ? z0 : x0) + .35; q < (across ? z1 : x1); q += .62) across ? m.rod([x0, y, q], [x1, y, q + .03], .062, o, 7) : m.rod([q, y, z0], [q + .03, y, z1], .062, o, 7)
  },
  cushion(m, x, z, ry, n = 2, tint = [.42, .08, .07]) {
    m.at(x, 0, z, ry, () => {
      m.box(0, 0, .12, n, .13, .72, {mat: "cloth", tint, bev: .04})
      m.box(0, .12, .12, n - .04, .012, .6, {mat: "rug", bev: .004})
      for (let i = 0; i < n; i++) m.at(-n / 2 + .5 + i, .13, -.17, 0, () => m.box(0, 0, 0, .94, .36, .16, {mat: "rug", bev: .05}), -.16)
      for (let i = 0; i <= n; i++) m.box(-n / 2 + i * (n - .24) / n + .12, .13, .2, .2, .18, .42, {mat: "cloth", tint: tint.map(v => v * .75), bev: .05})
    })
  },
  dallah(m, x, y, z, s = 1, ry = 0) {
    m.at(x, y, z, ry, () => {
      m.lathe([[0, 0], [.075, 0], [.085, .05], [.05, .14], [.045, .19], [.062, .23], [.055, .235], [.02, .29], [.012, .33], [0, .34]].map(p => p.map(v => v * s)), BRASS, 20)
      const P = q => q.map(p => p.map(v => v * s))
      m.pipe(P([[.06, .17, 0], [.12, .2, 0], [.17, .25, 0]]), .011 * s, BRASS)
      m.pipe(P([[-.055, .22, 0], [-.13, .2, 0], [-.13, .08, 0], [-.08, .04, 0]]), .009 * s, BRASS)
    })
  },
  jar: (m, x, y, z, s, tint) => m.at(x, y, z, 0, () => m.lathe([[0, 0], [.13, 0], [.24, .24], [.2, .46], [.11, .54], [.13, .6], [.09, .6], [.08, .5]].map(p => p.map(v => v * s)), {mat: "concrete", tint}, 14)),
  table(m, x, z, ry, w, d, h, tint = [.6, .5, .4]) {
    m.at(x, 0, z, ry, () => {
      const o = {mat: "wood", tint}
      m.box(0, h - .035, 0, w, .035, d, {...o, bev: .006})
      m.box(0, h - .11, 0, w - .08, .075, d - .08, o)
      for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(a * (w / 2 - .05), 0, b * (d / 2 - .05), .05, h - .03, .05, o)
    })
  },
  chest(m) {
    const o = {mat: "wood", tint: [.5, .26, .17]}
    m.box(0, .06, 0, 1.1, .44, .52, {...o, bev: .01})
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(a * .48, 0, b * .2, .08, .08, .08, o)
    for (const x of [-.5, 0, .5]) m.box(x, .07, .262, .045, .43, .006, BRASS)
    for (let i = 0; i < 26; i++) m.box(-.48 + i % 13 * .08, .14 + Math.floor(i / 13) * .26, .264, .014, .014, .01, BRASS)
    m.box(0, .36, .268, .1, .1, .014, BRASS)
  },
  lid(m) {
    m.box(0, 0, .27, 1.14, .07, .56, {mat: "wood", tint: [.55, .29, .19], bev: .016})
    for (const x of [-.5, 0, .5]) m.box(x, .068, .27, .045, .006, .55, BRASS)
  },
  recorder(m) {
    const k = {mat: "plastic", tint: [.10, .10, .105]}, c = {mat: "steel", tint: [.75, .74, .7]}
    m.box(0, 0, 0, .34, .085, .24, {...k, bev: .014})
    m.box(0, .083, .09, .33, .01, .055, {...c, bev: .003})
    for (let i = 0; i < 6; i++) m.box(-.125 + i * .05, .09, .09, .042, .016, .044, {mat: "plastic", tint: i ? [.2, .2, .21] : [.75, .06, .04], bev: .004})
    m.box(-.07, .085, -.035, .16, .008, .11, {mat: "plastic", tint: [.22, .2, .18], bev: .003})
    m.box(-.07, .092, -.035, .1, .003, .062, {mat: "paper", tint: [.9, .82, .62]})
    for (const x of [-.095, -.045]) m.cyl(x, .0945, -.04, .011, .003, {mat: "plastic", tint: [.02, .02, .02]}, 10)
    for (let i = 0; i < 7; i++) m.box(.095, .085, -.085 + i * .018, .11, .005, .008, {mat: "steel", tint: [.3, .3, .3]})
    m.pipe([[-.16, .05, -.12], [-.16, .07, -.17], [.16, .07, -.17], [.16, .05, -.12]], .008, c)
  },
  cassette(m, fit) {
    m.box(0, 0, 0, .1, .012, .064, {mat: "plastic", tint: [.16, .14, .13], bev: .002})
    m.quad([-.044, .0125, .026], [.044, .0125, .026], [.044, .0125, -.022], [-.044, .0125, -.022], {sheet: 0, fit}, [0, 1, 0])
  },
  racks(m, x, z, ry, w, seed, full = .95) {
    const r = seeded(seed), o = {mat: "wood", tint: [.46, .38, .3]}
    m.at(x, 0, z, ry, () => {
      for (const a of [-1, 1]) m.box(a * (w / 2), 0, 0, .03, 2.3, .16, o)
      for (let j = 0; j < 9; j++) {
        m.box(0, .08 + j * .25, 0, w, .02, .16, o)
        for (let u = -w / 2 + .03; u < w / 2 - .03; u += .0205) if (r() < full) {
          const v = r()
          m.box(u + .009, .1 + j * .25, .01 + r() * .012, .017, .108, .07, {mat: "plastic", tint: v > .8 ? [.6, .56, .46] : v > .5 ? [.32, .16, .1] : [.14, .14, .15]})
          if (v > .25) m.box(u + .009, .125 + j * .25, .05, .013, .05, .012, {mat: "paper", tint: [.85, .8, .66]})
        }
      }
    })
  },
  palm(m, x, z) {
    const r = seeded(5)
    for (let i = 0; i < 17; i++) m.at(x + Math.sin(i * .16) * .12, i * .26, z, i * .7, () => m.lathe([[0, 0], [.17 - i * .003, 0], [.21 - i * .003, .2], [.15, .27], [0, .27]], {mat: "wood", tint: [.5, .42, .32]}, 9))
    for (let i = 0; i < 15; i++) {
      const a = i / 15 * TAU + r() * .3, up = .3 + r() * .9, n = [-Math.sin(a), 0, Math.cos(a)], P = t => [x + .1 + Math.cos(a) * t * 1.9, 4.5 + up * Math.sin(t * 2.1) - t * t * .9, z + Math.sin(a) * t * 1.9], W = t => .3 * Math.sin((t + .6) / 7.6 * 3)
      for (let k = 0; k < 7; k++) {
        const p = P(k / 7), q = P((k + 1) / 7), a0 = W(k), a1 = W(k + 1)
        for (const s of [-1, 1]) m.quad(p, q, [q[0] + n[0] * s * a1, q[1] - a1 * .5, q[2] + n[2] * s * a1], [p[0] + n[0] * s * a0, p[1] - a0 * .5, p[2] + n[2] * s * a0], {mat: "cloth", tint: [.10, .14, .06], sway: 1.5})
      }
    }
  }
}

const TAPE = {
  id: "tape",
  pages: 6,
  humans: ["thing"],
  cast: {turki: ["تركي", "Turki"], uncle: ["عمي سعود", "Uncle Saud"], jad: ["جدي", "Grandfather"], kid: ["طفل", "A child"], it: ["الصوت", "The voice"], me: ["صوتك", "Your voice"]},
  creep: [
    w => w.S.play("floor", {p: w.behind(3.4, .1), vol: 1.2}),
    w => w.S.play("floor2", {p: w.behind(5, 2.7), vol: 1.4}),
    w => w.S.play("clunk", {p: w.behind(6, .8, 2), vol: 1}),
    w => w.S.play("w_behind", {p: w.behind(.7, 1.6, .5), vol: 1.1}),
    w => w.S.play("scrape", {p: w.behind(6, .3), vol: .7}),
    w => w.S.play("w_see", {p: w.behind(2, 1.8, -1), vol: 1.2}),
    w => w.S.play("bow", {vol: .4}),
    w => w.blink(.9),
    w => w.S.play("nails", {p: w.behind(3, 1, 1.4), vol: .9})
  ],
  build(w) {
    const m = w.mesh, {pl, flags: F} = w, gyps = {...GYPS, dado: 1, low: [.28, .40, .36], skirt: [.2, .13, .08]}, R = (id, x, z, ww, d, o = {}) => ({id, x, z, w: ww, d, h: 2.8, wall: {...MUD, dado: .9, low: [.60, .44, .30], skirt: [.3, .2, .13]}, floor: {mat: "concrete", tint: [.92, .80, .64]}, ceil: {mat: "wood", tint: [.34, .27, .2]}, ...o})
    w.sheet(0, c => {
      const dot = (x, y, a, b, from = 0) => {
        c.beginPath()
        c.ellipse(x, y, a, b, 0, from, TAU)
        c.fill()
      }
      ;[["المجلس", "2 رمضان"], ["غرفتي", "9 رمضان"], ["المطبخ", "2003"], ["المستودع", "20 شعبان"], ["تركي", "الليلة"], ["فاضي", ""], ["أم سعود", ""], ["لا تسمعه", ""]].forEach(([a, b], i) => {
        const x = i % 4 * 128, y = Math.floor(i / 4) * 128
        c.fillStyle = ["#e8dcbc", "#e3d3ac", "#dfd6c0"][i % 3]
        c.fillRect(x, y, 128, 128)
        c.fillStyle = i === 4 || i === 7 ? "#a11b12" : "#26406b"
        c.fillRect(x, y + 10, 128, 5)
        c.fillStyle = "#241c18"
        c.textAlign = "center"
        c.textBaseline = "middle"
        c.font = "700 30px Plex,sans-serif"
        c.fillText(a, x + 64, y + 52)
        c.font = "500 22px Plex,sans-serif"
        c.fillText(b, x + 64, y + 94)
      })
      const g = c.createLinearGradient(0, 256, 0, 512)
      g.addColorStop(0, "#9a8663")
      g.addColorStop(1, "#57462f")
      c.fillStyle = g
      c.fillRect(0, 256, 256, 256)
      c.fillStyle = "#2a2018"
      dot(98, 358, 23, 29)
      dot(168, 418, 17, 21)
      dot(98, 450, 52, 70)
      dot(168, 480, 32, 46)
      c.fillStyle = "#c9b48c"
      dot(98, 336, 32, 18, Math.PI)
      c.fillRect(66, 334, 10, 60)
      c.fillRect(120, 334, 10, 60)
      c.fillStyle = "#0e0a07"
      dot(224, 344, 8, 14)
      c.fillRect(214, 356, 20, 150)
      c.fillStyle = "#d9cfb4"
      c.fillRect(256, 256, 256, 256)
      c.fillStyle = "#8a1f17"
      c.fillRect(256, 256, 256, 54)
      c.fillStyle = "#f0e8d2"
      c.font = "700 34px Plex,sans-serif"
      c.fillText("رمضان", 384, 284)
      c.font = "600 22px Plex,sans-serif"
      for (let i = 0; i < 30; i++) {
        const x = 480 - i % 7 * 32, y = 336 + Math.floor(i / 7) * 36
        c.fillStyle = "#2b2320"
        c.fillText(String(i + 1), x, y)
        c.fillStyle = "rgba(160,27,18,.8)"
        if (i < 22) c.fillRect(x - 12, y - 2, 24, 3)
      }
      worn(c, 90, 6)
    })
    w.sheet(1, c => {
      c.fillStyle = "#cdbb94"
      c.fillRect(0, 0, 512, 512)
      const X = v => 256 + (v - 2.5) * 27, Z = v => 60 + (v + 3) * 22
      c.strokeStyle = "#2a2019"
      c.lineWidth = 4
      for (const [a, b, x, z] of [[2, 12, 4, 16], [0, 5, 7, 12], [0, 2, 7, 5], [-6, 8, 0, 13], [-5, 2, 0, 7], [7, 8, 11, 12], [7, 3, 11, 7], [0, -3, 4, 2], [4, -3, 8, 2]]) c.strokeRect(X(a), Z(b), (x - a) * 27, (z - b) * 22)
      c.strokeStyle = c.fillStyle = "#a11b12"
      c.lineWidth = 3
      for (const p of [[[5, 7], [1, 10], [-4, 10.5]], [[5, 10], [1, 4], [-3.6, 4.6]], [[2, 3], [6, 9.5], [9.8, 9]], [[1, 11], [6.5, 5.5], [9, 5]], [[3, 14], [1.5, 3], [1.5, 0], [6, -.5]]]) {
        const [a, b] = p.at(-1)
        c.beginPath()
        p.forEach(([x, z]) => c.lineTo(X(x), Z(z)))
        c.stroke()
        c.beginPath()
        c.arc(X(a), Z(b), 8, 0, TAU)
        c.stroke()
      }
      c.textAlign = "center"
      c.font = "700 27px Plex,sans-serif"
      c.fillText("يمشي مع الشريط ويوقف معه", 256, 36)
      worn(c, 120, 21)
    })
    w.sheet(2, c => {
      c.fillStyle = "#b89468"
      c.fillRect(0, 0, 512, 512)
      const q = seeded(3)
      c.textAlign = "center"
      for (let i = 0; i < 46; i++) {
        c.save()
        c.translate(40 + q() * 432, 30 + q() * 460)
        c.rotate((q() - .5) * .5)
        c.fillStyle = `rgba(28,16,10,${.45 + q() * .5})`
        c.font = `700 ${22 + q() * 30}px Plex,sans-serif`
        c.fillText(["يسمع", "لا ترد عليه", "يسمع", "اسكت"][i % 4], 0, 0)
        c.restore()
      }
      worn(c, 120, 2)
    })
    w.lay({
      rooms: [
        R("yard", 0, 5, 7, 7, {sky: true, h: 3.3, floor: {mat: "sand", tint: [.9, .9, .9]}, surf: "sand"}), R("liwan", 0, 2, 7, 3), R("hall", 2, 12, 2, 4), R("majlis", -6, 8, 6, 5, {wall: gyps}), R("jad", -5, 2, 5, 5, {wall: {...gyps, low: [.34, .25, .18]}}),
        R("kitchen", 7, 8, 4, 4, {wall: {mat: "tile", tint: [.78, .78, .66], dado: 1.3, low: [.5, .62, .58], lowMat: "tile"}, floor: {mat: "tile", tint: [.6, .56, .5], wet: .5}}), R("store", 7, 3, 4, 4, {floor: {mat: "concrete", tint: [.7, .62, .5]}}),
        R("salma", 0, -3, 4, 5, {wall: {...gyps, low: [.42, .24, .22]}}), R("back", 4, -3, 4, 5, {wall: MUD, floor: {mat: "sand", tint: [.7, .66, .6]}})
      ],
      open: [...[0, 1, 2, 3, 4, 5, 6].map(x => ({x, z: 5, s: "n", top: 2.5})), {x: 2, z: 12, s: "n", top: 2.4}, {x: 3, z: 12, s: "n", top: 2.4}, {x: 4, z: -1, s: "w", top: 2}],
      doors: [
        {x: 2, z: 16, s: "n", id: "gate", mat: "wood", tint: [.46, .34, .25], locked: true}, {x: 0, z: 10, s: "w", id: "majlis", mat: "wood", tint: [.5, .4, .3], flip: 1}, {x: 0, z: 3, s: "w", id: "jad", mat: "wood", tint: [.34, .42, .38], flip: 1, locked: true, creak: "creak2"},
        {x: 7, z: 9, s: "w", id: "kitchen", tint: [.5, .52, .42], locked: true}, {x: 7, z: 5, s: "w", id: "store", tint: [.36, .25, .18], locked: true, creak: "creak2"}, {x: 1, z: 2, s: "n", id: "salma", mat: "wood", tint: [.5, .34, .34], locked: true}
      ],
      wins: [{x: 0, z: 11, s: "w", bars: true}, {x: 0, z: 8, s: "w", bars: true}, {x: -5, z: 5, s: "w"}]
    })
    const {bulb, beams, table, cushion, dallah, jar, racks, cassette} = HOUSE
    w.moon = w.lamp({p: [5.6, 9.5, 14.5], d: [-.2, -.82, -.55], c: [15, 20, 31], r: 18, cone: .62, free: true})
    w.lamp({p: [-9, 4.4, 5.6], d: [1, -.5, -.05], c: [10, 13, 20], r: 13, cone: .75, free: true})
    bulb(w, 3, 2.3, 14, {c: [2.2, 1.3, .6], flick: .25})
    bulb(w, 3.5, 2.35, 3.4, {c: [3.4, 2, .95], flick: .1})
    bulb(w, -3, 2.25, 10.5, {c: [5, 3, 1.4], r: 8})
    bulb(w, -2.4, 2.2, 4.4, {flick: .3})
    bulb(w, 8.8, 2.2, 5, {c: [3.2, 1.9, .9], flick: .5})
    bulb(w, 2, 2.25, -.6, {c: [3.4, 1.9, 1], flick: .2})
    bulb(w, 6, 2.2, -.5, {c: [4.2, 1.9, .8], flick: .15})
    w.lKit = w.tube(9, 10, {c: [2.6, 3.1, 2.8], flick: .45})
    w.fire = w.lamp({p: [6.1, 1.05, 11], d: [0, 1, 0], c: [9, 3.4, .8], r: 8, cone: -.6, on: 0, free: true, flick: .5})
    w.led = w.lamp({p: [0, -5, 0], d: [0, 1, 0], c: [1.5, .35, .12], r: 2.2, cone: -.4, on: 0, free: true})
    for (const a of [[2, 4, 12, 16, 1], [-6, 0, 8, 13, 0], [-5, 0, 2, 7, 0], [0, 7, 2, 5, 0], [7, 11, 3, 7, 1], [0, 4, -3, 2, 1], [4, 8, -3, 2, 1]]) beams(m, ...a)

    for (const x of [2.33, 4.66]) {
      m.at(x, 0, 5, 0, () => m.lathe([[0, 0], [.26, 0], [.26, .12], [.19, .2], [.17, 2.2], [.24, 2.4], [.24, 2.52], [0, 2.52]], MUD, 14))
      w.solid(x, 5, .42, .42, true)
    }
    m.at(5.1, 0, 7.5, 0, () => {
      m.lathe([[.5, 0], [.72, 0], [.72, .7], [.66, .76], [.52, .76], [.5, .7], [.5, 0]], {mat: "concrete", tint: [1, .86, .68]}, 20)
      m.at(0, .5, 0, 0, () => m.lathe([[0, 0], [.5, 0]], {mat: "plastic", tint: [.01, .012, .015]}, 16))
      for (const s of [-1, 1]) m.rod([s * .62, .6, 0], [s * .62, 1.9, 0], .05, OLD)
      m.rod([-.75, 1.86, 0], [.75, 1.86, 0], .045, OLD)
      m.rod([0, 1.84, 0], [0, 1.1, 0], .009, {mat: "cloth", tint: [.6, .5, .35]})
      m.at(0, .86, 0, 0, () => m.lathe([[0, 0], [.09, 0], [.13, .24], [.12, .24], [.08, .02]], {mat: "steel", tint: [.5, .5, .5]}, 12))
    })
    w.solid(5.1, 7.5, 1.35, 1.35)
    m.at(6.15, 0, 11.1, 0, () => m.lathe([[.46, 0], [.5, 0], [.5, .35], [.4, .68], [.27, .8], [.22, .8], [.3, .6], [.36, .3], [.36, .12], [0, .1]], {mat: "concrete", tint: [.7, .46, .32]}, 18))
    w.solid(6.15, 11.1, 1, 1)
    HOUSE.palm(m, 1.1, 6.6)
    w.solid(1.1, 6.6, .4, .4)
    m.rod([0, 2.05, 8.9], [3, 2.05, 8.9], .006, {mat: "cloth", tint: [.6, .6, .55]})
    m.rod([3, 0, 8.9], [3, 2.1, 8.9], .03, {mat: "rust"})
    w.solid(3, 8.9, .1, .1)
    PROP.drape(m, [[.35, 8.9], [1.35, 8.9]], .55, 2.0, [.62, .58, .5], 22)
    PROP.drape(m, [[1.7, 8.9], [2.6, 8.9]], .9, 2.0, [.35, .12, .1], 22)
    for (const [x, z, s] of [[.5, 11.5, 1], [6.5, 5.5, .8], [6.6, 9, .7]]) jar(m, x, 0, z, s, [.8, .5, .34])
    m.at(4.4, 0, 11.65, .1, () => m.box(0, 0, 0, .8, .42, .5, {mat: "paper", tint: [.52, .38, .24], bev: .01}))
    w.solid(4.4, 11.65, .8, .5)

    m.box(2.06, 1.2, 14, .1, .5, .36, {mat: "steel", tint: [.5, .52, .5], bev: .01})
    for (let i = 0; i < 4; i++) m.box(2.12, 1.4, 13.88 + i * .08, .02, .1, .04, DARKER)
    w.lever = w.part(m => m.box(0, -.05, 0, .05, .1, .05, {mat: "plastic", tint: [.8, .1, .06], bev: .008}))
    table(m, 3.68, 13.2, 0, .5, .8, .74)
    w.solid(3.68, 13.2, .5, .8)
    PROP.sign(m, 0, 3.9, 1.35, 14.6, -Math.PI / 2, .42, .42, [.5, .5, 1, 1])

    m.quad([-5.2, .006, 12.2], [-.7, .006, 12.2], [-.7, .006, 8.8], [-5.2, .006, 8.8], {mat: "rug"}, [0, 1, 0])
    cushion(m, -3.4, 8.45, 0, 4)
    w.solid(-3.4, 8.5, 4, .8)
    cushion(m, -5.6, 11.9, Math.PI / 2, 1)
    w.solid(-5.6, 11.9, .8, 1)
    m.box(-2.6, 0, 12.62, 2.2, .34, .7, {mat: "concrete", tint: [1, .88, .7], bev: .02})
    m.box(-2.6, .34, 12.5, .7, .02, .4, {mat: "concrete", tint: [.12, .1, .09]})
    w.solid(-2.6, 12.62, 2.2, .7)
    for (let i = 0; i < 3; i++) m.box(-2.6, 1 + i * .36, 12.82, 2, .03, .22, {mat: "wood", tint: [.5, .38, .28]})
    for (let i = 0; i < 6; i++) dallah(m, -3.4 + i * .32, 1.03 + (i % 2) * .36, 12.8, .55 + (i * 7 % 3) * .12, i)
    dallah(m, -1.75, .34, 12.5, 1.15, 2.4)
    table(m, -5.45, 10.2, Math.PI / 2, .7, .46, .5)
    w.solid(-5.45, 10.2, .46, .7)
    PROP.crt(m, -5.5, .5, 8.75, .9, 0, 0)
    m.box(-5.5, 0, 8.7, .55, .5, .5, OLD)
    w.solid(-5.5, 8.7, .6, .6)
    PROP.sign(m, 0, -.8, 1.35, 12.9, Math.PI, .4, .4, [.5, .5, 1, 1])
    w.photo = w.part(m => PROP.sign(m, 0, 0, 0, 0, 0, .52, .52, [0, .5, .5, 1]))
    w.photo.m = M4.put(-2.2, 1.35, 8.1, 0)
    w.pot = w.part(m => dallah(m, 0, 0, 0, .9))
    w.pot.m = M4.put(-3.3, .34, 12.5, 1)
    w.cane = w.part(m => m.pipe([[0, 0, 0], [0, .86, 0], [.03, .92, 0], [.1, .93, 0], [.13, .88, 0]], .012, {mat: "wood", tint: [.5, .34, .22]}))
    w.cane.m = M4.put(.16, 0, 2.5, .6)

    m.at(-3.85, 0, 2.75, 0, () => {
      const o = {mat: "wood", tint: [.5, .36, .26]}
      m.box(0, .22, 0, 2, .12, 1, {...o, bev: .01})
      for (const a of [-1, 1]) m.box(a, 0, 0, .06, a < 0 ? 1.05 : .7, 1.02, {...o, bev: .01})
      m.box(0, .33, 0, 1.9, .17, .92, {mat: "cloth", tint: [.5, .46, .38], bev: .05})
      m.box(-.7, .5, 0, .4, .12, .66, {mat: "cloth", tint: [.66, .62, .52], bev: .05})
      m.box(.35, .48, 0, 1.2, .05, .96, {mat: "rug", bev: .02})
    })
    w.solid(-3.85, 2.75, 2.1, 1.05)
    table(m, -4.6, 4.75, Math.PI / 2, 1.1, .6, .75)
    w.solid(-4.6, 4.75, .62, 1.1)
    m.at(-4.72, .75, 5.12, 1.3, () => {
      m.box(0, 0, 0, .34, .2, .16, {mat: "wood", tint: [.6, .4, .3], bev: .02})
      m.box(0, .02, .082, .3, .1, .006, {mat: "cloth", tint: [.5, .4, .25]})
      for (const a of [-.1, .1]) m.rod([a, .155, .08], [a, .155, .1], .018, BRASS, 12)
    })
    PROP.cabinet(m, -1.5, 2.36, 0, 1.3, 2.05, .5, [.36, .27, .2])
    w.solid(-1.5, 2.36, 1.3, .55)
    const chest = w.part(HOUSE.chest), lid = w.part(HOUSE.lid)
    chest.m = M4.put(-2.7, 0, 6.6, Math.PI)
    w.setLid = a => lid.m = M4.put(-2.7, .5, 6.86, Math.PI, -a)
    w.setLid(0)
    w.solid(-2.7, 6.6, 1.15, .6)
    m.quad([-3.6, .006, 6.1], [-1, .006, 6.1], [-1, .006, 3.7], [-3.6, .006, 3.7], {mat: "rug"}, [0, 1, 0])
    for (const s of [0, .1]) m.at(-2.6 + s * 2.4, 0, 3.45, .2 + s, () => m.box(0, 0, 0, .1, .035, .27, {mat: "cloth", tint: [.2, .13, .08], bev: .014}))

    m.box(9.2, 0, 8.36, 3.4, .86, .6, {mat: "paint", tint: [.5, .56, .48], bev: .008})
    m.box(9.2, .86, 8.37, 3.44, .04, .64, {mat: "concrete", tint: [.9, .88, .82], bev: .008})
    for (let i = 0; i < 5; i++) m.box(7.85 + i * .68, .08, 8.67, .62, .7, .02, {mat: "paint", tint: [.46, .52, .44], bev: .006})
    w.solid(9.2, 8.36, 3.44, .66)
    m.box(8.2, .9, 8.36, .6, .07, .5, {mat: "steel", tint: [.4, .4, .4], bev: .01})
    m.at(8.05, .97, 8.36, 0, () => m.lathe([[0, 0], [.13, 0], [.14, .14], [.15, .145], [.14, .15], [.02, .18], [.015, .21], [0, .21]], {mat: "steel", tint: [.6, .6, .58]}, 18))
    m.box(10.55, 0, 11.6, .74, 1.65, .66, {mat: "plastic", tint: [.66, .64, .52], bev: .04})
    m.box(10.2, .9, 11.25, .03, .4, .03, STEEL)
    w.solid(10.55, 11.6, .8, .7)
    PROP.cabinet(m, 7.62, 11.62, Math.PI, 1, 2.1, .66, [.42, .46, .38])
    w.solid(7.62, 11.65, 1, .66)
    table(m, 9.3, 10.6, .1, 1.1, .7, .74)
    w.solid(9.3, 10.6, 1.15, .75)
    m.box(9, 1.6, 8.2, 2.9, .03, .24, OLD)
    for (let i = 0; i < 7; i++) m.at(7.9 + i * .36, 1.63, 8.2, 0, () => m.lathe([[0, 0], [.06, 0], [.065, .13], [.05, .16], [.055, .2], [0, .2]], {mat: "plastic", tint: [[.4, .2, .08], [.5, .42, .2], [.3, .12, .08]][i % 3]}, 12))

    for (const [x, z, ry, a] of [[9.1, 3.34, 0, 3.6], [10.68, 5.3, -Math.PI / 2, 3]]) {
      m.at(x, 0, z, ry, () => {
        for (let i = 0; i < 4; i++) m.box(0, .12 + i * .52, 0, a, .03, .45, OLD)
        for (const k of [-a / 2 + .03, a / 2 - .03]) for (const q of [-.2, .2]) m.box(k, 0, q, .05, 1.9, .05, OLD)
        const q = seeded(Math.round(x * 10))
        for (let i = 0; i < 4; i++) for (let u = -a / 2 + .25; u < a / 2 - .2; u += .34 + q() * .22) if (q() > .2) q() > .4 ? m.at(u, .15 + i * .52, 0, (q() - .5) * .4, () => m.box(0, 0, 0, .24 + q() * .1, .16 + q() * .16, .3, {mat: "paper", tint: [.46 + q() * .2, .34 + q() * .1, .2], bev: .006})) : jar(m, u, .15 + i * .52, 0, .5, [.7, .46, .32])
      })
      ry ? w.solid(x, z, .5, a) : w.solid(x, z, a, .5)
    }
    m.box(9, 0, 5.2, .8, .56, .56, {mat: "wood", tint: [.5, .4, .3], bev: .01})
    w.solid(9, 5.2, .8, .56)
    m.at(7.6, 0, 6.5, .5, () => m.box(0, 0, 0, .55, .5, .5, {mat: "paper", tint: [.5, .36, .22], bev: .01}))
    w.solid(7.6, 6.5, .6, .6)

    const robe = w.part(m => {
      PROP.cabinet(m, 0, 0, 0, 1.34, 2.14, .44, [.26, .15, .11])
      m.box(0, .95, .24, .42, .8, .006, {mat: "steel", tint: [.5, .52, .52], bev: .002})
    }), robeWall = w.solid(3.74, -.5, .46, 1.34, true)
    w.slide = z => {
      robe.m = M4.put(3.72, 0, z, -Math.PI / 2)
      Object.assign(robeWall, {z0: z - .67, z1: z + .67})
      w.grid = null
      w.lamps.forEach(l => Math.hypot(l.p[0] - 4, l.p[2]) < l.r && (l.dirty = true))
    }
    w.slide(-.5)
    table(m, .55, -.9, Math.PI / 2, 1.1, .56, .74)
    w.solid(.55, -.9, .6, 1.1)
    m.at(.5, .74, -1.05, Math.PI / 2, () => {
      const k = {mat: "steel", tint: [.07, .07, .075]}
      m.box(0, 0, 0, .46, .05, .2, {...k, bev: .01})
      m.box(.15, .05, 0, .1, .24, .1, {...k, bev: .02})
      m.box(-.02, .24, 0, .4, .075, .09, {...k, bev: .02})
      m.box(-.18, .08, 0, .07, .2, .08, {...k, bev: .016})
      m.rod([-.18, .02, 0], [-.18, .1, 0], .005, STEEL)
      m.at(.24, .22, 0, 0, () => PROP.ring(m, .07, .009, BRASS, 18))
    })
    for (let i = 0; i < 6; i++) m.box(1.9 + (i % 2) * .03, i * .13, -2.55, 1.5, .125, .76, {mat: i % 2 ? "rug" : "cloth", tint: [[.5, .14, .12], [.3, .34, .42], [.55, .5, .4]][i % 3], bev: .05})
    w.solid(1.9, -2.55, 1.55, .8)
    w.haunt(w.part(m => {
      m.rod([0, 0, 0], [0, .8, 0], .022, OLD)
      for (let i = 0; i < 3; i++) m.rod([0, .1, 0], [Math.cos(i * 2.1) * .24, 0, Math.sin(i * 2.1) * .24], .015, OLD)
      m.lathe([[0, .78], [.15, .8], [.17, .95], [.12, 1.12], [.18, 1.32], [.17, 1.45], [.06, 1.5], [.05, 1.58], [0, 1.58]], {mat: "cloth", tint: [.6, .55, .45]}, 16)
      PROP.drape(m, [[-.18, .19], [.18, .19], [.2, -.17], [-.2, -.17], [-.18, .19]], .3, 1.4, [.12, .16, .2], 26)
    }), [[3.3, 1.5, -2.4], [.6, 1.3, 2.4], [3.2, -2, -.5]], .4)
    w.haunt(w.part(m => PROP.chair(m, 0, 0, 0, [.28, .16, .1])), [[6.5, 4.4, -1.6], [.45, 4.3, 1.4], [6.5, 2.5, -2.2]], .42)

    racks(m, 6, -2.88, 0, 3.6, 4)
    racks(m, 6, 1.88, Math.PI, 3.6, 9, .85)
    w.solid(6, -2.88, 3.6, .24, true)
    w.solid(6, 1.88, 3.6, .24, true)
    table(m, 7.4, -.5, Math.PI / 2, 1.3, .7, .75)
    w.solid(7.4, -.5, .72, 1.3)
    PROP.sign(m, 1, 7.9, 1.05, -.5, -Math.PI / 2, 1.3, 1.15, [0, 0, 1, 1], {bare: true})
    for (const z of [-2, 1]) PROP.sign(m, 2, 7.9, .6, z, -Math.PI / 2, 1.2, 1.4, [0, 0, 1, 1], {bare: true})
    PROP.sign(m, 2, 4.1, .5, -2, Math.PI / 2, 1.3, 1.4, [0, 0, 1, 1], {bare: true})
    PROP.papers(m, 7.4, .752, 0, 6, .3, 7)
    for (let i = 0; i < 14; i++) m.at(5 + (i * 37 % 20) / 10, .002, -1.6 + (i * 53 % 30) / 10, i, () => cassette(m, [.25 * (i % 4), .25, .25 * (i % 4) + .25, .5]))
    for (let i = 0; i < 9; i++) m.pipe(Array.from({length: 8}, (_, k) => [4.9 + (i * 29 % 20) / 10 + Math.sin(k * 1.7 + i) * .16, .008, -1.6 + (i * 41 % 28) / 10 + k * .08 + Math.cos(k + i) * .05]), .0025, {mat: "plastic", tint: [.1, .05, .03]})
    table(m, 5.9, 2.42, 0, .9, .5, .72)
    w.solid(5.9, 2.42, .9, .5)

    w.deck = w.part(HOUSE.recorder)
    w.deck2 = w.part(HOUSE.recorder)
    w.deck2.m = M4.put(7.3, .75, -.5, -Math.PI / 2)
    w.deck2.p = [7.3, .84, -.5]
    w.setDeck = (x, y, z, ry) => {
      w.deck.on = y > -2
      w.deck.p = [x, y + .09, z]
      w.deck.m = M4.put(x, y, z, ry)
    }
    w.setDeck(-5.4, .5, 10.2, Math.PI / 2)
    w.boxOf = w.part(m => {
      m.box(0, 0, 0, .3, .12, .24, {mat: "paper", tint: [.52, .38, .24], bev: .008})
      for (let i = 0; i < 5; i++) m.at(-.1 + i * .05, .115 + i * .004, 0, i, () => cassette(m, [.25 * (i % 4), 0, .25 * (i % 4) + .25, .25]))
    }, {on: false})
    w.boxOf.m = M4.put(5.65, .72, 2.4, .2)

    w.mother = w.figure("thing")
    Object.assign(w.mother, {near: .92, lift: -.22, shine: 0})
    w.body = w.solid(-90, -90, .1, .1)
    const {note} = w
    note("n1", [3.66, .78, 13.1], ["عقد البيع", "The sale contract"], ["بيت طين، تسع غرف، في حي الجادة.\nالمالك المرحوم مبارك.\nيستلم المشتري البيت الصبح، بكل اللي فيه.\nملاحظة بخط اليد: المشتري سأل عن الصوت، وقلنا له مواسير.", "Mud house, nine rooms, Al Jadah quarter.\nOwner: the late Mubarak.\nThe buyer takes the house in the morning, with everything in it.\nHandwritten: the buyer asked about the noise. We told him it was the pipes."])
    note("n2", [-4.5, .78, 4.35], ["تقرير الطبيب", "The doctor's report"], ["المريض مبارك يقول إنه يسمع خطوات في بيته كل ليلة.\nسمعه سليم، وعقله سليم.\nطلبت منه يجيب لي تسجيل.\nسمعته. ما أبيه يجيب لي ثاني.", "The patient, Mubarak, says he hears footsteps in his house every night.\nHis hearing is fine. His mind is fine.\nI asked him to bring me a recording.\nI listened to it. I do not want him to bring another."])
    note("n3", [-2.5, .5, 6.6], ["رسالة لتركي", "A letter to Turki"], ["يا تركي\nقلت لأبوك لا يجيبك، وزعلت مني، وأدري.\nآخر مرة نمت عندي، لقيته واقف فوق راسك يسمع نفسك.\nما أبيه يحفظك.\nجدك", "Turki\nI told your father to stop bringing you. You were hurt, I know.\nThe last night you slept here I found it standing over you, listening to you breathe.\nI did not want it to learn you.\nYour grandfather"], () => F.chest)
    note("n4", [9.25, .6, 5.35], ["كشف الأشرطة", "The tape list"], ["كل شريط لازم أبدأه بالتاريخ واسمي.\nهو يقلد صوتي، ويحفظ كلامي كله، بس التاريخ ما يعرفه.\nالشريط اللي ما فيه تاريخ، مو أنا.", "Every tape starts with the date and my name.\nIt copies my voice and remembers all my words, but it does not know the date.\nIf a tape has no date, that is not me."], () => F.store)
    note("n5", [.6, .78, -.55], ["ورقة أم سعود", "Um Saud's page"], ["البارح ناداني مبارك من الحوش، قال تعالي يا سلمى.\nوقمت له.\nوأنا عند الباب لفيت، ومبارك نايم في فراشه.", "Last night Mubarak called me from the yard. Come here, Salma, he said.\nI got up to go to him.\nAt the door I turned around, and Mubarak was asleep in his bed."], () => F.salma)
    note("n6", [7.8, 1.55, -.5], ["خريطة الجد", "Grandfather's map"], ["أربعين سنة وأنا أسجل.\nيمشي مع الشريط، ويوقف معه، ويرجع معه.\nما هو ساكن البيت. هو ساكن الصوت.\nولو سمعه غيري، راح معه.", "Forty years I have been recording.\nIt walks with the tape, stops with it, and goes back with it.\nIt does not live in the house. It lives in the sound.\nAnd if someone else listens, it goes with them."], () => F.back)
    Object.assign(pl, {x: 3, z: 15.2, yaw: 0, has: true, torch: true})
    Object.assign(w, {mist: .22, expo: 1.5, grime: .9, amb: [.0042, .0040, .0046], fog: [.0013, .0013, .0017], dust: 420})
    w.S.play("drone2", {vol: .13, rate: .55, loop: true})
    w.S.play("air", {p: [3.5, 3, 8.5], vol: .35, rate: .7, loop: true})
    w.S.play("clock", {p: [-2, 1.8, 12.8], vol: .35, loop: true})
  },
  enter(w, k, first) {
    const {pl, flags: F, doors: D} = w, at = (x, z, yaw) => first && Object.assign(pl, {x, z, yaw, pitch: 0}), dark = k < 1 || k > 4
    w.unreel?.()
    Object.assign(w, {hold: false, slow: 1, fear: 0, hid: null, only: null, from: null, unreel: null, weak: false, power: dark ? 0 : 1})
    Object.assign(F, {hunt: false, caught: false})
    w.lever.m = M4.put(2.14, dark ? 1.34 : 1.56, 14.22)
    D.gate.locked = () => w.say("turki", "ما أقدر أطلع الحين", "I cannot leave yet")
    if (k >= 1) {
      w.photo.on = w.pot.on = w.cane.on = false
      D.jad.locked = false
      at(-4.3, 10.2, -1.57)
    }
    if (k >= 2) {
      F.chest = 1
      w.setLid(1.25)
      D.kitchen.locked = false
      w.setDeck(0, -9, 0, 0)
      at(-2.7, 5.6, 1.57)
    }
    if (k >= 3) {
      F.store = 1
      D.store.locked = false
      at(5.4, 10.4, 0)
    }
    if (k >= 4) {
      F.salma = 1
      D.salma.locked = false
      at(8.2, 5.8, -1.57)
    }
    if (k >= 5) {
      F.back = 1
      w.slide(.95)
      w.boxOf.on = true
      w.setDeck(6.15, .72, 2.42, 0)
      at(3, 13.6, 0)
    }
    if (first && w.dark > .9) w.fade(0, 2.5)
  },
  tick(w, dt, now) {
    const {pl, flags: F, mother: M} = w
    if (!F.hunt) return
    w.fear += (clamp(1.2 - M.far / 9, .3, 1) - w.fear) * Math.min(1, dt * 2)
    if (now < (F.calm || 0)) return
    if (now > (F.pathAt || 0)) {
      F.path = w.nav([M.p[0], M.p[2]], [pl.x, pl.z])
      F.pathAt = now + .35
    }
    while (F.path[1] && Math.hypot(F.path[0][0] - M.p[0], F.path[0][1] - M.p[2]) < .3) F.path.shift()
    const t = F.path[0]
    if (t) {
      const d = [t[0] - M.p[0], t[1] - M.p[2]], l = Math.hypot(...d) || 1, s = Math.min(l, dt * 2.75)
      M.run = "chase"
      M.put(M.p[0] + d[0] / l * s, M.p[2] + d[1] / l * s, Math.atan2(d[0], d[1]))
      F.step = (F.step || 0) + s
      if (F.step > .8) {
        F.step = 0
        tread(w, 1.3)
      }
    }
    if (M.far < .95) F.caught = true
  }
}
const tread = (w, vol) => {
  const [x, , z] = w.mother.p, n = () => 1 + Math.floor(Math.random() * 3)
  w.S.play("bare" + n(), {p: [x, .1, z], vol, rate: .72})
  if (Math.random() > .7) w.S.play("crack" + n(), {p: [x, 1.7, z], vol: vol * .85})
}
const reel = (w, o) => {
  const {S, pl, flags: F, mother: M} = w, way = [o.from, ...w.nav(o.from, o.to)], legs = way.slice(1).map((p, i) => Math.hypot(p[0] - way[i][0], p[1] - way[i][1])), long = legs.reduce((a, b) => a + b, 0), at = [...(o.deck || w.deck).p], t = {i: 0, u: 0, s: 0, on: false, o, long}
  let hiss = null, spin = null, still = 0, step_ = 0
  w.from = {jad: at, kid: at, it: at, me: at}
  const quiet = () => {
    hiss?.stop()
    spin?.stop()
    hiss = spin = null
    w.led.on = 0
  }
  const clunk = () => S.play("clunk", {p: at, vol: 1.2})
  const freeze = () => {
    M.act = "still"
    M.frozen = still = w.now
  }
  const stop = () => {
    t.on = false
    t.wait = null
    quiet()
    clunk()
    w.cut()
    freeze()
  }
  const place = (s, dt) => {
    let l = s, i = 0
    while (i < legs.length - 1 && l > legs[i]) l -= legs[i++]
    const a = way[i], b = way[i + 1], k = clamp(l / (legs[i] || 1), 0, 1), x = a[0] + (b[0] - a[0]) * k, z = a[1] + (b[1] - a[1]) * k, r = Math.atan2(b[0] - a[0], b[1] - a[1]), q = r - M.ry
    step_ += dt ? Math.hypot(x - M.p[0], z - M.p[2]) : 0
    M.put(x, z, dt ? M.ry + Math.atan2(Math.sin(q), Math.cos(q)) * Math.min(1, dt * 6) : r)
    if (step_ > .62) {
      step_ = 0
      tread(w, 1.1)
    }
    if (dt) for (const d of w.allDoors) if (!d.to && !d.locked && Math.hypot(d.mid[0] - x, d.mid[2] - z) < .9) d.open(true)
  }
  const play = () => {
    t.on = true
    clunk()
    hiss = S.play("hiss", {p: at, vol: .8, loop: true})
    Object.assign(w.led, {p: [at[0], at[1] + .12, at[2]], on: 1, dirty: true})
    M.act = "auto"
    M.run = "walk"
    if (M.on) return
    place(0)
    M.on = true
  }
  const main = w.item([...at], () => t.on ? t.jam ? ["الزر معلق", "The button is stuck"] : ["وقف الشريط", "Stop the tape"] : t.s ? ["كمل الشريط", "Keep playing"] : ["شغل الشريط", "Play the tape"], () => {
    if (t.on && t.jam) return S.play("locked", {p: at, vol: .8})
    t.on ? stop() : play()
  }, {r: .12, if: () => !t.end && !t.back})
  const side_ = o.side || [0, .24], back = w.item([at[0] + side_[0], at[1], at[2] + side_[1]], ["رجع الشريط", "Rewind"], () => {
    t.back = true
    t.i = t.u = 0
    spin = S.play("rewind", {p: at, vol: .9, loop: true})
  }, {r: .08, if: () => !t.on && !t.end && !t.back && t.s > .2})
  w.unreel = () => {
    quiet()
    w.cut()
    t.dead = true
    w.items = w.items.filter(i => i !== main && i !== back)
    w.body.x0 = w.body.x1 = -90
    M.on = false
    w.fear = 0
  }
  const step = dt => {
    if (t.dead || F.caught) return true
    Object.assign(w.body, M.on && !t.on && !t.back && M.far > .62 ? {x0: M.p[0] - .22, x1: M.p[0] + .22, z0: M.p[2] - .22, z1: M.p[2] + .22} : {x0: -90, x1: -90})
    if (M.on) w.fear += (clamp(t.on ? 1.1 - M.far / 8 : .35 - M.far / 20, 0, .9) - w.fear) * Math.min(1, dt * 2)
    if (t.back) {
      t.s = Math.max(0, t.s - dt * Math.max(4, long * .4))
      M.run = "walk"
      M.act = "auto"
      place(t.s, dt)
      if (t.s) return
      t.back = false
      quiet()
      clunk()
      return freeze()
    }
    if (!t.on) {
      if (!M.on || M.seen) still = w.now
      else if (w.now - still > 1.6) {
        still = w.now
        if (t.end && M.far > 2) {
          M.on = false
          w.fear = 0
        } else if (M.far > 1.2) {
          const r = Math.atan2(pl.x - M.p[0], pl.z - M.p[2])
          if (Math.abs(Math.sin((r - M.ry) / 2)) > .12) {
            M.put(M.p[0], M.p[2], r)
            M.lean = Math.random() > .5 ? .7 : -.7
            S.play("crack2", {p: [M.p[0], 1.8, M.p[2]], vol: 1})
          }
        }
      }
      return t.end && !M.on
    }
    const c = o.cues[t.i], a = o.cues[t.i - 1]?.k || 0
    if (!t.wait) {
      t.u = 0
      c.run?.(at)
      t.est = c.say ? 1.2 + c.say[1].length * .07 : c.t || 2
      t.wait = c.say ? w.say(...c.say) : () => t.u >= 1
    }
    t.u += dt / t.est
    t.s = Math.max(t.s, (a + (c.k - a) * Math.min(1, t.u)) * long)
    place(t.s, dt)
    if (!w.hid && M.far < 1) F.caught = true
    if (w.hid) {
      F.nerve = M.far < 2.4 && !w.quiet ? (F.nerve || 0) + dt : 0
      if (F.nerve > 3 || M.far < 4 && w.gasped > w.now - .4) F.caught = true
    }
    if (!t.wait()) return
    t.wait = null
    if (c.got) t.got = true
    if (++t.i < o.cues.length) return
    stop()
    t.end = true
    if (o.jam || Math.hypot(pl.x - at[0], pl.z - at[2]) < 9) {
      w.mem.ends = {...w.mem.ends, [o.id]: 1}
      w.hint("سمعت الشريط لين آخره", "You heard the tape to its end")
    }
  }
  w.also(function* () {
    while (true) {
      yield step
      if (!F.caught) return
      quiet()
      w.cut()
      yield* snatch(w, ["وقفه قبل لا يوصلك", "Stop it before it reaches you", "jad"])
      F.caught = false
      F.nerve = 0
      Object.assign(t, {i: 0, u: 0, s: 0, on: false, back: false, end: false, wait: null, jam: false})
      Object.assign(pl, {x: o.home[0], z: o.home[1], yaw: o.home[2], pitch: 0})
      w.fear = 0
      w.hold = false
      o.again?.()
      yield w.fade(0, 1.4)
    }
  })
  return w.reel = t
}
const laid = (w, p, ry) => {
  let ok = false
  const i = w.item([p[0], p[1] + .08, p[2]], ["حط المسجل", "Set the recorder down"], () => {
    i.on = false
    w.setDeck(...p, ry)
    w.S.play("plug", {p, vol: .7})
    ok = true
  }, {r: .2})
  return () => ok
}
const lifted = w => {
  let ok = false
  const i = w.item([...w.deck.p], ["خذ المسجل معك", "Take the recorder with you"], () => {
    i.on = false
    w.unreel?.()
    w.setDeck(0, -9, 0, 0)
    w.S.play("cloth", {vol: .6})
    ok = true
  }, {r: .2})
  return () => ok
}
GAMES.tape = api => walker(api, TAPE)
MENU.tape = pickUp("tape", () => TAPE.story, ["البس سماعات وطفّ النور. لعبة رعب بقصة كاملة", "Wear headphones and turn off the light. A full horror story"])
