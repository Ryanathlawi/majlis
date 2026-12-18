const STEEL = {mat: "steel"}, DARKER = {mat: "plastic", tint: [.06, .06, .065]}, IVORY = {mat: "plastic", tint: [.62, .6, .5]}
const PROP = {
  ring(m, r, t, o, seg = 20) {
    for (let i = 0; i < seg; i++) {
      const p = j => [0, Math.sin(j / seg * TAU) * r, Math.cos(j / seg * TAU) * r]
      m.rod(p(i), p(i + 1.04), t, o, 6)
    }
  },
  bed(m, x, z, ry, sheet = [.66, .7, .7], flat) {
    m.at(x, 0, z, ry, () => {
      const f = {mat: "paint", tint: [.62, .64, .6]}
      for (const a of [-.42, .42]) for (const b of [-.92, .92]) {
        m.rod([a, .08, b], [a, .5, b], .018, STEEL)
        m.at(a, .05, b, 0, () => m.lathe([[0, -.015], [.045, -.015], [.045, .015], [0, .015]], DARKER, 12), 0, Math.PI / 2)
      }
      m.box(0, .44, 0, .9, .07, 1.96, f)
      m.box(0, .34, 0, .06, .1, 1.7, STEEL)
      if (!flat) {
        m.box(0, .51, 0, .86, .13, 1.9, {mat: "cloth", tint: sheet, bev: .045})
        m.box(0, .63, -.7, .6, .11, .36, {mat: "cloth", tint: [.75, .75, .7], bev: .05})
        m.box(0, .605, .35, .9, .05, 1.2, {mat: "cloth", tint: [.34, .44, .5], bev: .022})
      } else m.box(0, .51, 0, .86, .1, 1.9, {mat: "cloth", tint: [.30, .36, .36], bev: .03})
      for (const [b, h] of [[-.99, 1.02], [.99, .86]]) {
        m.box(0, h - .42, b, .88, .34, .025, {mat: "plastic", tint: [.55, .5, .38], bev: .01})
        for (const a of [-.45, .45]) m.rod([a, .4, b], [a, h, b], .016, STEEL)
        m.rod([-.45, h, b], [.45, h, b], .016, STEEL)
      }
      for (const a of [-.46, .46]) {
        for (const y of [.72, .84]) m.rod([a, y, -.6], [a, y, .35], .01, STEEL)
        for (const b of [-.6, -.13, .35]) m.rod([a, .5, b], [a, .84, b], .01, STEEL)
      }
    })
  },
  chair(m, x, z, ry, tint = [.2, .28, .3]) {
    m.at(x, 0, z, ry, () => {
      for (const a of [-.19, .19]) {
        m.rod([a, 0, .2], [a, .44, .18], .012, STEEL)
        m.pipe([[a, 0, -.22], [a, .44, -.18], [a, .88, -.24]], .012, STEEL)
      }
      m.box(0, .44, 0, .42, .035, .42, {mat: "plastic", tint, bev: .014})
      m.at(0, .6, -.215, 0, () => m.box(0, 0, 0, .4, .28, .028, {mat: "plastic", tint, bev: .012}), -.13)
    })
  },
  wheel(m) {
    const rub = {mat: "plastic", tint: [.05, .05, .05]}, cl = {mat: "cloth", tint: [.05, .06, .09]}
    for (const s of [-1, 1]) {
      m.at(s * .3, .3, -.02, 0, () => {
        PROP.ring(m, .29, .014, rub, 22)
        PROP.ring(m, .25, .006, STEEL, 22)
        for (let i = 0; i < 10; i++) m.rod([0, 0, 0], [0, Math.sin(i / 10 * TAU) * .28, Math.cos(i / 10 * TAU) * .28], .002, STEEL, 4)
        m.rod([-.02, 0, 0], [.03, 0, 0], .025, STEEL)
      })
      m.at(s * .23, .08, .42, 0, () => PROP.ring(m, .07, .012, rub, 12))
      m.pipe([[s * .25, .1, .42], [s * .25, .47, .38], [s * .25, .47, -.22], [s * .25, .92, -.3], [s * .25, .93, -.42]], .012, STEEL)
      m.pipe([[s * .27, .47, .2], [s * .27, .69, .18], [s * .27, .69, -.24]], .011, STEEL)
      m.box(s * .27, .69, -.02, .05, .03, .34, {...rub, bev: .01})
      m.rod([s * .25, .47, .38], [s * .16, .13, .55], .01, STEEL)
      m.box(s * .12, .1, .58, .15, .015, .16, {...STEEL, bev: .004})
    }
    m.box(0, .45, .08, .47, .04, .46, {...cl, bev: .016})
    m.at(0, .5, -.25, 0, () => m.box(0, 0, 0, .46, .42, .03, {...cl, bev: .012}), -.16)
  },
  drip(m, x, z) {
    m.at(x, 0, z, .4, () => {
      for (let i = 0; i < 5; i++) m.rod([0, .1, 0], [Math.cos(i / 5 * TAU) * .25, .04, Math.sin(i / 5 * TAU) * .25], .01, STEEL)
      m.rod([0, .08, 0], [0, 1.85, 0], .01, STEEL)
      m.rod([-.12, 1.85, 0], [.12, 1.85, 0], .006, STEEL)
      m.box(.11, 1.55, 0, .1, .22, .03, {mat: "plastic", tint: [.55, .62, .6], bev: .012})
      m.pipe([[.11, 1.55, 0], [.13, 1.2, .03], [.06, .9, .08], [.16, .6, .1]], .003, {mat: "plastic", tint: [.6, .6, .55]})
    })
  },
  drape(m, pts, y0, y1, tint, waves = 26) {
    let run = 0
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), n = Math.ceil(l * waves), nx = -d[1] / l, nz = d[0] / l, P = (t, y) => {
        const q = Math.sin((run + t * l) * 34) * .035 * (1 - .35 * (y - y0) / (y1 - y0))
        return [a[0] + d[0] * t + nx * q, y, a[1] + d[1] * t + nz * q]
      }
      for (let k = 0; k < n; k++) {
        const s = k / n, e = (k + 1) / n, o = {mat: "cloth", tint, sway: .8}, N = t => {
          const g = Math.cos((run + t * l) * 34) * 1.1
          return V3.norm([nx - d[0] / l * g, 0, nz - d[1] / l * g])
        }, v = [[P(s, y0), N(s)], [P(e, y0), N(e)], [P(e, y1), N(e)], [P(s, y1), N(s)]]
        for (const j of [0, 1, 2, 0, 2, 3]) m.v(v[j][0], v[j][1], [(run + (j === 0 || j === 3 ? s : e) * l) / 1.25, v[j][0][1] / 1.25], o)
      }
      m.rod([a[0], y1 + .02, a[1]], [b[0], y1 + .02, b[1]], .011, STEEL)
      run += l
    }
  },
  cabinet(m, x, z, ry, w = .9, hh = 1.9, d = .45, tint = [.46, .5, .48], o = {}) {
    m.at(x, 0, z, ry, () => {
      m.box(0, .06, 0, w, hh - .06, d, {mat: "paint", tint, bev: .01})
      m.box(0, 0, -.02, w - .06, .06, d - .06, DARKER)
      const n = o.rows || 1, k = o.cols || 2
      for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
        const a = (w - .03) / k, b = (hh - .1) / n, u = -w / 2 + .015 + a * (j + .5), v = .08 + b * i
        m.box(u, v + .01, d / 2 + .006, a - .016, b - .02, .016, {mat: "paint", tint: tint.map(q => q * .94), bev: .006})
        n > 1 ? m.box(u, v + b * .62, d / 2 + .024, .12, .018, .022, STEEL) : m.box(u + (j ? -1 : 1) * (a / 2 - .05), v + b * .48, d / 2 + .024, .016, .14, .022, STEEL)
      }
    })
  },
  desk(m, x, z, ry, w = 1.5, d = .7) {
    m.at(x, 0, z, ry, () => {
      m.box(0, .73, 0, w, .035, d, {mat: "wood", tint: [.75, .7, .65], bev: .008})
      m.box(-w / 2 + .23, .02, 0, .42, .7, d - .08, {mat: "wood", tint: [.6, .55, .5]})
      for (let i = 0; i < 3; i++) {
        m.box(-w / 2 + .23, .05 + i * .225, d / 2 - .035, .38, .205, .02, {mat: "wood", tint: [.8, .72, .66], bev: .006})
        m.box(-w / 2 + .23, .14 + i * .225, d / 2 - .015, .1, .016, .02, STEEL)
      }
      m.box(w / 2 - .03, .02, 0, .04, .71, d - .08, {mat: "wood", tint: [.6, .55, .5]})
      m.box(0, .3, -d / 2 + .05, w - .1, .43, .02, {mat: "wood", tint: [.6, .55, .5]})
    })
  },
  phone(m, x, y, z, ry) {
    m.at(x, y, z, ry, () => {
      m.box(0, 0, 0, .2, .055, .22, {...IVORY, bev: .016})
      m.box(0, .052, .03, .1, .006, .11, {...DARKER, bev: .002})
      for (let i = 0; i < 12; i++) m.box(-.03 + i % 3 * .03, .057, -.005 + Math.floor(i / 3) * .026, .019, .006, .016, {...IVORY, bev: .002})
      for (const s of [-1, 1]) m.box(s * .085, .068, -.06, .055, .035, .06, {...IVORY, bev: .014})
      m.box(0, .09, -.06, .16, .022, .038, {...IVORY, bev: .01})
      const c = []
      for (let i = 0; i < 26; i++) c.push([-.11 - Math.cos(i * .9) * .012, .03 + Math.sin(i * .9) * .012, -.06 + i * .006])
      m.pipe(c, .003, IVORY)
    })
  },
  crt(m, x, y, z, ry, glow, lamp) {
    m.at(x, y, z, ry, () => {
      m.box(0, 0, 0, .28, .03, .26, IVORY)
      m.box(0, .03, 0, .42, .36, .1, {...IVORY, bev: .02})
      m.box(0, .05, -.15, .34, .3, .24, {...IVORY, bev: .05})
      m.box(0, .075, .046, .34, .265, .012, {mat: "plastic", tint: glow ? [.25, .8, .55] : [.02, .03, .03], glow: glow || 0, lamp, bev: .004})
    })
  },
  papers(m, x, y, z, n, spread, seed) {
    const r = seeded(seed)
    for (let i = 0; i < n; i++) m.at(x + (r() - .5) * spread, y + i * .0012 + .002, z + (r() - .5) * spread, r() * 6, () => m.quad([-.105, 0, .148], [.105, 0, .148], [.105, 0, -.148], [-.105, 0, -.148], {mat: "paper", fit: [0, 0, 1, 1]}, [0, 1, 0]))
  },
  sign(m, sheet, x, y, z, ry, w, hh, fit, o = {}) {
    m.at(x, y, z, ry, () => {
      if (!o.bare) m.box(0, -.01, -.012, w + .02, hh + .02, .02, {mat: "paint", tint: [.3, .3, .28], bev: .004})
      m.quad([-w / 2, 0, .002], [w / 2, 0, .002], [w / 2, hh, .002], [-w / 2, hh, .002], {sheet, fit, ...o}, [0, 0, 1])
    })
  },
  sink(m, x, z, ry) {
    const c = {mat: "plastic", tint: [.72, .72, .68]}
    m.at(x, 0, z, ry, () => {
      m.box(0, .72, 0, .52, .16, .42, {...c, bev: .05})
      m.at(0, .885, .02, 0, () => m.lathe([[.17, 0], [.14, -.05], [.03, -.07], [0, -.07]], {...c, tint: [.4, .38, .3]}))
      m.pipe([[0, .86, -.16], [0, 1.06, -.16], [0, 1.08, -.04], [0, 1.03, -.02]], .012, STEEL)
      m.rod([0, 0, -.1], [0, .72, -.1], .03, STEEL)
    })
  }
}
const label = (c, t, x, y, w, hh, bg, ink, px) => {
  c.fillStyle = bg
  c.fillRect(x, y, w, hh)
  c.fillStyle = ink
  c.textAlign = "center"
  c.textBaseline = "middle"
  c.font = `700 ${px}px Plex,sans-serif`
  t.split("\n").forEach((q, i, a) => c.fillText(q, x + w / 2, y + hh / 2 + (i - (a.length - 1) / 2) * px * 1.35))
}
const worn = (c, n, seed) => {
  const r = seeded(seed)
  for (let i = 0; i < n; i++) {
    c.fillStyle = `rgba(${r() > .5 ? "70,45,20" : "20,16,12"},${r() * .13})`
    c.beginPath()
    c.ellipse(r() * 512, r() * 512, 2 + r() * 34, 2 + r() * 22, r() * 3, 0, TAU)
    c.fill()
  }
}

const SHIFT = {
  id: "shift",
  pages: 8,
  creep: [
    w => w.steps("bare", 5, 3.2),
    w => w.S.play("w_saad", {p: w.behind(.7, 1.6, .5), vol: 1.5}),
    w => w.S.play("w_thirst", {p: [5.5, 1.4, 3], vol: 2.4}),
    w => w.S.play("humm", {p: w.behind(9, 1.2), vol: 1.7}),
    w => {
      const d = w.allDoors.filter(d => !d.locked && !d.to && Math.hypot(d.mid[0] - w.pl.x, d.mid[2] - w.pl.z) > 3).sort((a, b) => Math.hypot(a.mid[0] - w.pl.x, a.mid[2] - w.pl.z) - Math.hypot(b.mid[0] - w.pl.x, b.mid[2] - w.pl.z))[0]
      d ? d.open(true) : w.S.play("creak2", {p: w.behind(4), vol: 1})
    },
    w => {
      w.blink(1.1)
      w.S.play("bow", {vol: .5})
    },
    w => w.S.play("knock", {p: w.behind(4, 1.2, 1.5), vol: 1.6}),
    w => w.S.play("w_count", {p: w.behind(5, 1.4), vol: 1.6}),
    w => w.S.play("nails", {p: w.behind(2.5, 1, 1.2), vol: 1.1})
  ],
  humans: ["mother"],
  cast: {saad: ["سعد", "Saad"], boss: ["المشرف", "Supervisor"], mother: ["أم فهد", "Um Fahd"], fahd: ["فهد", "Fahd"]},
  build(w) {
    const m = w.mesh, {pl} = w, low = [.25, .40, .36], ward = {tint: [.78, .76, .66], dado: 1.15, low, skirt: [.12, .16, .15]}, fl = {mat: "floor", wet: .55, tint: [.9, .92, .88]}, R = (id, x, z, ww, d, o = {}) => ({id, x, z, w: ww, d, h: 2.8, wall: ward, floor: fl, ceil: {mat: "ceil", tint: [.8, .8, .76]}, ...o})
    w.sheet(0, c => {
      const g = "#2e4f48", k = "#e6dfc8"
      ;["4", "5", "6", "7", "9", "مخرج", "الكهرباء", "المستودع", "دورة المياه", "مكتب الطبيب", "لا تصوّر", "ممنوع\nالتدخين"].forEach((t, i) => label(c, t, i % 4 * 128, Math.floor(i / 4) * 128, 128, 128, i === 5 ? "#0d6b3c" : g, k, t.length === 1 ? 96 : t.includes("\n") ? 30 : t.length > 8 ? 23 : 32))
      c.fillStyle = "#d8d0ba"
      c.fillRect(0, 384, 512, 128)
      c.textAlign = "center"
      c.fillStyle = "#233"
      c.font = "700 46px Plex,sans-serif"
      c.fillText("مستوصف السلام", 256, 432)
      c.font = "600 24px Plex,sans-serif"
      c.fillText("جناح التنويم، الدور الثاني", 256, 480)
      worn(c, 130, 4)
    })
    w.sheet(1, c => {
      c.fillStyle = "#d9cfb4"
      c.fillRect(0, 0, 512, 512)
      const P = (x, y, t, s, col) => {
        c.fillStyle = col || "#efe8d4"
        c.fillRect(x + 8, y + 8, 240, 240)
        c.fillStyle = "#2b2320"
        c.textAlign = "center"
        c.font = "700 27px Plex,sans-serif"
        c.fillText(t, x + 128, y + 46)
        c.font = "500 17px Plex,sans-serif"
        s.forEach((q, i) => c.fillText(q, x + 128, y + 88 + i * 30))
      }
      P(0, 0, "تنبيه", ["إذا دق الجرس", "المريض ينتظرك", "", "لا تخلّيه ينتظر"], "#e9d9a0")
      P(256, 0, "نقل الجناح", ["آخر يوم عمل", "الخميس", "تقفل الأبواب بعد الفجر"])
      P(0, 256, "أوقات الزيارة", ["4 العصر إلى 8 الليل", "مرافق واحد فقط"])
      P(256, 256, "جدول المناوبات", ["الأحد سعد", "الاثنين منى", "الثلاثاء سعد", "الأربعاء سعد"])
      worn(c, 90, 8)
    })
    w.sheet(2, c => {
      c.fillStyle = "#75827f"
      c.fillRect(0, 0, 512, 512)
      const q = seeded(9)
      for (let i = 0; i < 900; i++) {
        c.fillStyle = `rgba(${q() > .5 ? "190,205,200" : "50,60,60"},${q() * .12})`
        c.beginPath()
        c.ellipse(q() * 512, q() * 512, 3 + q() * 22, 3 + q() * 22, 0, 0, TAU)
        c.fill()
      }
      c.fillStyle = c.strokeStyle = "#161d1c"
      c.textAlign = "center"
      c.save()
      c.scale(.54, 1)
      c.font = "700 150px Plex,sans-serif"
      c.fillText("2 5 0", 300, 160)
      c.font = "600 80px Plex,sans-serif"
      c.fillText("عطشانة", 690, 190)
      for (let i = 0; i < 22; i++) c.fillRect(150 + q() * 680, 150 + q() * 30, 2 + q() * 3, 20 + q() * 80)
      c.restore()
    })
    w.lay({
      rooms: [
        R("corr", 0, 0, 3, 34), R("station", 3, 26, 5, 5), R("office", 3, 20, 5, 5, {wall: {tint: [.7, .62, .5], dado: 1, low: [.34, .25, .18], lowMat: "wood", skirt: [.1, .07, .05]}, floor: {mat: "rug"}, surf: "hard"}),
        R("r4", -5, 27, 5, 5), R("r5", -5, 21, 5, 5), R("r6", -5, 15, 5, 5), R("wc", -4, 10, 4, 4, {wall: {mat: "tile", tint: [.82, .86, .82]}, floor: {mat: "tile", tint: [.6, .62, .58], wet: .9}, surf: "bare"}), R("elec", -4, 5, 4, 4, {wall: {mat: "concrete", tint: [.8, .8, .8]}, floor: {mat: "concrete", wet: .7}, ceil: {mat: "concrete"}}),
        R("r7", 3, 14, 5, 5), R("store", 3, 8, 5, 5, {wall: {tint: [.6, .58, .5]}}), R("r9", 3, 0, 6, 6)
      ],
      open: [27, 28, 29].map(z => ({x: 3, z, s: "w", top: 2.3})),
      doors: [
        {x: 3, z: 22, s: "w", id: "office", mat: "wood", tint: [.5, .42, .36], glass: true}, {x: 0, z: 29, s: "w", id: "r4", flip: 1}, {x: 0, z: 23, s: "w", id: "r5", locked: true, flip: 1}, {x: 0, z: 17, s: "w", id: "r6", flip: 1}, {x: 0, z: 11, s: "w", id: "wc", flip: 1},
        {x: 0, z: 6, s: "w", id: "elec", tint: [.42, .3, .2], flip: 1, creak: "creak2"}, {x: 3, z: 16, s: "w", id: "r7", locked: true}, {x: 3, z: 10, s: "w", id: "store", locked: true}, {x: 3, z: 3, s: "w", id: "r9", glass: true, creak: "creak", tint: [.34, .36, .3]}, {x: 1, z: 34, s: "n", id: "exit", locked: true, tint: [.36, .1, .08], glass: true}
      ],
      wins: [{x: 0, z: 0, s: "n"}, {x: 1, z: 0, s: "n"}, {x: 2, z: 0, s: "n"}, {x: 5, z: 0, s: "n"}, {x: 6, z: 0, s: "n"}, {x: -5, z: 29, s: "w"}, {x: -5, z: 30, s: "w"}, {x: -5, z: 17, s: "w"}]
    })
    const F = w.flags
    w.tubes = [30.5, 24.5, 18.5, 12.5, 4.6].map((z, i) => w.tube(1.5, z, {flick: i === 2 ? .5 : i === 4 ? .75 : 0}))
    w.sta = w.tube(5.6, 28.5, {side: true})
    w.l4 = w.tube(-2.5, 29.5, {c: [2.2, 2.5, 2.4], flick: .35})
    w.l6 = w.tube(-2.5, 17.5, {c: [2.1, 2.5, 2.4]})
    w.lwc = w.tube(-2, 12, {c: [2.4, 3, 2.4], flick: .6})
    w.lel = w.lamp({p: [-2, 2.3, 7], c: [3.2, 1.6, .7], r: 6, cone: .05, flick: .2})
    m.rod([-2, 2.8, 7], [-2, 2.42, 7], .006, DARKER)
    m.at(-2, 2.36, 7, 0, () => m.lathe([[0, -.05], [.035, -.03], [.04, .01], [.015, .06], [0, .07]], {mat: "plastic", glow: 11, tint: [1, .6, .3], lamp: w.lel.i + 1}, 10))
    w.desk = w.lamp({p: [6.55, 1.16, 20.75], d: [-.15, -1, .25], c: [1.9, 1.25, .62], r: 5, cone: .35})
    w.moon = w.lamp({p: [2.6, 4.6, -5], d: [-.22, -.62, 1], c: [15, 20, 30], r: 16, cone: .72, free: true})
    w.moon9 = w.lamp({p: [7, 4.2, -4.6], d: [-.2, -.72, 1], c: [13, 17, 25], r: 14, cone: .7, free: true})
    w.call = w.lamp({p: [2.78, 2.42, 3.5], d: [-1, -.35, 0], c: [3.4, .12, .06], r: 6, cone: -.1, on: 0, free: true, pulse: 5})
    w.l9 = w.lamp({p: [7.6, 1.28, 4.8], d: [-.35, -.5, -.7], c: [1.5, .95, .5], r: 5.5, cone: .1, on: 0, free: true})
    m.box(2.87, 2.35, 3.5, .06, .1, .16, {mat: "plastic", tint: [1, .06, .03], glow: 9, lamp: w.call.i + 1, bev: .02})

    for (const [i, x, z, ry] of [[0, .085, 28.78, Math.PI / 2], [1, .085, 22.78, Math.PI / 2], [2, .085, 16.78, Math.PI / 2], [3, 2.915, 15.78, -Math.PI / 2], [4, 2.915, 2.78, -Math.PI / 2], [6, .085, 5.78, Math.PI / 2], [7, 2.915, 9.78, -Math.PI / 2], [8, .085, 10.78, Math.PI / 2], [9, 2.915, 21.78, -Math.PI / 2]]) PROP.sign(m, 0, x, 1.55, z, ry, .26, .26, [i % 4 / 4, Math.floor(i / 4) / 4, (i % 4 + 1) / 4, (Math.floor(i / 4) + 1) / 4])
    PROP.sign(m, 0, 1.5, 2.3, 33.9, Math.PI, .6, .26, [.25, .25, .5, .5], {glow: .9})
    PROP.sign(m, 0, 7.9, 1.75, 28.5, -Math.PI / 2, 2.2, .55, [0, .75, 1, 1])
    for (const [x, y, z, ry, u, v] of [[2.91, 1.35, 25.3, -Math.PI / 2, 0, 0], [.09, 1.4, 26, Math.PI / 2, 1, 0], [.09, 1.35, 14.4, Math.PI / 2, 0, 1], [7.9, 1.2, 26.9, -Math.PI / 2, 1, 1]]) PROP.sign(m, 1, x, y, z, ry, .34, .34, [u / 2, v / 2, u / 2 + .5, v / 2 + .5], {bare: true})
    for (const x of [.1, 2.9]) for (const [a, b] of [[7.2, 10.8], [12.2, 15.8], [18.2, 20.4], [24.2, 26.8]]) {
      if (x > 2 && a < 12) continue
      m.box(x, .9, (a + b) / 2, .05, .12, b - a, {mat: "wood", tint: [.7, .6, .5], bev: .016})
    }
    m.pipe([[.2, 2.66, .1], [.2, 2.66, 33.9]], .035, {mat: "paint", tint: [.5, .5, .46]})
    m.pipe([[.34, 2.7, .1], [.34, 2.7, 33.9]], .02, {mat: "rust"})

    m.box(3.1, 0, 28.96, .34, 1.06, 2.06, {mat: "wood", tint: [.62, .56, .5], bev: .012})
    m.box(3.08, 1.06, 28.95, .56, .04, 2.1, {mat: "plastic", tint: [.5, .48, .42], bev: .012})
    w.solid(3.1, 28.96, .5, 2.12)
    PROP.desk(m, 7.1, 30.1, Math.PI, 1.5, .7)
    w.solid(7.1, 30.1, 1.5, .7)
    PROP.chair(m, 6.9, 29.35, 2.9)
    PROP.phone(m, 3.12, 1.1, 28.5, Math.PI / 2)
    PROP.crt(m, 7.3, .765, 30.2, Math.PI, 1.2, w.sta.i + 1)
    PROP.papers(m, 6.7, .766, 30.05, 5, .22, 3)
    PROP.cabinet(m, 7.65, 27.2, -Math.PI / 2, 1, 1.35, .5, [.4, .44, .42], {rows: 4, cols: 1})
    w.solid(7.65, 27.2, .55, 1)
    PROP.cabinet(m, 4.2, 26.35, 0, .9, 1.9, .42)
    w.solid(4.2, 26.35, .9, .45)
    m.box(5.7, 1.3, 26.12, 1, .6, .07, {mat: "paint", tint: [.2, .22, .2], bev: .012})
    ;[4, 5, 6, 7, 8, 9].forEach((n, i) => {
      const x = 5.34 + i % 3 * .36, y = 1.62 - Math.floor(i / 3) * .25
      m.box(x, y, 26.165, .09, .05, .02, {mat: "plastic", tint: n === 9 ? [1, .08, .04] : [.2, .04, .03], glow: n === 9 ? 7 : 0, lamp: n === 9 ? w.call.i + 1 : 0, bev: .006})
    })
    PROP.sign(m, 0, 5.7, 1.93, 26.1, 0, .7, .16, [0, .76, 1, .88], {bare: true})

    PROP.bed(m, -3.9, 30.6, Math.PI / 2)
    w.solid(-3.9, 30.6, 2, .95)
    PROP.bed(m, -3.9, 28.1, Math.PI / 2, [.5, .5, .44], true)
    w.solid(-3.9, 28.1, 2, .95)
    PROP.drip(m, -4.5, 31.5)
    PROP.drape(m, [[-4.9, 29.4], [-2.6, 29.4], [-2.3, 29.7]], .35, 2.2, [.36, .46, .42])
    PROP.cabinet(m, -1.6, 31.65, Math.PI, .5, .75, .42, [.6, .6, .54], {rows: 2, cols: 1})
    w.solid(-1.6, 31.65, .5, .45)
    PROP.bed(m, -3.9, 15.8, Math.PI / 2)
    w.solid(-3.9, 15.8, 2, .95)
    m.at(-2.9, 0, 18.9, 1.1, () => m.at(0, .46, 0, 0, () => PROP.bed(m, 0, 0, 0, [.4, .36, .3], true), 0, 1.45))
    w.solid(-2.9, 18.9, 1.6, 1.1)
    PROP.chair(m, -1, 15.6, -.4, [.4, .18, .12])
    PROP.papers(m, -2, .003, 17.2, 14, 2, 8)
    for (const z of [10.7, 12, 13.3]) PROP.sink(m, -3.68, z, Math.PI / 2)
    w.solid(-3.7, 12, .5, 3.2)
    m.box(-3.9, 1.25, 12, .03, .8, 3, {mat: "steel", tint: [.7, .75, .75], bev: .004})
    m.pipe([[-.4, 0, 10.3], [-.4, 2.8, 10.3]], .05, {mat: "rust"})

    PROP.desk(m, 6.6, 20.7, Math.PI, 1.6, .75)
    w.solid(6.6, 20.6, 1.6, .85)
    PROP.chair(m, 6.4, 21.5, 2.8, [.14, .09, .06])
    PROP.cabinet(m, 7.7, 23.4, -Math.PI / 2, 1.8, 2.1, .42, [.36, .26, .2], {cols: 3})
    w.solid(7.7, 23.4, .5, 1.8)
    m.at(6.75, .765, 20.55, 0, () => {
      m.lathe([[0, 0], [.08, 0], [.08, .02], [.012, .03], [.01, .38], [0, .38]], {mat: "steel", tint: [.5, .4, .2]})
      m.at(-.1, .42, .1, 0, () => m.lathe([[.1, -.02], [.045, .07], [.02, .08]], {mat: "paint", tint: [.12, .3, .2]}))
      m.rod([0, .37, 0], [-.1, .5, .1], .008, STEEL)
    })
    PROP.papers(m, 6.2, .766, 20.7, 7, .3, 5)
    m.box(7, .77, 20.9, .26, .05, .34, {mat: "paper", bev: .006})
    PROP.sign(m, 1, 5, 1.4, 20.09, 0, .5, .5, [.5, .5, 1, 1])

    m.box(-3.85, .5, 7, .16, 1.5, 1.2, {mat: "paint", tint: [.4, .42, .4], bev: .012})
    for (let i = 0; i < 4; i++) m.pipe([[-3.85, 2, 6.55 + i * .3], [-3.85, 2.75, 6.55 + i * .3]], .022, {mat: "rust"})
    PROP.cabinet(m, -1, 8.6, Math.PI, .9, 1.8, .42, [.3, .28, .24])
    w.solid(-1, 8.6, .9, .5)
    for (const [x, z] of [[-3.3, 8.4], [-2.9, 8.6]]) {
      m.cyl(x, 0, z, .17, .4, {mat: "rust", tint: [.7, .7, .7]})
      w.solid(x, z, .35, .35)
    }

    PROP.bed(m, 7.2, 1.6, 0)
    w.solid(7.2, 1.6, .95, 2)
    PROP.drip(m, 8, .7)
    PROP.cabinet(m, 8.1, 4.9, Math.PI, .5, .75, .42, [.6, .6, .54], {rows: 2, cols: 1})
    m.at(7.95, .76, 4.8, 0, () => {
      m.lathe([[0, 0], [.07, 0], [.06, .02], [.015, .05], [.015, .22]], {mat: "steel", tint: [.6, .45, .2]})
      m.lathe([[.13, .24], [.08, .42]], {mat: "cloth", tint: [.9, .6, .35], glow: 1.6, lamp: w.l9.i + 1})
    })
    w.solid(8.1, 4.9, .5, .45)
    PROP.drape(m, [[3.4, 2.2], [5.6, 2.2]], .35, 2.2, [.5, .46, .36])
    PROP.chair(m, 5.1, 1.2, .9, [.2, .26, .24])
    w.cup = [6.75, .62, 2.3]
    m.at(8.1, .755, 4.95, 0, () => m.lathe([[0, 0], [.03, 0], [.036, .1], [.033, .1], [.027, .008], [0, .008]], {mat: "steel", tint: [.6, .7, .7]}, 12))

    w.steam = w.part(m => PROP.sign(m, 2, -3.87, 1.26, 12, Math.PI / 2, 2.96, .78, [0, 0, 1, .5], {bare: true}), {on: false})

    PROP.bed(m, -3.9, 24.9, Math.PI / 2, [.42, .44, .5])
    w.solid(-3.9, 24.9, 2, .95)
    for (let i = 0; i < 4; i++) PROP.cabinet(m, -4.4 + i * .62, 21.35, 0, .58, 1.9, .5, i === 2 ? [.34, .42, .4] : [.42, .46, .45], {cols: 1})
    w.solid(-3.45, 21.35, 2.5, .52)
    m.box(-1.2, 0, 24.4, .9, .68, .6, {mat: "wood", tint: [.6, .52, .44], bev: .01})
    w.solid(-1.2, 24.4, .9, .6)
    PROP.papers(m, -1.2, .69, 24.4, 4, .4, 12)
    PROP.chair(m, -1.2, 23.6, .3)

    PROP.bed(m, 6.9, 15, -Math.PI / 2, [.6, .58, .5])
    w.solid(6.9, 15, 2, .95)
    PROP.drip(m, 7.6, 16)
    PROP.drape(m, [[5.4, 14.2], [5.4, 15.9]], .35, 2.2, [.3, .4, .4])
    PROP.cabinet(m, 6.4, 18.62, Math.PI, 1, 2, .6, [.4, .45, .43])
    w.solid(6.4, 18.65, 1, .62)
    m.box(7.6, 0, 16.9, .5, .7, .5, {mat: "wood", tint: [.6, .52, .44], bev: .01})
    w.solid(7.6, 16.9, .5, .5)
    for (const a of [0, .14]) m.pipe([[5.75 + a, 0, 14.12 + a], [5.75 + a, 1.12, 14.14 + a], [5.6 + a, 1.14, 14.14 + a]], .013, {mat: "wood"})

    for (const [x, z, ry, a] of [[5.6, 8.35, 0, 4], [7.65, 10.4, -Math.PI / 2, 3.4]]) {
      m.at(x, 0, z, ry, () => {
        for (let i = 0; i < 4; i++) m.box(0, .12 + i * .52, 0, a, .03, .45, {mat: "steel", tint: [.4, .42, .42]})
        for (const k of [-a / 2 + .03, a / 2 - .03]) for (const q of [-.2, .2]) m.rod([k, 0, q], [k, 1.8, q], .014, STEEL)
        const q = seeded(Math.round(x * 10))
        for (let i = 0; i < 3; i++) for (let u = -a / 2 + .25; u < a / 2 - .2; u += .34 + q() * .22) if (q() > .25) m.at(u, .15 + i * .52, 0, (q() - .5) * .3, () => m.box(0, 0, 0, .24 + q() * .1, .18 + q() * .16, .3, {mat: "paper", tint: [.42 + q() * .2, .32 + q() * .1, .2], bev: .006}))
      })
    }
    w.solid(5.6, 8.35, 4, .5)
    w.solid(7.65, 10.4, .5, 3.4)
    m.at(3.7, 0, 12.3, .6, () => m.at(0, .5, 0, 0, () => PROP.bed(m, 0, 0, 0, [.4, .4, .36], true), 0, 1.5))
    w.solid(3.8, 12.3, .9, 1.2)
    m.box(5.9, 0, 11.4, .95, .62, .7, {mat: "wood", tint: [.6, .5, .4], bev: .01})
    w.solid(5.9, 11.4, .95, .7)
    w.crate = w.part(m => {
      m.box(0, 0, 0, .46, .3, .36, {mat: "paper", tint: [.52, .38, .24], bev: .008})
      m.box(0, .3, .12, .46, .012, .12, {mat: "paper", tint: [.5, .36, .22]})
      PROP.sign(m, 0, 0, .06, .184, 0, .16, .16, [0, .25, .25, .5], {bare: true})
    })
    w.crate.m = M4.put(5.9, .62, 11.4, -2.9)
    w.tape = w.part(m => {
      m.box(0, 0, 0, .075, .032, .15, {mat: "plastic", tint: [.07, .07, .08], bev: .008})
      m.box(0, .032, -.03, .05, .004, .05, {mat: "steel", tint: [.6, .6, .6], bev: .002})
      m.box(.02, .032, .045, .014, .006, .014, {mat: "plastic", tint: [1, .06, .03], bev: .002})
    })
    w.tape.m = M4.put(5.72, .933, 11.32, .5)
    const stool = w.part(m => PROP.chair(m, 0, 0, 0, [.3, .12, .1]))
    w.haunt(stool, [[.4, 19.9, 1.6], [.4, 14, 1.5], [.4, 25.7, 1.4], [.4, 8.6, 1.6]], .42)

    w.wheel = w.part(PROP.wheel)
    w.wheel.m = M4.put(.6, 0, 32.6, 2.3)
    w.mother = w.figure("mother")
    w.seat = w.figure("seated")
    w.torch = w.part(m => {
      m.rod([0, 0, 0], [.2, 0, 0], .019, {mat: "steel", tint: [.12, .12, .13]}, 12)
      m.rod([.18, 0, 0], [.25, 0, 0], .031, {mat: "steel", tint: [.12, .12, .13]}, 12)
    })
    w.torch.m = M4.put(6.75, .8, 29.82, .4)
    const {note} = w
    note("n1", [6.2, .78, 20.75], ["دفتر الطبيب", "The doctor's notebook"], ["أم فهد، غرفة 9\nحالتها مستقرة والقلب ضعيف. تخاف من الليل وتبي أحد يقعد عندها.\nوصّيت التمريض: إذا دقت الجرس روحوا لها على طول، حتى لو تبي مويه بس.", "Um Fahd, room 9\nStable, weak heart. She is afraid of the night and wants someone to sit with her.\nI told the nurses: when she rings, go at once, even if it is only for water."])
    note("n2", [-1.6, .8, 31.6], ["ورقة تحت المخدة", "A note under the pillow"], ["يا ولدي فهد\nلا تشيل همي، الممرضين طيبين. فيه واحد اسمه سعد يضحكني كل ليلة ويسولف معي عن أمه.\nإذا جيت الجمعة جيب معك تمر السكري.", "My son Fahd\nDo not worry about me, the nurses are kind. One of them, Saad, makes me laugh every night and tells me about his mother.\nWhen you come on Friday, bring the sukkari dates."])
    note("n3", [5.7, 1.5, 26.2], ["سجل الجرس", "The bell log"], ["ليلة 14 مارس، غرفة 9\n2:10  2:14  2:17  2:21\n2:24  2:28  2:31  2:33\n2:36  2:39  2:42  2:44\n2:47  2:50\nما فيه رد على أي نداء", "Night of 14 March, room 9\n2:10  2:14  2:17  2:21\n2:24  2:28  2:31  2:33\n2:36  2:39  2:42  2:44\n2:47  2:50\nNo call was answered"], () => F.log)
    note("n4", [-2, .05, 17.2], ["شكوى ما أرسلت", "A complaint never sent"], ["إلى إدارة المستوصف\nقالوا لي أمي ماتت وهي نايمة وما حست بشي.\nليه لقيت يدها على الجرس؟\nما أبي شي، أبي أعرف بس.\nفهد", "To the clinic management\nYou told me my mother died in her sleep and felt nothing.\nThen why was her hand on the bell?\nI want nothing. I only want to know.\nFahd"])
    note("n5", [-3.16, 1.15, 21.62], ["خزانتك", "Your locker"], ["ظرف مكتوب عليه: أغراض المناوبة، 14 مارس\nفيه سماعات جوال، وورقة بخط يدك:\nآسف، كنت تعبان، ثالث ليلة ورا بعض وما سمعت شي", "An envelope marked: shift belongings, 14 March\nInside are a pair of earphones and a line in your own handwriting:\nI am sorry. I was exhausted, third night in a row, and I heard nothing"], () => F.locker, {label: ["افتح خزانتك", "Open your locker"]})
    note("n6", [5.9, .95, 11.4], ["كرتون غرفة 9", "The box from room 9"], ["أغراض أم فهد\nسبحة، ونظارة، وعلبة تمر سكري ما انفتحت، ومسجل صغير.\nلا ترمون الكرتون، ولدها بيجي ياخذه.\nمنى", "Um Fahd's things\nPrayer beads, glasses, a box of sukkari dates never opened, and a small recorder.\nDo not throw this box away, her son will come for it.\nMona"], () => F.store, {label: ["افتح الكرتون", "Open the box"]})
    note("n7", [7.6, .74, 16.9], ["ورقة أبو صالح، غرفة 7", "Abu Salih's page, room 7"], ["سمعت الجرس وسمعتها تنادي، ورحت للاستقبال على عكازي.\nلقيت الممرض نايم والسماعات في أذنه، وهزيته وما قام.\nرحت أعطيها مويه، ولقيت بابها مقفول من برا بأمر المشرف.\nقعدت ورا الباب أسولف معها لين سكتت.", "I heard the bell, and I heard her calling, so I went to the desk on my crutches.\nThe nurse was asleep with his earphones in. I shook him and he did not wake.\nI went to take her water and found her door locked from outside, on the supervisor's orders.\nI sat behind the door and talked to her until she went quiet."], () => F.witness)
    note("n8", [-1.2, .74, 24.4], ["تعميم المشرف", "The supervisor's memo"], ["تقفل أبواب غرف التنويم من الساعة 12 الليل.\nممرض واحد يكفي الجناح كله.\nوأي شكوى تمر علي أنا قبل أي أحد.", "Ward rooms are to be locked from midnight.\nOne nurse is enough for the whole ward.\nAny complaint comes to me before anyone else."], () => F.locker)
    Object.assign(pl, {x: 1.5, z: 32.6, yaw: 0, has: false})
    w.mist = .42
    w.expo = 1.6
    w.amb = [.0035, .0048, .0058]
    w.hums = w.S.play("hum", {p: [1.5, 2.6, 24], vol: .22, loop: true})
    w.drips = w.S.play("drip", {p: [-3.6, .9, 12], vol: .5, loop: true})
    w.S.play("drone", {vol: .16, rate: .5, loop: true})
    w.S.play("clock", {p: [7.9, 2, 28.5], vol: .45, loop: true})
  },
  enter(w, k, first) {
    const {pl, flags: F, doors: D} = w, at = (x, z, yaw) => first && Object.assign(pl, {x, z, yaw, pitch: 0})
    w.hold = false
    w.slow = 1
    w.fear = 0
    w.hid = w.only = null
    if (k >= 1) {
      pl.has = true
      w.torch.on = false
      F.files = 3
      w.files?.forEach(f => f.on = false)
      at(1.5, 26, 0)
    }
    if (k >= 2) {
      F.log = 1
      w.power = 0
      at(4.6, 28.6, -1.57)
    }
    if (k >= 3) {
      w.power = 1
      F.power = 1
      w.tubes[4].on = w.tubes[3].on = 0
      w.call.on = 0
      w.wheel.m = M4.put(1.9, 0, 4.9, 2.6)
      w.mother.on = false
      at(-2, 7, 1.57)
      first && D.elec.set(1, true)
    }
    if (k >= 4) {
      F.store = 1
      w.steam.on = true
      w.tape.on = false
      D.store.locked = false
      D.r7.locked = false
      at(4.2, 10.6, -1.57)
    }
    if (k >= 5) {
      F.witness = F.locker = 1
      D.r5.locked = false
      w.call.on = 1
      at(4.6, 28.6, -1.57)
    }
    if (k >= 6) {
      F.key = 1
      D.r9.locked = false
      w.mother.on = false
      w.call.on = 0
      at(1.5, 4.6, .4)
    }
    if (first && w.dark > .9) w.fade(0, 2.5)
  },
  tick(w, dt, now) {
    const {pl, flags: F, mother: M} = w
    const n = w.tubes.filter(l => l.on && w.power).sort((a, b) => Math.abs(a.p[2] - pl.z) - Math.abs(b.p[2] - pl.z))[0]
    n && w.hums.move(n.hum)
    w.hums.set(n ? .22 : 0)
    if (F.bell && now > (F.bellAt || 0)) {
      F.bellAt = now + F.bell
      w.S.play("bell", {p: pl.z > 14 && pl.x > 3 ? [5.7, 1.6, 26.2] : [3.5, 2, 3.5], vol: .55, rate: .82})
      w.S.play("bell", {p: [3.5, 2, 3.5], vol: .4, rate: .82, at: .34})
    }
    if (!F.hunt) {
      F.rasp?.stop()
      F.rasp = null
      return
    }
    const far = M.far, seen = M.seen && (pl.torch || w.power > .5 && far < 9)
    F.rasp ||= w.S.play("croak", {p: [...M.p], vol: .8, loop: true, rate: .92})
    F.rasp.move([M.p[0], 1.3, M.p[2]])
    w.fear += ((seen ? .25 : 0) + clamp(1 - far / 11, 0, 1) * .75 - w.fear) * Math.min(1, dt * 2)
    w.weak = far < 5
    if (!seen && now > F.calm) {
      if (now > (F.pathAt || 0)) {
        F.path = w.nav([M.p[0], M.p[2]], [pl.x, pl.z])
        F.pathAt = now + .5
      }
      const t = F.path?.[0]
      if (t) {
        const d = [t[0] - M.p[0], t[1] - M.p[2]], l = Math.hypot(...d), s = Math.min(l, dt * (far > 5 ? 2.1 : 1.3) * (w.noise?.r > 8 && now - w.noise.at < 2 ? 1.5 : 1))
        M.run = far > 5 ? "crawl" : "walk"
        M.put(M.p[0] + d[0] / (l || 1) * s, M.p[2] + d[1] / (l || 1) * s, Math.atan2(pl.x - M.p[0], pl.z - M.p[2]))
        if (l < .2) F.path.shift()
        F.step = (F.step || 0) + s
        if (F.step > .5) {
          F.step = 0
          if (Math.random() > .72) w.S.play("crack" + (1 + Math.floor(Math.random() * 3)), {p: [M.p[0], 1.3, M.p[2]], vol: 1.2})
          w.S.play("bare" + (1 + Math.floor(Math.random() * 3)), {p: [...M.p], vol: .7, rate: .8})
        }
        for (const d of w.allDoors) if (!d.to && !d.locked && Math.hypot(d.mid[0] - M.p[0], d.mid[2] - M.p[2]) < .9) d.open(true)
      }
    } else if (seen && !F.wasSeen && far < 8) w.S.play(far < 4 ? "stab" : "bow2", {vol: far < 4 ? .7 : .5})
    F.wasSeen = seen
    if (far < .95) F.caught = true
  }
}
GAMES.shift = api => walker(api, SHIFT)
MENU.shift = pickUp("shift", () => SHIFT.story, ["البس سماعات وطفّ النور. لعبة رعب بقصة كاملة", "Wear headphones and turn off the light. A full horror story"])
