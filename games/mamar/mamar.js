const MAMAR = {
  id: "mamar",
  pages: 5,
  real: true,
  humans: ["wall", "nayef"],
  cast: {yaser: ["ياسر", "Yaser"], nayef: ["نايف", "Nayef"], owner: ["أبو راكان", "Abu Rakan"], wall: ["صوتك", "Your voice"], fake: ["نايف", "Nayef"]},
  creep: [
    w => w.S.play("floor", {p: [w.pl.x + 3, 2.8, 1], vol: 1.1}),
    w => w.S.play("knock", {p: [w.pl.x - 4, 1.2, 2.1], vol: .7, rate: .8}),
    w => w.S.play("crack2", {p: w.behind(2.6, 1.6, 1), vol: .9}),
    w => w.S.play("nails", {p: w.behind(3, 1.2, -1), vol: .7, rate: .8}),
    w => w.blink(.5),
    w => w.S.play("breathg", {p: w.behind(2.2, 1.6, .7), vol: .5, rate: .7}).stop(.9),
    w => w.S.play("drip", {p: w.behind(3, 2.5), vol: .8}).stop(1.2),
    w => w.S.play("locked", {p: [w.pl.x < 11 ? 18 : 3, 1, 0], vol: 1})
  ],
  hall: {mat: "wall", tint: [.84, .8, .7], dado: 1.2, low: [.32, .45, .39], skirt: [.16, .14, .12]},
  tubes: [2.4, 7.2, 11.6, 16, 20.2],
  build(w) {
    const m = w.mesh, {pl, S, flags: F} = w, H = 2.7, hall = MAMAR.hall, {table, cushion, dallah} = HOUSE
    const R = (id, x, z, ww, d, o = {}) => ({id, x, z, w: ww, d, h: H, wall: hall, floor: {mat: "tile", tint: [.66, .63, .57], wet: .3}, ceil: {mat: "ceil", tint: [.8, .79, .75]}, ...o})
    w.sheet(0, c => {
      const D = "١٢٣٤٥٦٧٨٩"
      for (let i = 0; i < 9; i++) label(c, D[i], i % 4 * 128, Math.floor(i / 4) * 128, 128, 128, "#1d2a3c", "#e6dcc0", 92)
      label(c, "الصبغ\nرطب", 128, 256, 128, 128, "#e8dfc8", "#a11b12", 40)
      label(c, "كهرباء", 256, 256, 128, 128, "#d8b93a", "#1b1710", 34)
      label(c, "الدور\nالرابع", 384, 256, 128, 128, "#24384a", "#e6dcc0", 36)
      c.fillStyle = "#e9e1cd"
      c.fillRect(0, 384, 256, 128)
      c.fillStyle = "#a11b12"
      c.font = "700 36px Plex,sans-serif"
      c.fillText("إنذار إزالة", 128, 412)
      c.fillStyle = "#2a241d"
      c.font = "600 19px Plex,sans-serif"
      c.fillText("تُخلى العمارة من السكان", 128, 448)
      c.fillText("والهدم الساعة ست الصبح", 128, 476)
      worn(c, 70, 3)
    })
    w.sheet(1, c => {
      const g = c.createLinearGradient(0, 0, 0, 340)
      g.addColorStop(0, "#c7b184")
      g.addColorStop(1, "#6f5b3c")
      c.fillStyle = g
      c.fillRect(0, 0, 512, 512)
      c.fillStyle = "#8f7a52"
      c.fillRect(0, 300, 512, 212)
      c.fillStyle = "#5b6f5c"
      c.fillRect(0, 170, 512, 132)
      const boy = (x, y, s, col) => {
        c.fillStyle = col
        c.beginPath()
        c.moveTo(x - 46 * s, y + 250 * s)
        c.quadraticCurveTo(x - 62 * s, y + 70 * s, x - 34 * s, y + 46 * s)
        c.lineTo(x + 34 * s, y + 46 * s)
        c.quadraticCurveTo(x + 62 * s, y + 70 * s, x + 46 * s, y + 250 * s)
        c.fill()
        c.fillStyle = "#9c7350"
        c.beginPath()
        c.ellipse(x, y, 27 * s, 35 * s, 0, 0, TAU)
        c.fill()
        c.fillStyle = "#1f1812"
        c.beginPath()
        c.ellipse(x, y - 14 * s, 30 * s, 25 * s, 0, Math.PI, TAU)
        c.fill()
        c.fillRect(x - 13 * s, y - 2 * s, 7 * s, 3 * s)
        c.fillRect(x + 6 * s, y - 2 * s, 7 * s, 3 * s)
        c.fillRect(x - 9 * s, y + 15 * s, 18 * s, 3 * s)
      }
      boy(190, 200, 1.12, "#e6ddc8")
      boy(322, 256, .88, "#d8ceb6")
      worn(c, 90, 12)
    })
    w.lay({
      rooms: [
        R("lift", -2, 0, 2, 2, {h: 2.4, wall: {mat: "steel", tint: [.46, .46, .45]}, floor: {mat: "rug", tint: [.2, .2, .21]}, ceil: {mat: "steel", tint: [.5, .5, .5]}}),
        R("hall", 0, 0, 22, 2),
        R("meter", 3, -2, 2, 2, {wall: {mat: "concrete", tint: [.6, .57, .5]}, floor: {mat: "concrete", tint: [.5, .48, .44]}}),
        R("stair", 0, 2, 4, 4, {h: 3.4, floor: {mat: "concrete", tint: [.55, .53, .49]}}),
        R("store", 5, 2, 4, 4, {wall: {mat: "concrete", tint: [.66, .63, .56]}, floor: {mat: "concrete", tint: [.5, .48, .43]}}),
        R("seven", 11, -5, 5, 5, {wall: {mat: "wall", tint: [.8, .7, .56], dado: .9, low: [.56, .42, .32], skirt: [.25, .17, .11]}, floor: {mat: "rug", tint: [.4, .16, .12]}}),
        R("gap", 9, 2, 13, 1, {wall: {mat: "concrete", tint: [.52, .47, .4]}, floor: {mat: "sand", tint: [.5, .45, .38]}, ceil: {mat: "concrete", tint: [.4, .37, .33]}}),
        R("nine", 22, -2, 6, 6, {wall: {mat: "wall", tint: [.74, .76, .72], dado: .9, low: [.46, .5, .48], skirt: [.2, .18, .15]}, floor: {mat: "wood", tint: [.5, .38, .27]}}),
        R("bed", 23, 4, 4, 4, {wall: {mat: "wall", tint: [.68, .72, .76], skirt: [.2, .18, .15]}, floor: {mat: "wood", tint: [.5, .38, .27]}})
      ],
      doors: [
        {x: 1, z: 2, s: "n", id: "stair", mat: "steel", tint: [.4, .42, .42], locked: true, shut: true},
        {x: 3, z: 0, s: "n", id: "meter", tint: [.55, .53, .46]},
        {x: 6, z: 2, s: "n", id: "store", tint: [.4, .44, .42], locked: true, flip: 1},
        {x: 13, z: 0, s: "n", id: "seven", mat: "wood", tint: [.44, .3, .2], locked: true},
        {x: 22, z: 1, s: "w", id: "nine", mat: "wood", tint: [.4, .28, .19], locked: true, flip: 1},
        {x: 24, z: 4, s: "n", id: "bed", mat: "wood", tint: [.6, .5, .4]}
      ],
      open: [{x: 0, z: 0, s: "w", top: 2.15}, {x: 0, z: 1, s: "w", top: 2.15}, {x: 9, z: 2, s: "w", top: 1.9}, {x: 22, z: 2, s: "w", top: 1.9}],
      wins: [{x: 13, z: -5, s: "n", bars: true}, {x: 28, z: 0, s: "w"}, {x: 28, z: 1, s: "w"}, {x: 2, z: 6, s: "n", lo: 1.1, hi: 2.6}]
    })
    w.tubes = MAMAR.tubes.map((x, i) => w.tube(x, 1, {h: H, side: true, c: [3.5, 3.3, 2.4], r: 6.6, flick: [.08, 0, .34, 0, .2][i]}))
    w.lLift = w.lamp({p: [-1, 2.3, 1], c: [3.4, 3.3, 2.8], r: 4.5, cone: .1, free: true})
    m.box(-1, 2.36, 1, .9, .03, .5, {mat: "plastic", tint: [.95, .95, .88], glow: 5, lamp: w.lLift.i + 1, bev: .004})
    HOUSE.bulb(w, 4, 2.3, -1, {c: [2.5, 1.5, .7], r: 4})
    HOUSE.bulb(w, 7, 2.3, 4, {c: [6, 3.8, 2], r: 7, flick: .3})
    HOUSE.bulb(w, 13.6, 2.3, -2.6, {c: [7, 4.4, 2.4], r: 7.5})
    w.lamp({p: [13.5, 3.8, -8], d: [0, -.5, .86], c: [6, 8, 13], r: 10, cone: .6, free: true})
    HOUSE.bulb(w, 25, 2.35, 1, {c: [10, 6.8, 4.2], r: 9})
    HOUSE.bulb(w, 25, 2.35, 6, {c: [6.5, 4.3, 2.8], r: 7})
    w.lGap = w.lamp({p: [15.5, 1.8, 2.5], c: [1, .7, .4], r: 7, cone: -.9, free: true, on: 0})
    w.lFace = w.lamp({p: [0, 0, 0], d: [0, 1, 0], c: [1.7, 1.5, 1.2], r: 1.8, cone: -.9, free: true, on: 0})
    w.dawn = w.lamp({p: [2.5, 4.4, 9.5], d: [0, -.5, -.86], c: [34, 22, 13], r: 16, cone: .7, free: true, on: 0})

    const door = (x, far, n) => m.at(x, 0, far ? 1.92 : .08, far ? Math.PI : 0, () => {
      const fr = {mat: "paint", tint: [.36, .3, .24], bev: .006}, lf = {mat: "wood", tint: [.42, .29, .2], bev: .008}, u = (n - 1) % 4 / 4, v = Math.floor((n - 1) / 4) / 4
      for (const k of [-.5, .5]) m.box(k, 0, .012, .07, 2.12, .05, fr)
      m.box(0, 2.08, .012, 1.07, .07, .05, fr)
      m.box(0, .01, .006, .94, 2.06, .03, lf)
      for (const y of [.2, 1.14]) m.box(0, y, .022, .66, .78, .012, {...lf, tint: [.36, .25, .17], bev: .012})
      m.rod([.38, 1.02, .02], [.38, 1.02, .075], .011, {mat: "steel"})
      m.rod([.39, 1.02, .075], [.27, 1.02, .075], .01, {mat: "steel"})
      m.box(.38, .94, .022, .045, .17, .006, {mat: "steel", tint: [.6, .52, .36], bev: .002})
      m.rod([0, 1.52, .02], [0, 1.52, .036], .012, {mat: "steel", tint: [.2, .2, .2]})
      m.box(0, 0, .3, .72, .012, .44, {mat: "rug", tint: [.24, .19, .15]})
      PROP.sign(m, 0, 0, 1.66, .03, 0, .13, .13, [u, v, u + .25, v + .25])
    })
    for (const d of [[9.8, false, 5], [18.5, false, 8], [4.4, true, 1], [11.4, true, 4], [17.6, true, 6]]) door(...d)
    PROP.sign(m, 0, 13.5, 2.2, .095, 0, .16, .16, [.5, .25, .75, .5])
    PROP.sign(m, 0, 21.905, 2.2, 1.5, -Math.PI / 2, .16, .16, [0, .5, .25, .75])
    PROP.sign(m, 0, 3.5, 2.2, .095, 0, .22, .16, [.5, .5, .75, .75])
    PROP.sign(m, 0, 2.5, 1.5, .095, 0, .34, .34, [.75, .5, 1, .75])
    PROP.sign(m, 0, 5.8, 1.45, .095, 0, .6, .34, [0, .75, .5, 1], {bare: true})
    PROP.sign(m, 0, 19.7, 1.4, .095, 0, .24, .24, [.25, .5, .5, .75], {bare: true})
    const PVC = {mat: "plastic", tint: [.8, .78, .7]}, CREAM = [.72, .68, .56], GREEN = [.26, .37, .31]
    for (const [z, y] of [[.12, 2.52], [.12, 2.46], [1.88, 2.5]]) m.rod([.1, y, z], [21.9, y, z], .012, PVC)
    for (let i = 0; i < 7; i++) m.rod([1.6 + i * 3, 2.5, .12], [1.6 + i * 3, 2.69, .12], .012, PVC)
    for (let i = 0; i < 4; i++) m.box(1.25 + i * .24, 1.42, .12, .2, .3, .1, {mat: "paint", tint: [.5, .52, .5], bev: .01})
    const bucket = (x, z, tint, y = 0) => m.at(x, y, z, x * 3, () => {
      m.lathe([[0, 0], [.13, 0], [.15, .28], [.156, .29], [.14, .285], [.138, .22], [0, .22]], {mat: "plastic", tint: [.78, .77, .72]}, 20)
      m.lathe([[0, .223], [.137, .223]], {mat: "steel", tint, wet: 1.5}, 20)
      m.lathe([[.151, .12], [.1535, .2], [.1505, .2]], {mat: "plastic", tint}, 20)
    })
    bucket(19.95, .3, GREEN)
    bucket(20.35, .34, CREAM)
    m.at(20.9, 0, .4, .06, () => {
      const al = {mat: "steel", tint: [.6, .6, .58]}
      for (const s of [-.2, .2]) {
        m.rod([s, 0, .16], [s * .8, 1.7, 0], .016, al)
        m.rod([s, 0, -.2], [s * .8, 1.7, 0], .014, al)
      }
      for (let i = 1; i < 6; i++) m.box(0, i * .29, .16 - i * .027, .38, .02, .07, al)
    })
    w.solid(20.45, .33, 1.5, .4)
    m.box(20.2, .002, .55, 2.3, .004, .9, {mat: "plastic", tint: [.62, .62, .58], bev: .001})
    for (const [x, s] of [[8.75, 1], [9.02, .9]]) m.at(x, 0, 1.72, 0, () => {
      m.lathe([[0, .02], [.13 * s, .03], [.15 * s, .1], [.15 * s, .42], [.1 * s, .5], [.03, .52], [0, .52]], {mat: "paint", tint: [.5, .16, .1]}, 18)
      m.lathe([[.06, .52], [.08, .6], [.075, .6]], {mat: "steel"}, 14)
    })
    w.solid(8.88, 1.74, .6, .34)
    for (const [x, z, y, s, r] of [[14.5, 1.62, 0, .5, .1], [15, 1.66, 0, .42, -.2], [14.65, 1.64, .4, .38, .35]]) m.at(x, y, z, r, () => {
      m.box(0, 0, 0, s, .4, s * .85, {mat: "paper", tint: [.5, .36, .22], bev: .006})
      m.box(0, .4, 0, .05, .002, s * .85, {mat: "plastic", tint: [.62, .52, .36]})
    })
    w.solid(14.75, 1.68, 1, .5)
    for (const [x, z, r] of [[17.35, 1.55, .2], [17.5, 1.5, .1], [9.6, .4, -.3], [9.8, .46, .2]]) m.at(x, .012, z, r, () => {
      m.box(0, 0, 0, .09, .03, .25, {mat: "plastic", tint: [.12, .09, .07], bev: .014})
      m.box(0, .03, .04, .085, .03, .09, {mat: "cloth", tint: [.16, .11, .08], bev: .012})
    })
    m.rod([10.6, 0, 1.86], [10.6, 2.5, 1.86], .035, {mat: "rust"})
    m.box(.24, 0, .24, .3, .62, .3, {mat: "plastic", tint: [.2, .24, .22], bev: .03})
    w.solid(.24, .24, .34, .34)

    w.leaf = [0, 1].map(() => w.part(q => {
      q.box(0, .01, 0, .05, 2.13, 1, {mat: "steel", tint: [.5, .5, .49], bev: .004})
      for (const y of [.7, 1.4]) q.box(.027, y, 0, .004, .012, .96, {mat: "steel", tint: [.24, .24, .24]})
    }))
    w.liftWall = w.solid(0, 1, .12, 2, true)
    m.box(-1.9, 1, .6, .03, .5, .26, {mat: "steel", tint: [.62, .6, .55], bev: .006})
    for (let i = 0; i < 6; i++) m.box(-1.88, 1.08 + Math.floor(i / 2) * .13, .54 + i % 2 * .12, .012, .06, .06, {mat: "plastic", tint: [.85, .82, .7], glow: i === 5 ? 2 : 0, bev: .01})

    m.box(4.2, 1.05, -1.86, .7, .95, .14, {mat: "paint", tint: [.5, .53, .5], bev: .012})
    for (let i = 0; i < 12; i++) m.box(3.96 + i % 6 * .09, 1.3 + Math.floor(i / 6) * .28, -1.785, .06, .14, .03, {mat: "plastic", tint: [.14, .14, .14], bev: .004})
    w.lever = w.part(q => q.box(0, 0, .04, .05, .18, .04, {mat: "plastic", tint: [.75, .1, .06], bev: .01}))
    w.lever.m = M4.put(4.48, 1.5, -1.79)
    for (let i = 0; i < 5; i++) m.rod([3.95 + i * .12, 2, -1.86], [3.95 + i * .12, 2.68, -1.86], .012, {mat: "plastic", tint: [.1, .1, .1]})
    m.box(3.5, 1.5, -1.9, .4, .28, .02, {mat: "wood", tint: [.42, .3, .2], bev: .004})
    const keyed = (t, tag) => q => {
      const o = {mat: "steel", tint: t, bev: .001}
      q.pipe([...Array(17)].map((_, i) => [Math.cos(i / 16 * TAU) * .019, -.03 + Math.sin(i / 16 * TAU) * .019, 0]), .003, o)
      q.rod([0, -.048, 0], [0, -.12, 0], .004, o)
      q.box(.009, -.12, 0, .016, .012, .004, o)
      q.box(.009, -.1, 0, .013, .008, .004, o)
      q.box(-.03, -.09, .004, .034, .044, .003, {mat: "plastic", tint: tag, bev: .002})
    }
    w.key9 = w.part(keyed([.75, .6, .32], [.2, .4, .7]))
    w.key9.m = M4.put(3.44, 1.72, -1.87)
    w.keyS = w.part(keyed([.6, .6, .58], [.7, .16, .1]))
    w.keyS.m = M4.put(12.2, .57, -4.6, .4, -1.45)

    table(m, 13.5, -3.1, 0, .9, .55, .42, [.4, .27, .18])
    w.solid(13.5, -3.1, .9, .55)
    dallah(m, 13.3, .42, -3.15, 1, .5)
    cushion(m, 11.38, -3, Math.PI / 2, 3, [.34, .1, .12])
    w.solid(11.5, -3, .75, 3)
    PROP.cabinet(m, 12.2, -4.72, 0, 1.1, .56, .42, [.46, .33, .22], {rows: 1, cols: 2})
    w.solid(12.2, -4.72, 1.1, .45)
    PROP.cabinet(m, 15.72, -2.6, -Math.PI / 2, 1.1, 2, .5, [.44, .31, .2])
    w.solid(15.72, -2.6, .5, 1.1)
    table(m, 15.6, -4.5, 0, .5, .5, .7, [.4, .27, .18])
    w.solid(15.6, -4.5, .5, .5)
    PROP.phone(m, 15.6, .7, -4.5, -Math.PI / 2)
    PROP.drape(m, [[12.5, -4.88], [13.1, -4.88]], .5, 2.4, [.36, .2, .18])
    PROP.drape(m, [[13.9, -4.88], [14.6, -4.88]], .5, 2.4, [.36, .2, .18])
    PROP.chair(m, 14.8, -.8, -2.4, [.4, .3, .2])
    for (let i = 0; i < 46; i++) m.box(11.093, 1.18 + i % 4 * .13, -4.4 + Math.floor(i / 4) * .12 + (i * 7 % 5) * .006, .004, .09, .009, {mat: "paint", tint: [.12, .08, .06], bev: .001})

    KIT.shelf(m, 5.35, 5.3, Math.PI / 2, 1.3, 5)
    w.solid(5.35, 5.3, .5, 1.3)
    table(m, 7.4, 5.6, 0, 1.5, .6, .8, [.45, .36, .26])
    w.solid(7.4, 5.6, 1.5, .6)
    bucket(8.5, 4.9, GREEN)
    bucket(8.6, 5.35, GREEN)
    bucket(8.55, 5.1, CREAM, .3)
    w.solid(8.58, 5.1, .4, .8)
    PROP.cabinet(m, 5.36, 3.1, Math.PI / 2, .95, 2, .5, [.36, .42, .4])
    w.solid(5.36, 3.1, .5, .95)
    w.scraper = w.part(q => {
      q.box(0, 0, 0, .03, .022, .14, {mat: "wood", tint: [.5, .32, .16], bev: .008})
      q.box(0, .006, -.1, .08, .005, .08, {mat: "steel", tint: [.6, .6, .58], bev: .001})
    })
    w.scraper.m = M4.put(7.2, .815, 5.45, .5)
    w.ply = w.part(q => {
      q.box(0, 0, 0, .03, 1.95, 1.06, {mat: "wood", tint: [.62, .48, .32], bev: .004})
      for (const [y, z] of [[.12, -.46], [.12, .46], [1.8, -.46], [1.8, .46], [.95, .46]]) q.rod([-.012, y, z], [-.024, y, z], .012, {mat: "steel"})
      for (const y of [.5, 1.3]) q.box(-.026, y, 0, .022, .1, 1.1, {mat: "wood", tint: [.5, .38, .26], bev: .004})
    })
    w.ply.m = M4.put(8.9, 0, 2.5)
    w.plyWall = w.solid(8.96, 2.5, .12, 1, true)

    for (let i = 0; i < 14; i++) {
      const x = 9.6 + i * .92
      m.box(x, 0, 2.9, .07, 2.7, .05, {mat: "wood", tint: [.36, .28, .2], bev: .004})
      i % 3 || m.rod([x + .3, 0, 2.12], [x + .3, 2.7, 2.12], .03, {mat: "rust"})
    }
    for (const [x, y] of [[11, 1.5], [11.9, 1.1], [13.7, 1.62], [14.6, 1.3], [17.3, 1.7], [18, 1.2], [20.4, 1.55]]) m.at(x, y, 2.085, 0, () => {
      for (let k = 0; k < 4; k++) m.box(-.036 + k * .024, 0, 0, .016, .085 - Math.abs(k - 1.4) * .012, .006, {mat: "paint", tint: [.1, .075, .06], bev: .002})
      m.box(0, -.085, 0, .09, .085, .006, {mat: "paint", tint: [.1, .075, .06], bev: .002})
    })

    m.box(24.7, 0, -1.5, 2, .4, .8, {mat: "cloth", tint: [.24, .28, .3], bev: .05})
    m.box(24.7, .38, -1.84, 2, .42, .18, {mat: "cloth", tint: [.22, .26, .28], bev: .06})
    for (const s of [-1, 1]) m.box(24.7 + s * .96, 0, -1.5, .18, .58, .8, {mat: "cloth", tint: [.22, .26, .28], bev: .05})
    w.solid(24.7, -1.5, 2.1, .9)
    table(m, 24.8, .5, 0, 1, .55, .42, [.45, .33, .22])
    w.solid(24.8, .5, 1, .55)
    m.box(27.62, 0, 2.6, .55, .5, 1.1, {mat: "wood", tint: [.34, .25, .18], bev: .01})
    w.solid(27.62, 2.6, .6, 1.1)
    PROP.crt(m, 27.6, .5, 2.6, -Math.PI / 2, 0)
    PROP.drape(m, [[27.88, -.5], [27.88, .3]], .3, 2.4, [.4, .38, .34])
    PROP.drape(m, [[27.88, 1.6], [27.88, 2.2]], .3, 2.4, [.4, .38, .34])
    w.robe = w.part(q => PROP.cabinet(q, 0, 0, 0, 1.1, 2, .46, [.5, .4, .3]))
    w.robe.m = M4.put(22.34, 0, 2.52, Math.PI / 2)
    w.robeWall = w.solid(22.34, 2.52, .5, 1.1, true)
    w.photo = w.part(q => PROP.sign(q, 1, 0, 0, 0, 0, .3, .22, [0, .04, 1, .8]))
    w.photo.m = M4.put(25.05, .43, .45, .2, -.25)
    w.bag = w.part(q => {
      q.box(0, 0, 0, .62, .34, .32, {mat: "cloth", tint: [.13, .16, .2], bev: .08})
      q.pipe([[-.16, .32, .1], [-.12, .46, .1], [.12, .46, .1], [.16, .32, .1]], .012, {mat: "cloth", tint: [.08, .08, .08]})
    })
    w.bag.m = M4.put(24.35, .42, -1.45, .2)
    w.coat = w.part(q => PROP.drape(q, [[-.22, 0], [.22, 0]], 0, .95, [.22, .2, .17], 5))
    w.coat.m = M4.put(27.2, 1, 3.86)
    m.rod([27.2, 1.95, 3.92], [27.2, 1.95, 3.82], .014, {mat: "steel"})
    bucket(22.5, 3.6, CREAM)
    bucket(22.86, 3.66, GREEN)
    w.solid(22.7, 3.62, .7, .36)
    PROP.bed(m, 26.3, 6.4, 0, [.46, .5, .56])
    w.solid(26.3, 6.4, 1, 2.1)
    table(m, 25.4, 7.6, 0, .45, .4, .5, [.45, .33, .22])
    w.solid(25.4, 7.6, .45, .4)

    for (let i = 0; i < 9; i++) m.box(3.1, .9 - i * .1, 2.7 + i * .28, 1.6, .1, .3, {mat: "concrete", tint: [.56, .54, .5], bev: .006})
    m.rod([2.25, .95, 2.4], [2.25, .95, 5.6], .02, {mat: "steel"})
    for (let i = 0; i < 9; i++) m.rod([2.25, 0, 2.4 + i * .4], [2.25, .95, 2.4 + i * .4], .01, {mat: "steel"})
    w.solid(3.1, 4.2, 1.8, 3.6)

    w.it = Object.assign(w.figure("wall"), {wake: 0, ease: .7, shine: 1, on: false})
    w.bro = Object.assign(w.figure("nayef"), {ease: .6, shine: 1, seatY: .12, on: false})
    w.others = [0, 1, 2].map(() => Object.assign(w.figure("wall"), {wake: 0, up: 0, ease: .5, shine: 1, act: "flat", on: false}))
    w.body = w.solid(-90, -90, .1, .1)
    w.surfAt = (x, z) => ({seven: "rug", lift: "rug", gap: "sand", nine: "boot", bed: "boot"})[w.roomAt(x, z)?.id] || "hard"
    const {note} = w
    note("n1", [25.1, .48, .62], ["دفتر نايف", "Nayef's work log"], ["السبت: صبغت الممر كامل، أخضر تحت وبيج فوق.\nالأحد: الجدار نشف إلا بقعة عند شقة سبعة، طولها طول رجال.\nالاثنين: صبغت فوقها. اليوم رجعت وأقرب لبابي بخطوة.\nأبو راكان يقول اصبغ ولا تسأل.", "Saturday: painted the whole corridor, green below and cream above.\nSunday: the wall dried, except one patch by flat seven. It is as tall as a man.\nMonday: I painted over it. Today it is back, one step closer to my door.\nAbu Rakan says paint, and don't ask."])
    note("n2", [4.75, 1.45, -1.9], ["ورقة عامل الكهرب", "The electrician's note"], ["للي بعدي:\nلا تمشي في الممر إذا طفى النور.\nهو ما يشوف، عيونه مصبوغة. بس يسمع خطوتك ويمشي عليها.\nانحنِ وامش بشويش. وإذا سمعت خطوة زيادة عن خطوتك، التفت.", "To whoever comes next:\nDon't walk in the corridor when the lights go out.\nIt cannot see, its eyes are painted over. But it hears your step and walks on it.\nCrouch and go slowly. And if you hear one step more than yours, turn around."])
    note("n3", [13.75, .46, -3], ["دفتر أم خالد", "Um Khaled's notebook"], ["أعدّ خطواته كل ليلة على الجدار.\nأمشي ست، يمشي ست. أوقف، ويمشي وحدة زيادة.\nأمس ناداني بصوت ولدي، وولدي ميت من سنين.\nإذا ناداك صوت تعرفه في الممر، لا تفتح له.", "I count its steps on the wall every night.\nI walk six, it walks six. I stop, and it walks one more.\nYesterday it called me in my son's voice, and my son has been dead for years.\nIf a voice you know calls you in the corridor, don't open the door."])
    note("n4", [7.85, .85, 5.5], ["تعليمات أبو راكان", "Abu Rakan's instructions"], ["إذا اختفى ساكن، لا تبلّغ أحد.\nاصبغ الجدار في نفس اليوم قبل لا يبان الشكل.\nخمس سكان، خمس طبقات.\nوسكّر فتحة المستودع زين. أسمعهم يدقون من جوا.", "If a tenant disappears, tell no one.\nPaint the wall the same day, before the shape shows.\nFive tenants, five coats.\nAnd board up the hole in the storeroom properly. I can hear them knocking from inside."])
    note("n5", [25.4, .55, 7.6], ["رسالة ما أرسلها نايف", "A letter Nayef never sent"], ["ياسر\nأدري إنك زعلان من يوم طلعت من البيت وما كلمتك.\nكل ليلة أكتب لك وأمسح.\nتذكر الدقة حقتنا على الجدار بين الغرفتين؟ ثلاث وبعدها وحدة.\nإذا دقيتها لي بعرف إنك سامحتني.", "Yaser\nI know you're angry, since the day I left home and never called.\nEvery night I write to you, then delete it.\nRemember our knock on the wall between our rooms? Three, and then one.\nIf you knock it for me, I'll know you forgave me."])

    Object.assign(pl, {x: -1.2, z: 1, yaw: Math.PI / 2, has: true, torch: false})
    Object.assign(w, {mist: .35, dust: 120, grime: 1.1, expo: 1.2, amb: [.009, .011, .012]})
    w.hums = [2.4, 11.6, 20.2].map(x => S.play("hum", {p: [x, 2.6, 1], vol: .5, loop: true}))
    S.play("drone2", {vol: .16, loop: true})
    w.huffs = S.play("breathg", {p: [0, 1.6, 0], vol: 0, rate: .62, loop: true})
    w.aim = () => {
      const c = w.cam, d = c.d
      w.lFace.on = F.face ? 1 : 0
      if (F.face) Object.assign(w.lFace, {dirty: true, p: [c.p[0] + d[0] * .16, c.p[1] - .34, c.p[2] + d[2] * .16]})
    }
    Object.assign(F, {mode: "off", owe: 0, neck: 0, lift: 0, liftA: 0, open: 0, step: -9, extra: true})
  },
  knock(w, p, list, vol = 1.4) {
    for (const t of list) {
      w.S.play("hit", {p, vol, rate: .62, at: t})
      w.S.play("bare2", {p, vol: vol * .7, rate: .7, at: t})
    }
  },
  once(w, p, label, o = {}) {
    let k = false
    const i = w.item(p, label, () => {
      i.on = false
      k = true
      o.fn?.()
    }, o)
    return () => k
  },
  spot(w, x, far) {
    const {it, flags: F} = w
    Object.assign(it, {act: "flat", cut: true, wake: 0, on: true, path: null})
    it.put(x, far ? 1.84 : .16, far ? Math.PI : 0)
    Object.assign(F, {mode: "relief", open: 0, woke: 0, owe: 0, neck: 0, extra: true, then: null})
  },
  off(w) {
    w.it.on = false
    Object.assign(w.flags, {mode: "off", open: 0, owe: 0, neck: 0, then: null})
  },
  hunt(w, x, z) {
    const {it, flags: F, S} = w
    if (F.mode !== "hunt") S.play("croak", {p: [it.p[0], 1.6, it.p[2]], vol: 1.1, rate: 1.25}).stop(.5)
    it.cut = false
    Object.assign(F, {mode: "hunt", goal: [x, z], until: w.now + 9, open: 1})
  },
  step(w, run) {
    const {flags: F, pl, it} = w
    if (pl.duck) return
    F.step = w.now
    F.extra = false
    if (F.mode === "follow") {
      if (F.owe <= 0) F.walkAt = w.now + .3
      F.owe = Math.min(1.6, F.owe + .8)
    }
    if (run && it.on && (F.mode === "follow" || F.mode === "relief" && it.far < 6) || F.mode === "hunt" || F.mode === "listen" && it.far < 5 && !w.hid) MAMAR.hunt(w, pl.x, pl.z)
  },
  toward(w, x, z, dt, speed) {
    const {it, S} = w, big = speed > 2.5
    if (!it.path?.length || Math.hypot(it.goalAt[0] - x, it.goalAt[1] - z) > .7) {
      it.path = w.nav([it.p[0], it.p[2]], [x, z])
      it.goalAt = [x, z]
    }
    while (it.path[0] && Math.hypot(it.path[0][0] - it.p[0], it.path[0][1] - it.p[2]) < .2) it.path.shift()
    const t = it.path[0] || [x, z], a = t[0] - it.p[0], b = t[1] - it.p[2], l = Math.hypot(a, b)
    if (l < .05) return 0
    it.sp = (it.sp || 0) + (speed - (it.sp || 0)) * Math.min(1, dt * 4)
    const s = Math.min(l, it.sp * dt), q = Math.atan2(a, b) - it.ry
    it.put(it.p[0] + a / l * s, it.p[2] + b / l * s, it.ry + Math.atan2(Math.sin(q), Math.cos(q)) * Math.min(1, dt * 6))
    const foot = Math.floor(it.gait * (big ? 2.55 : 4) / Math.PI)
    if (foot !== it.foot) {
      it.foot = foot
      S.play((it.shoe || "bare") + (1 + foot % 3), {p: [it.p[0], .05, it.p[2]], vol: big ? 1.7 : 1.25, rate: .78})
    }
    for (const d of w.allDoors) if (!d.to && !d.locked && Math.hypot(d.mid[0] - it.p[0], d.mid[2] - it.p[2]) < .95) d.open(true, big ? 1.4 : .5)
    return s
  },
  tick(w, dt, now) {
    const {pl, flags: F, it, S} = w
    F.liftA += clamp(F.lift - F.liftA, -dt * .55, dt * .55)
    w.leaf.forEach((p, i) => p.m = M4.put(-.02, 0, i ? 1.5 + F.liftA * .97 : .5 - F.liftA * .97))
    if (w.liftWall.off !== F.liftA > .75) {
      w.liftWall.off = F.liftA > .75
      w.grid = null
    }
    const ahead = f => [f.p[0] + Math.sin(f.ry) * 3, 1.66, f.p[2] + Math.cos(f.ry) * 3]
    it.up = F.open
    for (const c of [it, ...w.others]) {
      c.wake += (c.up - c.wake) * Math.min(1, dt * (c.up ? 2.6 : .9))
      c.gaze = c.wake > .25 || c === it && F.mode === "hunt" ? null : ahead(c)
    }
    const b = it.on && /relief|peel|follow/.test(F.mode) ? it.p : [-90, 0, -90]
    Object.assign(w.body, {x0: b[0] - .16, x1: b[0] + .16, z0: b[2] - .16, z1: b[2] + .16, off: it.far < .45})
    const close = !it.on ? 0 : F.mode !== "relief" ? clamp(1 - it.far / 7, 0, 1) : it.wake > .3 ? .5 : 0
    w.fear += (Math.max(close, F.dread || 0) - w.fear) * Math.min(1, dt * 2)
    w.huffs.move([it.p[0], 1.6, it.p[2]])
    w.huffs.set(it.on && F.mode !== "script" && it.far < 3 ? .9 * (1 - it.far / 3) : 0)
    for (const h of w.hums) h.set(w.power ? .5 : 0)
    if (F.echo && F.mode === "off" && !F.extra && pl.v < .08 && now > F.step + .5 && w.roomAt(pl.x, pl.z)?.id === "hall") {
      F.extra = true
      S.play("bare1", {p: w.behind(2.6, .05), vol: 1.3, rate: .78})
    }
    if (!w.hold && !w.reading && !w.asking) MAMAR.mind(w, dt, now)
    if (F.vow) MAMAR.vow(w, dt)
  },
  mind(w, dt, now) {
    const {pl, flags: F, it, S} = w
    if (!it.on || F.mode === "script" || F.mode === "off") return
    const seen = it.seen && !w.hid && now > (w.dim || 0), los = !w.hid && w.clear([it.p[0], 1, it.p[2]], [pl.x, 1, pl.z], .3)
    if (F.mode === "relief") {
      it.act = "flat"
      if (!F.woke && it.far < (F.reach || 2.7) && now < F.step + .25) {
        F.woke = now
        F.open = 1
        S.play("crack1", {p: [it.p[0], 1.6, it.p[2]], vol: 1.3})
        S.tone(48, 2.4, .3, "sawtooth", 41)
      }
      if (F.woke && now > F.woke + (F.angry ? .7 : 1.6) && (!seen || it.far > 5)) {
        Object.assign(F, {mode: "peel", peelAt: now})
        Object.assign(it, {cut: false, act: "peel"})
        S.play("crack3", {p: [it.p[0], 1.2, it.p[2]], vol: 1.2})
        S.play("crack2", {p: [it.p[0], .8, it.p[2]], vol: .9, at: .5})
      }
    } else if (F.mode === "peel") {
      if (now < F.peelAt + 1.6) return
      const z = it.p[2] < 1 ? .6 : 1.4, q = it.p[2] + Math.sign(z - it.p[2]) * dt * .5
      it.act = "auto"
      it.put(it.p[0], Math.abs(z - q) < .02 ? z : q)
      if (Math.abs(z - q) > .02) return
      if (F.angry && !pl.duck && pl.v > .3) return MAMAR.hunt(w, pl.x, pl.z)
      Object.assign(F, {mode: "follow", owe: 0, open: 0})
    } else if (F.mode === "listen") {
      it.act = "listen"
      if (w.hid && it.far < 2.6) {
        F.hear = w.quiet ? Math.max(0, F.hear - dt * .5) : F.hear + dt
        if (F.hear > 3.2 || w.gasped > now - .1) return MAMAR.grab(w)
      } else if (los && it.far < 1.3) return MAMAR.grab(w)
      if (now < F.until) return
      it.path = null
      if (!F.then) return Object.assign(F, {mode: "follow", owe: 0, open: 0})
      const t = F.then
      F.then = null
      t()
    } else if (F.mode === "go") {
      it.act = "auto"
      if (los && it.far < 3.6 && (!pl.duck || it.far < 1.4)) return MAMAR.hunt(w, pl.x, pl.z)
      if (Math.hypot(F.goal[0] - it.p[0], F.goal[1] - it.p[2]) > .35 && MAMAR.toward(w, ...F.goal, dt, 1.15)) return
      const q = F.turn === undefined ? 0 : Math.atan2(Math.sin(F.turn - it.ry), Math.cos(F.turn - it.ry))
      if (Math.abs(q) > .08) return it.put(it.p[0], it.p[2], it.ry + Math.sign(q) * Math.min(Math.abs(q), dt * 1.6))
      Object.assign(F, {mode: "listen", until: now + F.wait, hear: 0})
    } else if (F.mode === "hunt") {
      if (los && it.far < (pl.duck && pl.v < .3 ? 1.6 : 6)) F.goal = [pl.x, pl.z]
      it.act = "run"
      if (it.far < .95 && los) return MAMAR.grab(w)
      if (Math.hypot(F.goal[0] - it.p[0], F.goal[1] - it.p[2]) > .6 && now < F.until && MAMAR.toward(w, ...F.goal, dt, 2.95)) return
      Object.assign(F, {mode: "listen", until: now + 5, hear: 0, open: 0})
    } else MAMAR.follow(w, dt, now, seen)
  },
  follow(w, dt, now, seen) {
    const {pl, flags: F, it, S} = w
    if (pl.v < .08 && !F.extra && now > F.step + .5) Object.assign(F, {extra: true, owe: Math.max(F.owe, .8), walkAt: now})
    if (seen && it.far < 9) {
      F.owe = it.sp = 0
      F.open = it.far < 2.4 ? 1 : 0
      if (F.neck < .8 || it.far > 1.9 || now < (F.shock || 0)) return
      Object.assign(F, {shock: now + 14, neck: 0})
      it.wake = 1
      S.sting(.8)
      w.shake = 1
      w.also(function* () {
        yield .35
        w.shake = 0
        yield .75
        if (F.mode !== "follow") return
        w.blink(.5)
        yield .3
        const x = [it.p[0] + 6.5, it.p[0] - 6.5].filter(q => q > 1.2 && q < 19.4).sort((a, b) => Math.abs(b - pl.x) - Math.abs(a - pl.x))[0]
        if (F.mode === "follow" && w.roomAt(pl.x, pl.z)?.id === "hall") MAMAR.spot(w, MAMAR.free(x), it.p[2] > 1)
      })
      return
    }
    F.open = 0
    if (F.owe > .01 && now > F.walkAt && it.far > 1.15) {
      it.act = "auto"
      F.owe -= MAMAR.toward(w, pl.x, pl.z, dt, 1.75) || F.owe
    } else it.sp = 0
    if (it.far > 1.7) return F.neck = Math.max(0, F.neck - dt)
    if (!F.neck) S.play("w_behind", {p: w.behind(.55, 1.6, .25), vol: 1})
    F.neck += dt * (pl.v > .3 && !pl.duck ? 1.5 : .6)
    if (F.neck > 6.5) MAMAR.grab(w)
  },
  free: x => [1.9, 8, 12.6, 16.6].reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a),
  grab(w) {
    const {pl, flags: F, it, S} = w
    if (F.grabbed) return
    F.grabbed = true
    F.mode = "script"
    w.mem.lost = 1
    w.also(function* () {
      w.drop()
      w.hold = true
      w.out()
      pl.duck = false
      const a = Math.atan2(it.p[0] - pl.x, -(it.p[2] - pl.z)), t = w.now
      Object.assign(it, {cut: true, act: "lunge", wake: 1})
      F.open = F.face = 1
      S.sting(1.2)
      S.play("shriek", {vol: .9, rate: .8}).stop(.6)
      S.play("grab", {vol: 1.2})
      w.shake = 1.6
      yield dt => {
        const k = .82 - Math.min(1, (w.now - t) / .5) * .2
        pl.yaw += Math.atan2(Math.sin(a - pl.yaw), Math.cos(a - pl.yaw)) * Math.min(1, dt * 16)
        pl.pitch += (.02 - pl.pitch) * Math.min(1, dt * 14)
        it.put(pl.x + Math.sin(a) * k, pl.z - Math.cos(a) * k, Math.atan2(-Math.sin(a), Math.cos(a)))
        return w.now > t + 1.05
      }
      w.dark = 1
      w.shake = F.face = 0
      it.cut = false
      S.play("boom", {vol: .7})
      MAMAR.off(w)
      yield 1.3
      const [x, z, yaw] = F.safe
      Object.assign(pl, {x, z, yaw, pitch: 0, vx: 0, vz: 0})
      F.back?.()
      F.grabbed = false
      S.play("gasp", {vol: .7})
      yield w.fade(0, 1.6)
      w.hold = false
    })
  },
  vow(w, dt) {
    const {pl, flags: F, it, bro, S} = w
    if (F.vow === 1 && Math.abs(Math.atan2(Math.sin(pl.yaw + Math.PI / 2), Math.cos(pl.yaw + Math.PI / 2))) > (pl.x < 1.5 ? 2.8 : 2.15)) F.vow = 2
    if (F.vow !== 1) return
    const x = Math.min(21.4, pl.x + 1.5)
    if (x < bro.p[0] - .02) bro.put(Math.max(x, bro.p[0] - dt * 2.2), 1.2, -Math.PI / 2)
    w.tubes.forEach((l, i) => {
      if (!l.on || !i || pl.x > MAMAR.tubes[i] - 1.4) return
      l.on = 0
      S.play("click", {p: l.p, vol: 1.4, rate: .7})
      S.play("crack1", {p: l.p, vol: .5})
    })
    if (F.trail) it.put(Math.min(21.4, pl.x + F.trail), pl.z + .05, -Math.PI / 2)
  },
  enter(w, k, first) {
    const {pl, flags: F, doors: D} = w
    if (k === 1) {
      F.lift = F.liftA = F.echo = 0
      w.lLift.on = 0
      D.nine.locked = D.seven.locked = false
      D.nine.set(1, true)
      w.key9.on = w.bag.on = w.photo.on = w.coat.on = false
      if (first) Object.assign(pl, {x: 4, z: -.9, yaw: Math.PI + .3})
    }
    if (k === 2) {
      D.store.locked = false
      w.keyS.on = w.scraper.on = false
      MAMAR.off(w)
      if (first) Object.assign(pl, {x: 9.8, z: 2.5, yaw: Math.PI / 2})
    }
  },
  story: [
    function* (w) {
      const {pl, flags: F, it, S, doors: D} = w, once = (...a) => MAMAR.once(w, ...a)
      w.dark = 1
      w.hold = true
      const run = S.play("motor", {vol: .35, loop: true, rate: .7})
      w.say(null, "عمارة النور، الدور الرابع. الهدم بكرة الصبح", "Al Noor building, fourth floor. Demolition is tomorrow morning")
      yield 1.5
      w.fade(0, 3)
      yield 2.6
      run.stop(.3)
      S.play("clunk", {vol: .9})
      w.shake = .5
      yield .25
      w.shake = 0
      w.title(["الممر", "The Corridor"], ["الفصل الأول، آخر ليلة", "Chapter one, the last night"])
      yield 1.2
      S.play("servo", {p: [0, 1, 1], vol: .8, rate: .6})
      F.lift = 1
      yield 1.8
      w.hold = false
      S.play("vibrate", {vol: .7}).stop(.8)
      yield 1.4
      w.hint("WASD والماوس عشان تمشي، وE للتفاعل، وC للانحناء، وF للكشاف", "WASD and mouse to walk, E to use, C to crouch, F for the torch")
      yield w.say("owner", "ياسر، وصلت؟ خذ أغراض أخوك وانزل. العمال بيجون ست الصبح", "Yaser, are you there? Take your brother's things and come down. The workers arrive at six")
      yield w.say("yaser", "طيب ومفتاح شقته وينه؟", "Where's the key to his flat?")
      yield w.say("owner", "في غرفة الكهرب، على المسمار. ولا تطوّل في الممر", "In the electrical room, on the nail. And don't linger in the corridor")
      w.goal("خذ مفتاح شقة نايف من غرفة الكهرب", "Get the key to Nayef's flat from the electrical room")
      yield once([3.44, 1.64, -1.85], ["خذ مفتاح شقة ٩", "Take the key to flat 9"], {fn() {
        w.key9.on = false
        S.play("keys", {vol: 1})
      }})
      D.nine.locked = false
      F.echo = 1
      w.goal("افتح شقة ٩ في آخر الممر", "Open flat 9 at the end of the corridor")
      yield () => pl.x > 8.5 && pl.z > 0
      S.play("w_see", {p: w.behind(5, 1.5), vol: .7})
      yield () => pl.x > 12.2
      S.play("creak2", {p: [13.5, 1, 0], vol: .9, rate: .7})
      yield () => w.roomAt(pl.x, pl.z)?.id === "nine"
      S.play("bow", {vol: .3})
      yield w.say("yaser", "أربعين يوم ما أحد يدري عنه، وريحة الصبغ للحين", "Forty days and no one has heard from him, and it still smells of paint")
      w.goal("اجمع أغراض نايف، الشنطة والصورة والجاكيت", "Collect Nayef's things, the bag, the photo and the jacket")
      const got = [once([24.35, .62, -1.45], ["خذ الشنطة", "Take the bag"], {fn() {
        w.bag.on = false
        S.play("cloth", {vol: .8})
      }}), once([25.05, .52, .45], ["خذ الصورة", "Take the photo"], {fn() {
        w.photo.on = false
        S.play("page", {vol: .6})
        w.say("yaser", "أنا وهو، قبل لا نتزاعل", "Me and him, before we fell out")
      }}), once([27.2, 1.5, 3.8], ["خذ الجاكيت", "Take the jacket"], {fn() {
        w.coat.on = false
        S.play("cloth", {vol: 1})
      }})]
      yield () => got.every(q => q())
      yield .6
      yield w.say("yaser", "جواله مو موجود. بدق عليه", "His phone isn't here. I'll call it")
      yield 1
      S.play("line", {vol: .25}).stop(1.4)
      yield 2.4
      const at = [16.1, 1.35, 1.95], buzz = S.play("vibrate", {p: at, vol: 2.6, loop: true})
      yield 2
      yield w.say("yaser", "يهز، وقريب. في الممر", "It's buzzing, and it's close. In the corridor")
      w.goal("الحق صوت الجوال في الممر", "Follow the sound of the phone in the corridor")
      yield once(at, ["حط أذنك على الجدار", "Put your ear to the wall"], {r: .5, fn: () => buzz.stop(.1)})
      w.hold = true
      pl.duck = false
      const t0 = w.now
      yield dt => {
        pl.yaw += Math.atan2(Math.sin(Math.PI - pl.yaw), Math.cos(Math.PI - pl.yaw)) * Math.min(1, dt * 4)
        pl.x += (at[0] - pl.x) * Math.min(1, dt * 3)
        pl.z += (1.6 - pl.z) * Math.min(1, dt * 3)
        pl.pitch *= 1 - Math.min(1, dt * 3)
        w.roll = (w.roll || 0) + (.22 - (w.roll || 0)) * Math.min(1, dt * 3)
        return w.now > t0 + 1.8
      }
      S.play("breathman", {p: [16.1, 1.4, 2.4], vol: .5, rate: .85}).stop(2)
      yield 2.2
      MAMAR.knock(w, at, [0, .42, .84, 1.9])
      yield 2.8
      w.say("yaser", "ثلاث وبعدها وحدة. نايف؟", "Three, and then one. Nayef?")
      yield dt => Math.abs(w.roll *= Math.max(0, 1 - dt * 3)) < .01
      w.roll = 0
      w.hold = false
      yield 1.6
      S.play("clunk", {vol: 1.2, rate: .6})
      S.play("boom", {vol: .5})
      w.power = F.echo = F.lift = w.lLift.on = 0
      w.lamps.forEach(l => l.dirty = true)
      yield 1
      yield w.say("yaser", "طفت الكهرب كلها", "The power's out")
      w.goal("رجّع الكهرب من غرفة الكهرب", "Turn the power back on in the electrical room")
      w.hint("F يشغل الكشاف", "F turns on the torch")
      MAMAR.spot(w, 8, false)
      F.mode = "script"
      const back = once([4.48, 1.56, -1.76], ["ارفع القاطع", "Push the breaker up"], {fn() {
        w.lever.m = M4.put(4.48, 1.6, -1.79)
        S.play("clunk", {vol: 1})
      }})
      w.also(function* () {
        yield () => it.far < 1.9 || pl.x < 6.8
        yield .5
        if (!back()) w.say("yaser", "الجدار هنا كان فاضي", "This wall was empty before")
        yield () => pl.x < 6.7
        F.open = 1
        S.play("crack1", {p: [8, 1.6, .2], vol: .9})
      })
      yield back
      yield .5
      MAMAR.off(w)
      w.power = 1
      yield 1.6
      S.play("vibrate", {vol: .7}).stop(.8)
      yield 1
      yield w.say("owner", "طفت الكهرب عندك؟ اسمعني زين. وقفت الأصنصير وقفلت الدرج", "Did your power go out? Listen carefully. I've stopped the lift and locked the stairs")
      yield w.say("yaser", "قفلته ليه؟ أنا فوق!", "Locked them why? I'm up here!")
      yield w.say("owner", "عشان ما ينزل معك", "So it doesn't come down with you")
      S.play("beeps", {vol: .3}).stop(.5)
      yield 1.2
      w.award(0)
    },
    function* (w) {
      const {pl, flags: F, it, S, doors: D} = w, once = (...a) => MAMAR.once(w, ...a), room = () => w.roomAt(pl.x, pl.z)?.id
      w.dark = 0
      w.title(["خطوة زيادة", "One step more"], ["الفصل الثاني", "Chapter two"])
      w.tubes[1].flick = .5
      F.safe = [4, -.9, Math.PI + .3]
      F.back = () => MAMAR.spot(w, 8, false)
      F.back()
      yield 2
      yield w.say("yaser", "أم خالد في سبعة عندها نسخة من كل مفتاح", "Um Khaled in seven keeps a copy of every key")
      w.goal("وصل شقة ٧ ودور مفاتيح أم خالد", "Reach flat 7 and find Um Khaled's keys")
      yield () => pl.z > .1
      w.hint("انحنِ بزر C عشان ما يسمع خطوتك، وإذا مشى وراك التفت عليه", "Crouch with C so it can't hear your steps. If it follows you, turn and look at it")
      yield () => room() === "seven" && pl.z < -.5 && !w.hold
      D.seven.open(false, .5)
      F.safe = [14, -1.4, 0]
      F.back = null
      MAMAR.off(w)
      yield .8
      yield w.say("yaser", "كل هذي خطوط؟ وش كانت تعد؟", "All these marks? What was she counting?")
      w.goal("دور المفتاح في شقة أم خالد", "Look for the key in Um Khaled's flat")
      yield once([12.2, .62, -4.5], ["خذ مفتاح المستودع", "Take the storeroom key"], {fn() {
        w.keyS.on = false
        S.play("keys", {vol: 1})
      }})
      yield .8
      yield w.say("yaser", "هذا مفتاح المستودع، بس مفتاح الدرج ناقص", "This is the storeroom key, but the stairs key is missing")
      D.seven.open(false, .5)
      const nook = w.nook([15.4, 1.1, -2.6], [15.2, -2.6, -Math.PI / 2], ["انخش في الدولاب", "Hide in the wardrobe"])
      const stop = (x, z, wait, turn) => {
        let k = false
        Object.assign(F, {goal: [x, z], wait, turn, mode: "go", then() {
          F.mode = "script"
          it.act = "stand"
          k = true
        }})
        it.path = null
        return () => k || F.grabbed
      }
      const visit = function* () {
        MAMAR.knock(w, [13.5, 1.2, 0], [0, .5, 1], 1.8)
        yield 1.8
        w.from = {wall: [13.5, 1.5, .4]}
        yield w.say("wall", "نايف، إنت هنا؟", "Nayef? Are you here?")
        yield .4
        w.say("yaser", "هذا صوتي أنا", "That's my own voice")
        w.goal("انخش في الدولاب قبل لا يدخل", "Hide in the wardrobe before it gets in")
        F.dread = .6
        S.play("locked", {p: D.seven.mid, vol: 1.2, at: 1})
        S.play("locked", {p: D.seven.mid, vol: 1.2, at: 3.5})
        const t = w.now + 10
        yield () => w.hid || w.now > t
        if (w.hid) w.hint("اكتم نفسك بزر Space إذا وقف قدامك يتسمّع", "Hold your breath with Space when it stops in front of you to listen")
        yield .7
        Object.assign(it, {on: true, wake: 0, act: "auto", cut: false})
        it.put(13.5, .9, Math.PI)
        S.play("creak", {p: D.seven.mid, vol: .8}).stop(1)
        D.seven.open(true, .4)
        yield 1.6
        yield stop(13.4, -1.6, 1.8)
        if (F.grabbed) return false
        yield stop(12.6, -2.2, 1.8)
        if (F.grabbed) return false
        S.play("sniff", {p: [it.p[0], 1.6, it.p[2]], vol: 1.3, rate: .7})
        F.open = 1
        yield stop(14.45, -2.55, 5, Math.PI / 2)
        if (F.grabbed) return false
        F.open = 0
        yield stop(13.5, -.6, .6, 0)
        if (F.grabbed) return false
        yield stop(13.5, 1.2, .3)
        return !F.grabbed
      }
      while (!(yield* visit())) {
        yield () => !w.hold
        yield 1
      }
      F.dread = 0
      MAMAR.off(w)
      D.seven.open(false, .5)
      yield 1.2
      w.goal("اطلع من الدولاب", "Step out of the wardrobe")
      yield () => !w.hid
      nook.on = false
      w.goal("التلفون يدق، رد عليه", "The phone is ringing, answer it")
      yield 1
      yield w.ring([15.6, .78, -4.5])
      w.from = null
      yield w.say("nayef", "ياسر، لا ترد على صوتك", "Yaser, don't answer your own voice")
      yield w.say("yaser", "نايف! وينك؟", "Nayef! Where are you?")
      yield w.say("nayef", "جوا الجدار. ورا لوح الخشب اللي في المستودع. عجّل", "Inside the wall. Behind the wooden board in the storeroom. Hurry")
      yield w.say("yaser", "جايك، لا تتحرك", "I'm coming. Don't move")
      D.store.locked = false
      w.goal("ارجع للمستودع بدون ما يسمعك", "Get back to the storeroom without being heard")
      F.back = () => {
        D.seven.set(0, true)
        MAMAR.spot(w, 9, false)
        it.put(8.6, .16, 0)
      }
      F.back()
      Object.assign(F, {reach: 3.2, angry: 1})
      yield () => room() === "store" && pl.z > 2.6 && !w.hold
      D.store.open(false, F.mode === "hunt" ? 1.4 : .5)
      if (F.mode === "hunt") S.play("pound", {p: D.store.mid, vol: 1.6, at: .4})
      F.safe = [6.6, 4.1, 2.4]
      F.back = null
      MAMAR.off(w)
      w.goal("دور شي يفك لوح الخشب", "Find something to pry the board off")
      yield once([7.2, .85, 5.45], ["خذ المكشطة", "Take the scraper"], {fn() {
        w.scraper.on = false
        S.play("metal", {vol: .7})
      }})
      w.goal("فك لوح الخشب. صوته عالي، وإذا جاك انخش", "Pry off the board. It's loud, so hide if it comes")
      const nook2 = w.nook([5.7, 1.1, 3.1], [5.88, 3.1, Math.PI / 2], ["انخش في الدولاب", "Hide in the cupboard"])
      let pulls = 0
      const pry = w.item([8.86, 1.1, 2.5], ["فك اللوح", "Pry the board"], () => {
        pulls++
        pry.on = false
        S.play(pulls < 3 ? "creak2" : "slam", {p: [8.9, 1, 2.5], vol: 1.5, rate: .8})
        S.play("crack" + pulls, {p: [8.9, 1.4, 2.5], vol: 1.6})
        w.shake = .6
        w.ply.m = M4.put(8.9 - pulls * .05, 0, 2.5, pulls * .06)
        w.also(function* () {
          yield .3
          w.shake = 0
        })
      }, {r: .35})
      for (const n of [1, 2]) {
        yield () => pulls === n
        yield .9
        for (let ok = false; !ok;) {
          S.play("bare1", {p: [6.5, .1, .8], vol: 1.6, rate: .75})
          S.play("bare2", {p: [6.5, .1, 1.4], vol: 1.6, rate: .75, at: .7})
          w.goal("جاي. انخش في الدولاب", "It's coming. Hide in the cupboard")
          F.dread = .6
          const t = w.now + 7
          yield () => w.hid || w.now > t
          Object.assign(it, {on: true, wake: 0, act: "auto", cut: false})
          it.put(6.5, 1.3, 0)
          F.open = n - 1
          D.store.open(true, n > 1 ? 1.3 : .5)
          yield .9
          yield n > 1 ? stop(6.75, 3.1, 5.5, -Math.PI / 2) : stop(7.9, 2.7, 4, Math.PI / 2)
          ok = !F.grabbed
          if (ok) {
            F.open = 0
            yield stop(6.5, 1.1, .3)
            ok = !F.grabbed
          }
          F.dread = 0
          if (!ok) yield () => !w.hold
          MAMAR.off(w)
          D.store.open(false, .5)
        }
        pry.on = true
        yield 1
        w.goal("كمل فك اللوح", "Keep prying the board")
      }
      yield () => pulls === 3
      w.ply.m = M4.put(8.86, 0, 3.75, 0, 0, .12)
      w.plyWall.off = true
      w.grid = null
      nook2.on = false
      S.play("air", {p: [9.4, 1, 2.5], vol: 1})
      yield .8
      yield w.say("yaser", "فيه ممر ثاني ورا الجدار", "There's another corridor behind the wall")
      w.goal("ادخل جوا الجدار", "Go inside the wall")
      yield () => pl.x > 9.7 && room() === "gap"
    },
    function* (w) {
      const {pl, flags: F, it, bro, S, doors: D} = w
      w.dark = 0
      w.slow = .82
      F.dread = .25
      F.safe = [10, 2.5, Math.PI / 2]
      F.back = null
      S.play("slam", {p: [9, 1, 2.5], vol: 1})
      w.plyWall.off = false
      w.ply.m = M4.put(8.94, 0, 2.5)
      w.title(["جوا الجدار", "Inside the wall"], ["الفصل الثالث", "Chapter three"])
      w.hint("F يشغل الكشاف", "F turns on the torch")
      const X = [12.8, 15.9, 19], right = Math.floor(Math.random() * 3), bad = [0, 1, 2].filter(i => i !== right)
      F.right = X[right]
      w.others.forEach((c, i) => {
        Object.assign(c, {on: true, wake: 0, up: 0})
        c.put(X[i], 2.13, 0)
      })
      yield 2.4
      yield w.say("yaser", "نايف، أنا ياسر", "Nayef? It's Yaser")
      yield 1
      MAMAR.knock(w, [X[right], 1.2, 2.2], [0, .42, .84, 1.9], 1.1)
      yield 2.6
      yield w.say("yaser", "خمس سكان، وأخوي واحد منهم", "Five tenants, and my brother is one of them")
      w.goal("دق على الجدار عند كل شكل. نايف يرد ثلاث وبعدها وحدة", "Knock by each shape. Nayef answers three, then one")
      let freed = false, busy = false
      const spots = X.map((x, i) => {
        let heard = false
        const ans = i === right ? [0, .42, .84, 1.9] : i === bad[0] ? [0, .42, 1.5, 1.92] : [0, .42, .84]
        const s = w.item([x, 1.2, 2.42], () => heard ? ["اكشط الصبغ", "Scrape the paint"] : ["دق ثلاث", "Knock three times"], () => {
          busy = true
          w.also(function* () {
            if (!heard) {
              for (const k of [0, .35, .7]) S.play("hit", {vol: 1.1, rate: .85, at: k})
              yield 2
              MAMAR.knock(w, [x, 1.2, 2.2], ans, 1.5)
              yield ans.at(-1) + .7
              heard = true
              busy = false
              return
            }
            S.play("nails", {p: [x, 1.4, 2.3], vol: 1.2})
            yield 1.4
            if (i === right) {
              freed = true
              return
            }
            const c = w.others[i]
            c.up = 1
            S.play("crack2", {p: [x, 1.6, 2.3], vol: 1.6})
            yield .9
            F.mode = "script"
            it.on = true
            it.put(c.p[0], c.p[2], 0)
            c.on = s.on = busy = false
            MAMAR.grab(w)
          })
        }, {r: .42, if: () => !busy})
        return s
      })
      yield () => freed
      spots.forEach(s => s.on = false)
      w.hold = true
      for (const k of [1, 2, 3]) {
        S.play("crack" + k, {p: [X[right], 1.3, 2.2], vol: 1.5})
        w.shake = .7
        yield .28
        w.shake = 0
        yield .35
      }
      S.play("coughman", {p: [X[right], .8, 2.4], vol: 1.3})
      yield w.fade(1, .6)
      w.others.forEach(c => c.on = false)
      Object.assign(bro, {on: true, act: "sit", cut: true})
      bro.put(X[right] + .62, 2.45, -Math.PI / 2)
      Object.assign(pl, {x: X[right] - .75, z: 2.52, yaw: Math.PI / 2, pitch: -.3, duck: true, torch: false})
      Object.assign(w.lGap, {on: 1, p: [X[right] - .25, 1.5, 2.55], dirty: true})
      S.play("breathman", {p: [X[right] + .5, .8, 2.4], vol: .9}).stop(3)
      yield 1.2
      yield w.fade(0, 1.4)
      yield w.say("nayef", "ياسر، جيت", "Yaser. You came")
      yield w.say("yaser", "دقيت لي ثلاث وبعدها وحدة. كيف ما أجي؟", "You knocked three and then one. How could I not come?")
      yield w.say("nayef", "مفتاح الدرج معي. بس اسمعني، إذا مشينا في الممر بيمشي ورانا", "I have the stairs key. But listen, when we walk the corridor it will walk behind us")
      yield w.say("nayef", "لا تلتفت أبد. اللي تلتفت له ياخذه", "Never turn around. It takes whoever you look back at")
      yield w.say("yaser", "وإنت؟", "And you?")
      yield w.say("nayef", "أنا وراك خطوة بخطوة", "I'll be behind you, step by step")
      yield w.fade(1, 1)
      w.robe.m = M4.put(22.5, 0, 3.4, Math.PI / 2 + .5)
      Object.assign(w.robeWall, {x0: 22.2, x1: 22.75, z0: 3, z1: 3.9})
      w.grid = null
      w.lGap.on = 0
      w.slow = 1
      S.play("scrape", {vol: 1})
      Object.assign(pl, {x: 23.4, z: 1.5, yaw: -Math.PI / 2, pitch: 0, duck: false, vx: 0, vz: 0, torch: true})
      Object.assign(bro, {act: "auto", cut: false})
      bro.put(24.9, 1.2, -Math.PI / 2)
      D.nine.set(1, true)
      for (const k of ["store", "seven", "meter"]) D[k].set(0, true)
      D.nine.item.on = D.stair.item.on = false
      MAMAR.off(w)
      F.dread = .35
      yield 1
      w.hold = false
      w.fade(0, 1.5)
      w.goal("امش لباب الدرج في أول الممر، ولا تلتفت", "Walk to the stairs at the far end, and don't turn around")
      yield () => pl.x < 21.4
      F.vow = 1
      bro.put(pl.x + 1.4, 1.2, -Math.PI / 2)
      const p = () => [pl.x + 1.5, 1.5, 1.1], reach = x => () => F.vow === 2 || pl.x < x, beat = function* (x, fn) {
        yield reach(x)
        if (F.vow === 1) fn()
      }
      yield* beat(18.5, () => {
        w.from = {nayef: p()}
        w.say("nayef", "كمل. أنا وراك", "Keep going. I'm behind you")
      })
      yield* beat(14.8, () => {
        S.play("crack3", {p: [19, 1.4, .2], vol: 1.6})
        Object.assign(it, {on: true, act: "auto", wake: 1, cut: false})
        Object.assign(F, {mode: "script", open: 1, trail: 4.5, dread: .6})
      })
      yield* beat(12.4, () => {
        w.from = {wall: [pl.x + 3, 1.6, 1]}
        w.say("wall", "ياسر، لحظة", "Yaser, wait")
      })
      yield* beat(10, () => {
        Object.assign(F, {trail: 2.6, dread: .8})
        w.from = {fake: p()}
        w.say("fake", "ياسر، طحت. التفت لي", "Yaser, I fell. Turn around")
      })
      yield* beat(7.6, () => {
        w.from = {nayef: p()}
        w.say("nayef", "هذا مو أنا. لا توقف", "That's not me. Don't stop")
      })
      yield* beat(4.6, () => {
        Object.assign(F, {trail: .62, dread: 1})
        it.act = "reach"
        S.play("breathg", {p: [pl.x + .3, 1.6, .7], vol: 1.4, rate: .6})
      })
      let turn = 0, opened = false
      const lock = w.item([1.5, 1.05, 1.95], ["افتح قفل الدرج", "Unlock the stairs"], () => {
        lock.on = false
        turn = w.now
        S.play("keys", {vol: 1})
      }, {r: .4})
      yield () => F.vow === 2 || turn
      if (F.vow === 1) {
        w.from = {fake: [pl.x + .4, 1.6, pl.z - .2]}
        w.say("fake", "التفت، التفت وبس", "Just turn around")
        S.play("locked", {p: [1.5, 1, 2], vol: .8, at: .9})
        S.play("keys", {vol: .8, at: 2})
        S.play("locked", {p: [1.5, 1, 2], vol: .8, at: 3})
        yield () => F.vow === 2 || w.now > turn + 4.6
        opened = F.vow === 1
      }
      F.vow = F.trail = 0
      w.cut()
      w.hold = true
      if (!opened) {
        lock.on = false
        const y = pl.yaw
        Object.assign(it, {on: true, cut: true, act: "lunge", wake: 1})
        it.put(pl.x + Math.sin(y) * .7, pl.z - Math.cos(y) * .7, Math.atan2(-Math.sin(y), Math.cos(y)))
        F.mode = "script"
        F.open = F.face = 1
        S.sting(1.3)
        S.play("roar", {vol: .7, rate: 1.2}).stop(.8)
        w.shake = 1.4
        yield 1
        w.dark = 1
        w.shake = F.face = F.dread = 0
        MAMAR.off(w)
        bro.on = false
        S.play("boom", {vol: .8})
        yield 1.4
        w.from = null
        yield w.say("nayef", "قلت لك لا تلتفت", "I told you not to turn around")
        w.tubes.forEach(l => l.on = 1)
        Object.assign(pl, {x: 3.6, z: 1.1, yaw: Math.PI / 2 - .12, pitch: 0, torch: false})
        Object.assign(w.others[0], {on: true, wake: 0, up: 0})
        w.others[0].put(5.5, .16, 0)
        yield w.fade(0, 2.5)
        yield 1.4
        yield w.say("yaser", "نايف؟", "Nayef?")
        MAMAR.knock(w, [5.5, 1.2, .1], [0, .42, .84, 1.9], 1)
        yield 3.4
        w.award(4)
        yield w.fade(1, 3)
        return w.end({title: w.L("التفتّ", "You looked back"), text: w.L("الجدار أخذ نايف، وللحين يدق لك ثلاث وبعدها وحدة. جرب مرة ثانية ولا تلتفت", "The wall took Nayef, and he still knocks three and then one. Try again and don't look back"), win: false})
      }
      D.stair.locked = false
      S.play("unlock", {p: [1.5, 1, 2], vol: 1.2})
      yield .6
      D.stair.open(true, 1.4)
      w.dawn.on = 1
      S.play("roar", {p: [pl.x + 2, 1.5, 1], vol: .5, rate: .8}).stop(1)
      const t = w.now
      yield dt => {
        const a = 1.5 - pl.x, b = (pl.z < 1.7 && Math.abs(a) > .12 ? Math.min(pl.z, 1.5) : 3.9) - pl.z, l = Math.hypot(a, b), s = Math.min(l, dt * 1.9)
        if (l > .01) {
          pl.x += a / l * s
          pl.z += b / l * s
          pl.bob += s * 4.4
        }
        pl.yaw += Math.atan2(Math.sin(Math.PI - pl.yaw), Math.cos(Math.PI - pl.yaw)) * Math.min(1, dt * 4)
        pl.pitch *= Math.max(0, 1 - dt * 3)
        return pl.z > 3.85 || w.now > t + 6
      }
      MAMAR.off(w)
      D.stair.slam()
      F.dread = 0
      Object.assign(bro, {act: "stand", on: true})
      bro.put(1.45, 2.6, 0)
      Object.assign(w.dawn, {p: [3.45, 2.5, 9.5], d: [-.28, -.1, -.95], c: [62, 40, 24], dirty: true})
      w.hold = false
      pl.torch = false
      yield 1.6
      w.from = {nayef: [1.45, 1.5, 2.6]}
      yield w.say("yaser", "ألتفت الحين؟", "Can I turn around now?")
      yield w.say("nayef", "الحين التفت", "Now you can")
      w.goal("التفت", "Turn around")
      yield () => Math.cos(pl.yaw) > .6
      w.goal(null)
      yield .8
      yield w.say("yaser", "سامحتك من زمان يا نايف", "I forgave you a long time ago, Nayef")
      yield w.say("nayef", "خلنا نرجع البيت", "Let's go home")
      w.award(3)
      if (!w.mem.lost) w.award(2)
      yield 1
      yield w.fade(1, 3.5)
      yield .8
      S.play("bare1", {p: w.behind(1.5, .1), vol: 1.4, rate: .78})
      yield 1.4
      w.end({title: w.L("طلعتوا سوا", "Out together"), text: w.L("انهدمت العمارة الساعة ست. بس في بيتكم، كل ما وقفت تسمع خطوة زيادة", "The building came down at six. But at home, whenever you stop, you hear one more step"), win: true})
    }
  ]
}
GAMES.mamar = api => walker(api, MAMAR)
MENU.mamar = pickUp("mamar", () => MAMAR.story, ["آخر ليلة في عمارة بتنهدم الصبح، وفي ممرها شي لابس لون الجدار ويمشي على خطوتك", "The last night in a building due for demolition, and in its corridor something the colour of the wall walks on your footsteps"])
