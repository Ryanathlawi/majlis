const MAMAR = {
  id: "mamar",
  pages: 5,
  humans: ["girl"],
  cast: {rashid: ["راشد", "Rashid"], umm: ["أمي", "Mother"], mama: ["أمي", "Mother"], abu: ["أبوي", "Father"], baba: ["أبوي", "Father"], nora: ["نورة", "Noura"], it: ["نورة", "Noura"]},
  creep: [
    w => w.S.play("floor", {p: w.behind(3.4, .1), vol: 1.2}),
    w => w.S.play("knock", {p: [5.5, 1.3, 2.1], vol: 1.2}),
    w => w.S.play("w_behind", {p: w.behind(.8, 1.2, .4), vol: 1.1}),
    w => w.S.play("splash", {p: w.behind(2.4, .1), vol: 1}),
    w => w.S.play("sniff", {p: w.behind(1.2, 1.1, -.5), vol: 1.2}),
    w => w.S.play("flush", {p: [10.5, .5, -1.5], vol: .9}),
    w => {
      w.blink(.8)
      w.S.play("bow", {vol: .4})
    },
    w => w.S.play("drip", {p: w.behind(1.6, 2.6), vol: 1})
  ],
  times: [[2, 47], [2, 48], [2, 49], [2, 47], [2, 46], [2, 45]],
  build(w) {
    const m = w.mesh, {pl, S} = w, H = 2.7
    const hallWall = {mat: "wall", tint: [.84, .8, .7], dado: 1.15, low: [.32, .45, .43], skirt: [.16, .14, .12]}, hallFloor = {mat: "tile", tint: [.8, .77, .7], wet: .35}
    const R = (id, x, z, ww, d, o = {}) => ({id, x, z, w: ww, d, h: H, wall: hallWall, floor: hallFloor, ceil: {mat: "ceil", tint: [.84, .83, .8]}, ...o})
    w.sheet(0, c => {
      c.fillStyle = "#3a2a1e"
      c.fillRect(0, 0, 256, 256)
      c.fillStyle = "#efe7d6"
      c.beginPath()
      c.arc(128, 128, 122, 0, TAU)
      c.fill()
      c.strokeStyle = "#2a2420"
      c.lineWidth = 10
      c.beginPath()
      c.arc(128, 128, 118, 0, TAU)
      c.stroke()
      c.fillStyle = "#2a2420"
      c.textAlign = "center"
      c.textBaseline = "middle"
      c.font = "700 30px Plex,sans-serif"
      for (let i = 1; i <= 12; i++) c.fillText(String(i), 128 + Math.sin(i / 12 * TAU) * 88, 130 - Math.cos(i / 12 * TAU) * 88)
      for (let i = 0; i < 60; i++) c.fillRect(128 + Math.sin(i / 60 * TAU) * 108 - 1.5, 128 - Math.cos(i / 60 * TAU) * 108 - 1.5, 3, 3)
      label(c, "رجب\nالخميس", 256, 0, 256, 256, "#f3eee2", "#7a1c14", 52)
      c.fillStyle = "#dcd3bc"
      c.fillRect(0, 256, 256, 256)
      c.fillStyle = "#1f1b16"
      c.font = "700 26px Plex,sans-serif"
      c.fillText("فقدان طفلة", 128, 290)
      c.fillStyle = "#6d6455"
      c.fillRect(70, 320, 116, 120)
      c.fillStyle = "#3a332a"
      for (let i = 0; i < 6; i++) c.fillRect(24, 456 + i * 9, 208 - (i % 3) * 30, 4)
      label(c, "غرفة نورة", 256, 256, 256, 256, "#f1c6cf", "#6b2a3a", 46)
      c.fillStyle = "#f7d34a"
      for (const [x, y] of [[300, 300], [470, 320], [290, 470], [460, 460], [380, 290]]) {
        c.beginPath()
        for (let k = 0; k < 10; k++) c.lineTo(x + Math.sin(k / 10 * TAU) * (k % 2 ? 7 : 16), y - Math.cos(k / 10 * TAU) * (k % 2 ? 7 : 16))
        c.fill()
      }
      worn(c, 60, 3)
    })
    MAMAR.photos(w, false)
    w.sheet(2, c => {
      const page = (x, y, fn) => {
        c.fillStyle = "#f4f0e6"
        c.fillRect(x, y, 256, 256)
        c.save()
        c.translate(x, y)
        c.lineCap = "round"
        c.lineJoin = "round"
        fn()
        c.restore()
      }
      const crayon = (col, wd, pts) => {
        c.strokeStyle = col
        c.lineWidth = wd
        c.beginPath()
        pts.forEach(([a, b], i) => i ? c.lineTo(a + Math.sin(i * 7) * 1.5, b + Math.cos(i * 5) * 1.5) : c.moveTo(a, b))
        c.stroke()
      }
      const kid = (x, y, s, col, girl) => {
        crayon("#3a2a22", 4, Array.from({length: 13}, (_, i) => [x + Math.sin(i / 12 * TAU) * 14 * s, y + Math.cos(i / 12 * TAU) * 14 * s]))
        crayon(col, 6, girl ? [[x - 18 * s, y + 70 * s], [x, y + 16 * s], [x + 18 * s, y + 70 * s], [x - 18 * s, y + 70 * s]] : [[x, y + 14 * s], [x, y + 60 * s]])
        crayon("#3a2a22", 4, [[x - 20 * s, y + 34 * s], [x + 20 * s, y + 34 * s]])
        crayon("#3a2a22", 4, [[x - 10 * s, y + (girl ? 70 : 60) * s], [x - 12 * s, y + 92 * s]])
        crayon("#3a2a22", 4, [[x + 10 * s, y + (girl ? 70 : 60) * s], [x + 12 * s, y + 92 * s]])
      }
      page(0, 0, () => {
        crayon("#c0392b", 6, [[40, 120], [128, 50], [216, 120]])
        crayon("#8a5a2b", 6, [[60, 120], [60, 220], [196, 220], [196, 120]])
        crayon("#2a6fb0", 5, [[110, 220], [110, 170], [146, 170], [146, 220]])
        crayon("#f2c230", 5, Array.from({length: 13}, (_, i) => [212 + Math.sin(i / 12 * TAU) * 18, 34 + Math.cos(i / 12 * TAU) * 18]))
        c.fillStyle = "#3a2a22"
        c.font = "700 22px Plex,sans-serif"
        c.textAlign = "center"
        c.fillText("بيتنا", 128, 246)
      })
      page(256, 0, () => {
        kid(90, 70, 1, "#2a6fb0", false)
        kid(170, 96, .8, "#e0609a", true)
        crayon("#3a2a22", 4, [[110, 104], [150, 118]])
        c.fillStyle = "#3a2a22"
        c.font = "700 22px Plex,sans-serif"
        c.textAlign = "center"
        c.fillText("أنا وراشد", 128, 236)
      })
      page(0, 256, () => {
        crayon("#7f8c8d", 6, [[20, 190], [236, 190]])
        crayon("#5d6d7e", 6, [[120, 70], [120, 160], [220, 160], [220, 70], [120, 70]])
        crayon("#2a6fb0", 4, [[124, 120], [216, 120]])
        kid(70, 92, .8, "#e0609a", true)
        crayon("#3a2a22", 3, [[34, 40], [44, 30], [54, 40]])
        c.fillStyle = "#3a2a22"
        c.font = "700 20px Plex,sans-serif"
        c.textAlign = "center"
        c.fillText("بنتظر هنا", 128, 236)
      })
      page(256, 256, () => {
        crayon("#5a3a22", 7, [[70, 30], [70, 220], [186, 220], [186, 30], [70, 30]])
        crayon("#c0392b", 6, [[118, 120], [138, 120], [138, 150], [118, 150], [118, 120]])
        crayon("#c0392b", 4, [[122, 120], [122, 104], [134, 104], [134, 120]])
        c.fillStyle = "#2a6fb0"
        for (const [x, y] of [[96, 172], [104, 196], [158, 176], [150, 204]]) {
          c.beginPath()
          c.ellipse(x, y, 4, 8, 0, 0, TAU)
          c.fill()
        }
        c.fillStyle = "#3a2a22"
        c.font = "700 22px Plex,sans-serif"
        c.textAlign = "center"
        c.fillText("راشد افتح", 128, 246)
      })
      worn(c, 40, 9)
    })
    w.lay({
      rooms: [
        R("fa", 0, 0, 2, 2), R("hall", 2, 0, 12, 2), R("fb", 14, 0, 2, 2),
        R("majlis", 3, -4, 5, 4, {wall: {mat: "wall", tint: [.86, .82, .72], dado: .9, low: [.6, .52, .4], skirt: [.3, .22, .16]}, floor: {mat: "rug", tint: [.55, .14, .11]}}),
        R("bath", 9, -3, 3, 3, {wall: {mat: "tile", tint: [.8, .85, .86], dado: 1.6, low: [.42, .58, .62], lowMat: "tile"}, floor: {mat: "tile", tint: [.7, .74, .74], wet: .6}}),
        R("nora", 4, 2, 4, 3, {wall: {mat: "wall", tint: [.9, .74, .76], dado: .9, low: [.86, .62, .66], skirt: [.4, .3, .32]}, floor: {mat: "rug", tint: [.62, .52, .58]}}),
        R("roof", 30, -6, 10, 10, {sky: true, yard: true, h: 1.1, wall: {mat: "concrete", tint: [.62, .6, .56]}, floor: {mat: "concrete", tint: [.55, .53, .5]}})
      ],
      doors: [
        {x: 0, z: 0, s: "w", id: "street", swing: 1.42, mat: "wood", tint: [.42, .3, .2], locked: true, shut: true}, {x: 2, z: 0, s: "w", id: "in", swing: 1.42, mat: "wood", tint: [.5, .36, .24], shut: true},
        {x: 14, z: 0, s: "w", id: "out", swing: 1.42, mat: "wood", tint: [.42, .3, .2], locked: true, shut: true}, {x: 16, z: 0, s: "w", id: "fake", swing: 1.42, mat: "wood", tint: [.5, .36, .24], locked: true, shut: true},
        {x: 5, z: 0, s: "n", id: "majlis", mat: "wood", tint: [.46, .32, .22]}, {x: 10, z: 0, s: "n", id: "bath", tint: [.78, .8, .78]},
        {x: 5, z: 2, s: "n", id: "nora", tint: [.86, .74, .78], locked: true, flip: 1, shut: true}
      ],
      wins: [{x: 5, z: -4, s: "n", bars: true}, {x: 6, z: -4, s: "n", bars: true}, {x: 11, z: -3, s: "n", lo: 1.7, hi: 2.3}]
    })
    const {table, cushion, dallah, chest} = HOUSE
    w.bulbs = [4.2, 8.6, 12.8].map(x => HOUSE.bulb(w, x, 2.45, 1, {c: [4.6, 2.9, 1.4], r: 7.5}))
    w.moon = w.lamp({p: [5.5, 4.2, -7.5], d: [0, -.55, .85], c: [6, 8, 13], r: 11, cone: .55, free: true})
    w.tv = w.lamp({p: [7.3, .9, -1.2], d: [-1, 0, 0], c: [2.4, 4.6, 6], r: 6, cone: .2, free: true, flick: .5, on: 0})
    w.lMaj = HOUSE.bulb(w, 5.5, 2.4, -2, {c: [3.2, 2, 1], r: 6})
    w.lBath = w.tube(10.5, -1.5, {h: H, c: [2.6, 3, 3], r: 5, flick: .3})
    w.lHeld = w.lamp({p: [0, 0, 0], d: [0, -1, 0], c: [.9, .82, .7], r: 1.1, cone: -.9, free: true, on: 0})
    w.lNora = w.lamp({p: [6.55, 1.12, 4.45], d: [0, 1, 0], c: [2.2, 1.35, .95], r: 5.5, cone: -.9, free: true, on: 0})
    w.lRoof = w.lamp({p: [30, 12, -12], d: [.3, -.75, .55], c: [26, 32, 46], r: 34, cone: .75, free: true, on: 0})
    w.dawn = w.lamp({p: [46, 6, -2], d: [-.9, -.35, 0], c: [26, 14, 7], r: 40, cone: .7, free: true, on: 0})

    for (const x0 of [0, 14]) {
      m.box(x0 + 1, 0, 1, 1.3, .012, .8, {mat: "rug", tint: [.35, .22, .14]})
      m.box(x0 + .095, 1.2, 1.55, .02, .12, .08, {mat: "plastic", tint: [.85, .83, .78], bev: .004})
      m.box(x0 + .9, 1.85, .105, 1.1, .05, .05, {mat: "wood", tint: [.45, .3, .2], bev: .006})
      for (const k of [0, 1, 2]) m.rod([x0 + .5 + k * .4, 1.86, .11], [x0 + .5 + k * .4, 1.8, .2], .01, {mat: "steel", tint: [.7, .6, .4]})
    }
    m.box(8, 0, 1, 11.2, .012, .82, {mat: "rug", tint: [.46, .1, .09]})
    m.box(8, .012, 1, 10.9, .003, .66, {mat: "rug", tint: [.62, .5, .3]})
    m.box(2.6, 0, 1.76, .36, 1, .36, {mat: "plastic", tint: [.88, .88, .86], bev: .03})
    m.at(2.6, 1, 1.76, 0, () => m.lathe([[0, 0], [.13, .02], [.14, .3], [.06, .38], [.05, .44], [0, .44]], {mat: "plastic", tint: [.35, .55, .75]}, 16))
    w.solid(2.6, 1.76, .4, .4)
    PROP.cabinet(m, 7.6, 1.78, Math.PI, 1.1, .85, .36, [.5, .38, .26], {rows: 2, cols: 2})
    w.solid(7.6, 1.78, 1.1, .4)
    dallah(m, 7.35, .85, 1.8, 1, .4)
    table(m, 12.9, 1.74, 0, .6, .42, .74, [.42, .3, .2])
    w.solid(12.9, 1.74, .6, .42)
    PROP.phone(m, 12.9, .74, 1.72, Math.PI)
    PROP.sign(m, 0, 12.9, 1.25, 1.905, Math.PI, .34, .34, [.5, 0, 1, .5])
    PROP.sign(m, 0, 8, 1.85, .095, 0, .38, .38, [0, 0, .5, .5], {bare: true})
    m.at(8, 2.04, .085, 0, () => m.lathe([[.2, 0], [.215, .01], [.215, .03], [.2, .04]], {mat: "wood", tint: [.3, .2, .12]}, 32), -Math.PI / 2)
    w.hands = [.13, .17].map((l, i) => w.part(q => q.box(0, -.02, .012, i ? .012 : .018, l, .006, {mat: "steel", tint: [.08, .07, .06]})))
    w.photo = [9.2, 10.4, 11.6].map((x, i) => {
      PROP.sign(m, 1, x, 1.35 + (i % 2) * .12, 1.905, Math.PI, .36, .46, [i * .25 + .02, 0, i * .25 + .23, .5])
      return x
    })
    PROP.sign(m, 1, 3.6, 1.45, 1.905, Math.PI, .42, .32, [.76, .02, .99, .48])
    PROP.sign(m, 0, 5.5, 2.25, 1.91, Math.PI, .3, .3, [.5, .5, 1, 1], {bare: true})
    w.prints = w.part(q => {
      for (let i = 0; i < 12; i++) {
        const t = i / 11, x = 10.5 - t * 5, z = .25 + t * 1.45 + (i % 2 ? .1 : -.1)
        q.at(x, .016, z, Math.atan2(-5, 1.45), () => {
          q.box(0, 0, 0, .06, .002, .1, {mat: "tile", tint: [.2, .19, .17], wet: 2.5})
          q.box(0, 0, -.07, .045, .002, .04, {mat: "tile", tint: [.2, .19, .17], wet: 2.5})
        })
      }
    }, {on: false})
    w.pud = w.part(q => q.quad([0, .004, 2], [16, .004, 2], [16, .004, 0], [0, .004, 0], {...hallFloor, wet: 1.3}, [0, 1, 0]), {on: false})
    w.deep = w.part(q => {
      q.quad([0, .07, 2], [16, .07, 2], [16, .07, 0], [0, .07, 0], {mat: "steel", tint: [.04, .05, .05], wet: 2.5}, [0, 1, 0])
      q.quad([5, .07, 0], [6, .07, 0], [6, .07, -.6], [5, .07, -.6], {mat: "steel", tint: [.04, .05, .05], wet: 2.5}, [0, 1, 0])
      q.quad([10, .07, 0], [11, .07, 0], [11, .07, -3], [10, .07, -3], {mat: "steel", tint: [.04, .05, .05], wet: 2.5}, [0, 1, 0])
    }, {on: false})

    cushion(m, 5.5, -3.62, 0, 4, [.5, .1, .08])
    w.solid(5.5, -3.5, 4, .75)
    cushion(m, 3.38, -2.7, Math.PI / 2, 2, [.5, .1, .08])
    w.solid(3.5, -2.7, .75, 2)
    table(m, 5.5, -1.9, 0, 1.1, .6, .4, [.45, .32, .22])
    w.solid(5.5, -1.9, 1.1, .6)
    dallah(m, 5.15, .4, -1.95, 1, .3)
    for (const [x, z] of [[5.4, -1.75], [5.48, -1.78], [5.56, -1.74]]) m.at(x, .4, z, 0, () => m.lathe([[0, 0], [.025, 0], [.032, .045], [0, .045]], {mat: "plastic", tint: [.92, .9, .84]}, 10))
    w.deck = w.part(HOUSE.recorder)
    w.deck.m = M4.put(5.85, .4, -2, -.3)
    PROP.sign(m, 0, 5.3, .405, -1.7, 0, .22, .28, [0, .5, .5, 1], {bare: true})
    m.box(7.65, 0, -1.2, .6, .55, .7, {mat: "wood", tint: [.36, .26, .18], bev: .01})
    w.solid(7.65, -1.2, .6, .7)
    PROP.crt(m, 7.62, .55, -1.2, -Math.PI / 2, 0)
    w.screen = w.part(q => q.box(0, 0, 0, .012, .265, .34, {mat: "plastic", tint: [.4, .7, .9], glow: 5, lamp: w.tv.i + 1}), {on: false})
    w.screen.m = M4.put(7.565, .625, -1.2)
    PROP.cabinet(m, 7.72, -3.2, -Math.PI / 2, 1, 2, .5, [.52, .4, .28])
    w.solid(7.72, -3.2, .5, 1)
    PROP.cabinet(m, 3.28, -1.4, Math.PI / 2, 1, 2, .5, [.52, .4, .28])
    w.solid(3.28, -1.4, .5, 1)
    m.box(5.5, 1.95, -3.88, .8, .5, .08, {mat: "plastic", tint: [.8, .78, .72], bev: .02})
    PROP.drape(m, [[4.9, -3.9], [7.1, -3.9]], .9, 2.4, [.42, .32, .3])
    const key = (t, s, tag) => q => {
      const o = {mat: "paint", tint: t, bev: .001}
      q.pipe([...Array(17)].map((_, i) => [-.024 * s + Math.cos(i / 16 * 6.283) * .019 * s, Math.sin(i / 16 * 6.283) * .019 * s, 0]), .0036 * s, o)
      q.rod([-.005 * s, 0, 0], [.08 * s, 0, 0], .0045 * s, o)
      q.rod([-.009 * s, 0, 0], [-.003 * s, 0, 0], .0075 * s, o)
      q.box(.066 * s, -.016 * s, 0, .009 * s, .016 * s, .004 * s, o)
      q.box(.077 * s, -.011 * s, 0, .007 * s, .011 * s, .004 * s, o)
      if (tag) {
        q.rod([-.042 * s, -.008 * s, 0], [-.05 * s, -.03 * s, 0], .0012, {mat: "plastic", tint: [.9, .88, .8]})
        q.box(-.052 * s, -.062 * s, 0, .03, .034, .003, {mat: "plastic", tint: tag, bev: .002})
      }
    }
    w.key = w.part(key([.78, .6, .3], 1, [.95, .45, .62]), {on: false})
    w.rkey = w.part(key([.3, .29, .27], 1.45), {on: false})
    w.rkey.m = M4.put(4.62, .52, 4.42, .7)
    w.key.m = M4.put(4.2, .14, -3.3, .4)

    PROP.sink(m, 11.72, -1.5, -Math.PI / 2)
    w.solid(11.72, -1.5, .5, .55)
    m.box(10.2, 0, -2.6, 2.2, .55, .78, {mat: "plastic", tint: [.86, .86, .84], bev: .06})
    m.box(10.2, .45, -2.6, 2, .1, .6, {mat: "plastic", tint: [.62, .62, .6], bev: .04})
    w.solid(10.2, -2.6, 2.2, .8)
    m.box(9.35, 0, -.9, .4, .4, .5, {mat: "plastic", tint: [.88, .88, .86], bev: .05})
    w.solid(9.35, -.9, .4, .5)
    w.valve = w.part(q => {
      q.rod([0, 0, 0], [-.08, 0, 0], .012, {mat: "steel"})
      q.box(-.09, -.04, -.04, .012, .08, .08, {mat: "paint", tint: [.6, .1, .06], bev: .01})
    })
    w.valve.m = M4.put(11.9, .3, -1.32)
    w.tap = w.part(q => q.rod([0, 0, 0], [0, -.16, 0], .006, {mat: "plastic", tint: [.7, .85, .95], glow: .2}), {on: false})
    w.tap.m = M4.put(11.68, 1.02, -1.5)

    m.at(7.4, 0, 3.55, 0, () => {
      const wd = {mat: "wood", tint: [.62, .44, .3]}
      m.box(0, .18, 0, .9, .12, 1.9, {...wd, bev: .012})
      for (const a of [-1, 1]) m.box(0, 0, a * .93, .9, a < 0 ? .75 : .5, .05, {...wd, bev: .01})
      for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(a * .42, 0, b * .9, .05, .3, .05, wd)
      m.box(0, .3, 0, .84, .14, 1.82, {mat: "cloth", tint: [.92, .9, .86], bev: .05})
      m.box(0, .43, .25, .86, .05, 1.3, {mat: "cloth", tint: [.88, .56, .68], bev: .03})
      m.box(0, .44, -.66, .56, .1, .32, {mat: "cloth", tint: [.95, .93, .9], bev: .05})
    })
    w.solid(7.35, 3.6, 1, 2.1)
    m.at(4.6, 0, 4.55, 0, () => chest(m))
    w.lidP = w.part(HOUSE.lid)
    w.lidP.m = M4.put(4.6, .5, 4.29, 0)
    w.solid(4.6, 4.55, 1.1, .55)
    for (let i = 0; i < 4; i++) PROP.sign(m, 2, 4.7 + i * .7, 1.45 + (i % 2) * .1, 4.91, Math.PI, .48, .48, [i % 2 * .5, Math.floor(i / 2) * .5, i % 2 * .5 + .5, Math.floor(i / 2) * .5 + .5], {bare: true})
    m.at(6.2, 0, 4.6, .3, () => {
      m.lathe([[0, 0], [.09, 0], [.1, .14], [.07, .2], [0, .21]], {mat: "cloth", tint: [.9, .75, .3]}, 12)
      m.at(0, .27, 0, 0, () => m.lathe([[0, -.07], [.07, -.05], [.075, .02], [.04, .07], [0, .075]], {mat: "skin", tint: [.85, .7, .6]}, 12))
    })
    m.box(6.6, 0, 4.7, .45, .55, .4, {mat: "wood", tint: [.62, .44, .3], bev: .01})
    m.box(6.45, .55, 4.6, .1, .016, .064, {mat: "plastic", tint: [.08, .08, .08], bev: .003})
    m.box(6.45, .566, 4.6, .07, .002, .03, {mat: "paint", tint: [.86, .8, .62]})
    w.solid(6.6, 4.7, .45, .4)
    m.at(6.6, .55, 4.7, 0, () => {
      m.lathe([[0, 0], [.07, 0], [.05, .2], [0, .2]], {mat: "plastic", tint: [.9, .85, .7]}, 12)
      m.lathe([[.06, .18], [.13, .18], [.09, .34], [.04, .34]], {mat: "cloth", tint: [.95, .75, .6], glow: 1.2, lamp: w.lNora.i + 1}, 16)
    })

    const tankAt = [35, -2.5]
    for (const [a, b] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) m.rod([tankAt[0] + a, 0, tankAt[1] + b], [tankAt[0] + a * .9, 1.2, tankAt[1] + b * .9], .05, {mat: "rust"})
    m.box(tankAt[0], 1.18, tankAt[1], 1.9, .08, 1.9, {mat: "rust", bev: .01})
    m.at(tankAt[0], 1.26, tankAt[1], 0, () => {
      m.lathe([[0, 0], [.92, 0], [.94, .05], [.94, 1.3], [.9, 1.36], [.3, 1.4]], {mat: "plastic", tint: [.78, .74, .6]}, 28)
      for (const y of [.35, .7, 1.05]) m.lathe([[.945, y], [.945, y + .05]], {mat: "plastic", tint: [.66, .62, .5]}, 28)
    })
    w.water = w.part(q => q.at(tankAt[0], 2.38, tankAt[1], 0, () => q.lathe([[0, 0], [.86, 0]], {mat: "steel", tint: [.03, .04, .04], wet: 2.5}, 28)))
    w.cap = w.part(q => q.lathe([[0, 0], [.3, 0], [.3, .06], [.26, .1], [0, .1]], {mat: "plastic", tint: [.7, .66, .52]}, 18))
    w.cap.m = M4.put(tankAt[0], 2.66, tankAt[1])
    w.sandal = w.part(q => {
      q.box(0, 0, 0, .09, .012, .2, {mat: "plastic", tint: [.95, .45, .6], bev: .006})
      q.box(0, .012, .03, .08, .02, .03, {mat: "plastic", tint: [.95, .45, .6], bev: .006})
    }, {on: false})
    w.sandal.m = M4.put(tankAt[0] + .2, 2.39, tankAt[1] - .1, .6)
    for (let i = 0; i < 9; i++) m.rod([tankAt[0] + 1, .08 + i * .3, tankAt[1] + .55], [tankAt[0] + 1, .08 + i * .3, tankAt[1] - .55], .015, {mat: "steel"})
    for (const s of [-.55, .55]) m.rod([tankAt[0] + 1, 0, tankAt[1] + s], [tankAt[0] + .92, 2.7, tankAt[1] + s], .02, {mat: "steel"})
    w.solid(tankAt[0], tankAt[1], 2.2, 2.2)
    for (const [x0, x1] of [[31, 37.5]]) {
      m.rod([x0, 0, 1.5], [x0, 1.8, 1.5], .03, {mat: "steel"})
      m.rod([x1, 0, 1.5], [x1, 1.8, 1.5], .03, {mat: "steel"})
      m.rod([x0, 1.78, 1.5], [x1, 1.78, 1.5], .006, {mat: "steel"})
      PROP.drape(m, [[x0 + .6, 1.5], [x0 + 1.5, 1.5]], 1.05, 1.76, [.85, .85, .8], 18)
      PROP.drape(m, [[x0 + 2, 1.5], [x0 + 2.7, 1.5]], 1.2, 1.76, [.85, .6, .7], 18)
      PROP.drape(m, [[x0 + 3.4, 1.5], [x0 + 4.8, 1.5]], .9, 1.76, [.3, .32, .4], 18)
      w.solid(x0, 1.5, .1, .1)
      w.solid(x1, 1.5, .1, .1)
    }
    m.at(38.8, 0, -5, -.7, () => {
      m.rod([0, 0, 0], [0, 1.2, 0], .03, {mat: "steel"})
      m.at(0, 1.3, 0, 0, () => m.lathe([[0, 0], [.45, .12], [.5, .16]], {mat: "steel", tint: [.8, .8, .78]}, 20), -.9)
    })
    m.box(30.6, 0, -5.4, 1, 2.2, 1, {mat: "concrete", tint: [.6, .58, .54], bev: .01})
    w.solid(30.6, -5.4, 1, 1, true)

    w.it = w.figure("girl")
    Object.assign(w.it, {shine: 2.2})
    w.surfAt = (x, z) => {
      const r = w.roomAt(x, z)?.id
      return r === "roof" ? "boot" : w.surf === "deep" && r !== "nora" && r !== "majlis" ? "deep" : r === "majlis" || r === "nora" || r === "hall" && Math.abs(z - 1) < .36 ? w.surf === "hard" || r !== "hall" ? "rug" : "wet" : r === "bath" ? "wet" : w.surf
    }
    w.aim = () => {
      const h = w.flags.held, c = w.cam, d = c.d, r = V3.norm([-d[2], 0, d[0]]), u = V3.cross(r, d)
      if (w.flags.boo) {
        Object.assign(w.lHeld, {on: 1, dirty: true, d: [0, 1, 0], r: 1.3, c: [1.6, 1.75, 1.9], p: [0, 1, 2].map(i => c.p[i] + d[i] * .22 - u[i] * .32)})
        return
      }
      w.lHeld.on = h ? 1 : 0
      Object.assign(w.lHeld, {c: [.9, .82, .7], r: 1.1})
      if (!h) return
      const k = w.flags.look > w.now, a = k ? .3 : .36, o = k ? [0, -.01] : [.12, -.1], p = [0, 1, 2].map(i => c.p[i] + d[i] * a + r[i] * o[0] + u[i] * o[1])
      w.lHeld.p = [0, 1, 2].map(i => c.p[i] + d[i] * .05 + u[i] * .12 + r[i] * .08)
      w.lHeld.dirty = true
      h.m = M4.mul([r[0], r[1], r[2], 0, u[0], u[1], u[2], 0, -d[0], -d[1], -d[2], 0, p[0], p[1], p[2], 1], M4.put(0, 0, 0, k ? w.now * 1.7 : 1.1, k ? .3 : -.35, k ? 0 : .3))
    }
    w.it.parts.wet = 1
    w.it.run = "walk"
    w.body = w.solid(-90, -90, .1, .1)
    const {note} = w
    note("n1", [5.3, .45, -1.6], ["قصاصة جريدة", "A newspaper clipping"], ["فقدان طفلة في سوق الزل\nنورة، ست سنين، لابسة فستان أصفر ونعال وردي.\nقال أبوها إنها فلتت من يده بين الزحمة.\nأي أحد يشوفها يبلغ الشرطة.", "Girl missing in Al Zal market\nNoura, six years old, in a yellow dress and pink sandals.\nHer father says she slipped from his hand in the crowd.\nAnyone who sees her should tell the police."], () => w.flags.loop === 3)
    note("n2", [7.6, .6, -1.45], ["دفتر أمي", "Mother's notebook"], ["أبوك يقول لا تفتحين السالفة.\nيقول السوق والسوق والسوق، لين صدقه الناس.\nبس أنا أسمع الموية في الليل.\nوراشد ما عاد يطلع من غرفته.", "Your father says do not open it again.\nHe says the market, the market, the market, until people believed him.\nBut I hear water at night.\nAnd Rashid no longer leaves his room."], () => w.flags.loop === 4)
    note("n3", [5.4, 1.75, 4.85], ["رسمة نورة", "Noura's drawing"], ["هذا أنا وهذا راشد فوق السطح.\nراشد قال انتظريني هنا، وبيجيب لي آيسكريم.\nأنا بنتظر.\nأنا شاطرة في الانتظار.", "This is me and this is Rashid on the roof.\nRashid said wait here, he will bring me ice cream.\nI will wait.\nI am good at waiting."], () => w.flags.loop >= 6)
    note("n4", [35.9, 1.6, -1.6], ["ورقة على الخزان", "A note on the tank"], ["سكّرت الخزان، وقفلت باب السطح.\nما أحد يطلع هنا بعد اليوم.\nراشد صغير وما يدري، ولازم يظل ما يدري.\nسامحيني يا نورة.", "I sealed the tank, and I locked the roof door.\nNobody comes up here after today.\nRashid is small and does not know, and he must never know.\nForgive me, Noura."], () => w.flags.roof)
    note("n5", [7.3, .62, 3], ["رسالة أمي", "Mother's letter"], ["راشد\nكتبت لك هالرسالة عشرين مرة وما أرسلتها.\nأدري إن نورة طلعت السطح وراك.\nوأدري إن الباب كان مقفول.\nما زعلت منك يوم. زعلت إنك ما تكلمني.", "Rashid\nI have written you this letter twenty times and never sent it.\nI know Noura went up to the roof after you.\nAnd I know the door was locked.\nI was never angry with you. I was hurt that you never talk to me."], () => w.flags.loop >= 6)
    Object.assign(pl, {x: .6, z: .5, yaw: Math.PI / 2, has: false, torch: false})
    w.tick = S.play("clock", {p: [8, 2, .1], vol: 0, loop: true})
    w.drips = S.play("drip", {p: [10.5, 1, -1.5], vol: 0, loop: true})
    w.run = S.play("tap", {p: [11.6, 1, -1.5], vol: 0, loop: true})
    w.hiss = S.play("hiss", {p: [7.5, .8, -1.2], vol: 0, loop: true})
    w.gust = S.play("noise", {vol: 0, rate: .3, loop: true})
  },
  photos(w, torn) {
    w.sheet(1, c => {
      const shot = (x, kind) => {
        const g = c.createLinearGradient(x, 0, x, 256)
        g.addColorStop(0, "#cdb48a")
        g.addColorStop(1, "#8d7451")
        c.fillStyle = g
        c.fillRect(x, 0, 64, 256)
        c.fillStyle = "#3b2c1e"
        if (kind === 3) {
          for (const [a, s] of [[14, 1], [30, .8], [44, .95], [54, .6]]) {
            c.beginPath()
            c.ellipse(x + a, 150 - s * 40, 7 * s, 9 * s, 0, 0, TAU)
            c.fill()
            c.fillRect(x + a - 9 * s, 160 - s * 30, 18 * s, 70 * s)
          }
          return
        }
        c.beginPath()
        c.ellipse(x + 32, 230, 26, 46, 0, 0, TAU)
        c.fill()
        c.fillStyle = kind === 0 ? "#f1ede4" : kind === 1 ? "#141210" : "#5a3d2a"
        c.beginPath()
        c.ellipse(x + 32, 108, kind === 2 ? 15 : 17, kind === 2 ? 19 : 22, 0, 0, TAU)
        c.fill()
        c.fillStyle = "#c79a74"
        c.beginPath()
        c.ellipse(x + 32, 116, 11, 14, 0, 0, TAU)
        c.fill()
        if (kind === 0) c.fillRect(x + 12, 90, 40, 6)
        if (kind === 2) {
          c.fillStyle = "#e7c63a"
          c.fillRect(x + 12, 190, 40, 66)
          if (torn) {
            c.strokeStyle = "#f5efe2"
            c.lineWidth = 3
            for (let i = 0; i < 14; i++) {
              c.beginPath()
              c.moveTo(x + 18 + i * 2, 92 + (i % 3) * 4)
              c.lineTo(x + 46 - i * 1.5, 136 - (i % 4) * 3)
              c.stroke()
            }
          }
        }
      }
      c.fillStyle = "#1a1512"
      c.fillRect(0, 0, 512, 512)
      ;[0, 1, 2].forEach(i => shot(i * 128 + 32, i))
      c.fillStyle = "#cdb48a"
      c.fillRect(390, 10, 112, 236)
      shot(410, 3)
      shot(448, 3)
      worn(c, 50, 4)
    })
  },
  clock(w, n) {
    const [h, mi] = MAMAR.times[Math.min(n, 6) - 1], a = [(h + mi / 60) / 12 * TAU, mi / 60 * TAU]
    w.hands.forEach((p, i) => p.m = M4.put(8, 2.04, .1, 0, 0, -a[i]))
  },
  look(w, n) {
    const {flags: F, S} = w
    MAMAR.clock(w, n)
    if (n === 2) MAMAR.photos(w, true)
    w.prints.on = n >= 2 && n < 6
    w.bulbs[1].flick = n >= 3 ? .6 : 0
    w.bulbs[2].flick = n >= 4 ? .55 : n >= 3 ? .25 : 0
    w.bulbs[2].free = n === 4 || n === 5
    w.power = n === 4 || n === 5 ? 0 : 1
    w.pud.on = n >= 4 && n < 6
    w.deep.on = n === 5
    w.surf = n === 5 ? "deep" : n === 4 ? "wet" : "hard"
    w.tick.set(n >= 4 ? 0 : .35)
    w.drips.set(n >= 4 ? .9 : 0)
    w.lNora.on = n >= 6 ? 1 : 0
    Object.assign(w, n >= 6 ? {amb: [.004, .0035, .0035], fog: [.0015, .0012, .0012], dens: .025, mist: .22, dust: 300, expo: 1.4, grime: .9} : n >= 4 ? {amb: [.003, .0035, .005], fog: [.0012, .0014, .002], dens: .05, mist: .4, dust: 700, expo: 1.5, grime: 1.1} : {amb: [.006, .0055, .005], fog: [.002, .0018, .0016], dens: .035, mist: .4, dust: 500, expo: 1.35, grime: .9})
    w.lamps.forEach(l => l.dirty = true)
  },
  reset(w) {
    const {pl, doors: D} = w
    for (const k of ["in", "out", "majlis", "bath"]) D[k].set(0, true)
    D.out.locked = true
    D.out.name = null
    Object.assign(pl, {x: .6, z: .5, yaw: Math.PI / 2, pitch: 0, duck: false})
  },
  open(w, roof) {
    const D = w.doors
    D.out.locked = false
    D.out.name = roof ? ["افتح باب الدرج", "Open the stair door"] : ["افتح باب الحوش", "Open the courtyard door"]
    w.S.play("unlock", {p: D.out.mid, vol: 1.1})
  },
  enter(w, k, first) {
    const {flags: F, it} = w
    if (!first) return
    w.hold = false
    w.hid = w.only = null
    it.on = false
    F.cry = F.boo = F.stay = F.yank = F.chase = F.caught = 0
    F.held = null
    F.roof = false
    F.loop = [1, 4, 6][k]
    w.pl.has = k >= 1
    MAMAR.reset(w)
    MAMAR.look(w, F.loop)
    w.lRoof.on = w.dawn.on = 0
    w.water.on = w.cap.on = true
    w.sandal.on = false
    w.key.on = k === 1
    w.rkey.on = k === 2
    w.doors.nora.locked = true
    if (w.dark > .9) w.fade(0, 2.5)
  },
  tick(w, dt, now) {
    const {pl, flags: F, it: M, S, doors: D} = w
    F.clock = now
    if (pl.x > 14.45 && !w.hold && !F.roof) {
      if (F.up) {
        F.roof = true
        return
      }
      D.out.set(0, true)
      D.in.set(0, true)
      pl.x -= 14
      F.loop++
      MAMAR.look(w, F.loop)
      S.play("doorclose", {p: [0, 1.05, .5], vol: .7})
    }
    MAMAR.haunt(w, dt, now)
  },
  haunt(w, dt, now) {
    const {pl, flags: F, it, S} = w
    if (F.boo) {
      if (now > F.boo) {
        F.boo = 0
        it.on = false
        it.act = "stand"
        w.blink(.3)
        S.play("deep2", {vol: .8})
      }
      return
    }
    if (F.cry) {
      if (now > F.sobAt) {
        F.sobAt = now + 6
        S.play("sob", {p: [it.p[0], 1, it.p[2]], vol: 1.1})
      }
      F.eye = it.seen && it.far < 3.4 ? (F.eye || 0) + dt : 0
      if (!F.keep && (F.eye > .7 || it.far < 1.4)) MAMAR.gone(w)
    }
    if (F.chase) {
      if (now > (F.wayAt || 0)) {
        F.way = w.nav([it.p[0], it.p[2]], [pl.x, pl.z])
        F.wayAt = now + .3
      }
      let t = F.way?.[0]
      while (t && Math.hypot(t[0] - it.p[0], t[1] - it.p[2]) < .3) {
        F.way.shift()
        t = F.way[0]
      }
      t ||= [pl.x, pl.z]
      const a = t[0] - it.p[0], b = t[1] - it.p[2], l = Math.hypot(a, b) || 1, s = Math.min(l, dt * F.chase)
      it.put(it.p[0] + a / l * s, it.p[2] + b / l * s, Math.atan2(a, b))
      F.step = (F.step || 0) + s
      if (F.step > .5) {
        F.step = 0
        S.play((w.surf === "deep" ? "deep" : "wet") + (1 + Math.floor(Math.random() * 4)), {p: [it.p[0], .1, it.p[2]], vol: 1.5, rate: 1.1})
      }
      if (now > (F.howl || 0)) {
        F.howl = now + 2.5 + Math.random() * 2
        S.play(Math.random() < .5 ? "breathg" : "sob", {p: [it.p[0], 1.1, it.p[2]], vol: 1.4, rate: 1.3})
      }
      for (const dr of [w.doors.majlis, w.doors.bath]) if (!dr.to && Math.hypot(dr.mid[0] - it.p[0], dr.mid[2] - it.p[2]) < 1) dr.open(true, 1.4)
      w.fear = clamp(1.1 - it.far / 8, .35, 1)
      if (it.far < .75 && !w.hold) {
        F.chase = 0
        F.caught = 1
        MAMAR.scare(w, true)
      }
      return
    }
    if (w.hold || w.reading || F.loop < 2 || F.roof || now < (F.calm || 0)) {
      F.stay = 0
      return
    }
    if (!(Math.hypot(pl.x - F.ax, pl.z - F.az) < 1.4)) {
      F.ax = pl.x
      F.az = pl.z
      F.stay = 0
    }
    F.stay += dt
    if (now > (F.ambAt ||= now + 12)) {
      F.ambAt = now + 16 + Math.random() * 18
      S.play(Math.random() < .6 ? "sob" : "breathg", {p: w.behind(3 + Math.random() * 2, 1, (Math.random() - .5) * 3), vol: .9})
    }
    if (F.stay > 22 && !F.cry) MAMAR.scare(w)
  },
  scare(w, force, plot) {
    const {pl, flags: F, it, S} = w, f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)], at = [pl.x + f[0] * .58, pl.z + f[1] * .58]
    F.stay = 0
    if (!force && !w.clear([pl.x, 1, pl.z], [at[0], 1, at[1]], .25)) return F.stay = 14
    if (!plot) F.lost = 1
    F.calm = w.now + 35
    F.boo = w.now + 1.1
    it.act = "lunge"
    it.since = 0
    it.put(at[0], at[1], Math.atan2(-f[0], -f[1]), .5)
    it.on = true
    pl.pitch = clamp(pl.pitch, -.2, .1)
    S.play("fright", {vol: 1.5})
    S.play("breathg", {vol: 1.1, rate: 1.5})
    w.shake = 1.3
    w.fear = .85
  },
  weep(w, x, z, ry, keep) {
    const {flags: F, it} = w
    it.put(x, z, ry)
    it.act = "cry"
    it.on = true
    Object.assign(F, {cry: 1, sobAt: 0, eye: 0, keep})
  },
  gone(w, quiet) {
    const {flags: F, it, S} = w
    F.cry = 0
    it.on = false
    it.act = "stand"
    w.blink(.4)
    if (!quiet) S.play("splash", {p: [it.p[0], .1, it.p[2]], vol: 1})
  },
  *take(w, part, ar, en) {
    const F = w.flags
    F.held = part
    part.on = part.ghost = true
    F.look = w.now + 2.6
    w.hold = true
    w.hint(ar, en)
    yield 2.6
    w.hold = false
  },
  story: [
    function* (w) {
      const {pl, flags: F, S, doors: D} = w
      tune("station")
      w.dark = 1
      w.hold = true
      yield 1.2
      yield w.say("", "بيت أهلك القديم، آخر الليل", "Your family's old house, late at night")
      yield w.say("", "المشتري بيستلمه الصبح", "The buyer takes it in the morning")
      yield w.say("", "راشد ما رجع لهالبيت من عشرين سنة", "Rashid has not been back to this house in twenty years")
      yield w.say("", "من الليلة اللي ضاعت فيها أخته نورة", "Not since the night his sister Noura went missing")
      w.title(["الممر", "The Corridor"], ["تطوير ريان الأثلاوي", "Developed by Ryan Alathlawi"])
      yield w.fade(0, 3)
      w.hold = false
      w.hint("WASD للحركة والماوس للنظر وE للتفاعل وC للانحناء", "WASD to move, mouse to look, E to use, C to crouch")
      yield w.say("rashid", "عشرين سنة ما دخلت هالبيت", "Twenty years since I set foot in this house")
      w.goal("امشِ في الممر", "Walk down the corridor")
      yield () => pl.x > 7.5
      const call = w.ring([12.9, .82, 1.72])
      yield 1.2
      yield w.say("rashid", "التلفون للحين شغال؟", "The phone still works?")
      w.goal("رد على التلفون", "Answer the phone")
      yield call
      w.from = {umm: [12.9, .9, 1.72]}
      yield w.say("umm", "راشد؟ وصلت البيت يا ولدي؟", "Rashid? Have you reached the house, son?")
      yield w.say("rashid", "وصلت يمه. بلم الأغراض وأمشي", "I am here, mum. I will pack the things and go")
      yield w.say("umm", "زين. بس لا تطلع السطح", "Good. Just do not go up to the roof")
      yield w.say("rashid", "ليش؟", "Why?")
      yield w.say("umm", "لا تطلع وبس", "Just do not")
      S.play("line", {p: [12.9, .9, 1.72], vol: .6})
      yield 1
      MAMAR.open(w)
      w.goal("اطلع من باب الحوش", "Go out through the courtyard door")
      yield () => F.loop >= 2
      yield 1
      yield w.say("rashid", "نفس الممر؟", "The same corridor?")
      w.run.set(.9)
      w.tap.on = true
      yield 1.5
      yield w.say("rashid", "أحد فاتح الموية في الحمام", "Someone left the water running in the bathroom")
      w.goal("سكّر الموية في الحمام", "Turn off the water in the bathroom")
      let shut = false
      const tp = w.item([11.6, 1.02, -1.5], ["سكّر الحنفية", "Turn off the tap"], () => {
        tp.on = false
        shut = true
        w.tap.on = false
        w.run.set(0, .1)
        S.play("click", {vol: .5})
      }, {r: .18})
      yield () => shut
      w.award(0)
      yield 1.2
      MAMAR.weep(w, 10.5, -.15, Math.PI)
      yield () => !F.cry
      S.play("glass", {p: [10.5, 2.3, -1.5], vol: 1.2})
      yield 1
      yield w.say("rashid", "نورة؟", "Noura?")
      yield 1
      w.from = {nora: [5.5, 1, 2.3]}
      yield w.say("nora", "راشد، العب معي", "Rashid, play with me")
      yield w.say("rashid", "كانت تلحقني في كل مكان. وأنا كنت أطردها", "She used to follow me everywhere. And I used to chase her away")
      w.blink(.6)
      MAMAR.open(w)
      w.goal("اطلع من باب الحوش", "Go out through the courtyard door")
      yield () => F.loop >= 3
      yield 1
      w.screen.on = true
      w.tv.on = 1
      w.hiss.set(.35)
      yield w.say("rashid", "التلفزيون؟ ما فيه كهربا في المجلس من سنين", "The television? The sitting room has had no power for years")
      w.goal("فيه شي في المجلس", "Something in the sitting room")
      let play = false
      const dk = w.item([5.85, .5, -2], ["شغّل المسجل", "Play the recorder"], () => {
        dk.on = false
        play = true
        S.play("clunk", {p: [5.85, .45, -2], vol: 1.1})
      }, {r: .2})
      yield () => play
      const hs = S.play("hiss", {p: [5.85, .45, -2], vol: .45, loop: true})
      w.from = {abu: [5.85, .5, -2]}
      yield w.say("abu", "إذا أحد سألكم، نورة ضاعت في السوق", "If anyone asks, Noura got lost at the market")
      yield w.say("abu", "راشد ما يدري بشي. راشد كان نايم", "Rashid knows nothing. Rashid was asleep")
      yield w.say("abu", "ولا أحد يطلع السطح بعد اليوم", "And nobody goes up to the roof after today")
      hs.stop()
      S.play("clunk", {p: [5.85, .45, -2], vol: 1.1})
      yield 1
      yield w.say("rashid", "ما كنت نايم", "I was not asleep")
      w.goal("اقرأ اللي على الطاولة", "Read what is on the table")
      yield () => F.n1
      yield () => !w.reading
      w.screen.on = false
      w.tv.on = 0
      w.hiss.set(0)
      S.play("click", {p: [7.6, .6, -1.2], vol: .8})
      yield () => pl.z > .3
      MAMAR.weep(w, 13.2, 1, -Math.PI / 2)
      MAMAR.open(w)
      w.goal("اطلع من باب الحوش", "Go out through the courtyard door")
      yield () => F.loop >= 4
    },
    function* (w) {
      const {pl, flags: F, S, doors: D, it} = w
      tune("station")
      w.title(["انقطعت الكهربا", "The power is out"], ["الفصل الثاني", "Chapter two"])
      pl.has = true
      yield 1
      w.flashOn(true)
      w.hint("F للكشاف", "F for the torch")
      yield w.say("rashid", "الكهربا راحت، والأرض مبلولة", "The power is gone, and the floor is wet")
      yield 1
      w.from = {nora: [5.5, 1, 2.3]}
      yield w.say("nora", "راشد، افتح لي. الموية باردة", "Rashid, let me out. The water is cold")
      yield w.say("rashid", "غرفتها مقفولة. أمي كانت تقفلها كل ليلة", "Her room is locked. Mum used to lock it every night")
      w.goal("دور مفتاح غرفة نورة في المجلس", "Find the key to Noura's room in the sitting room")
      let key = false
      const ky = w.item([4.2, .2, -3.3], ["خذ المفتاح من تحت المساند", "Take the key from under the cushions"], () => {
        ky.on = false
        key = true
        S.play("keys", {vol: .8})
      }, {r: .2})
      yield () => key
      yield* MAMAR.take(w, w.key, "مفتاح غرفة نورة", "The key to Noura's room")
      yield w.say("rashid", "مفتاحها", "Her key")
      MAMAR.open(w)
      w.goal("اطلع من باب الحوش", "Go out through the courtyard door")
      yield () => pl.z > .2 && pl.x > 6 && pl.x < 9.5 && Math.cos(pl.yaw - Math.PI / 2) > .8 || F.loop >= 5
      if (F.loop < 5) {
        it.act = "walk"
        it.on = true
        for (let z = -.3; z < 2.3; z += .09) {
          it.put(10.5, z, 0)
          if (z > .4 && z < .5 || z > 1.4 && z < 1.5) S.play("deep" + (1 + Math.floor(Math.random() * 4)), {p: [10.5, .1, z], vol: 1.3})
          yield 1 / 30
        }
        it.on = false
        it.act = "stand"
        w.blink(.5)
        yield 1
        yield w.say("rashid", "طلعت من الحمام، ودخلت في الجدار", "She came out of the bathroom, and went into the wall")
      }
      yield () => F.loop >= 5
      yield 1
      yield w.say("rashid", "الموية تزيد. لازم أسكّر المحبس", "The water is rising. I have to shut the main valve")
      MAMAR.weep(w, 9.65, -2.05, -Math.PI / 2, true)
      {
        w.goal("سكّر محبس الموية تحت مغسلة الحمام", "Shut the main valve under the bathroom sink")
        let off = false
        const v = w.item([11.82, .3, -1.32], ["سكّر المحبس", "Shut the valve"], () => {
          v.on = false
          off = true
          w.valve.m = M4.put(11.9, .3, -1.32, 0, Math.PI / 2)
          S.play("grind", {vol: .9})
          w.noise = {at: w.now, r: 7}
          w.drips.set(.2)
        }, {r: .2})
        yield () => off
        F.cry = 0
        it.act = "stand"
        yield 2.4
        w.power = 0
        S.play("plug", {vol: .9})
        MAMAR.gone(w, true)
        yield 1.4
        w.power = 1
        yield w.say("rashid", "راحت. لازم أوصل غرفتها", "She is gone. I have to reach her room")
        w.goal("افتح غرفة نورة بالمفتاح", "Open Noura's room with the key")
        D.nora.name = ["افتح بالمفتاح", "Unlock with the key"]
        D.nora.locked = () => {
          D.nora.locked = false
          D.nora.name = null
          S.play("unlock", {p: D.nora.mid, vol: 1})
          F.held = null
          w.key.on = false
          F.yank = 1
        }
        yield () => pl.z > .15
        const run = function* () {
          it.put(13.4, 1, -Math.PI / 2)
          it.act = "stand"
          it.on = true
          S.play("fright", {p: [13.4, 1.2, 1], vol: 1.1, rate: .7})
          w.blink(.5)
          yield .9
          it.act = "chase"
          it.since = 0
          F.chase = 2.7
          tune("hunt")
          w.hint("اركض بـShift", "Run with Shift")
        }
        yield* run()
        for (;;) {
          yield () => F.caught || F.yank
          if (!F.caught) break
          yield 1.2
          w.hold = true
          w.dark = 1
          F.caught = 0
          tune("station")
          Object.assign(pl, {x: 10.5, z: .7, yaw: -Math.PI / 2, pitch: 0})
          yield 1
          w.fade(0, 1.2)
          w.hold = false
          yield* run()
        }
        F.chase = 0
        tune("station")
        D.nora.open(true, 1.6)
        yield .2
        it.on = false
        S.play("slam", {p: D.nora.mid, vol: 1.2})
        w.shake = .8
        yield () => w.roomAt(pl.x, pl.z)?.id === "nora"
      }
      D.nora.set(0, true)
      w.hold = true
      yield w.fade(1, 1)
    },
    function* (w) {
      const {pl, flags: F, S, doors: D, it} = w
      tune("lamp")
      w.dark = 1
      w.hold = true
      D.nora.locked = false
      F.loop = 6
      MAMAR.look(w, 6)
      Object.assign(pl, {x: 6, z: 2.7, yaw: Math.PI, pitch: 0})
      yield 1
      w.title(["غرفة نورة", "Noura's room"], ["الفصل الأخير", "The last chapter"])
      yield w.fade(0, 2.5)
      w.hold = false
      yield w.say("rashid", "ما تغيرت. حتى ريحتها", "Nothing has changed. Not even the smell")
      w.goal("دور في غرفتها", "Look around her room")
      yield () => F.n3 || F.n5
      yield () => !w.reading
      yield w.say("rashid", "قلت لها انتظريني فوق، عشان تفكني وألعب لحالي", "I told her to wait for me upstairs, so she would leave me alone to play")
      yield w.say("rashid", "وقفلت باب السطح عليها. ونسيتها", "And I locked the roof door on her. And I forgot her")
      let heard = false
      const tp2 = w.item([6.45, .6, 4.62], ["اسمع شريط أبوك", "Play your father's tape"], () => {
        tp2.on = false
        heard = true
        S.play("clunk", {p: [6.45, .6, 4.62], vol: 1})
      }, {r: .2})
      w.goal("فيه شريط على الكومدينة", "There is a tape on the nightstand")
      yield () => heard
      const hs2 = S.play("hiss", {p: [6.45, .6, 4.62], vol: .4, loop: true})
      w.from = {abu: [6.45, .6, 4.62]}
      yield w.say("abu", "راشد. إذا تسمع هالشريط فأنا رحت", "Rashid. If you are hearing this tape, I am gone")
      yield w.say("abu", "أنا اللي لقيتها في الخزان. وأنا اللي سكّرته", "I was the one who found her in the tank. And I was the one who sealed it")
      yield w.say("abu", "قلت للناس السوق، عشان ما تشيل الذنب طول عمرك", "I told everyone the market, so you would not carry the blame all your life")
      yield w.say("abu", "بس الذنب ما ينشال يا ولدي. إلا بالكلام", "But blame does not lift, son. Only by speaking it")
      hs2.stop()
      S.play("clunk", {p: [6.45, .6, 4.62], vol: 1})
      w.goal("صندوقها", "Her toy chest")
      let got = false
      const ch = w.item([4.6, .62, 4.4], ["افتح الصندوق", "Open the chest"], () => {
        ch.on = false
        got = true
        w.lidP.m = M4.put(4.6, .5, 4.29, 0, -1.2)
        S.play("creak2", {p: [4.6, .5, 4.4], vol: .8})
        S.play("keys", {vol: .8, at: .6})
      }, {r: .3})
      yield () => got
      yield 1
      S.play("scrape", {p: [7.35, .1, 3.6], vol: 1.2, rate: .7})
      it.put(7.1, 3.4, -Math.PI / 2 - .5)
      it.act = "crawl"
      it.since = 0
      it.on = true
      for (let n = 0; n < 40 && it.far > .9; n++) {
        const a = pl.x - it.p[0], b = pl.z - it.p[2], l = Math.hypot(a, b) || 1
        it.put(it.p[0] + a / l * .1, it.p[2] + b / l * .1, Math.atan2(a, b))
        yield 1 / 30
      }
      MAMAR.scare(w, true, true)
      yield 1.3
      yield* MAMAR.take(w, w.rkey, "مفتاح السطح", "The roof key")
      yield w.say("rashid", "مفتاح السطح. هي اللي خبته", "The roof key. She hid it")
      F.up = true
      MAMAR.open(w, true)
      w.goal("اطلع السطح", "Go up to the roof")
      yield () => F.roof
      F.held = null
      w.rkey.on = false
      w.hold = true
      yield w.fade(1, 1)
      S.play("hard1", {vol: .5})
      S.play("hard2", {vol: .5, at: .5})
      S.play("hard3", {vol: .5, at: 1})
      S.play("dooropen", {vol: .9, at: 1.6})
      w.power = 0
      w.lRoof.on = 1
      Object.assign(w, {amb: [.018, .022, .034], fog: [.006, .008, .013], dens: .016, mist: .5, dust: 300, wind: [.9, .05, .3], expo: 1.5, grime: .8, surf: "hard"})
      w.gust.set(.25)
      Object.assign(pl, {x: 31, z: 2.8, yaw: .64, pitch: 0, torch: false})
      w.lamps.forEach(l => l.dirty = true)
      yield 2
      w.fade(0, 2.5)
      w.hold = false
      yield w.say("rashid", "الخزان", "The tank")
      w.goal("افتح الخزان", "Open the tank")
      let open = false
      const cp = w.item([35, 2.7, -2.5], ["افتح غطا الخزان", "Open the tank lid"], () => {
        cp.on = false
        open = true
        w.cap.m = M4.put(34.3, 2.5, -1.9, 0, 0, 1.2)
        S.play("scrape", {vol: 1})
      }, {r: .35, reach: 2.6})
      yield () => open
      w.sandal.on = true
      S.play("splash", {p: [35, 2.3, -2.5], vol: .8})
      yield 1.2
      yield w.say("rashid", "نعالها الوردي", "Her pink sandal")
      let took = false
      const sd = w.item([35.2, 2.4, -2.6], ["خذ النعال", "Take the sandal"], () => {
        sd.on = false
        took = true
        S.play("splash", {vol: .6})
      }, {r: .3, reach: 2.6})
      yield () => took
      yield* MAMAR.take(w, w.sandal, "نعال نورة", "Noura's sandal")
      S.play("breathg", {p: w.behind(1, 1.1), vol: 1.1})
      yield 1
      const b = w.behind(1.3, 0)
      MAMAR.weep(w, b[0], b[2], Math.atan2(pl.x - b[0], pl.z - b[2]), true)
      w.from = {nora: w.behind(1.3, 1)}
      yield w.say("nora", "انتظرتك يا راشد. انتظرت واجد", "I waited for you, Rashid. I waited so long")
      S.play("vibrate", {vol: .9})
      yield 1.4
      w.from = {umm: [pl.x, 1.4, pl.z]}
      yield w.say("umm", "راشد؟ طلعت السطح؟", "Rashid? Did you go up to the roof?")
      yield w.ask(["أمك على الخط", "Your mother is on the line"], [["قل لها الحقيقة", "Tell her the truth"], ["سكّر الخزان", "Close the tank"]])
      if (w.lastPick === 0) {
        yield w.say("rashid", "يمه، أنا اللي قفلت باب السطح عليها", "Mum, I was the one who locked the roof door on her")
        yield w.say("rashid", "كنت أبيها تفكني. ونسيتها فوق", "I wanted her to leave me alone. And I forgot her up here")
        yield 1.2
        yield w.say("umm", "أدري يا ولدي. من عشرين سنة وأنا أدري", "I know, son. I have known for twenty years")
        yield w.say("umm", "انزل لي. الصبح طلع", "Come down to me. Morning has come")
        w.dawn.on = 1
        w.lRoof.on = 0
        w.fade(.15, 6)
        Object.assign(w, {amb: [.04, .025, .015], fog: [.05, .03, .02], tint: [1.05, .98, .9]})
        S.play("bell", {vol: .5})
        F.cry = 0
        it.act = "stand"
        yield 3
        w.from = {nora: [it.p[0], 1, it.p[2]]}
        yield w.say("nora", "باي يا راشد", "Bye, Rashid")
        MAMAR.gone(w, true)
        if (!F.lost) w.award(2)
        w.award(3)
        yield w.fade(1, 4)
        return w.end({title: w.L("الفجر", "Dawn"), text: w.L("قلت الحقيقة، وطلع الصبح على البيت", "You told the truth, and morning came to the house"), win: true})
      }
      S.play("slam", {vol: 1.2})
      w.cap.m = M4.put(35, 2.66, -2.5)
      F.held = null
      w.sandal.on = false
      F.cry = 0
      const clean = !F.lost
      MAMAR.scare(w)
      F.calm = 1e9
      S.play("line", {vol: .6})
      yield 1
      yield w.say("rashid", "ما صار شي. ما صار شي", "Nothing happened. Nothing happened")
      w.hold = true
      yield w.fade(1, 1.5)
      w.lRoof.on = 0
      w.gust.set(0)
      F.up = F.roof = false
      MAMAR.reset(w)
      D.nora.set(0, true)
      D.nora.locked = true
      F.loop = 1
      MAMAR.look(w, 1)
      MAMAR.photos(w, false)
      yield 1
      const call = w.ring([12.9, .82, 1.72])
      w.fade(0, 2)
      yield 2.5
      yield w.say("rashid", "عشرين سنة ما دخلت هالبيت", "Twenty years since I set foot in this house")
      yield 1.5
      if (clean) w.award(2)
      w.award(4)
      yield w.fade(1, 3)
      w.end({title: w.L("الممر", "The Corridor"), text: w.L("رجعت لأول الممر، والتلفون يرن. فيه نهاية ثانية", "You are back at the start of the corridor, and the phone is ringing. There is another ending"), win: false})
    }
  ]
}
GAMES.mamar = api => walker(api, MAMAR)
MENU.mamar = pickUp("mamar", () => MAMAR.story, ["ممر في بيت أهلك القديم يرجعك لأوله كل ما طلعت منه، وكل لفة يتغير فيه شي", "A corridor in your family's old house that brings you back every time you leave it, and every loop something changes"])
