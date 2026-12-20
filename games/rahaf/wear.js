STAR.wear = (() => {
  const {sin, cos, PI, abs, min, max, hypot} = Math, tau = PI * 2
  const strew = ([x, y, w, h], n, f, seed = 7) => { const r = seeded(seed); for (let i = 0; i < n; i++) f(x + (i * .618 + seed * .13 + r() * .12) % 1 * w, y + (i + r()) / n * h, r(), i) }
  const line = (c, pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.beginPath(); pts.forEach(p => c.lineTo(...p)); c.stroke() }
  const beam = (c, x, y, r, rgb, a) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${rgb},${a})`)
    g.addColorStop(1, `rgba(${rgb},0)`)
    c.save()
    c.globalCompositeOperation = "lighter"
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
    c.restore()
  }
  const pearl = (c, x, y, r) => { disc(c, x, y, r, "#8fc7c4"); disc(c, x - r * .12, y - r * .12, r * .82, "#f2fffb"); disc(c, x - r * .35, y - r * .35, r * .3, "#ffffff") }
  const bloom = (c, x, y, r, a, hue) => {
    for (let i = 0; i < 5; i++) { const q = a + i * tau / 5; disc(c, x + cos(q) * r * .62, y + sin(q) * r * .62, r * .55, hue[i % 2]) }
    disc(c, x, y, r * .34, "#ffe08a")
  }
  const shard = (c, x, y, w, h, a, q) => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    poly(c, q[0], -w, 0, -w * .7, -h * .72, 0, -h, 0, 0)
    poly(c, q[1], 0, 0, 0, -h, w * .7, -h * .72, w, 0)
    c.restore()
  }
  const FROST = ["#ffffff", "#b9b2cc"], GLASS = ["#f6deff", "#9a62ee"]
  const deco = {
    frond(c, t, b) {
      const gold = "rgba(236,196,104,.85)"
      strew(b, 15, (x, y, r) => {
        c.save()
        c.translate(x, y)
        c.rotate(r * .9 - .45)
        line(c, [[0, 3.4], [0, -3.6]], .5, gold)
        for (const d of [-1, 1]) for (let i = 0; i < 3; i++) line(c, [[0, 1.4 - i * 1.8], [d * (2.6 - i * .5), -.4 - i * 1.8]], .45, gold)
        c.restore()
      }, 21)
    },
    rose(c, t, b) { strew(b, 20, (x, y, r, i) => bloom(c, x, y, 1.6 + r * 1.5, r * 6, i % 3 ? ["#ffd3de", "#ff9db6"] : ["#ffffff", "#ffe4ec"]), 5) },
    quilt(c, t, [x, y, w, h]) {
      for (let i = -h; i < w; i += 6) { line(c, [[x + i, y], [x + i + h, y + h]], .5, "rgba(70,96,150,.4)"); line(c, [[x + i + h, y], [x + i, y + h]], .5, "rgba(70,96,150,.4)") }
      strew([x, y, w, h], 22, (a, b, r) => STAR.spark(c, a, b, .8 + r, "rgba(255,255,255,.8)"), 3)
    },
    salt(c, t, b) { strew([b[0], b[1] + b[3] * .25, b[2], b[3] * .8], 12, (x, y, r) => shard(c, x, y, 1.6 + r * 1.4, 6 + r * 7, (r - .5) * 1.1, FROST), 11) },
    glass(c, t, [x, y, w, h]) {
      const r = seeded(9)
      for (let j = y; j < y + h; j += 9) for (let i = x; i < x + w; i += 9) {
        const a = [i + r() * 5, j + r() * 5], b = [i + 8 + r() * 5, j + r() * 5], d = [i + r() * 8, j + 8 + r() * 5], g = .08 + .22 * max(0, sin(t * 1.6 + i * .4 + j * .23))
        poly(c, `rgba(${r() < .5 ? "255,220,255" : "120,200,255"},${g})`, ...a, ...b, ...d)
        line(c, [a, b, d, a], .35, "rgba(255,235,255,.35)")
      }
    },
    ember(c, t, b) {
      const r = seeded(4)
      for (let i = 0; i < 9; i++) {
        let x = b[0] + r() * b[2], y = b[1] + r() * b[3]
        const pts = [[x, y]]
        for (let j = 0; j < 4; j++) pts.push([x += (r() - .5) * 8, y += 2 + r() * 5])
        const a = .55 + .45 * sin(t * 2.4 + i)
        line(c, pts, 2.2, `rgba(255,90,20,${a * .4})`)
        line(c, pts, .8, `rgba(255,214,120,${a})`)
      }
      for (let i = 0; i < 8; i++) { const u = (t * .35 + i / 8) % 1; disc(c, b[0] + (i * .618 % 1) * b[2], b[1] + b[3] * (1 - u), .8 * (1 - u) + .3, `rgba(255,190,90,${sin(u * PI)})`) }
    },
    pearl(c, t, [x, y, w, h]) {
      for (let j = 0; j < 4; j++) for (let i = 0; i <= 12; i++) pearl(c, x + w * i / 12, y + h * (.14 + j * .22) + sin(i / 12 * PI * 3) * 2.6, 1 + (j + i) % 2 * .35)
      for (let i = 0; i < 5; i++) { const u = (t * .25 + i / 5) % 1; c.strokeStyle = `rgba(190,255,245,${sin(u * PI) * .7})`; c.lineWidth = .4; c.beginPath(); c.arc(x + w * (i * .618 % 1), y + h * (1 - u), 1.4, 0, tau); c.stroke() }
    },
    sky(c, t, b) {
      beam(c, b[0] + b[2] * .35, b[1] + b[3] * .4, b[2] * .55, "150,90,255", .5)
      beam(c, b[0] + b[2] * .8, b[1] + b[3] * .75, b[2] * .5, "40,170,255", .42)
      strew(b, 46, (x, y, r, i) => i % 9 ? disc(c, x, y, .25 + r * .5, `rgba(255,255,255,${.35 + .6 * max(0, sin(t * 2.4 + i * 1.9))})`) : STAR.spark(c, x, y, 2 + sin(t * 3 + i) * .7, "#fff3c8"), 17)
    },
    royal(c, t, [x, y, w, h]) {
      strew([x, y, w, h], 16, (a, b, r) => { c.save(); c.translate(a, b); c.rotate(PI / 4); c.strokeStyle = "rgba(255,214,120,.8)"; c.lineWidth = .4; c.strokeRect(-1.5, -1.5, 3, 3); c.fillStyle = "rgba(255,232,170,.9)"; c.fillRect(-.5, -.5, 1, 1); c.restore() }, 31)
    },
    stripe(c, t, [x, y, w, h]) { for (let i = x; i < x + w; i += 3.2) line(c, [[i, y], [i, y + h]], .35, "rgba(120,128,170,.35)") }
  }
  const puff = (c, pts, r, cols = ["#b9c6e4", "#f6f9ff"]) => { for (const [k, col] of cols.entries()) pts.forEach(([x, y], i) => disc(c, x - k * .5, y - k * .7, r * (.86 + i % 3 * .12) - k * .5, col)) }
  const ring = n => Array.from({length: n}, (_, i) => { const a = PI * .62 + i / (n - 1) * PI * 1.76; return [11.4 + cos(a) * 14.6, -74 + sin(a) * 17.4] })
  const brow = (n, d = 0) => Array.from({length: n}, (_, i) => { const a = PI * 1.1 + i / (n - 1) * PI * .8; return [11.4 + cos(a) * (14 + d), -74 + sin(a) * (16.6 + d)] })
  const rhead = {
    frond(c) { const p = brow(9); line(c, p, 1, "#e6b64c"); p.forEach(([x, y], i) => i % 2 || disc(c, x, y + 1.4, 1, "#ffe9a8")); disc(c, 11.4, -87.8, 1.9, "#37d0a8"); disc(c, 10.9, -88.3, .7, "#e8fff6") },
    rose(c) { brow(8, 1).forEach(([x, y], i) => bloom(c, x, y, 2.5 + i % 2 * .7, i, i % 2 ? ["#ff8fab", "#ff6f94"] : ["#ffffff", "#ffdfe8"])) },
    quilt(c) { puff(c, ring(25), 2.9) },
    pearl(c) { brow(13).forEach(([x, y]) => pearl(c, x, y, 1.25)); pearl(c, 11.4, -86.4, 2) },
    royal(c) { line(c, brow(13), 1.4, "#e6b64c") }
  }
  const tiara = (q, col) => (c, t) => {
    for (const [x, h, a] of [[-12, 11, -.42], [-5, 16, -.18], [3, 21, .02], [11, 16, .2], [18, 11, .42]]) shard(c, x, -97 + abs(x - 3) * .13, 3, h, a, q)
    beam(c, 3, -104, 18, col, .25 + sin(t * 2) * .06)
  }
  const rtop = {
    salt: tiara(FROST, "230,226,255"),
    glass: tiara(GLASS, "230,150,255"),
    ember(c, t) {
      beam(c, 2, -106, 26, "255,120,40", .5)
      for (let i = 0; i < 7; i++) {
        const x = -13 + i * 5, h = 8 + (3 - abs(i - 3)) * 3.6 + sin(t * 9 + i * 2) * 2.4
        for (const [k, col] of [[1, "#ff6a1e"], [.68, "#ffb040"], [.36, "#fff0b0"]]) {
          c.fillStyle = col
          c.beginPath()
          c.moveTo(x - 3.6 * k, -97)
          c.quadraticCurveTo(x - 3 * k, -97 - h * k * .5, x + sin(t * 7 + i) * 1.6, -97 - h * k)
          c.quadraticCurveTo(x + 3 * k, -97 - h * k * .5, x + 3.6 * k, -97)
          c.fill()
        }
      }
    },
    sky(c, t) {
      beam(c, 3, -104, 30, "190,200,255", .5)
      for (let i = 0; i < 7; i++) { const a = t * .8 + i * tau / 7, z = sin(a); STAR.spark(c, 3 + cos(a) * 24, -103 + z * 5, 3.4 + z * 1.3, z > 0 ? "#fff6d0" : "#b9c4ff") }
    }
  }
  const cloth = (c, col, edge, t, back, check) => {
    const shape = () => {
      c.beginPath()
      if (back) { c.moveTo(-8, -56); c.bezierCurveTo(-9, -80, -4, -95, 11, -95); c.bezierCurveTo(27, -95, 31, -80, 30, -56); c.quadraticCurveTo(11, -49 + sin(t * 2), -8, -56) }
      else { c.moveTo(-1, -56); c.bezierCurveTo(-3.6, -66, -2, -76, 3, -80.6); c.quadraticCurveTo(13, -85.4, 23.6, -79.4); c.quadraticCurveTo(25, -76, 25, -70); c.quadraticCurveTo(28, -78, 26, -84); c.bezierCurveTo(22, -95.4, 4, -97, -4, -88); c.bezierCurveTo(-10.6, -80, -10, -66, -13 + sin(t * 2) * .8, -50); c.quadraticCurveTo(-7, -47.6, -1, -56) }
      c.closePath()
    }
    shape()
    c.fillStyle = col
    c.fill()
    c.save()
    shape()
    c.clip()
    if (check) for (let i = -16; i < 50; i += 2.6) { line(c, [[i - 14, -100], [i - 6, -44]], .8, check); line(c, [[-20, -124 + i * 1.6], [36, -132 + i * 1.6]], .8, check) }
    const g = c.createLinearGradient(-12, 0, 26, 0)
    g.addColorStop(0, "rgba(30,30,70,.42)")
    g.addColorStop(.5, "rgba(30,30,70,0)")
    c.fillStyle = g
    c.fillRect(-20, -100, 56, 56)
    for (const [a, b, d, e] of [[0, -92, -7, -54], [5, -94, -3.6, -60]]) line(c, [[a, b], [(a + d) / 2 - 2, (b + e) / 2], [d, e]], .5, "rgba(50,50,90,.35)")
    c.restore()
    shape()
    c.strokeStyle = edge
    c.lineWidth = .5
    c.stroke()
    for (const y of [0, 2.5]) { c.strokeStyle = "#0c0a12"; c.lineWidth = 2.1; c.beginPath(); c.moveTo(-6.4, -84 - y); c.quadraticCurveTo(11, -92.6 - y, 26.4, -83.4 - y); c.stroke() }
    line(c, [[2, -89.8], [12, -91.2], [20, -89.4]], .5, "rgba(255,255,255,.25)")
  }
  const circlet = (c, t, col, gem) => {
    const y = x => -86.4 - (1 - ((x - 11.4) / 15) ** 2) * 2.6, top = []
    for (let i = 0; i <= 10; i++) { const x = -3 + i * 2.9; top.push([x, y(x) - (i % 2 ? 9 - abs(i - 5) * .7 : 2.6)]) }
    c.fillStyle = col[1]
    c.beginPath()
    c.moveTo(-3, y(-3) + 2)
    top.forEach(p => c.lineTo(...p))
    c.lineTo(26, y(26) + 2)
    c.quadraticCurveTo(11.4, y(11.4) + 3, -3, y(-3) + 2)
    c.fill()
    line(c, top, .9, col[0])
    line(c, [[-3, y(-3) + 1.6], [4, y(4) + 2.2], [11.4, y(11.4) + 2.6], [19, y(19) + 2.2], [26, y(26) + 1.6]], 1, col[0])
    top.forEach(([x, q], i) => i % 2 && disc(c, x, q, 1.1, gem))
    disc(c, 11.4, y(11.4) - .6, 1.7, gem)
    beam(c, 11.4, -94, 22, "255,230,160", .28 + sin(t * 2.4) * .06)
  }
  const nhead = {
    shmagh: (c, t, back) => cloth(c, "#f6f1ea", "#b8323c", t, back, "rgba(190,34,46,.78)"),
    ghutra: (c, t, back) => cloth(c, "#ffffff", "#b9bfd6", t, back),
    crown: (c, t) => circlet(c, t, ["#fff0b8", "#d89a2c"], "#e0405a"),
    ice: (c, t) => { for (const [x, h, a] of [[-2, 9, -.4], [4, 14, -.18], [11.4, 19, 0], [18, 14, .18], [24, 9, .4]]) shard(c, x, -87.4 - (1 - ((x - 11.4) / 15) ** 2) * 2.6, 2.6, h, a, GLASS); beam(c, 11.4, -96, 22, "230,150,255", .3) },
    cap(c, t, back) {
      c.fillStyle = "#6a4632"
      c.beginPath()
      c.moveTo(-5.4, -80)
      c.bezierCurveTo(-6, -98, 30, -99, 28, -79)
      c.quadraticCurveTo(11.4, -86, -5.4, -80)
      c.fill()
      line(c, [[4, -92.4], [11, -94], [18, -92.6]], .6, "rgba(255,220,180,.4)")
      puff(c, Array.from({length: 12}, (_, i) => [-5 + i * 3, -80.4 - (1 - ((i - 5.5) / 5.5) ** 2) * 3]), 2.8, ["#cbb79e", "#fff6e6"])
      if (!back) puff(c, [[-4.6, -76], [-4.6, -72], [27, -76]], 2.4, ["#cbb79e", "#fff6e6"])
    }
  }
  const coat = (a, b, d, more) => ({cloak: [a, b, d], hood: a, arm: [b, d], ...more})
  const suit = (a, b, d, more) => ({coat: [a, b, d], ...more})
  const kin = (...k) => s => k.reduce((n, q) => n + (s.kin?.[q] || 0), 0), flag = f => s => s.f[f] ? 1 : 0, won = i => () => store.get(mine("cups"), {})["rahaf" + i] ? 1 : 0, all = s => Object.values(s.kin || {}).reduce((a, b) => a + b, 0)
  const I = (id, ar, en, ink, need, got, of = 1) => ({id, n: [ar, en], ink, need, got, of})
  const items = {
    r: {
      dress: [
        I("night", "عباية الليل", "Night Cloak", {}),
        I("oasis", "عباية النخل", "Palm Cloak", coat("#0a2a26", "#12473d", "#1f6e5a", {deco: deco.frond, face: rhead.frond, sadu: ["#e0b04a", "#123c34", "#fff2c8"]}), ["خلّص فصل الواحة", "Finish the oasis chapter"], flag("b_oasis")),
        I("rose", "عباية الورد", "Rose Cloak", coat("#6a2444", "#a2416a", "#d06c92", {deco: deco.rose, face: rhead.rose, sadu: ["#ffe0ea", "#c24a74", "#ffffff"]}), ["امسح على ناقة أبو سالم خمس مرات", "Pet Abu Salem's camel five times"], s => s.q?.spat ? 5 : s.q?.pets || 0, 5),
        I("snow", "فروة الشتا", "Winter Fur", coat("#7f93bd", "#b6c6e6", "#e6eefc", {deco: deco.quilt, face: rhead.quilt, fur: puff, sadu: ["#39518c", "#ffffff", "#c83a46"]}), ["اهزم 15 ضبع أو ذيب", "Defeat 15 hyenas or wolves"], kin("h"), 15),
        I("salt", "عباية الملح", "Salt Cloak", coat("#5d546f", "#8d84a2", "#c6bfd6", {deco: deco.salt, top: rtop.salt, sadu: ["#f2eef8", "#6b6280", "#ffffff"]}), ["اهزم 20 حارس", "Defeat 20 guards"], kin("g"), 20),
        I("glass", "عباية الزجاج", "Glass Cloak", coat("#2a1258", "#5a2fa8", "#9a68e8", {deco: deco.glass, top: rtop.glass, sadu: ["#e9c8ff", "#5a2fa8", "#ffffff"]}), ["اهزم ملكة الزجاج", "Defeat the Queen of Glass"], s => s.f.b_glass || s.gift?.b_glass ? 1 : won(24)()),
        I("ember", "عباية الجمر", "Ember Cloak", coat("#140a0a", "#2c1412", "#54241a", {deco: deco.ember, top: rtop.ember, sadu: ["#ff8a3a", "#2c1412", "#ffe08a"]}), ["اهزم عقرب الحرّة", "Defeat the Harrat Scorpion"], s => s.f.b_fire || s.gift?.b_fire ? 1 : won(25)()),
        I("pearl", "عباية اللؤلؤ", "Pearl Cloak", coat("#052a36", "#0e5360", "#2a8a90", {deco: deco.pearl, face: rhead.pearl, sadu: ["#eafffa", "#0e5360", "#7fd8cc"]}), ["رجّع نجوم الأراضي الثلاث", "Bring back the stars of the Three Lands"], won(26)),
        I("sky", "عباية النجوم", "Cloak of Stars", coat("#0a0630", "#22146a", "#4a35b8", {deco: deco.sky, top: rtop.sky, sadu: ["#fff0b8", "#3a2a9a", "#ffffff"]}), ["شوف النهايات الثلاث كلها", "See all three endings"], s => won(23)() ? 3 : ["send", "rise", "stay"].filter(k => s.ends?.[k] || s.f.done === k).length, 3)
      ],
      scarf: [
        I("gold", "الوشاح الذهبي", "Golden Scarf", {}),
        I("red", "وشاح أم نورة", "Umm Noura's Scarf", {scarf: ["#d63a3f", "#8c1a26"]}, ["خلّص طلب أم نورة", "Finish Umm Noura's request"], s => s.q?.noura === 2 ? 1 : 0),
        I("green", "الوشاح الأخضر", "Green Scarf", {scarf: ["#3fbf82", "#157048"]}, ["اهزم 60 وحش", "Defeat 60 beasts"], all, 60),
        I("white", "وشاح الغيم", "Cloud Scarf", {scarf: ["#f4f6ff", "#a6b2d8"]}, ["خلّص ساحة الوحوش", "Clear the Beast Arena"], won(11)),
        I("dusk", "وشاح الشفق", "Dusk Scarf", {scarf: ["#ff7ac0", "#7a3ad8"]}, ["اهزم زعيم بدون ولا ضربة، على العادية أو أصعب", "Defeat a boss without a scratch, on Normal or harder"], won(15)),
        I("aurora", "وشاح كابوس", "Nightmare Scarf", {scarf: ["#54f0d0", "#1a4ad0"]}, ["اهزم زعيم على كابوس", "Defeat a boss on Nightmare"], won(18))
      ],
      lamp: [
        I("amber", "نور العنبر", "Amber Light", {}),
        I("blue", "نور السما", "Sky Light", {flame: ["90,160,255", "190,220,255", "#eaf4ff"]}, ["اجمع النجوم الصغيرة الست", "Gather the six little stars"], s => Object.keys(s.q?.star || {}).length, 6),
        I("green", "نور الكنز", "Treasure Light", {flame: ["60,220,130", "190,255,210", "#eafff0"]}, ["لقّ الكنز المدفون", "Find the buried treasure"], s => s.q?.dug ? 1 : 0),
        I("pink", "نور الريح", "Wind Light", {flame: ["255,90,170", "255,200,230", "#fff0f8"]}, ["خلّص سباق القوافل", "Finish the Caravan Run"], won(14)),
        I("violet", "نور القلب الواحد", "One Heart Light", {flame: ["160,90,255", "220,200,255", "#f6f0ff"]}, ["خلّص تحدي قلب واحد", "Finish the One Heart challenge"], won(13))
      ]
    },
    n: {
      dress: [
        I("navy", "معطف النجمة", "Star Coat", {}),
        I("thobe", "الثوب الأبيض", "White Thobe", suit("#a9aec4", "#e2e5f0", "#ffffff", {deco: deco.stripe, pants: ["#d4d8e6", "#9aa0ba"], sash: ["#caa24a", "#7c5c1e"], rim: "rgba(90,100,150,.5)"}), ["خلّص فصل مدينة الملح", "Finish the Salt City chapter"], flag("b_salt")),
        I("moss", "معطف الواحة", "Oasis Coat", suit("#0c2c22", "#1a5440", "#2f8462", {deco: deco.frond, pants: ["#3c4c3a", "#20301f"]}), ["اهزم 30 وحش يطير", "Defeat 30 flying beasts"], kin("f", "w", "v", "a"), 30),
        I("frost", "معطف الثلج", "Frost Coat", suit("#5f78ac", "#93add8", "#d2e2fb", {deco: deco.quilt, pants: ["#54679c", "#33426e"], fur: puff}), ["خلّص فصل كامل بدون ما تموت، على العادية أو أصعب", "Finish a whole chapter without falling, on Normal or harder"], won(16)),
        I("ember", "معطف الجمر", "Ember Coat", suit("#140a0a", "#34150f", "#622a1a", {deco: deco.ember, trim: ["#ffc46a", "#d8541e"], pants: ["#3a201c", "#1e100e"], sash: ["#ff9a4a", "#8a2c12"]}), ["اهزم 6 عمالقة حجر", "Defeat 6 stone giants"], kin("k"), 6),
        I("pearl", "معطف الغوص", "Diver's Coat", suit("#06303a", "#0f5a64", "#2f949a", {deco: deco.pearl, trim: ["#f2fffb", "#7fc8c0"], pants: ["#12424c", "#08262e"]}), ["اهزم أم الظلام", "Defeat the Mother of Darkness"], won(26)),
        I("royal", "بشت الملوك", "Royal Bisht", suit("#0a080c", "#1c161c", "#362a30", {deco: deco.royal, trim: ["#ffe08a", "#d8982a"], pants: ["#efe9dc", "#a89f8c"], sash: ["#ffe08a", "#a86e1c"]}), ["خلّص ليلة الزعماء", "Clear the Night of the Bosses"], won(12)),
        I("sky", "معطف المجرة", "Galaxy Coat", suit("#0a0630", "#2a1674", "#5840cc", {deco: deco.sky, trim: ["#fff6d0", "#b9a0ff"]}), ["خلّص رحلة ثانية", "Finish a second journey"], won(22))
      ],
      head: [
        I("none", "بدون شي", "Nothing", {}),
        I("shmagh", "الشماغ الأحمر", "Red Shmagh", {gear: nhead.shmagh}, ["اهزم 10 وحوش تطلع من تحت الرمل", "Defeat 10 beasts that rise from the sand"], kin("z"), 10),
        I("ghutra", "الغترة البيضا", "White Ghutra", {gear: nhead.ghutra}, ["خلّص طلبات كل الناس في الطريق", "Finish every request along the road"], s => won(9)() ? 4 : Object.keys(STAR.folk).filter(k => s.q?.[k] === 2).length, 4),
        I("cap", "طاقية الفرو", "Fur Cap", {gear: nhead.cap}, ["خلّص فصل سلم السما", "Finish the Sky Ladder chapter"], flag("b_gate")),
        I("crown", "تاج التحديات", "Crown of Challenges", {gear: nhead.crown}, ["خلّص أربع تحديات", "Finish four challenges"], s => Object.keys(s.trial || {}).length, 4),
        I("ice", "تاج الزجاج", "Glass Crown", {gear: nhead.ice}, ["خلّص ليلة الأراضي الثلاث", "Clear the Night of the Three Lands"], won(28))
      ]
    },
    m: {
      move: [
        I("hug", "الحضن", "The Hug", "hug"),
        I("dance", "الرقصة", "The Dance", "dance"),
        I("toss", "رمي النجمة", "Star Toss", "toss", ["اهزم 25 وحش", "Defeat 25 beasts"], all, 25),
        I("clap", "لعبة التصفيق", "Clapping Game", "clap", ["ارتاح عند 5 نيران", "Rest at 5 fires"], s => Object.keys(s.fires || {}).length, 5),
        I("rps", "حجرة ورقة مقص", "Rock Paper Scissors", "rps", ["اهزم حارس البير", "Defeat the Warden of the Well"], flag("b_deep")),
        I("fly", "طيران نجم", "Najm Takes Off", "fly", ["افتح 8 مهارات", "Unlock 8 skills"], s => Object.keys(s.sk || {}).length, 8),
        I("coffee", "القهوة", "Coffee", "coffee", ["خلّص طلب أبو سالم", "Finish Abu Salem's request"], s => s.q?.salem === 2 ? 1 : 0),
        I("kite", "الطيارة الورق", "The Kite", "kite", ["خلّص طلب حمد", "Finish Hamad's request"], s => s.q?.hamad === 2 ? 1 : 0),
        I("ardah", "العرضة", "The Ardah", "ardah", ["اهزم آكل النجوم", "Defeat the Star Eater"], s => s.f.b_gate || s.ends ? 1 : 0),
        I("lantern", "فوانيس السما", "Sky Lanterns", "lantern", ["شوف أي نهاية", "See any ending"], s => s.ends || s.f.done ? 1 : 0),
        I("fireworks", "ألعاب النور", "Fireworks", "fireworks", ["اهزم 150 وحش", "Defeat 150 beasts"], all, 150)
      ]
    }
  }
  const slots = {r: {dress: ["اللبس", "Outfit"], scarf: ["الوشاح", "Scarf"], lamp: ["نور الفانوس", "Lantern light"]}, n: {dress: ["اللبس", "Outfit"], head: ["على الراس", "Headwear"]}, m: {move: ["الحركات", "Moves"]}}
  const flat = Object.entries(items).flatMap(([w, g]) => Object.entries(g).flatMap(([s, l]) => l.map(i => ({...i, key: `${w}.${s}.${i.id}`}))))
  const base = {r: structuredClone(RAHAF.ink), n: structuredClone(NAJM.ink)}
  const on = () => { const w = store.get(mine("rahaf:wear"), {}); return {r: {}, n: {}, ...w, m: {move: "hug", ...w.m}} }
  const find = (w, s, id) => items[w][s].find(i => i.id === id) || items[w][s][0]
  const owned = () => store.get(mine("rahaf:own"), {})
  const has = k => STAR.owner || !flat.find(i => i.key === k)?.need || !!owned()[k]
  const fit = (w = on()) => {
    for (const [k, D] of [["r", RAHAF], ["n", NAJM]]) {
      for (const a in D.ink) delete D.ink[a]
      Object.assign(D.ink, base[k], ...Object.keys(items[k]).map(s => find(k, s, w[k][s]).ink))
    }
  }
  return {items, slots, flat, on, find, has, fit, strew, beam, line, shard,
    put(w, s, id) { const o = on(); store.set(mine("rahaf:wear"), {...o, [w]: {...o[w], [s]: id}}); fit() },
    earn(saves) {
      const o = owned(), fresh = flat.filter(i => i.need && !o[i.key] && saves.some(s => i.got(s) >= i.of))
      if (fresh.length) store.set(mine("rahaf:own"), {...o, ...Object.fromEntries(fresh.map(i => [i.key, 1]))})
      return fresh
    },
    saves: load => [1, 2, 3].map(i => load("slot" + i)).filter(Boolean)
  }
})()
if (location.protocol === "file:") document.head.append(Object.assign(document.createElement("script"), {src: "assets/mine/owner.js"}))

Object.assign(STAR.moves, {
  coffee: {
    len: 11, pops: [[2.8, "n", "wow"], [5.2, "n", "heart"], [7, "r", "laugh"], [8.6, "n", "star"]],
    pose(t, r, n, h) {
      n.x = 46
      h.rest(r)
      h.rest(n, 1)
      const pour = t > 1 && t < 3.6, sip = t > 4.2 && t < 8.6 ? Math.max(0, Math.sin((t - 4.2) * 1.45)) : 0
      r.R = pour ? [42, -46] : [26, -26]
      r.L = t > 4 ? [10, -28 - sip * 26] : [-19, -8]
      n.L = [-14, -27 - sip * 27]
      n.R = [12, -18]
      r.nod = pour ? .12 : -sip * .1
      n.nod = pour ? .14 : -sip * .1
      r.lean = pour ? .08 : 0
      if (t > 8.6) h.giggle(r, 10), h.giggle(n, 9), r.y = n.y = 0
    },
    draw(c, q, x, y, k, st) {
      const t = q.t, cup = (a, b) => { c.fillStyle = "#fbf6ea"; c.beginPath(); c.moveTo(a - 3, b - 4); c.lineTo(a + 3, b - 4); c.quadraticCurveTo(a + 2.4, b, a, b); c.quadraticCurveTo(a - 2.4, b, a - 3, b - 4); c.fill(); c.strokeStyle = "#b03a34"; c.lineWidth = .7; c.beginPath(); c.moveTo(a - 2.8, b - 3); c.lineTo(a + 2.8, b - 3); c.stroke(); for (const d of [-1, 1]) { c.strokeStyle = `rgba(255,255,255,${.3 + .15 * Math.sin(t * 3 + d)})`; c.beginPath(); c.moveTo(a + d, b - 5); c.quadraticCurveTo(a + d + Math.sin(t * 4 + d) * 2, b - 8, a + d, b - 12); c.stroke() } }
      const nx = x(q.gap + st.n.L[0] * .46 - 1), ny = y(st.n.L[1] * .46)
      cup(nx, ny)
      if (t > 4) cup(x(st.r.L[0] * .48 + 2), y(st.r.L[1] * .48))
      const px = x(st.r.R[0] * .48 + 3), py = y(st.r.R[1] * .48 + 1), d = x(1) - x(0), tip = STAR.smooth(t, 1, 1.5) * (1 - STAR.smooth(t, 3.2, 3.7))
      c.save()
      c.translate(px, py)
      c.scale(d * .95, .95)
      c.rotate(tip * .62)
      const g = c.createLinearGradient(-7, 0, 7, 0)
      g.addColorStop(0, "#7a4a12")
      g.addColorStop(.45, "#ffe09a")
      g.addColorStop(1, "#a8701e")
      c.fillStyle = g
      c.beginPath()
      c.moveTo(-5, 8)
      c.quadraticCurveTo(-8, 1, -2.6, -3)
      c.lineTo(-3.4, -7)
      c.lineTo(3, -7)
      c.lineTo(2.6, -4.6)
      c.lineTo(11, -6.6)
      c.lineTo(5, -.6)
      c.quadraticCurveTo(7.4, 4, 5, 8)
      c.fill()
      c.beginPath()
      c.moveTo(-3.6, -7)
      c.quadraticCurveTo(0, -14, 3.2, -7)
      c.fill()
      disc(c, 0, -12, 1, "#ffe9b0")
      c.strokeStyle = "#8a5a1c"
      c.lineWidth = 1.5
      c.beginPath()
      c.moveTo(-3, -5)
      c.quadraticCurveTo(-11, -3, -6.4, 5)
      c.stroke()
      c.restore()
      if (tip > .9) STAR.wear.line(c, [[px + d * 11, py + 2], [nx, ny - 4]], 1, "#b07a34")
    }
  },
  kite: {
    len: 12, solo: 1, pops: [[2, "r", "wow"], [4.4, "n", "star"], [7, "r", "laugh"], [9.4, "n", "heart"]],
    at: t => { const u = STAR.smooth(t, .6, 3) * (1 - STAR.smooth(t, 10.4, 11.4)); return [30 + u * 34 + Math.sin(t * 1.3) * 15 * u, -34 - u * 84 + Math.sin(t * 2.1) * 8 * u] },
    pose(t, r, n, h) {
      n.x = 40
      n.yaw = .44
      const w = Math.sin(t * 5) * 3
      Object.assign(r, {R: [26, -64 + w], L: [14, -52 - w], nod: -.18, lean: -.05 + Math.sin(t * 1.3) * .03, joy: t > 3 && t < 10 ? 1 : 0, mouth: t > 3 && t < 5 ? .6 : 0})
      Object.assign(n, {nod: -.18, R: t > 3.6 && t < 8 ? [24, -80 + Math.sin(t * 6) * 3] : [12, -34], joy: t > 4 ? 1 : 0})
    },
    draw(c, q, x, y, k, st) {
      const [a, b] = STAR.moves.kite.at(q.t), kx = x(a), ky = y(b), hx = x(st.r.R[0] * .48), hy = y(st.r.R[1] * .48)
      c.strokeStyle = "rgba(255,240,215,.75)"
      c.lineWidth = .6
      c.beginPath()
      c.moveTo(hx, hy)
      c.quadraticCurveTo((hx + kx) / 2, (hy + ky) / 2 + 16, kx, ky)
      c.stroke()
      c.save()
      c.translate(kx, ky)
      c.rotate(Math.sin(q.t * 2.1) * .2 + (x(1) - x(0)) * .4)
      poly(c, "#e0484a", 0, -15, -10, -2, 0, -2)
      poly(c, "#f4b544", 0, -15, 10, -2, 0, -2)
      poly(c, "#2f9a8a", -10, -2, 0, 15, 0, -2)
      poly(c, "#f6efe0", 10, -2, 0, 15, 0, -2)
      STAR.wear.line(c, [[0, -15], [0, 15]], .7, "#4a2a18")
      STAR.wear.line(c, [[-10, -2], [10, -2]], .7, "#4a2a18")
      const tail = Array.from({length: 9}, (_, i) => [Math.sin(q.t * 6 - i * .8) * i * .7, 15 + i * 3.4])
      STAR.wear.line(c, tail, .8, "#f6efe0")
      tail.forEach(([u, v], i) => i % 2 && poly(c, i % 4 === 1 ? "#e0484a" : "#f4b544", u - 2.8, v - 1.8, u + 2.8, v + 1.8, u + 2.8, v - 1.8, u - 2.8, v + 1.8))
      c.restore()
    }
  },
  ardah: {
    len: 12, pops: [[1, "r", "note"], [2.6, "n", "note"], [5, "r", "star"], [7.4, "n", "star"], [9.6, "r", "heart"]],
    pose(t, r, n, h) {
      n.x = 40
      n.yaw = .44
      const w = Math.sin(t * 2.6), step = Math.abs(Math.sin(t * 2.6)), up = t > .6 && t < 11 ? 1 : 0
      for (const o of [r, n]) Object.assign(o, {lean: w * .075, y: -step * 2, sit: (1 - step) * .06, nod: -w * .05, R: up ? [24 + w * 9, -72 - step * 8] : [17, -34], L: [-19, -30], joy: t > 4 && t < 10.6 ? 1 : 0, mouth: up ? .25 + .3 * Math.abs(Math.sin(t * 5.2)) : 0})
    },
    draw(c, q, x, y, k, st) {
      const d = x(1) - x(0)
      for (const [o, s, at] of [[st.r, .48, 0], [st.n, .46, q.gap]]) {
        const [a, b] = o.R, hx = x(at + (a + o.lean * -b) * s + 1), hy = y(b * s + o.y)
        c.save()
        c.translate(hx, hy)
        c.scale(d, 1)
        c.rotate(.2 + Math.sin(q.t * 2.6) * .34)
        const g = c.createLinearGradient(-2, 0, 3, 0)
        g.addColorStop(0, "#8f98b4")
        g.addColorStop(.5, "#ffffff")
        g.addColorStop(1, "#aab4d0")
        c.fillStyle = g
        c.beginPath()
        c.moveTo(-1.1, -1)
        c.quadraticCurveTo(-.6, -22, 6, -38)
        c.quadraticCurveTo(3, -20, 1.5, -1)
        c.fill()
        c.fillStyle = "#e0ac48"
        c.fillRect(-4, -2, 8, 1.8)
        c.fillRect(-1, -1, 2, 6)
        disc(c, 0, 5.4, 1.5, "#ffe09a")
        if (Math.sin(q.t * 2.6) > .9) STAR.spark(c, 5, -33, 5, "#ffffff")
        c.restore()
      }
    }
  },
  lantern: {
    len: 12, solo: 1, pops: [[2.4, "r", "star"], [5, "n", "wow"], [7.4, "r", "heart"], [8.8, "n", "heart"]],
    pose(t, r, n, h) {
      n.x = 40
      n.yaw = t > 8 ? -.44 : .44
      const lift = STAR.smooth(t, .6, 2.4)
      if (t < 3) r.R = [22, -44 - lift * 40], r.L = [8, -44 - lift * 40], n.R = [20, -44 - lift * 36], n.L = [4, -44 - lift * 36]
      r.nod = n.nod = t < 8 ? -.2 * lift : .02
      if (t > 3 && t < 5.4) r.joy = n.joy = 1, r.mouth = .5
      if (t > 8) r.lean = .06, n.lean = -.06, r.joy = n.joy = 1
    },
    draw(c, q, x, y, k) {
      for (let i = 0; i < 13; i++) {
        const own = i < 2, t0 = own ? 2 : 2.4 + i * .42, u = q.t - t0
        if (!own && u < 0) continue
        const side = (i * .618 % 1) * 230 - 85, a = own ? (i ? q.gap + 5 : 7) : side, b = own ? -22 - STAR.smooth(q.t, .6, 2.4) * 19 - Math.max(0, u) * 12 : -8 - u * 14, s = own ? 1 : .55 + i % 3 * .16, f = Math.max(0, Math.min(1, own ? q.t * 2 : u, (11.4 - q.t) * 1.2)), X = x(a + Math.sin(q.t * .9 + i) * 5), Y = y(b)
        c.save()
        c.globalAlpha = f
        k.glow(c, X, Y, 32 * s, "rgba(255,160,70,A)", .5)
        c.translate(X, Y)
        c.scale(s, s)
        const g = c.createLinearGradient(0, -13, 0, 7)
        g.addColorStop(0, "#e2682c")
        g.addColorStop(1, "#ffe9a8")
        c.fillStyle = g
        c.beginPath()
        c.moveTo(-4, 6)
        c.bezierCurveTo(-9, -3, -7, -13, 0, -13)
        c.bezierCurveTo(7, -13, 9, -3, 4, 6)
        c.fill()
        STAR.wear.line(c, [[-3, 5], [-4, -10]], .4, "rgba(150,60,20,.5)")
        STAR.wear.line(c, [[3, 5], [4, -10]], .4, "rgba(150,60,20,.5)")
        c.fillStyle = "#7a3a1a"
        c.fillRect(-4, 5.4, 8, 1.3)
        c.restore()
      }
    }
  },
  fireworks: {
    len: 12, pops: [[2.2, "r", "wow"], [4.2, "n", "star"], [6.6, "r", "laugh"], [8.6, "n", "spark"]],
    pose(t, r, n, h) {
      n.x = 42
      n.yaw = .44
      const u = t % 1.7, go = t > .8 && t < 10
      r.nod = n.nod = go ? -.2 : 0
      if (go) n.R = u < .4 ? [26, -84] : [20, -60], n.L = [-12, -36], r.joy = n.joy = 1, r.mouth = .6, r.R = [20, -70 - Math.abs(Math.sin(t * 7)) * 8], r.L = [-20, -70 - Math.abs(Math.sin(t * 7)) * 8], r.y = -Math.abs(Math.sin(t * 7)) * 2
    },
    draw(c, q, x, y, k) {
      for (let i = 0; i < 6; i++) {
        const u = q.t - .9 - i * 1.5, a = 30 + Math.sin(i * 4.1) * 72, top = -112 - i % 3 * 20, rgb = ["255,190,90", "130,200,255", "255,120,170", "150,255,190", "200,150,255", "255,240,190"][i]
        if (u < 0 || u > 2.5) continue
        if (u < .6) { const v = u / .6, X = x(q.gap + 10 + (a - q.gap - 10) * v), Y = y(-38 + (top + 38) * Math.sin(v * Math.PI / 2)); k.glow(c, X, Y, 14, `rgba(${rgb},A)`, .9); STAR.spark(c, X, Y, 4, "#fff"); continue }
        const v = u - .6, f = Math.max(0, 1 - v / 1.9), R = 52 * (1 - Math.exp(-v * 3.4))
        k.glow(c, x(a), y(top), 80, `rgba(${rgb},A)`, .4 * f * f)
        for (let j = 0; j < 30; j++) {
          const g = j * 2.4, l = R * (j % 3 ? 1 : .58), X = x(a + Math.cos(g) * l), Y = y(top + Math.sin(g) * l + v * v * 12)
          STAR.wear.line(c, [[X, Y], [X - Math.cos(g) * 7 * f * (x(1) - x(0)), Y - Math.sin(g) * 7 * f]], 1.3, `rgba(${rgb},${f * .8})`)
          disc(c, X, Y, 1.3 * f + .2, `rgba(255,255,255,${f})`)
        }
      }
    }
  }
})
STAR.gated = ["coffee", "kite", "ardah", "lantern", "fireworks"]
for (const k of STAR.gated) {
  STAR.idle.pops[k] = STAR.moves[k].pops
  STAR.idle.len[k] = STAR.moves[k].len
  STAR.idle.both.push(k)
  if (STAR.moves[k].solo) STAR.idle.solo.push(k)
}
STAR.allowed = k => !STAR.gated.includes(k) || STAR.wear.has("m.move." + k)

STAR.stage = (c, w, h, t, f) => {
  const {who, slot, list} = STAR.trying, i = [...document.querySelectorAll("#picks button")].indexOf(document.activeElement), it = list?.[i], W = STAR.wear, at = W.on()
  if (it && slot && who !== "m") at[who] = {...at[who], [slot]: it.id}
  const id = who === "m" ? (it?.id || at.m.move) : "", key = who + slot + (it?.id || "")
  if (STAR.trying.key !== key) Object.assign(STAR.trying, {key, t0: t, st: null})
  const u = t - STAR.trying.t0, k = h / 1080 * (w > h ? 1 : .86), floor = h * (w > h ? .84 : .62), glow = (c, x, y, r, col, a) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col.replace("A", a))
    g.addColorStop(1, col.replace("A", 0))
    c.save()
    c.globalCompositeOperation = "lighter"
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
    c.restore()
  }
  f = Math.max(375 * k, Math.min(w - 375 * k, f))
  let g = c.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, "#070618")
  g.addColorStop(.6, "#1a1440")
  g.addColorStop(1, "#0b0920")
  c.fillStyle = g
  c.fillRect(0, 0, w, h)
  for (const [x, y, r, ph] of STAR.sky) { c.globalAlpha = .2 + .4 * (.5 + .5 * Math.sin(t * 1.2 + ph)); disc(c, x * w, y * h, r * Math.max(.6, k), "#f2eaff") }
  c.globalAlpha = 1
  const cone = c.createLinearGradient(0, 0, 0, floor)
  cone.addColorStop(0, "rgba(170,180,255,0)")
  cone.addColorStop(1, "rgba(190,200,255,.16)")
  poly(c, cone, f - 110 * k, 0, f + 110 * k, 0, f + 330 * k, floor, f - 330 * k, floor)
  glow(c, f, floor - 260 * k, 560 * k, "rgba(140,140,255,A)", .28)
  for (const [r, y, col] of [[350, 34, "#0d0a26"], [350, 14, "#241c50"], [336, 8, "#3a2f78"], [300, 8, "#2c2460"]]) { c.fillStyle = col; c.beginPath(); c.ellipse(f, floor + y * k, r * k, r * .2 * k, 0, 0, Math.PI * 2); c.fill() }
  c.strokeStyle = "rgba(244,200,110,.75)"
  c.lineWidth = 2.4 * k
  c.beginPath()
  c.ellipse(f, floor + 8 * k, 318 * k, 63 * k, 0, 0, Math.PI * 2)
  c.stroke()
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * .12; STAR.spark(c, f + Math.cos(a) * 318 * k, floor + 8 * k + Math.sin(a) * 63 * k, 7 * k, "rgba(255,224,150,.9)") }
  W.fit(at)
  if (who === "m") {
    const S = 5.4 * k, len = STAR.idle.len[id], q = STAR.trying.q = STAR.trying.q?.k === id ? STAR.trying.q : {k: id, len, d: 1, near: 1, side: -.44, st: null}
    q.t = u % (len + .6)
    c.save()
    c.translate(f, floor)
    c.scale(S, S)
    const p = {x: -22, y: 0}, to = STAR.idle.pose(q).n.x, n = STAR.trying.n ||= {x: 16, y: 0, pace: 0}, dt = Math.min(.05, Math.max(0, t - (n.at ?? t)))
    n.at = t
    const was = n.x
    n.x += (p.x + to - n.x) * Math.min(1, dt * 8)
    n.pace = dt ? (n.x - was) / dt : 0
    STAR.idle.draw(c, q, p, n, t, 0, {glow})
    c.restore()
  } else for (const z of who ? [who] : ["r", "n"]) {
    const s = (who ? 6.6 : 5.4) * k, spin = who && slot !== "lamp" ? STAR.smooth(u % 7, 1.4, 3.6) * Math.PI * 2 : 0, o = STAR.idle.view({yaw: .44 + spin, lean: 0, nod: 0, sit: 0, joy: u % 7 > 4 && u % 7 < 5.6 ? 1 : 0, R: z === "r" ? [18, -31 + Math.sin(t * 2)] : [13, -34 + Math.sin(t * 2)], L: z === "r" ? [-18, -31 - Math.sin(t * 2)] : [-13, -34]}, 1), x = who ? f - 30 * k : f + (z === "r" ? -150 : 130) * k
    c.save()
    c.translate(x, floor)
    c.scale(s, s)
    const still = slot === "lamp" || !who
    z === "r" ? RAHAF.draw(c, still ? {t, face: 1} : {t, ...o}) : NAJM.draw(c, still ? {t, face: -1} : {t, ...o})
    c.restore()
  }
  W.fit()
  if (w < h) {
    const g = c.createLinearGradient(0, h * .72, 0, h)
    g.addColorStop(0, "rgba(0,0,0,0)")
    g.addColorStop(1, "#000")
    c.fillStyle = g
    c.fillRect(0, h * .72, w, h)
  }
  if (it?.need && !W.has(`${who}.${slot}.${it.id}`)) {
    const x = f, y = floor + 70 * k, s = k * 1.5
    disc(c, x, y, 30 * s, "rgba(10,8,30,.85)")
    c.strokeStyle = "#ffd27a"
    c.lineWidth = 4 * s
    c.beginPath()
    c.arc(x, y - 5 * s, 7 * s, Math.PI, 0)
    c.stroke()
    box(c, x - 11 * s, y - 5 * s, 22 * s, 16 * s, 3 * s, "#ffd27a")
    disc(c, x, y + 2 * s, 2.6 * s, "#2a1c08")
  }
}
STAR.wardrobe = (path, load) => {
  const W = STAR.wear, [, who, slot, id] = path, saves = W.saves(load)
  W.earn(saves)
  const at = W.on(), count = l => [l.filter(([k]) => W.has(k)).length, l.length], keys = (w, s) => W.items[w][s].map(i => [`${w}.${s}.${i.id}`]), tally = (w, s) => { const [a, b] = count(s ? keys(w, s) : Object.keys(W.items[w]).flatMap(q => keys(w, q))); return [`مفتوح ${a} من ${b}`, `${a} of ${b} unlocked`] }
  STAR.trying = {who, slot}
  if (!who) return {look: "main stage", text: ["التخصيص", "Customize"], picks: [["r", "رهف", "Rahaf"], ["n", "نجم", "Najm"], ["m", "الحركات", "Moves"]].map(([w, ar, en]) => ({label: [ar, en], sub: tally(w), go: w === "m" ? ["w", "m", "move"] : ["w", w]})).concat({label: ["رجوع", "Back"], go: ["main"]})}
  if (!slot) return {look: "main stage", text: who === "r" ? ["تخصيص رهف", "Customize Rahaf"] : ["تخصيص نجم", "Customize Najm"], picks: Object.entries(W.slots[who]).map(([s, n]) => ({label: n, sub: tally(who, s), go: ["w", who, s]})).concat({label: ["رجوع", "Back"], go: ["w"]})}
  const list = STAR.trying.list = W.items[who][slot], cur = W.find(who, slot, at[who][slot]).id
  if (id && W.has(`${who}.${slot}.${id}`)) return W.put(who, slot, id), STAR.wardrobe(["w", who, slot], load)
  return {look: "main stage", now: id ? list.findIndex(i => i.id === id) : Math.max(0, list.findIndex(i => i.id === cur)), text: who === "m" ? touchy() ? ["اختر حركتك المفضلة، وزرها يطلع لك في اللعب وإنت واقف", "Pick your favorite move, its button shows while you stand still"] : [`اختر حركتك المفضلة، وفي اللعب اضغط ${STAR.kname(STAR.bind().emote[0])[0]} وإنت واقف`, `Pick your favorite move, then press ${STAR.kname(STAR.bind().emote[0])[1]} while standing still`] : W.slots[who][slot], picks: list.map(i => {
    const open = W.has(`${who}.${slot}.${i.id}`), got = Math.min(i.of, Math.max(0, ...saves.map(s => i.need ? i.got(s) : 0)))
    return {label: i.n, go: ["w", who, slot, i.id], sub: i.id === cur && open ? ["مختارة الحين", "Selected"] : open ? ["متاحة", "Available"] : i.of > 1 ? [`${i.need[0]}، ${got} من ${i.of}`, `${i.need[1]}, ${got} of ${i.of}`] : i.need}
  }).concat({label: ["رجوع", "Back"], go: who === "m" ? ["w"] : ["w", who]})}
}
