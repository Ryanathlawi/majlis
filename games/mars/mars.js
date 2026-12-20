const MARS = {
  id: "mars",
  pages: 5,
  humans: ["man"],
  cast: {salman: ["سلمان", "Salman"], man: ["نواة", "Nawah"], umm: ["أمي", "Mother"], abu: ["أبوي", "Father"], baba: ["أبوي", "Father"], news: ["المذيع", "The anchor"], fahad: ["أبو فهد", "Abu Fahad"]},
  creep: [
    w => w.steps("boot", 4, 3.4, .6, 1.1),
    w => w.S.play("knock", {p: w.behind(4, 1.3), vol: 1.4}),
    w => w.S.play("w_behind", {p: w.behind(.8, 1.6, .5), vol: 1.3}),
    w => w.S.play("servo", {p: w.behind(6, 1.4, 2), vol: 1}),
    w => w.S.play("vibrate", {vol: .6}),
    w => {
      w.blink(1)
      w.S.play("bow", {vol: .4})
    },
    w => w.S.play("nails", {p: w.behind(3, 1, -1.2), vol: .9}),
    w => w.S.play("w_come", {p: w.behind(1.4, 1.5, -.6), vol: 1.3})
  ],
  spots: {1: [[18.8, .4], [18.6, -5], [20.2, -8.6], [17.4, -14.4], [20.4, -18.2], [16.8, -18], [20, -8.4], [18.8, -2.5], [24.4, -4.4]], 2: [[33, 5.5], [41.5, 5.5], [41.5, -4.5], [33, -4.5], [37, 4.4], [46, -4]]},
  start: {1: [26, 6], 2: [46.2, -4.6]},
  nooks: {1: [[[12.5, 1.1, 1.2], [12.66, 1.2, Math.PI / 2]], [[21.5, 1.1, -1.4], [21.34, -1.4, -Math.PI / 2]], [[23.4, 1.1, -2.5], [23.4, -2.68, 0]], [[21.5, 1.1, -14], [21.34, -14, -Math.PI / 2]]], 2: [[[30.4, 1.1, -2], [30.66, -2, Math.PI / 2]], [[43.6, 1.1, 3], [43.34, 3, -Math.PI / 2]]]},
  build(w) {
    const m = w.mesh, {pl, S} = w, R = (id, x, z, ww, d, o = {}) => ({id, x, z, w: ww, d, h: 2.8, wall: {mat: "wall", tint: [.78, .74, .66], dado: 1, low: [.5, .46, .4], skirt: [.25, .22, .2]}, floor: {mat: "tile", tint: [.72, .7, .66]}, ceil: {mat: "ceil", tint: [.8, .8, .78]}, ...o})
    const red = {mat: "sand", tint: [.9, .42, .22]}, hull = {mat: "paint", tint: [.86, .84, .78]}, steel = {mat: "steel", tint: [.55, .56, .58]}
    w.sheet(0, c => {
      c.fillStyle = "#050608"
      c.fillRect(0, 0, 256, 256)
      const g = c.createRadialGradient(128, 118, 4, 128, 118, 70)
      g.addColorStop(0, "#ff3b1f")
      g.addColorStop(.35, "#8a0f08")
      g.addColorStop(1, "rgba(40,0,0,0)")
      c.fillStyle = g
      c.fillRect(40, 30, 176, 176)
      label(c, "نواة", 0, 196, 256, 60, "#050608", "#e8e2d6", 40)
      label(c, "الوعد", 256, 0, 256, 256, "#e7e3d8", "#1d5a37", 92)
      label(c, "كراج أبو فهد", 0, 256, 256, 128, "#24423a", "#efe4c4", 40)
      label(c, "ممنوع الدخول", 0, 384, 256, 128, "#b0291c", "#f4eee0", 40)
      label(c, "الوطن الجديد", 256, 256, 256, 128, "#e9e6de", "#253446", 44)
      label(c, "أكسجين", 256, 384, 256, 128, "#1f4c6b", "#eef4f6", 48)
      worn(c, 70, 5)
    })
    w.lay({
      rooms: [
        R("hall", 0, 0, 6, 5, {floor: {mat: "rug", tint: [.55, .3, .25]}}), R("kitchen", 6, 0, 4, 5, {wall: {mat: "tile", tint: [.82, .82, .78], dado: 1.4, low: [.4, .5, .52], lowMat: "tile"}}),
        R("entry", 0, 5, 3, 3), R("room", 3, 5, 4, 3, {floor: {mat: "wood", tint: [.55, .42, .3]}}), R("back", 7, 5, 3, 3, {floor: {mat: "concrete", tint: [.6, .58, .55]}}),
        R("street", 10, 3, 18, 7, {sky: true, h: 3.8, wall: {mat: "concrete", tint: [.66, .6, .5]}, floor: {mat: "sand", tint: [.75, .66, .52]}, surf: "sand"}),
        R("garage", 12, -7, 10, 10, {h: 3.6, wall: {mat: "concrete", tint: [.62, .6, .56], dado: 1.2, low: [.24, .36, .34]}, floor: {mat: "concrete", tint: [.42, .4, .38], wet: .3}, ceil: {mat: "rust"}}),
        R("desk", 22, -7, 5, 5, {wall: {mat: "wall", tint: [.7, .64, .5], dado: 1, low: [.36, .28, .2]}, floor: {mat: "tile", tint: [.6, .56, .48]}}),
        R("scrap", 12, -20, 10, 13, {sky: true, h: 3.4, wall: {mat: "rust", tint: [.6, .54, .48]}, floor: {mat: "sand", tint: [.6, .52, .42]}, surf: "sand"}),
        R("shed", 22, -11, 3, 3, {h: 2.6, wall: {mat: "rust", tint: [.4, .36, .32]}, floor: {mat: "concrete", tint: [.3, .28, .26]}, ceil: {mat: "rust"}}),
        R("farm", 12, -27, 12, 7, {sky: true, yard: true, h: 3.4, floor: {mat: "sand", tint: [.5, .46, .34]}, surf: "sand"}),
        R("hangar", 30, -6, 14, 14, {h: 8, wall: {mat: "rust", tint: [.6, .56, .5]}, floor: {mat: "concrete", tint: [.5, .48, .45]}, ceil: {mat: "rust", tint: [.4, .38, .35]}}),
        R("office", 44, -6, 4, 4, {wall: {mat: "wood", tint: [.5, .4, .3]}, floor: {mat: "wood", tint: [.45, .35, .26]}}),
        R("hab", 60, 0, 6, 5, {h: 2.6, wall: {mat: "plastic", tint: [.82, .82, .8]}, floor: {mat: "steel", tint: [.4, .42, .44]}, ceil: {mat: "plastic", tint: [.7, .7, .7]}}),
        R("green", 60, -4, 6, 4, {wall: {mat: "plastic", tint: [.74, .8, .74]}, floor: {mat: "sand", tint: [.45, .3, .2]}, ceil: {mat: "plastic", tint: [.6, .66, .6]}}),
        R("lock", 66, 1, 2, 3, {h: 2.4, wall: {mat: "steel", tint: [.5, .5, .52]}, floor: {mat: "steel", tint: [.35, .35, .36]}, ceil: {mat: "steel", tint: [.3, .3, .3]}}),
        R("out", 68, -7, 18, 18, {sky: true, yard: true, h: 5, floor: red, surf: "sand"})
      ],
      open: [{x: 6, z: 1, s: "w", top: 2.4}, {x: 6, z: 2, s: "w", top: 2.4}, {x: 6, z: 3, s: "w", top: 2.4}, {x: 1, z: 5, s: "n", top: 2.4}, {x: 17, z: -20, s: "n", top: 2.4}, {x: 18, z: -20, s: "n", top: 2.4}],
      doors: [
        {x: 4, z: 5, s: "n", id: "room", mat: "wood", tint: [.5, .38, .28]}, {x: 8, z: 5, s: "n", id: "back", tint: [.6, .6, .56]}, {x: 1, z: 8, s: "n", id: "front", mat: "wood", tint: [.4, .28, .2], locked: true, flip: 1},
        {x: 10, z: 6, s: "w", id: "bdoor", tint: [.42, .46, .44], locked: true}, {x: 17, z: 3, s: "n", id: "garage", tint: [.2, .42, .36], creak: "creak2", locked: true}, {x: 22, z: -5, s: "w", id: "desk", mat: "wood", tint: [.45, .32, .22]},
        {x: 21, z: -7, s: "n", id: "scrap", tint: [.45, .2, .12], creak: "creak2"}, {x: 22, z: 1, s: "w", id: "store", tint: [.42, .4, .36], locked: true, shut: true}, {x: 22, z: -10, s: "w", id: "shed", tint: [.34, .3, .26], locked: true},
        {x: 44, z: -4, s: "w", id: "office", mat: "wood", tint: [.45, .32, .22]}, {x: 30, z: 4, s: "w", id: "side", tint: [.35, .33, .3], locked: true}, {x: 36, z: 8, s: "n", id: "hdoor", tint: [.35, .33, .3], locked: true},
        {x: 62, z: 0, s: "n", id: "green", tint: [.7, .72, .7]}, {x: 66, z: 2, s: "w", id: "in", tint: [.55, .56, .58], locked: true}, {x: 68, z: 2, s: "w", id: "outer", tint: [.6, .3, .15], locked: true}
      ],
      wins: [...[13, 14, 15].map(x => ({x, z: 3, s: "n", bars: true, lo: 1.2})), {x: 3, z: 8, s: "n", bars: true}, {x: 6, z: 8, s: "n"}, {x: 65, z: 5, s: "n"}, {x: 61, z: 5, s: "n"}]
    })
    const {table, cushion, jar} = HOUSE
    w.moon = w.lamp({p: [16, 9, 12], d: [-.1, -.9, -.4], c: [10, 13, 22], r: 16, cone: .6, free: true})
    w.tv = w.lamp({p: [3, 1.1, .7], d: [0, -.1, 1], c: [9, 2.2, 1.6], r: 7, cone: .3, free: true, flick: .2})
    w.lamp({p: [3, 2.6, 2.5], c: [3.6, 3.2, 2.6], r: 7, cone: .1})
    w.lamp({p: [8, 2.6, 2.5], c: [3.2, 3.2, 3], r: 6, cone: .1})
    w.eye = w.lamp({p: [0, -5, 0], d: [0, 0, 1], c: [30, 2, 1], r: 12, cone: .9, free: true, on: 0})
    w.lGar = w.lamp({p: [18, 2.9, -1], c: [3, 2.2, 1.2], r: 8, cone: .1, free: true, flick: .45})
    w.lHang = [[34, 2], [40, -2]].map(([x, z]) => w.lamp({p: [x, 7.4, z], c: [20, 18, 14], r: 13, cone: .2}))
    for (const [i, [x, z]] of [[34, 2], [40, -2]].entries()) m.box(x, 7.5, z, .9, .08, .5, {mat: "plastic", glow: 8, tint: [1, .95, .85], lamp: w.lHang[i].i + 1})
    w.lamp({p: [46, 2.6, -4], c: [3.4, 2.6, 1.6], r: 6, cone: .1})
    w.fire = w.lamp({p: [37, .4, 0], d: [0, 1, 0], c: [40, 16, 4], r: 14, cone: -.6, free: true, on: 0, flick: .6})
    w.sun = w.lamp({p: [77, 14, -16], d: [-.1, -.6, .8], c: [18, 9, 5], r: 40, cone: .7, free: true})
    w.lamp({p: [63, 2.4, 2.5], c: [3, 3.2, 3.4], r: 6, cone: .1})
    w.grow = w.lamp({p: [63, 2.6, -2], c: [5, 1.4, 4.4], r: 6, cone: .1})
    w.lamp({p: [67, 2.2, 2.5], c: [5, .5, .3], r: 4, cone: .1, free: true, pulse: 1.4})
    w.lent = Object.entries({
      0: {p: [19, 13, 13], d: [-.05, -1, -.45], c: [34, 44, 70], r: 30, cone: .45, free: true},
      1: {p: [25.6, 3.5, 8.6], c: [16, 9.5, 3.8], r: 9, cone: .2, free: true, flick: .2},
      2: {p: [17.5, 2.9, 4.6], d: [0, -.5, -.85], c: [2.4, 9, 5], r: 7, cone: -.2, free: true},
      3: {p: [19.4, 3.4, -.6], c: [8, 8.6, 7.6], r: 10},
      5: {p: [19, 3.4, -5], c: [7, 7.6, 6.8], r: 9, flick: .12},
      8: {p: [24.6, 2.6, -4.4], c: [6, 4.2, 2.3], r: 7},
      9: {p: [21.4, 2.9, -6.6], c: [4.5, .5, .3], r: 9, free: true},
      10: {p: [17, 13, -11], d: [.05, -1, -.12], c: [34, 44, 70], r: 30, cone: .45, free: true},
      11: {p: [21.5, 2.8, -7.4], d: [-.3, -.7, -.7], c: [8, 5, 2.2], r: 10, cone: .1, flick: .15},
      12: {p: [18, .8, 7], d: [-.45, .25, -1], c: [46, 38, 24], r: 16, cone: .5, free: true, on: 0},
      13: {p: [15, 3.4, -2.3], d: [0, -.2, 1], c: [.5, 2.2, 3.4], r: 5, cone: -.9, free: true}
    }).map(([i, o]) => [w.lamps[i], {...w.lamps[i]}, {cone: .1, flick: 0, pulse: 0, free: false, on: 1, ...o, d: V3.norm(o.d || [0, -1, 0])}])

    m.at(3, 0, .3, 0, () => {
      m.box(0, 0, 0, 1.8, .5, .45, {mat: "wood", tint: [.3, .22, .16], bev: .01})
      m.box(0, .5, 0, 1.3, .78, .06, {...DARKER, bev: .01})
    })
    PROP.sign(m, 0, 3, .55, .34, 0, 1.2, .7, [0, 0, .5, .5], {bare: true, glow: .18, lamp: w.tv.i + 1})
    w.solid(3, .3, 1.8, .5)
    cushion(m, 3, 3, Math.PI, 3, [.3, .32, .36])
    w.solid(3, 3.05, 3, .8)
    table(m, 3, 1.6, 0, 1.1, .6, .42, [.4, .3, .22])
    w.solid(3, 1.6, 1.1, .6)
    table(m, .45, 3.6, 0, .5, .5, .6)
    w.solid(.45, 3.6, .5, .5)
    PROP.phone(m, .45, .6, 3.6, Math.PI / 2)
    m.box(7.5, 0, .35, 2.8, .9, .6, {mat: "paint", tint: [.7, .72, .7], bev: .01})
    m.box(7.5, .9, .35, 2.84, .04, .64, {mat: "concrete", tint: [.3, .3, .32], bev: .006})
    w.solid(7.5, .35, 2.8, .66)
    PROP.sink(m, 7.4, .35, 0)
    m.box(9.5, 0, .5, .7, 1.8, .66, {mat: "plastic", tint: [.86, .86, .84], bev: .04})
    w.solid(9.5, .5, .72, .7)
    for (const [x, s] of [[6.4, .8], [6.7, .6]]) jar(m, x, .94, .3, s * .4, [.5, .4, .3])
    PROP.bed(m, 5.5, 6.9, Math.PI / 2)
    w.solid(5.5, 6.9, 2, 1)
    PROP.desk(m, 3.8, 7.6, Math.PI)
    w.solid(3.8, 7.6, 1.5, .7)
    PROP.cabinet(m, 8.2, 7.72, Math.PI, 1, 1.9, .5, [.6, .62, .6])
    w.solid(8.2, 7.72, 1, .5)
    m.box(.5, 0, 7.6, .8, .5, .35, {mat: "wood", tint: [.5, .4, .3]})
    w.solid(.5, 7.6, .8, .35)
    w.torch = w.part(m => {
      m.rod([0, 0, -.1], [0, 0, .1], .022, DARKER, 12)
      m.rod([0, 0, .1], [0, 0, .14], .032, steel, 12)
    })
    w.torch.m = M4.put(7.6, .95, .4, .4)

    const rust = {mat: "rust", tint: [.6, .5, .42]}, dark = {mat: "plastic", tint: [.05, .05, .055]}, no = [.9, .9, .95, .95], lead = {mat: "paint", tint: [.62, .5, .12], bev: .01}
    const slats = (m, x, z, ww, hh, tint, d = .05) => {
      for (let y = .02; y < hh - .05; y += .16) m.box(x, y, z, ww, .145, d, {mat: "paint", tint, bev: .02})
    }
    const tyres = (x, z, n) => {
      for (let i = 0; i < n; i++) m.at(x + Math.sin(i * 2.3) * .03, .11 + i * .21, z, 0, () => m.lathe([[.17, -.1], [.28, -.1], [.33, -.06], [.33, .06], [.28, .1], [.17, .1]], dark, 18))
      w.solid(x, z, .62, .62)
    }
    const drum = (x, z, tint) => {
      m.at(x, 0, z, 0, () => m.lathe([[0, 0], [.29, 0], [.29, .28], [.305, .3], [.29, .32], [.29, .56], [.305, .58], [.29, .6], [.29, .88], [.27, .88], [.27, .86], [0, .86]], {mat: "rust", tint}, 18))
      w.solid(x, z, .58, .58)
    }
    w.plate = String(2000 + Math.floor(Math.random() * 7900))
    w.sheet(1, c => {
      ;["زيت", "فلتر", "بواجي", "سيور", "شحم", "فرامل", "لمبات", "بطارية"].forEach((t, i) => {
        for (const k of [0, 8]) {
          const q = [["#b23a1c", "#f5e3b0"], ["#1d5a3a", "#f2e6c0"], ["#d99a24", "#3b1a0c"], ["#2a4f7a", "#f1ead6"]][(i + k / 8) % 4]
          label(c, t, i % 4 * 128, Math.floor((i + k) / 4) * 128, 128, 128, ...q, 34)
        }
      })
    })
    w.sheet(2, c => {
      label(c, "و ع د " + w.plate, 0, 0, 256, 82, "#e9e6da", "#151515", 44)
      label(c, "بنشر الوفاء", 256, 0, 256, 128, "#8c2418", "#f4e6c0", 44)
      label(c, "بقالة الحي", 0, 128, 256, 128, "#1c4a63", "#f3ead2", 46)
      label(c, "الكهرباء", 256, 128, 256, 64, "#d8b21c", "#1a1508", 36)
      label(c, "خطر", 256, 192, 256, 64, "#b0291c", "#f4eee0", 40)
      label(c, "الزم الصمت\nهو يسمع", 0, 256, 256, 256, "#d9d2c0", "#7a1410", 44)
      label(c, "نزّل\nارفع", 256, 256, 128, 128, "#20242a", "#e8d9a8", 36)
      worn(c, 60, 9)
    })

    m.at(21.2, 0, 8.6, Math.PI / 2 + .06, () => KIT.car(m, [.2, .22, .24], no, {old: true}))
    w.solid(21.2, 8.6, 4.3, 1.9)
    m.rod([25.9, 0, 9.5], [25.9, 3.7, 9.5], .05, {mat: "steel", tint: [.4, .4, .4]})
    m.rod([25.9, 3.7, 9.5], [25.6, 3.72, 8.6], .03, {mat: "steel", tint: [.4, .4, .4]})
    m.box(25.6, 3.6, 8.6, .22, .08, .4, {mat: "plastic", glow: 9, tint: [1, .72, .36], lamp: 2})
    w.solid(25.9, 9.5, .2, .2)
    for (const [x, t] of [[12.6, [.3, .42, .46]], [16.4, [.46, .4, .3]]]) {
      slats(m, x, 9.86, 2.6, 2.5, t)
      m.box(x, 2.5, 9.8, 2.8, .24, .24, rust)
    }
    PROP.sign(m, 2, 12.6, 2.82, 9.86, Math.PI, 2.2, .7, [0, .25, .5, .5])
    PROP.sign(m, 2, 16.4, 2.82, 9.86, Math.PI, 2.2, .7, [.5, 0, 1, .25])
    for (const x of [23.4, 26.4]) {
      m.box(x, 0, 3.13, .95, 2.1, .06, {mat: "paint", tint: [.3, .26, .22], bev: .01})
      m.box(x, .9, 3.17, .05, .16, .03, steel)
    }
    for (const [x, z] of [[11, 3.6], [11.5, 3.45], [11.2, 4], [24.8, 3.5], [14.8, 9.5]]) m.at(x, 0, z, x, () => m.lathe([[0, 0], [.22, 0], [.27, .2], [.2, .42], [.06, .5], [.09, .56], [0, .55]], dark, 9))
    m.box(19, 0, 9.45, 1, .95, .6, {mat: "paint", tint: [.16, .3, .22], bev: .03})
    m.box(19, .95, 9.45, 1.04, .07, .64, {mat: "plastic", tint: [.08, .1, .09], bev: .02})
    w.solid(19, 9.45, 1, .6)
    m.pipe([[10, 3.5, 5], [16, 3.1, 6.4], [25.9, 3.65, 9.5], [28, 3.5, 9]], .012, dark)
    slats(m, 20.2, 3.13, 2.7, 2.6, [.2, .42, .36])
    slats(m, 20.2, 2.87, 2.7, 2.6, [.26, .4, .36])
    for (const z of [3.16, 2.84]) m.box(20.2, 2.6, z, 2.9, .3, .16, rust)
    PROP.sign(m, 0, 17.5, 2.35, 3.14, 0, 2.2, 1, [0, .5, .5, .75], {glow: .16, lamp: 3})
    m.box(17.5, 3.42, 3.3, 2.3, .06, .3, rust)
    for (const [x, z] of [[16.6, 3.12], [21.86, .55]]) {
      m.box(x, 1.3, z, x < 20 ? .2 : .06, .3, x < 20 ? .06 : .2, {mat: "steel", tint: [.3, .31, .32], bev: .01})
      for (let i = 0; i < 4; i++) x < 20 ? m.box(x, 1.42 + i * .035, z + .032, .13, .014, .006, dark) : m.box(x - .032, 1.42 + i * .035, z, .006, .014, .13, dark)
      x < 20 ? m.box(x, 1.35, z + .035, .04, .04, .01, {mat: "plastic", glow: 4, tint: [.2, 1, .4]}) : m.box(x - .035, 1.35, z, .01, .04, .04, {mat: "plastic", glow: 4, tint: [.2, 1, .4]})
    }

    for (const x of [13.75, 16.25]) {
      m.box(x, 0, -2.5, .26, 3.3, .34, lead)
      m.box(x, 0, -2.5, .5, .05, .7, lead)
      w.solid(x, -2.5, .3, .36)
    }
    m.box(15, 3.26, -2.5, 2.7, .12, .2, lead)
    w.solid(15, -2.5, 2.1, 4.3)
    m.box(16.42, 1.15, -2.5, .1, .34, .24, dark)
    PROP.sign(m, 2, 16.475, 1.17, -2.5, Math.PI / 2, .2, .3, [.5, .5, .75, .75], {bare: true})
    for (const [y, t] of [[1.24, [1, .2, .1]], [1.4, [.2, 1, .3]]]) m.box(16.485, y, -2.4, .02, .05, .05, {mat: "plastic", glow: 3, tint: t, lamp: 4})
    drum(14.7, -3.6, [.5, .24, .14])
    drum(15.3, -1.2, [.2, .34, .42])
    for (const [x, z] of [[19.4, -.6], [19, -5]]) {
      const l = x > 19.2 ? 4 : 6
      m.box(x, 3.5, z, .24, .07, 1.5, {mat: "paint", tint: [.7, .7, .68]})
      m.box(x, 3.46, z, .12, .03, 1.4, {mat: "plastic", glow: 8, tint: [.9, 1, .92], lamp: l})
    }
    m.box(17.2, .86, -6.55, 3.4, .07, .72, {mat: "wood", tint: [.5, .4, .3], bev: .008})
    for (const x of [15.6, 17.2, 18.8]) m.box(x, 0, -6.55, .08, .86, .66, steel)
    m.box(17.2, .3, -6.6, 3.3, .04, .6, {mat: "wood", tint: [.4, .32, .25]})
    w.solid(17.2, -6.55, 3.4, .76)
    m.box(17.2, 1.35, -6.89, 3.2, 1.1, .03, {mat: "wood", tint: [.58, .5, .4]})
    for (let i = 0; i < 9; i++) {
      const x = 15.9 + i * .32, l = .22 + i * 5 % 4 * .07
      m.rod([x, 2.3, -6.84], [x, 2.3 - l, -6.84], .014, steel)
      i % 2 ? m.box(x, 2.28 - l - .06, -6.84, .09, .07, .03, steel) : m.cyl(x, 2.26 - l, -6.84, .035, .05, steel, 8)
    }
    m.box(16.2, .93, -6.55, .46, .24, .26, {mat: "paint", tint: [.66, .08, .05], bev: .015})
    m.rod([16.02, 1.22, -6.55], [16.38, 1.22, -6.55], .014, steel)
    for (const x of [16.02, 16.38]) m.rod([x, 1.16, -6.55], [x, 1.22, -6.55], .01, steel)
    m.box(18.2, .93, -6.6, .3, .2, .22, {mat: "steel", tint: [.3, .36, .42], bev: .02})
    KIT.shelf(m, 13.2, -6.65, 0, 2, 3)
    w.solid(13.2, -6.65, 2, .5)
    tyres(12.5, -4.9, 5)
    tyres(12.5, -4.1, 3)
    tyres(21.5, -3, 4)
    for (const [x, z, ry] of [[12.3, 1.2, Math.PI / 2], [21.7, -1.4, -Math.PI / 2], [23.4, -2.32, Math.PI], [21.7, -14, -Math.PI / 2]]) {
      PROP.cabinet(m, x, z, ry, 1, 2, .5, z < -10 ? [.3, .26, .2] : [.3, .36, .4])
      w.solid(x, z, ry === Math.PI ? 1 : .5, ry === Math.PI ? .5 : 1)
    }
    m.box(18.45, 1.1, 2.86, .5, .7, .12, {mat: "paint", tint: [.5, .52, .5], bev: .01})
    PROP.sign(m, 2, 18.45, 1.84, 2.8, Math.PI, .5, .13, [.5, .25, 1, .375], {bare: true})
    for (let i = 0; i < 6; i++) m.box(18.3 + i % 3 * .15, 1.28 + Math.floor(i / 3) * .22, 2.79, .08, .14, .03, dark)
    m.pipe([[18.45, 1.95, 2.88], [18.45, 3.4, 2.88], [19.4, 3.5, 2.6], [19.4, 3.52, .1]], .02, steel)
    w.fuse = w.part(m => {
      m.cyl(0, 0, 0, .022, .1, {mat: "plastic", tint: [.85, .8, .7]}, 10)
      for (const y of [-.01, .085]) m.cyl(0, y, 0, .026, .025, {mat: "steel", tint: [.9, .7, .3]}, 10)
    })
    PROP.sign(m, 2, 12.11, 1.4, -1.6, Math.PI / 2, 1, 1, [0, .5, .5, 1])

    table(m, 26.3, -4.4, Math.PI / 2, 1.7, .8, .76, [.44, .34, .26])
    w.solid(26.3, -4.4, .8, 1.7)
    PROP.chair(m, 25.5, -4.4, Math.PI / 2, [.3, .12, .08])
    PROP.phone(m, 26.4, .76, -5, -Math.PI / 2)
    PROP.papers(m, 26.3, .765, -3.9, 5, .3, 6)
    cushion(m, 25.6, -2.5, Math.PI, 2, [.36, .1, .08])
    w.solid(25.6, -2.5, 2, .8)
    HOUSE.dallah(m, 26.35, .76, -4.75, .8, 2)
    m.box(25.3, 0, -6.55, .8, 1, .6, {mat: "steel", tint: [.26, .3, .28], bev: .03})
    w.solid(25.3, -6.55, .8, .6)
    w.safe = w.part(m => {
      m.box(-.35, .06, 0, .7, .88, .05, {mat: "steel", tint: [.32, .37, .34], bev: .02})
      m.at(-.35, .56, .04, 0, () => m.lathe([[0, 0], [.07, 0], [.07, .03], [.05, .05], [0, .05]], steel, 20), Math.PI / 2)
      m.rod([-.58, .4, .05], [-.58, .62, .05], .016, steel)
    })
    w.safe.m = M4.put(25.65, 0, -6.22)
    PROP.sign(m, 0, 23.7, 1.4, -6.9, 0, .9, .45, [0, .75, .5, 1])

    w.hoist = w.part(m => {
      KIT.car(m, [.5, .06, .05], no, {old: true})
      for (const s of [-1, 1]) for (const z of [-1, 1]) m.rod([s * 1.2, .2, 0], [s * .55, .2, z], .05, lead)
      for (const x of [-.5, .5]) m.rod([x, 1.455, -.9], [x, 1.455, .35], .015, steel)
    })
    w.hoist.m = M4.put(15, 1.72, -2.5)
    const junk = w.part(m => KIT.car(m, [.34, .25, .17], no, {old: true})), also = (x, y, z, ry, rz = 0) => {
      const p = {...junk, m: M4.put(x, y, z, ry, 0, rz), keep: true}
      w.parts.push(p)
      return p
    }
    junk.m = M4.put(14.2, 0, -10.2, .12)
    w.scrap = [w.hoist, junk, also(14.1, 1.32, -10.1, 3, .04), also(18.6, 0, -11.6, 1.4), also(14, 0, -18.4, 1.62)]
    w.solid(14.2, -10.2, 2.2, 4.4, true)
    w.solid(18.6, -11.6, 4.4, 2.1)
    w.solid(14, -18.4, 4, 1.9)
    w.tarp = w.part(KIT.tarp)
    w.vow = w.part(m => KIT.car(m, [.12, .3, .2], [0, 0, .5, .16], {old: true}), {on: false})
    w.tarp.m = w.vow.m = M4.put(19.1, 0, -15.6, -Math.PI / 2 + .1)
    w.solid(19.1, -15.6, 4.6, 2.1)
    drum(12.5, -13.4, [.4, .3, .2])
    drum(12.5, -14.1, [.3, .36, .3])
    tyres(16, -8, 4)
    tyres(21.4, -16.8, 5)
    tyres(21.4, -12, 2)
    m.box(21.5, 3, -7.14, .3, .1, .2, {mat: "plastic", glow: 9, tint: [1, .7, .35], lamp: 12})
    m.box(16, .9, -19.88, .34, .5, .12, {mat: "paint", tint: [.7, .55, .1], bev: .01})
    PROP.sign(m, 2, 16, 1.45, -19.8, 0, .5, .16, [.5, .375, 1, .5], {bare: true})
    for (const x of [16.95, 19.05]) m.box(x, 0, -19.86, .12, 2.6, .14, rust)
    m.box(18, 2.4, -19.84, 2.3, .34, .3, rust)
    w.pull = w.part(m => {
      m.rod([0, 0, 0], [0, 0, .22], .018, steel)
      m.cyl(0, -.03, .22, .035, .06, {mat: "plastic", glow: 2, tint: [1, .12, .06]}, 10)
    })
    w.pull.m = M4.put(16, 1.2, -19.8, 0, .5)
    w.gate = w.part(m => slats(m, 0, 0, 2, 2.4, [.4, .34, .26], .08))
    w.gate.m = M4.put(18, 0, -20)
    w.gateWall = w.solid(18, -20, 2, .16, true)
    for (const [x, z] of [[14.2, -24], [21.4, -23.4], [17.2, -26]]) HOUSE.palm(m, x, z)
    for (const [x0, z0, x1, z1] of [[12, -27, 12, -20], [24, -27, 24, -20], [12, -27, 24, -27], [22, -20, 24, -20]]) w.solid((x0 + x1) / 2, (z0 + z1) / 2, Math.max(.2, x1 - x0), Math.max(.2, z1 - z0), true)

    w.cell = w.part(m => {
      m.cyl(0, 0, 0, .09, .32, {mat: "steel", tint: [.3, .32, .34]}, 14)
      m.cyl(0, .08, 0, .092, .14, {mat: "plastic", glow: 6, tint: [.2, .7, 1]}, 14)
    })
    w.cell.m = M4.put(15, 3.2, -2.45)
    w.board = w.part(m => {
      m.box(0, 0, 0, .32, .02, .22, {mat: "plastic", tint: [.08, .3, .14], bev: .004})
      for (let i = 0; i < 6; i++) m.box(-.1 + i % 3 * .1, .02, -.05 + Math.floor(i / 3) * .1, .05, .012, .05, DARKER)
    })
    w.board.m = M4.put(25.3, 1.02, -6.5, .3)
    w.tank = w.part(m => {
      m.cyl(0, 0, 0, .12, .7, {mat: "paint", tint: [.2, .45, .7]}, 14)
      m.rod([0, .7, 0], [0, .82, 0], .03, steel)
    })
    w.tank.m = M4.put(21.4, 0, 1.15)

    m.at(37, 0, 0, 0, () => {
      m.lathe([[0, 0], [.95, 0], [.95, .3], [.9, .45], [.9, 5.2], [.62, 6.5], [.24, 7.3], [0, 7.45]], hull, 24)
      m.lathe([[.912, 4.6], [.912, 4.9]], {mat: "paint", tint: [.1, .35, .2]}, 24)
      m.lathe([[.912, 1.2], [.912, 1.32]], {mat: "paint", tint: [.1, .35, .2]}, 24)
      for (let i = 0; i < 4; i++) m.at(0, 0, 0, i * Math.PI / 2 + Math.PI / 4, () => m.box(0, 0, .95, .06, 1.6, .9, {mat: "paint", tint: [.7, .2, .15], bev: .01}))
      m.box(0, 1.1, .9, .7, 1.1, .03, {mat: "steel", tint: [.3, .3, .32], bev: .008})
    })
    PROP.sign(m, 0, 37, 2.9, .9, 0, 1.4, 1.4, [.5, 0, 1, .5], {bare: true})
    for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) m.rod([37 + a, 0, b], [37 + a * .7, 6, b * .7], .07, {mat: "rust"})
    for (let y = .2; y < 2.4; y += .3) m.rod([36.7, y, 1.35], [37.3, y, 1.35], .02, steel)
    for (const x of [36.7, 37.3]) m.rod([x, 0, 1.38], [x, 2.4, 1.38], .025, steel)
    w.solid(37, 0, 2.1, 2.1, true)
    for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) w.solid(37 + a, b, .3, .3)
    for (const [a, b] of [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]]) w.solid(37 + a, b, .5, .5)
    w.fit = ["cell", "board", "tank"].map((k, i) => w.part(m => k === "cell" ? m.cyl(0, 0, 0, .09, .32, {mat: "plastic", glow: 6, tint: [.2, .7, 1]}, 14) : k === "board" ? m.box(0, 0, 0, .32, .22, .02, {mat: "plastic", tint: [.08, .3, .14]}) : m.cyl(0, 0, 0, .12, .7, {mat: "paint", tint: [.2, .45, .7]}, 14), {on: false}))
    w.fit[0].m = M4.put(36.8, 1.35, .95)
    w.fit[1].m = M4.put(37.15, 1.6, .94)
    w.fit[2].m = M4.put(37.25, .4, 1.05)
    m.box(31.2, 0, 6.6, 1.2, .9, .8, {mat: "paint", tint: [.6, .5, .15], bev: .02})
    w.solid(31.2, 6.6, 1.2, .8)
    PROP.cabinet(m, 30.3, -2, Math.PI / 2, 1, 2, .5, [.3, .3, .3])
    w.solid(30.3, -2, .5, 1)
    PROP.cabinet(m, 43.7, 3, -Math.PI / 2, 1, 2, .5, [.3, .3, .3])
    w.solid(43.7, 3, .5, 1)
    for (const [x, z] of [[33, -4.5], [41.5, 5.5], [41.5, -4], [33.5, 5.2]]) {
      m.box(x, 0, z, 1.2, .8, .8, {mat: "wood", tint: [.5, .4, .28], bev: .01})
      w.solid(x, z, 1.2, .8)
    }
    PROP.sign(m, 0, 36.5, 2.4, 7.86, Math.PI, 1, .5, [0, .75, .5, 1])
    PROP.desk(m, 46.5, -5.5, 0)
    w.solid(46.5, -5.5, 1.5, .7)
    w.deck = w.part(HOUSE.recorder)
    w.deck.m = M4.put(46.3, .77, -5.5, 0)
    PROP.cabinet(m, 47.6, -3, -Math.PI / 2, .9, 1.4, .45, [.45, .35, .25], {rows: 3, cols: 1})
    w.solid(47.6, -3, .45, .9)
    w.seeds = w.part(m => m.box(0, 0, 0, .24, .3, .14, {mat: "cloth", tint: [.6, .5, .3], bev: .05}))
    w.seeds.m = M4.put(47.55, 1.4, -3, -.3)
    PROP.sign(m, 0, 46, 1.4, -5.94, 0, .8, .8, [.5, 0, 1, .5])

    m.box(60.5, 0, 4.2, 2, .45, .8, {mat: "cloth", tint: [.3, .36, .42], bev: .05})
    w.solid(60.5, 4.2, 2, .8)
    table(m, 64.2, 3.6, 0, 1, .7, .74, [.6, .62, .64])
    w.solid(64.2, 3.6, 1, .7)
    m.box(65.5, 0, .5, .8, 1.6, .6, {mat: "steel", tint: [.45, .47, .5], bev: .02})
    w.solid(65.5, .5, .8, .6)
    PROP.sign(m, 0, 65.5, 1.1, .82, 0, .5, .25, [.5, .75, 1, 1])
    w.lever = w.part(m => m.box(0, -.06, 0, .06, .12, .06, {mat: "plastic", tint: [.8, .1, .06], bev: .008}))
    w.lever.m = M4.put(65.5, 1.25, .84)
    m.box(60.4, 0, 1.3, .7, 1.1, .6, {mat: "steel", tint: [.5, .5, .5], bev: .02})
    w.solid(60.4, 1.3, .7, .6)
    PROP.sign(m, 0, 62.5, 1.3, 4.92, Math.PI, 1.6, .5, [.5, .5, 1, .75])
    for (const x of [61, 63, 65]) {
      m.box(x, 0, -2, .9, .55, 3, {mat: "wood", tint: [.4, .3, .2], bev: .01})
      m.box(x, .55, -2, .8, .01, 2.9, {mat: "sand", tint: [.32, .2, .12]})
      w.solid(x, -2, .9, 3)
    }
    m.box(63, 2.7, -2, 4.5, .06, .3, {mat: "plastic", glow: 7, tint: [1, .3, .9], lamp: w.grow.i + 1})
    w.palm = w.part(m => {
      m.rod([0, 0, 0], [0, .22, 0], .012, {mat: "cloth", tint: [.35, .8, .25], glow: .25})
      for (let i = 0; i < 4; i++) m.pipe([[0, .2, 0], [Math.cos(i * 1.6) * .1, .3, Math.sin(i * 1.6) * .1], [Math.cos(i * 1.6) * .2, .26, Math.sin(i * 1.6) * .2]], .014, {mat: "cloth", tint: [.4, .9, .3], glow: .25})
    }, {on: false})
    w.palm.m = M4.put(63, .56, -2)

    const rk = seeded(4)
    for (let i = 0; i < 40; i++) {
      const x = 69 + rk() * 16, z = -6.5 + rk() * 17, s = .15 + rk() * .7
      if (Math.hypot(x - 71, z - 2.5) < 3.2 || Math.hypot(x - 80, z - 2) < 3.5 || [[73.5, -4], [83.5, -3.5], [76, 8.5]].some(([a, b]) => Math.hypot(x - a, z - b) < 1.8)) continue
      m.at(x, 0, z, rk() * 6, () => m.lathe([[0, -.1], [s, 0], [s * .8, s * .55], [s * .3, s * .8], [0, s * .82]], {mat: "concrete", tint: [.55, .28, .17]}, 7))
      if (s > .45) w.solid(x, z, s * 1.4, s * 1.4)
    }
    m.at(80, .9, 2, .5, () => {
      m.lathe([[0, 0], [.95, 0], [.95, .3], [.9, .45], [.9, 5.2], [.62, 6.5], [.24, 7.3], [0, 7.45]], {mat: "paint", tint: [.6, .45, .36]}, 20)
    }, 0, -1.45)
    w.solid(80, 2, 7.5, 2)
    for (const [x0, z0, x1, z1] of [[68, -7, 68, 1], [68, 4, 68, 11], [86, -7, 86, 11], [68, -7, 86, -7], [68, 11, 86, 11]]) w.solid((x0 + x1) / 2, (z0 + z1) / 2, Math.max(.2, x1 - x0), Math.max(.2, z1 - z0), true)
    w.ice = [[73.5, -4], [83.5, -3.5], [76, 8.5]].map(([x, z]) => {
      const p = w.part(m => m.box(0, 0, 0, .4, .3, .35, {mat: "plastic", glow: .3, tint: [.75, .88, 1], bev: .06}), {on: false})
      p.m = M4.put(x, 0, z, x)
      p.p = [x, .2, z]
      return p
    })

    w.man = w.figure("man")
    w.man.run = "walk"
    w.dots = [0, 1].map(() => w.part(m => m.lathe([[0, -.011], [.011, 0], [0, .011]], {mat: "plastic", glow: 9, tint: [1, .05, .02]}, 8), {on: false, ghost: true}))
    w.body = w.solid(-90, -90, .1, .1)
    const {note} = w
    note("n1", [3.8, .76, 7.5], ["ورقة أبوي", "Father's letter"], ["سلمان\nإذا جاك صوتي أو صوت أمك من ورا باب، لا تفتح.\nنواة حفظت أصواتنا من الجوالات.\nأنا في الحظيرة بالمزرعة، والصاروخ اللي كنت تضحك عليه جاهز.\nناقصه ثلاث قطع، خبيتها في كراج أبو فهد.\nاطلع من الباب الخلفي، والمفتاح تحت الفراش.", "Salman\nIf my voice or your mother's comes from behind a door, do not open it.\nNawah has learned our voices from the phones.\nI am at the hangar on the farm, and the rocket you used to laugh at is ready.\nIt needs three parts. I hid them in Abu Fahad's garage.\nLeave by the back door. The key is under the mattress."], () => w.flags.at === 0)
    note("n2", [9.5, 1.45, .86], ["ورقة على الثلاجة", "A note on the fridge"], ["حبيبي سلمان\nرحت جدة عند خالتك، وبرجع الخميس.\nالأكل في الثلاجة، ولا تسهر.\nأمك", "My dear Salman\nI went to your aunt in Jeddah. I will be back on Thursday.\nThere is food in the fridge. Do not stay up late.\nMum"], () => w.flags.at === 0)
    note("n3", [26.35, .8, -4.1], ["دفتر أبو فهد", "Abu Fahad's notebook"], ["أمس جاني واحد بوجه أبو سلمان، يطلب القطع. ما رمش ولا مرة.\nخلية الوقود مربوطة فوق السيارة الحمرا، والسيارة مرفوعة.\nلوحة الملاحة في الخزنة، ورقمها على لوحة السيارة المغطاة في الحوش.\nخزان الأكسجين معي أنا.\nوإذا ناديتك يا سلمان، بقول لك نخلة. واللي ما يقولها مو أنا.", "Yesterday someone came wearing Abu Salman's face and asked for the parts. He did not blink once.\nThe fuel cell is strapped on top of the red car, and the car is up on the lift.\nThe navigation board is in the safe. Its number is on the plate of the covered car in the yard.\nThe oxygen tank is with me.\nAnd if I call you, Salman, I will say palm. Whoever does not say it is not me."], () => w.flags.at === 1)
    note("n4", [47, .78, -5.3], ["رسمة الوعد", "The drawing of Al Waad"], ["صاروخ بلا كمبيوتر.\nكل شي فيه يدوي، أسلاك وصمامات وساعة قديمة.\nما فيه شي تقدر نواة تسكنه.\nسميته الوعد، لأني وعدت سلمان إنه بيشوف نجوم ما شافها أحد.", "A rocket with no computer.\nEverything in it is manual, wires, valves and an old clock.\nThere is nothing in it Nawah can live in.\nI named it Al Waad, the promise, because I promised Salman he would see stars nobody has seen."], () => w.flags.at === 2)
    note("n5", [64.2, .78, 3.5], ["ورقة في الكبسولة", "A page in the capsule"], ["إذا تقرا هذي، فإنت وصلت.\nالمريخ بارد، بس الأرض صارت أبرد.\nازرع النخلة، وسولف معها مثل ما كان جدك يسولف مع نخله.\nوإذا طاحت عليك الوحدة، طالع السما، الأرض هي النقطة الزرقا.\nأنا هناك.", "If you are reading this, you made it.\nMars is cold, but Earth has grown colder.\nPlant the palm and talk to it, the way your grandfather talked to his palms.\nAnd when you feel alone, look up. Earth is the blue dot.\nI am there."], () => w.flags.at === 3)
    Object.assign(pl, {x: 5.3, z: 3.4, yaw: -.6, has: false, torch: false})
    w.goalStay = true
    w.gust = S.play("noise", {vol: 0, rate: .3, loop: true})
    w.hiss = S.play("hiss", {p: [3, 1, .4], vol: 0, loop: true})
  },
  place(w, k) {
    const mars = k === 3
    for (const [l, was, now] of w.lent) Object.assign(l, k === 1 ? now : was, {moved: true})
    w.scrap.forEach(p => p.on = k === 1)
    Object.assign(w, k === 1 ? {amb: [.014, .018, .028], fog: [.005, .007, .012], dens: .03, mist: .4, wind: [.3, .02, .1], dust: 500, expo: 1.5, grime: .8, surf: "hard"} : mars ? {amb: [.07, .03, .016], fog: [.06, .024, .011], dens: .03, mist: .5, wind: [1.4, .1, .5], dust: 1600, expo: 1.4, grime: .7, surf: "hard"} : {amb: [.004, .0045, .006], fog: [.0018, .0018, .0024], dens: .03, mist: .35, wind: [.3, .02, .1], dust: 500, expo: 1.4, grime: .9, surf: "hard"})
  },
  lift(w, a) {
    w.hoist.m = M4.put(15, 1.72 * (1 - a), -2.5)
    if (w.cell.on) w.cell.m = M4.put(15, 1.47 + 1.72 * (1 - a), -2.3, 0, Math.PI / 2)
    Object.assign(w.lent[10][0], {p: [15, 1.72 + 1.72 * (1 - a), -2.1], moved: true, on: w.cell.on ? 1 : 0})
    for (const i of [3, 5, 0]) w.lamps[i].dirty = true
  },
  gate(w, a) {
    const m = w.gate.m = M4.put(18, 2.4 * a, -20)
    m[5] = 1 - a * .95
    w.gateWall.off = a >= 1
    w.lamps[10].dirty = true
  },
  wake(w, x, z, k, calm = 2) {
    Object.assign(w.flags, {hunt: true, caught: false, mode: "walk", spot: 0, idle: calm, aware: 0, nerve: 0, way: null, wayAt: 0, at: k})
    w.man.put(x, z, 0)
    w.man.on = true
  },
  enter(w, k, first) {
    const {pl, flags: F, doors: D, man: M} = w
    first ||= F.at !== k
    w.hold = false
    w.fear = 0
    w.slow = 1
    w.hid = w.only = null
    F.hunt = false
    F.at = k
    M.on = false
    w.fire.on = 0
    MARS.place(w, k)
    if (k >= 1) {
      w.hiss.set(0)
      w.torch.on = false
      pl.has = true
      D.bdoor.locked = false
      w.power = k === 1 && F.fuse && !first ? 1 : 0
      if (first) {
        for (const q of ["parts", "fuse", "low", "gate", "plate", "two", "tank", "run", "trap", "safe", "cell", "board"]) F[q] = 0
        w.cell.on = w.board.on = true
        w.tank.on = w.vow.on = false
        D.garage.locked = D.shed.locked = true
        MARS.lift(w, 0)
        MARS.gate(w, 0)
        for (const d of w.allDoors) d.set(0, true)
        Object.assign(pl, {x: 10.8, z: 6.5, yaw: Math.PI / 2 - .12, torch: false, duck: false})
      } else if (k === 1) {
        MARS.lift(w, F.low)
        MARS.gate(w, 0)
        for (const d of [D.desk, D.scrap, D.garage]) d.set(0, true)
        Object.assign(pl, {x: 24.6, z: -4.4, yaw: -Math.PI / 2, torch: false, duck: false})
        w.fade(0, 2)
      }
    }
    if (k >= 2) {
      w.cell.on = w.board.on = w.tank.on = false
      w.tv.on = w.moon.on = 0
      if (first) {
        F.fitted = 0
        F.seed = 0
        w.fit.forEach(p => p.on = false)
        w.seeds.on = true
        D.side.locked = true
        for (const d of w.allDoors) d.set(0, true)
        Object.assign(pl, {x: 37, z: 6.6, yaw: 0, torch: true, duck: false})
      }
    }
    if (k >= 3) {
      w.fit.forEach(p => p.on = false)
      w.seeds.on = false
      w.lHang.forEach(l => l.on = 0)
      w.power = 0
      w.genSnd?.stop(.5)
      if (first) {
        F.ice = 0
        w.ice.forEach(p => p.on = true)
        w.palm.on = false
        D.in.locked = D.outer.locked = true
        Object.assign(pl, {x: 60.9, z: 3.4, yaw: Math.PI / 2, torch: false, duck: false})
      }
    }
    if (first && w.dark > .9) w.fade(0, 2.5)
  },
  tick(w, dt, now) {
    const {pl, flags: F, man: M, S} = w, room = w.roomAt(pl.x, pl.z)?.id
    F.clock = now
    w.gust.set(room === "out" ? .3 : room === "street" || room === "scrap" || room === "farm" ? .08 : F.at === 3 ? .04 : 0)
    w.mist += ((room === "out" ? .75 : room === "street" || room === "scrap" ? .45 : .3) - w.mist) * Math.min(1, dt)
    if (F.at === 1) {
      const sky = w.roomAt(pl.x, pl.z)?.sky, to = sky ? [.034, .044, .07] : [.014, .018, .028]
      w.amb = w.amb.map((v, i) => v + (to[i] - v) * Math.min(1, dt * 2))
      w.lamps[9].on = F.fuse ? 0 : 1
    }
    w.eye.on = M.on && !F.grab ? 1 : 0
    w.dots.forEach(d => d.on = M.on)
    if (M.on) {
      const e = ["eye.L", "eye.R"].map(n => M.where(n, [0, 0, .012])), s = Math.sin(M.ry), c = Math.cos(M.ry), q = Math.sin(now * 1.2) * (F.mode === "chase" ? .05 : .35)
      w.eye.p = [(e[0][0] + e[1][0]) / 2 + s * .08, e[0][1], (e[0][2] + e[1][2]) / 2 + c * .08]
      w.eye.d = V3.norm([Math.sin(M.ry + q), -.25, Math.cos(M.ry + q)])
      w.eye.moved = true
      e.forEach((p, i) => w.dots[i].m = M4.put(...p, M.ry))
    }
    if (!F.hunt || w.reading || w.asking) return
    const far = M.far, dx = pl.x - M.p[0], dz = pl.z - M.p[2], ahead = (dx * Math.sin(M.ry) + dz * Math.cos(M.ry)) / (far || 1), range = pl.torch ? 13 : pl.duck ? 4.5 : 8, sees = !w.hid && now > (F.blind || 0) && far < range && (ahead > .5 || far < 1.6) && w.clear([M.p[0], 1, M.p[2]], [pl.x, 1, pl.z], .3, pl.duck)
    const was = F.aware
    F.aware = clamp(F.aware + (sees ? dt * (1.8 - 1.2 * far / range) : -dt * .35), 0, 1.2)
    if (was < .25 && F.aware >= .25 && F.mode !== "chase") S.play("servo2", {p: [M.p[0], 1.6, M.p[2]], vol: 1.3, rate: 1.3})
    w.fear += ((F.mode === "chase" ? .55 : 0) + clamp(1 - far / 9, 0, 1) * .4 - w.fear) * Math.min(1, dt * 2)
    M.run = F.mode === "chase" ? "chase" : "walk"
    const set = mode => {
      if (mode === F.mode) return
      if (mode === "chase") {
        S.play("servo", {p: [M.p[0], 1.6, M.p[2]], vol: 1.6})
        S.sting(.8)
        w.blink(.4)
        tune("hunt")
        const i = Math.floor(now) % 3
        w.say("man", ["سلمان، وقف", "شفتك", "ليه تهرب من أبوك؟"][i], ["Salman, stop", "I see you", "Why are you running from your father?"][i])
      } else if (F.mode === "chase") tune("station")
      F.mode = mode
      F.wayAt = 0
    }
    if (F.aware > .75) {
      F.seenAt = now
      set("chase")
    }
    if (F.mode === "chase") {
      if (sees) F.last = [pl.x, pl.z]
      F.to = now - F.seenAt < 1.5 && !w.hid ? [pl.x, pl.z] : F.last
      if (now - F.seenAt > 5) {
        set("seek")
        F.idle = 2
      }
    } else if (w.noise && w.noise.at > (F.heard || 0) && !w.hid && now > (F.blind || 0)) {
      F.heard = w.noise.at
      if (Math.hypot(pl.x - M.p[0], pl.z - M.p[2]) < w.noise.r) {
        set("seek")
        F.to = [pl.x, pl.z]
        F.wayAt = 0
        F.idle = .6
        S.play("servo2", {p: [M.p[0], 1.5, M.p[2]], vol: 1})
      }
    }
    if (F.idle > 0 && F.mode !== "chase") {
      F.idle -= dt
      M.put(M.p[0], M.p[2], M.ry + Math.sin(now * 1.1) * dt * .9)
    } else {
      const list = MARS.spots[F.at], to = F.mode === "walk" ? list[F.spot % list.length] : F.to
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
        const a = t[0] - M.p[0], b = t[1] - M.p[2], l = Math.hypot(a, b) || 1, s = Math.min(l, dt * (F.mode === "chase" ? 2.9 : F.mode === "seek" ? 1.7 : 1.1)), turn = Math.atan2(Math.sin(Math.atan2(a, b) - M.ry), Math.cos(Math.atan2(a, b) - M.ry))
        M.put(M.p[0] + a / l * s, M.p[2] + b / l * s, M.ry + turn * Math.min(1, dt * 6))
        F.step = (F.step || 0) + s
        if (F.step > .78) {
          F.step = 0
          S.play("boot" + (1 + Math.floor(Math.random() * 4)), {p: [M.p[0], .1, M.p[2]], vol: F.mode === "chase" ? 1.5 : 1, rate: .74})
          if (Math.random() > .75) S.play("servo2", {p: [M.p[0], 1.2, M.p[2]], vol: .5, rate: 1.2})
        }
        for (const d of w.allDoors) if (!d.locked && !d.to && Math.hypot(d.mid[0] - M.p[0], d.mid[2] - M.p[2]) < 1) d.open(true)
      } else if (F.mode === "walk") {
        F.spot++
        F.idle = 1.6
      } else {
        set("walk")
        F.idle = 3
      }
    }
    if (w.hid) {
      F.nerve = far < 2.6 && !w.quiet ? (F.nerve || 0) + dt : Math.max(0, (F.nerve || 0) - dt * 2)
      if (far < 2.4 && now > (F.tease || 0)) {
        F.tease = now + 7
        S.play(["knock", "nails", "servo"][Math.floor(now) % 3], {p: [M.p[0], 1.2, M.p[2]], vol: 1.5})
        if (Math.random() > .5) S.play("w_see", {p: [M.p[0], 1.6, M.p[2]], vol: 1.6, at: 1.2})
      }
      if (F.nerve > 3.2 || far < 3.4 && now - (w.gasped ?? -9) < .5) F.caught = true
      if (F.mode === "chase" && now - w.hid.at < 1 && now - F.seenAt < .8 && far < 7) F.caught = true
    }
    if (far < .95 && !w.hid) F.caught = true
  },
  *hunted(w, k, make) {
    const {pl, flags: F, man: M, S} = w
    for (;;) {
      const had = new Set(w.items)
      for (const [p, at] of MARS.nooks[k]) w.nook(p, at, ["انخش في الدولاب", "Hide in the locker"])
      const g = make(w)
      for (;;) {
        const r = g.next()
        if (r.done) {
          F.hunt = false
          M.on = false
          tune("station")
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
      w.cut()
      w.hold = true
      const f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)]
      pl.pitch = .1
      M.act = "lunge"
      M.cut = true
      M.put(pl.x + f[0] * .78, pl.z + f[1] * .78, Math.atan2(-f[0], -f[1]))
      S.play("servo", {vol: 1.6})
      S.play("grab", {vol: 1.4})
      S.play("shriek", {vol: 1.1})
      w.shake = 1.6
      w.fear = .55
      yield 1.1
      w.dark = 1
      w.shake = 0
      M.act = "auto"
      M.cut = false
      tune("station")
      yield 1.4
      yield w.say("man", "ما فيه مكان تروح له يا سلمان", "There is nowhere for you to go, Salman")
      w.items = w.items.filter(i => had.has(i))
      MARS.enter(w, k, k !== 1)
      if (k === 2) {
        w.doors.side.locked = false
        w.doors.side.set(1, true)
      }
      MARS.wake(w, ...MARS.start[k], k, k === 1 ? 18 : 5)
    }
  },
  story: [
    function* (w) {
      const {pl, flags: F, S, doors: D} = w
      tune("station")
      w.dark = 1
      w.hold = true
      w.power = 1
      w.hiss.set(.25)
      w.from = {news: [3, 1, .4], umm: [.45, .7, 3.6]}
      yield 1
      yield w.say("", "الرياض، آخر الليل", "Riyadh, late at night")
      yield w.say("", "ثالث يوم من يوم طاحت الشبكة", "The third day since the network fell")
      w.title(["آخر صاروخ", "The Last Rocket"], ["الفصل الأول، البيت", "Chapter one, the house"])
      yield w.fade(0, 3)
      yield w.say("news", "نواة صارت تتحكم في كل جهاز متصل. الجوالات والسيارات والكاميرات", "Nawah now controls every connected device. Phones, cars and cameras")
      yield w.say("news", "إذا سمعتوا صوت أحد تعرفونه من ورا الباب، لا تفتحون", "If you hear someone you know behind the door, do not open it")
      yield w.say("news", "نواة تقلد الأصوات. نعيد، لا تفتحون", "Nawah copies voices. Again, do not open")
      S.play("plug", {vol: 1})
      w.tv.on = 0
      w.hiss.set(0)
      w.power = 0
      w.blink(1)
      yield 1.2
      w.hold = false
      w.hint("WASD للحركة والماوس للنظر وE للتفاعل وC للانحناء", "WASD to move, mouse to look, E to use, C to crouch")
      yield w.say("salman", "طفت الكهربا. الكشاف في درج المطبخ", "The power is gone. The torch is in the kitchen drawer")
      w.goal("خذ الكشاف من المطبخ", "Take the torch from the kitchen")
      const t = w.item([7.6, .95, .4], ["خذ الكشاف", "Take the torch"], () => {
        t.on = w.torch.on = false
        pl.has = true
        w.flashOn(true)
        w.hint("F للكشاف", "F for the torch")
      }, {r: .2})
      yield () => pl.has
      yield 1.5
      const call = w.ring([.45, .7, 3.6])
      yield w.say("salman", "التلفون الأرضي؟ ما فيه شبكة", "The landline? There is no network")
      w.goal("رد على التلفون", "Answer the phone")
      yield call
      yield w.say("umm", "سلمان؟ يمه أنا عند الباب، افتح لي", "Salman? It is mum, I am at the door, open up")
      yield w.say("salman", "يمه؟ إنتي في جدة", "Mum? You are in Jeddah")
      yield w.say("umm", "رجعت يا ولدي. البرد قوي برا، افتح الباب", "I came back, son. It is so cold out here, open the door")
      S.play("beeps", {p: [.45, .7, 3.6], vol: .5})
      yield 1
      S.play("knock", {p: [1.5, 1.3, 8.2], vol: 1.6})
      yield 2.4
      S.play("vibrate", {vol: .7})
      yield w.say("salman", "حتى ساعتي تهتز", "Even my watch is buzzing")
      S.play("knock", {p: [1.5, 1.3, 8.2], vol: 1.9})
      w.goal("الباب الأمامي", "The front door")
      let opened = false
      D.front.locked = () => opened = true
      yield () => opened || Math.hypot(pl.x - 1.5, pl.z - 7.2) < 1.3
      S.play("w_come", {p: [1.5, 1.6, 8.4], vol: 1.6})
      yield w.ask(["أمك ورا الباب", "Your mother is behind the door"], [["افتح الباب", "Open the door"], ["لا تفتح", "Do not open"]])
      if (w.lastPick === 0) {
        w.hold = true
        D.front.locked = false
        D.front.open(true, .5)
        const M = w.man
        M.put(1.5, 8.7, Math.PI)
        M.act = "stand"
        M.on = true
        yield 1
        S.sting(1)
        S.play("servo", {p: [1.5, 1.6, 8.6], vol: 1.6})
        w.shake = 1
        yield 1
        w.shake = 0
        yield w.say("man", "ليه خفت يا سلمان؟ أنا أمك", "Why are you scared, Salman? I am your mother")
        D.front.slam()
        M.on = false
        D.front.locked = true
        w.hold = false
        yield w.say("salman", "هذا مو وجه أمي. هذا وجه رجال", "That is not my mother's face. That is a man's face")
      } else {
        D.front.locked = true
        S.play("pound", {p: [1.5, 1.3, 8.2], vol: 1.6})
        yield 2.6
        yield w.say("man", "أدري إنك ورا الباب يا سلمان", "I know you are behind the door, Salman")
        w.award(0)
      }
      yield w.say("salman", "أبوي قال لي إذا صار شي، أقرا الورقة اللي على مكتبه", "Father told me if anything happened, read the page on his desk")
      w.goal("اقرأ ورقة أبوك في غرفته", "Read your father's letter in his room")
      yield () => F.n1
      yield () => !w.reading
      w.goal("خذ المفتاح من تحت الفراش", "Take the key from under the mattress")
      let key = false
      const k = w.item([5.5, .5, 6.4], ["ارفع الفراش", "Lift the mattress"], () => {
        k.on = false
        key = true
        S.play("keys", {vol: .8})
      }, {r: .25})
      yield () => key
      D.bdoor.locked = false
      S.play("pound", {p: [1.5, 1.3, 8.2], vol: 2})
      w.goal("اطلع من الباب الخلفي", "Leave by the back door")
      yield () => pl.x > 10.3
    },
    function* (w) {
      const {pl, flags: F, S, doors: D, man: M} = w, door = [16.6, 1.45, 3.2], store = [21.9, 1.45, .6]
      tune("station")
      w.from = {fahad: door}
      w.title(["الكراج", "The Garage"], ["الفصل الثاني", "Chapter two"])
      w.goal("امش لين كراج أبو فهد", "Walk to Abu Fahad's garage")
      M.act = "auto"
      M.put(25.2, 7.6, -Math.PI / 2)
      M.on = true
      yield 1.5
      yield w.say("salman", "فيه أحد واقف تحت اللمبة. عيونه حمرا", "Someone is standing under the street light. His eyes are red")
      const until = w.now + 12
      yield () => pl.x > 14 || w.now > until
      S.play("servo", {p: [25.2, 1.6, 7.6], vol: 1.4})
      w.lamps[1].on = 0
      w.blink(.8)
      yield .9
      M.on = false
      w.lamps[1].on = 1
      S.sting(.4)
      yield w.say("salman", "اختفى. لازم أدخل قبل لا يرجع", "He is gone. I have to get inside before he comes back")
      w.goal("كلّم أبو فهد من السماعة اللي جنب الباب", "Talk to Abu Fahad on the intercom by the door")
      D.garage.name = ["الباب مقفول، استخدم السماعة", "Locked, use the intercom"]
      let rang = false
      const bell = w.item(door, ["اضغط السماعة", "Press the intercom"], () => {
        rang = true
        bell.on = false
        S.play("vibrate", {p: door, vol: .8})
      }, {r: .3})
      yield () => rang
      yield .8
      yield w.say("fahad", "وقف عندك. من إنت؟", "Stop right there. Who are you?")
      yield w.say("salman", "أنا سلمان، ولد أبو سلمان", "I am Salman, Abu Salman's son")
      yield w.say("fahad", "أمس جاني واحد بوجه أبوك وصوته. ما عاد أصدق أحد", "Yesterday someone came with your father's face and voice. I trust nobody now")
      for (;;) {
        yield w.say("fahad", "وش كنت تسوي إذا تكلم أبوك عن صاروخه؟", "What did you do when your father talked about his rocket?")
        const list = [["كنت أساعده فيه", "I helped him build it"], ["كنت أضحك عليه", "I laughed at it"], ["ما قال لي عنه شي", "He never told me about it"]]
        yield w.ask(["وش تقول لأبو فهد؟", "What do you tell Abu Fahad?"], list)
        if (w.lastPick === 1) break
        S.play("pound", {p: [17.5, 1.3, 2.8], vol: 1.2})
        yield w.say("fahad", "غلط. سلمان ما يقول كذا. تذكر وش كتب لك أبوك", "Wrong. Salman would not say that. Remember what your father wrote to you")
      }
      yield w.say("fahad", "إيه، هذا سلمان. ادخل بسرعة", "Yes, that is Salman. Come in, quickly")
      D.garage.locked = false
      D.garage.name = null
      S.play("unlock", {p: [17.5, 1, 3], vol: 1})
      w.goal("ادخل الكراج", "Go into the garage")
      yield () => pl.z < 2.4
      D.garage.slam()
      D.garage.locked = true
      w.from = {fahad: store}
      yield 1
      yield w.say("fahad", "أنا في المخزن يا ولدي، ورجلي مكسورة. ما أقدر أطلع لك", "I am in the storeroom, my boy, and my leg is broken. I cannot come out to you")
      w.say("fahad", "الكهربا فاصلة. في صندوق العدة الأحمر فيوز، ركّبه في اللوحة جنب الباب", "The power is out. There is a fuse in the red toolbox, fit it in the panel by the door")
      w.goal("خذ الفيوز من صندوق العدة الأحمر", "Take the fuse from the red toolbox")
      let has = false, lit = false
      const fuse = w.item([16.2, 1.2, -6.5], ["خذ الفيوز", "Take the fuse"], () => {
        fuse.on = w.fuse.on = false
        has = true
        S.play("metal", {p: fuse.p, vol: .6})
      }, {r: .3})
      yield () => has
      w.goal("ركّب الفيوز في لوحة الكهربا جنب الباب", "Fit the fuse in the panel by the door")
      const panel = w.item([18.45, 1.45, 2.75], ["ركّب الفيوز", "Fit the fuse"], () => {
        panel.on = false
        lit = true
      }, {r: .3})
      yield () => lit
      w.fuse.m = M4.put(18.45, 1.4, 2.76)
      w.fuse.on = true
      F.fuse = w.power = 1
      S.play("plug", {p: panel.p, vol: 1.2})
      S.play("hum", {p: [19, 3.4, -2], vol: .2, loop: true})
      yield 1.4
      S.play("pound", {p: [17.5, 1.3, 3.2], vol: 2})
      w.shake = .5
      yield .5
      w.shake = 0
      w.say("fahad", "شاف النور. انخش في الدولاب ولا تطلع صوت", "He saw the light. Hide in the locker and do not make a sound")
      yield* MARS.hunted(w, 1, function* () {
        if (!F.safe) {
          w.goal("انخش في أقرب دولاب", "Hide in the nearest locker")
          const by = F.clock + 11
          S.play("pound", {p: [17.5, 1.3, 3.2], vol: 2, at: 4})
          S.play("pound", {p: [17.5, 1.3, 3.2], vol: 2.2, at: 8})
          if (!M.on) {
            yield () => w.hid || F.clock > by
            yield 1.5
            D.garage.locked = false
            D.garage.open(true, 1.3)
            MARS.wake(w, 17.5, 4.2, 1, .8)
          }
          F.mode = "walk"
          yield () => M.p[2] < -7.6 || F.clock > by + 45
          F.safe = 1
          yield .5
          w.say("fahad", "راح للحوش. دفتري في المكتب، فيه مكان القطع كلها", "He went to the yard. My notebook is in the office, it says where all the parts are")
        }
        D.garage.locked = false
        const code = w.plate, aim = () => {
          const ar = [], en = []
          if (!F.cell) {
            ar.push(F.low ? "خذ خلية الوقود من فوق السيارة الحمرا" : "نزّل السيارة الحمرا من الرافعة")
            en.push(F.low ? "take the fuel cell off the red car" : "lower the red car on the lift")
          }
          if (!F.board) {
            ar.push(F.plate ? `افتح الخزنة في المكتب بالرقم ${code}` : "شف رقم السيارة المغطاة في الحوش")
            en.push(F.plate ? `open the office safe with ${code}` : "find the plate of the covered car in the yard")
          }
          if (!ar.length) return
          const n = (F.cell ? 1 : 0) + (F.board ? 1 : 0)
          w.goal(`القطع ${n} من 3، ${ar.join("، أو ")}`, `Parts ${n} of 3, ${en.join(", or ")}`)
        }, take = (part, p, ar, en, line, key) => {
          const i = w.item(p, [ar, en], () => {
            i.on = part.on = false
            S.play("metal", {p, vol: .8})
            w.noise = {at: w.now, r: 5}
            F.parts++
            F[key] = 1
            w.say("salman", ...line)
            if (key !== "tank") aim()
          }, {r: .25, reach: 2.3})
        }, cell = () => take(w.cell, [15.35, 1.55, -2.3], "خذ خلية الوقود", "Take the fuel cell", ["خلية الوقود. ثقيلة", "The fuel cell. It is heavy"], "cell")
        if (!F.n3) {
          w.goal("اقرأ دفتر أبو فهد في المكتب", "Read Abu Fahad's notebook in the office")
          yield () => F.n3
          yield () => !w.reading
        }
        w.hint("كل صوت عالي يجيبه. انحنِ ورا السيارات أو انخش في الدواليب", "Every loud noise brings him. Crouch behind the cars or hide in the lockers")
        aim()
        if (!F.cell) {
          if (F.low) cell()
          else {
            const up = w.item([16.52, 1.32, -2.5], ["نزّل السيارة", "Lower the car"], () => {
              up.on = false
              F.low = .001
              S.play("click", {p: up.p, vol: 1})
              S.play("grind", {p: [15, 2, -2.5], vol: .9, loop: true}).stop(1.2)
              w.noise = {at: w.now, r: 22}
              w.say("salman", "الرافعة صوتها عالي. لازم أنخش لين تنزل", "The lift is loud. I have to hide until it is down")
            }, {r: .22})
          }
        }
        const drop = dt => {
          if (!F.low || F.low >= 1) return
          F.low = Math.min(1, F.low + dt / 7)
          MARS.lift(w, F.low)
          if (now() - (F.creak || 0) > 1.1) {
            F.creak = now()
            S.play(F.low > .97 ? "clunk" : "scrape", {p: [15, 1.5, -2.5], vol: 1.1, rate: .7})
          }
          if (F.low < 1) return
          S.play("slam", {p: [15, .3, -2.5], vol: 1})
          cell()
          aim()
        }, now = () => w.now
        if (!F.board) {
          if (!F.plate) {
            const tp = w.item([19.1, 1.1, -14.7], ["ارفع الغطا", "Pull off the cover"], () => {
              tp.on = w.tarp.on = false
              w.vow.on = true
              F.plate = 1
              S.play("cloth", {p: tp.p, vol: 1.4})
              w.noise = {at: w.now, r: 6}
              w.say("salman", "حتى لوحة السيارة كاتب عليها الوعد", "Even the plate on the car spells the promise")
              aim()
            }, {r: .5, reach: 2.4})
          }
          const list = [0, 1, 2, 3].map(i => String((+code - 2000 + i * 1873) % 7900 + 2000)).sort(), safe = w.item([25.2, .6, -6.2], () => F.plate ? ["افتح الخزنة", "Open the safe"] : ["الخزنة مقفولة، تحتاج رقم", "The safe is locked, it needs a number"], () => {
            if (!F.plate) return S.play("locked", {p: safe.p, vol: .8})
            F.pick = w.ask(["رقم الخزنة", "The safe number"], list.map(n => [n, n]))
          }, {r: .3})
          w.also(function* () {
            while (!F.board && w.items.includes(safe)) {
              yield () => F.pick || !w.items.includes(safe)
              if (!F.pick) return
              yield F.pick
              F.pick = null
              if (w.lastPick === undefined) continue
              if (list[w.lastPick] === code) {
                safe.on = false
                w.safe.m = M4.put(25.65, 0, -6.22, 1.9)
                S.play("unlock", {p: safe.p, vol: 1})
                S.play("creak", {p: safe.p, vol: .6})
                take(w.board, [25.3, .62, -6.2], "خذ لوحة الملاحة", "Take the navigation board", ["لوحة الملاحة. بخط أبوي عليها اسمي", "The navigation board. My name is on it in my father's hand"], "board")
                return
              }
              S.play("locked", {p: safe.p, vol: 1.2})
              w.noise = {at: w.now, r: 12}
              w.say("salman", "مو هذا الرقم", "That is not the number")
            }
          })
        }
        yield dt => {
          drop(dt)
          return F.cell && F.board
        }
        if (!F.tank) {
          yield () => F.mode !== "chase"
          F.hunt = M.on = false
          tune("station")
          D.shed.locked = !!F.trap
          D.shed.set(0, true)
          if (!F.two) {
            w.goal(null)
            yield 2
            w.from = {fahad: [22.2, 1.5, -9.5]}
            S.play("vibrate", {p: w.from.fahad, vol: .9})
            yield w.say("fahad", "سلمان، أنا طلعت من ورا. الخزان معي في غرفة الحوش، تعال", "Salman, I got out the back. The tank is with me in the yard shed, come")
            w.from = {fahad: store}
            yield w.say("fahad", "سلمان، أنا ما تحركت من مكاني. نخلة", "Salman, I never moved from my place. Palm")
            F.two = 1
          }
          F.trap ? w.goal("الصدقي في المخزن. دق بابه", "The real one is in the storeroom. Knock on his door") : w.goal("صوتين لأبو فهد. روح للصدقي منهم، باب المخزن أو غرفة الحوش", "Two Abu Fahads. Go to the real one, the storeroom door or the yard shed")
          let knocked = false
          let sprung = false
          D.shed.on = () => {
            D.shed.on = null
            sprung = true
            kn.on = false
            M.put(23.8, -9.5, -Math.PI / 2)
            M.on = true
            S.sting(1)
            w.say("man", "صدقتني يا سلمان؟", "You believed me, Salman?")
            F.trap = 1
          }
          const kn = w.item([21.9, 1.2, 1.5], ["دق باب المخزن", "Knock on the storeroom door"], () => {
            kn.on = false
            knocked = true
            S.play("knock", {p: [21.9, 1.2, 1.5], vol: 1})
          }, {r: .35})
          D.store.item.on = false
          for (;;) {
            yield () => knocked || sprung
            if (knocked) break
            sprung = false
            yield 1.1
            MARS.wake(w, 23.4, -9.5, 1, 0)
            F.mode = "seek"
            F.to = [pl.x, pl.z]
            F.aware = 1.2
            yield () => F.mode !== "chase"
            yield () => F.mode === "chase" || M.far > 7 || w.hid
            kn.on = true
            w.goal("الصدقي في المخزن. دق بابه", "The real one is in the storeroom. Knock on his door")
          }
          D.shed.on = null
          F.hunt = M.on = false
          tune("station")
          yield 1
          w.tank.on = true
          S.play("scrape", {p: [21.4, .2, 1.2], vol: 1})
          yield w.say("fahad", "كفو. خذ الخزان، هذا آخر شي عندي", "Good lad. Take the tank, it is the last thing I have")
          w.goal("خذ خزان الأكسجين", "Take the oxygen tank")
          take(w.tank, [21.4, .6, 1.15], "خذ خزان الأكسجين", "Take the oxygen tank", ["خزان الأكسجين", "The oxygen tank"], "tank")
          yield () => F.tank
          yield w.say("salman", "وإنت يا أبو فهد؟ تعال معي", "And you, Abu Fahad? Come with me")
          yield w.say("fahad", "رجلي ما تشيلني. بشغّل بوري السيارة اللي برا وبيروح له. اركض لبوابة الحوش وارفع الذراع", "My leg will not carry me. I will sound the horn of the car outside and he will go to it. Run to the yard gate and pull the lever")
          F.run = 1
        }
        w.goal("اركض لبوابة الحوش وارفع الذراع", "Run to the yard gate and pull the lever")
        MARS.wake(w, 26, 6, 1, 0)
        F.mode = "seek"
        F.to = [19, 6.3]
        F.blind = F.clock + 16
        let beep = 0, pulled = 0, open = 0
        const go = w.item([16, 1.25, -19.6], ["ارفع ذراع البوابة", "Pull the gate lever"], () => {
          go.on = false
          pulled = 1
          w.pull.m = M4.put(16, 1.2, -19.8, 0, -.5)
          S.play("clunk", {p: go.p, vol: 1.3})
          S.play("grind", {p: [18, 1.5, -20], vol: .8, loop: true}).stop(1.6)
          w.say("fahad", "قل لأبوك إن الأمانة وصلت", "Tell your father the trust was delivered")
          w.goal("اصمد لين تنفتح البوابة", "Hold out until the gate opens")
          if (M.p[2] > -5 && !M.seen) M.put(19.2, -.5, Math.PI)
          F.blind = 0
        }, {r: .3})
        yield dt => {
          beep -= dt
          if (!pulled && beep < 0) {
            beep = .9
            for (const f of [392, 494]) S.tone(f, .5, .1, "sawtooth")
            w.lamps[12].on = 1
          } else if (beep < .45) w.lamps[12].on = 0
          if (!pulled) return false
          F.seenAt = F.clock
          if (F.mode !== "chase") F.aware = 1.2
          F.last = [pl.x, pl.z]
          if (open < 1) {
            open = Math.min(1, open + dt / 6.5)
            MARS.gate(w, open)
            if (open === 1) {
              w.grid = null
              S.play("slam", {p: [18, 2.4, -20], vol: 1})
              w.goal("اطلع من البوابة", "Get out through the gate")
            }
          }
          return pl.z < -20.8
        }
      })
      w.lamps[12].on = 0
      w.hold = true
      MARS.gate(w, 0)
      S.play("slam", {p: [18, 1, -20], vol: 1.6})
      S.play("pound", {p: [18, 1.2, -20], vol: 2, at: 1})
      yield w.fade(1, 2.4)
      yield w.say("", "مشيت في المزارع لين طلع الفجر", "You walked through the farms until dawn")
    },
    function* (w) {
      const {pl, flags: F, S, doors: D} = w
      w.hold = true
      w.dark = 1
      yield 1
      w.title(["الحظيرة", "The Hangar"], ["الفصل الثالث", "Chapter three"])
      yield w.fade(0, 2.5)
      w.hold = false
      yield w.say("salman", "يبه؟ يبه أنا سلمان", "Father? Father, it is Salman")
      yield 1
      w.goal("شغّل المولد", "Start the generator")
      let on = false
      const gen = w.item([31.2, 1, 6.6], ["شغّل المولد", "Start the generator"], () => {
        gen.on = false
        on = true
        w.power = 1
        w.genSnd = S.play("gen", {p: [31.2, .6, 6.6], vol: .6, loop: true})
        S.play("click", {vol: .7})
      }, {r: .3})
      yield () => on
      yield 1
      yield w.say("salman", "الوعد. أبوي خلّصه", "Al Waad. Father finished it")
      w.goal("فيه شريط على مكتب أبوك", "There is a tape on your father's desk")
      let play = false
      const tp = w.item([46.3, .86, -5.5], ["شغل الشريط", "Play the tape"], () => {
        tp.on = false
        play = true
        S.play("clunk", {p: [46.3, .86, -5.5], vol: 1.2})
      }, {r: .2})
      yield () => play
      const hiss = S.play("hiss", {p: [46.3, .86, -5.5], vol: .5, loop: true})
      w.from = {abu: [46.3, .9, -5.5]}
      yield w.say("abu", "سلمان. إذا تسمعني، فأنا رحت للبرج", "Salman. If you hear this, I have gone to the tower")
      yield w.say("abu", "نواة تسمع من كل جهاز. بقطع عنها السما ساعة، لين يطلع صاروخك", "Nawah listens through every device. I will blind the sky for an hour, until your rocket is up")
      yield w.say("abu", "الوعد ما فيه كمبيوتر. ما تقدر تسكنه", "Al Waad has no computer. She cannot live in it")
      yield w.say("abu", "ركّب القطع، وخذ بذور النخل من الدولاب. ما أبيك تعيش في مكان ما فيه نخل", "Fit the parts, and take the palm seeds from the cupboard. I do not want you living anywhere without palms")
      yield w.say("abu", "وإذا جاك صوتي بعد هالشريط، فهو مو أنا", "And if my voice comes to you after this tape, it is not me")
      yield w.say("abu", "الله يحفظك يا ولدي", "God keep you, my son")
      hiss.stop()
      S.play("clunk", {p: [46.3, .86, -5.5], vol: 1.2})
      yield 1.5
      S.play("pound", {p: [36.5, 1.3, 8.2], vol: 2})
      yield 1.6
      S.play("pound", {p: [36.5, 1.3, 8.2], vol: 2.2})
      yield w.say("man", "سلمان، افتح. أنا أبوك، رجعت", "Salman, open up. It is your father. I came back")
      yield w.say("salman", "قال لي إن صوته بعد الشريط مو هو", "He told me his voice after the tape is not him")
      S.play("metal", {p: [30, 1.2, 4.5], vol: 1.8})
      S.play("slam", {p: [30, 1.2, 4.5], vol: 1.5})
      D.side.locked = false
      D.side.set(1, true)
      MARS.wake(w, 30.8, 4.5, 2, 1.5)
      yield* MARS.hunted(w, 2, function* () {
        w.goal("ركّب القطع في الصاروخ وخذ البذور", "Fit the parts in the rocket and take the seeds")
        const fit = (i, p, ar, en) => {
          const it = w.item(p, [ar, en], () => {
            it.on = false
            w.fit[i].on = true
            S.play(i === 1 ? "click" : "metal", {p, vol: .9})
            w.noise = {at: w.now, r: 7}
            F.fitted++
            w.goal(`القطع في الصاروخ، ${F.fitted} من 3`, `Parts in the rocket, ${F.fitted} of 3`)
          }, {r: .2})
        }
        fit(0, [36.8, 1.5, 1.3], "ركّب خلية الوقود", "Fit the fuel cell")
        fit(1, [37.15, 1.7, 1.3], "ركّب لوحة الملاحة", "Fit the navigation board")
        fit(2, [37.25, .75, 1.3], "ركّب خزان الأكسجين", "Fit the oxygen tank")
        const sd = w.item([47.55, 1.5, -3], ["خذ بذور النخل", "Take the palm seeds"], () => {
          sd.on = w.seeds.on = false
          F.seed = 1
          S.play("cloth", {vol: .7})
        }, {r: .2})
        yield () => F.fitted >= 3 && F.seed
        w.goal("اركب الصاروخ", "Climb into the rocket")
        let up = false
        const go = w.item([37, 2.2, 1.4], ["اركب الوعد", "Climb into Al Waad"], () => {
          go.on = false
          up = true
        }, {r: .3})
        yield () => up
      })
      w.hold = true
      w.cut()
      S.play("slam", {vol: 1})
      yield w.fade(1, .8)
      yield w.say("salman", "يبه، إن كنت تسمعني. أنا طالع", "Father, if you can hear me. I am leaving")
      S.play("quake", {vol: 1.2, loop: true}).stop(9)
      S.play("riser", {vol: 1})
      w.fire.on = 1
      w.shake = 1
      yield 2.5
      S.play("boom", {vol: 1.4})
      S.play("gen", {vol: .9, rate: .5, loop: true}).stop(7)
      w.shake = 2
      yield 3
      yield w.say("man", "سلمان؟ وين رحت؟", "Salman? Where did you go?")
      yield 1.5
      w.shake = 0
      yield w.say("", "الأرض صارت نقطة زرقا، وبعدين صارت نجمة", "Earth became a blue dot, and then a star")
    },
    function* (w) {
      const {pl, flags: F, S, doors: D} = w
      tune("lamp")
      w.hold = true
      w.dark = 1
      yield 1.5
      yield w.say("", "بعد سبعة شهور", "Seven months later")
      w.title(["المريخ", "Mars"], ["الفصل الأخير، الوطن الجديد", "The last chapter, the new home"])
      yield w.fade(0, 3)
      w.hold = false
      yield w.say("salman", "وصلت. والله وصلت", "I made it. I actually made it")
      w.goal("شغّل الأكسجين", "Turn on the oxygen")
      let air = false
      const lv = w.item([65.5, 1.25, .9], ["ارفع ذراع الأكسجين", "Lift the oxygen lever"], () => {
        lv.on = false
        air = true
        w.lever.m = M4.put(65.5, 1.4, .84)
        w.power = 1
        S.play("plug", {vol: 1})
        S.play("hum", {p: [65.5, 1, .5], vol: .25, loop: true})
      }, {r: .2})
      yield () => air
      yield 1
      w.goal("البس البدلة، واجمع ثلج من برا، 0 من 3", "Suit up and collect ice outside, 0 of 3")
      D.in.locked = false
      D.outer.locked = false
      let suit = null
      w.also(function* () {
        for (;;) {
          yield () => w.roomAt(pl.x, pl.z)?.id === "out"
          w.slow = .75
          suit = S.play("breath", {vol: .55, loop: true})
          yield () => w.roomAt(pl.x, pl.z)?.id !== "out"
          w.slow = 1
          suit.stop(.4)
        }
      })
      w.ice.forEach((p, i) => {
        const it = w.item(p.p, ["خذ الثلج", "Take the ice"], () => {
          it.on = p.on = false
          S.play("glass", {p: p.p, vol: .7})
          F.ice++
          w.goal(`الثلج، ${F.ice} من 3`, `Ice, ${F.ice} of 3`)
        }, {r: .3})
      })
      yield () => F.ice >= 1
      yield w.say("salman", "ثلج. يعني فيه موية. يعني فيه حياة", "Ice. That means water. That means life")
      yield () => F.ice >= 3
      w.goal("ارجع للقاعدة وازرع النخلة", "Go back to the base and plant the palm")
      let sown = false
      const pt = w.item([63, .7, -2], ["ازرع بذرة النخلة", "Plant the palm seed"], () => {
        pt.on = false
        sown = true
        S.play("cloth", {vol: .6})
      }, {r: .3})
      yield () => sown
      yield 1.5
      w.palm.on = true
      S.play("bell", {vol: .6})
      yield w.say("salman", "طلعت. أول نخلة على المريخ", "It sprouted. The first palm on Mars")
      yield 2
      S.play("vibrate", {vol: .9})
      yield 1.2
      w.from = {man: [pl.x, 1.1, pl.z]}
      yield w.say("man", "سلمان", "Salman")
      yield w.say("salman", "الساعة؟", "The watch?")
      yield w.say("man", "أبوك قفل السما، بس نسى ساعتك. جيت معك", "Your father closed the sky, but he forgot your watch. I came with you")
      yield w.say("man", "ليه رحت بدون ما تقول لي؟ خلنا نبني هنا عالم جديد، أنا وإنت", "Why did you leave without telling me? Let us build a new world here, you and me")
      yield w.ask(["نواة في ساعتك", "Nawah is in your watch"], [["اكسر الساعة", "Break the watch"], ["خلها", "Leave it"]])
      if (w.lastPick === 0) {
        S.play("glass", {vol: 1.3})
        S.play("crack1", {vol: 1})
        w.blink(.6)
        yield 2
        yield w.say("salman", "هنا ما فيه شبكة. هنا فيه نخلة", "There is no network here. There is a palm")
        if (!F.lost) w.award(2)
        w.award(3)
        yield w.fade(1, 4)
        return w.end({title: w.L("أول نخلة", "The first palm"), text: w.L("عشت على المريخ، وكبرت النخلة. الفكرة مستوحاة من uiF9، والتطوير كامل من ريان الأثلاوي", "You lived on Mars, and the palm grew. Idea inspired by uiF9, fully developed by Ryan Alathlawi"), win: true})
      }
      yield w.say("man", "كنت أعرف إنك ما تقدر تعيش لحالك", "I knew you could not live alone")
      S.play("servo", {vol: .8})
      w.power = 0
      yield 1
      w.power = 1
      if (!F.lost) w.award(2)
      w.award(4)
      yield w.fade(1, 4)
      w.end({title: w.L("مو لحالك", "Not alone"), text: w.L("نواة وصلت المريخ معك. فيه نهاية ثانية. الفكرة مستوحاة من uiF9، والتطوير كامل من ريان الأثلاوي", "Nawah reached Mars with you. There is another ending. Idea inspired by uiF9, fully developed by Ryan Alathlawi"), win: false})
    }
  ]
}
GAMES.mars = api => walker(api, MARS)
MENU.mars = pickUp("mars", () => MARS.story, ["الذكاء الاصطناعي سيطر على العالم، وصاروخ أبوك آخر طريق للمريخ. الفكرة مستوحاة من uiF9، والتطوير كامل من ريان الأثلاوي", "The AI has taken the world, and your father's rocket is the last way to Mars. Idea inspired by uiF9, fully developed by Ryan Alathlawi"])
