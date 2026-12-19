GAMES.sand = ({view, beep, L, award, chime}) => {
  const tall = view.H > view.W, w = tall ? 560 : 900, hh = tall ? 820 : 540, Z = new Float32Array(w * hh), grit = new Float32Array(w * hh), k = h("canvas", {width: w, height: hh}), kc = k.getContext("2d"), img = kc.createImageData(w, hh), g = {score: ""}, S = air({sea: ["lowpass", 420, .4], rub: ["bandpass", 2600, .7]})
  let tool = "rake", at = null, way = null, things = [], held = null, ring = null, rings = 0, tide = 0, wet = 0, now = 0, btn = [], B = {}, dirty = [0, 0, w, hh], busy = false, rub = 0
  const calm = () => { for (let i = 0; i < w * hh; i++) Z[i] = Math.sin(i % w / 60 + now + Math.sin(i / w / 80) * 2) * .5 }
  for (let i = 0; i < grit.length; i++) grit[i] = (Math.random() - .5) * .11 + (Math.random() > .992 ? -.2 : 0)
  calm()
  const each = (a, b, d, e, fn) => {
    a = Math.max(0, Math.floor(a))
    b = Math.max(0, Math.floor(b))
    d = Math.min(w, Math.ceil(d))
    e = Math.min(hh, Math.ceil(e))
    for (let y = b; y < e; y++) for (let x = a; x < d; x++) fn(x, y, y * w + x)
    const q = [Math.max(0, a - 2), Math.max(0, b - 2), Math.min(w, d + 2), Math.min(hh, e + 2)]
    dirty = dirty ? [Math.min(dirty[0], q[0]), Math.min(dirty[1], q[1]), Math.max(dirty[2], q[2]), Math.max(dirty[3], q[3])] : q
  }
  const drag = (p, q) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / len, (q[1] - p[1]) / len]
    way = way ? [mix(way[0], u[0], .45), mix(way[1], u[1], .45)] : u
    const n = Math.hypot(...way) || 1, [a, b] = [way[0] / n, way[1] / n], R = {rake: 58, fine: 30, finger: 22, flat: 44}[tool], gap = tool === "rake" ? 14.5 : 8.6, tall_ = tool === "rake" ? 5 : 3
    each(Math.min(p[0], q[0]) - R, Math.min(p[1], q[1]) - R, Math.max(p[0], q[0]) + R, Math.max(p[1], q[1]) + R, (x, y, i) => {
      const dx = x - p[0], dy = y - p[1]
      if (tool === "rake" || tool === "fine") {
        const on = dx * a + dy * b, d = dy * a - dx * b
        if (on < -5 || on > len + 5 || Math.abs(d) > R) return
        Z[i] = mix(Z[i], Math.cos(d / gap * TAU) * tall_ * Math.min(1, (R - Math.abs(d)) / 5), .8)
        return
      }
      const t = clamp(dx * u[0] + dy * u[1], 0, len), d = Math.hypot(dx - u[0] * t, dy - u[1] * t)
      if (d > R) return
      if (tool === "flat") Z[i] *= .55 + .45 * (d / R) ** 2
      else Z[i] = mix(Z[i], 4.5 * Math.exp(-(((d - 13) / 5) ** 2)) - 8 * Math.exp(-((d / 7) ** 2)), d < 16 ? .75 : .125 * (R - d))
    })
    rub = Math.min(.16, rub + len * .003)
  }
  const stuff = (c, o) => {
    const r = seeded(o.n)
    c.save()
    c.translate(o.x, o.y)
    c.fillStyle = "rgba(70,40,20,.32)"
    c.beginPath()
    c.ellipse(o.r * .28, o.r * .34, o.r * 1.04, o.r * .86, .5, 0, TAU)
    c.fill()
    c.rotate(o.a)
    if (o.k === "stone") {
      const G = c.createRadialGradient(-Math.cos(o.a - .8) * o.r * .3, Math.sin(o.a - .8) * o.r * .3, 1, 0, 0, o.r * 1.1)
      G.addColorStop(0, "#d9d2c2")
      G.addColorStop(.45, ["#8d8a80", "#6c6f73", "#a08a74", "#57504c"][o.n % 4])
      G.addColorStop(1, "#2f2a28")
      c.fillStyle = G
      c.beginPath()
      c.ellipse(0, 0, o.r, o.r * (.68 + r() * .2), 0, 0, TAU)
      c.fill()
      c.strokeStyle = "rgba(255,250,235,.16)"
      c.lineWidth = 1.6
      c.beginPath()
      c.ellipse(0, o.r * (r() - .5) * .5, o.r * .8, o.r * .2, r() - .5, 0, Math.PI)
      c.stroke()
    } else if (o.k === "shell") {
      for (let i = -4; i <= 4; i++) {
        const x = i * o.r * .22, y = -o.r * .8 + Math.abs(i) * o.r * .1
        c.fillStyle = i % 2 ? "#f6dfcd" : "#e2a68c"
        c.beginPath()
        c.moveTo(0, o.r * .8)
        c.quadraticCurveTo(x * 1.1 - o.r * .1, -o.r * .2, x - o.r * .14, y)
        c.lineTo(x + o.r * .14, y)
        c.fill()
      }
      disc(c, 0, o.r * .76, o.r * .2, "#c9866a")
    } else {
      c.strokeStyle = "#d9713f"
      c.lineCap = "round"
      for (let i = 0; i < 5; i++) {
        c.rotate(TAU / 5)
        for (let j = 6; j > 0; j--) {
          c.lineWidth = o.r * (.62 - j * .065)
          c.beginPath()
          c.moveTo(0, 0)
          c.lineTo(0, -o.r * j / 6)
          c.stroke()
        }
        for (let j = 1; j < 5; j++) disc(c, 0, -o.r * j / 4.6, 1.4, "#ffd3a1")
      }
    }
    c.restore()
  }
  const keep = async () => {
    if (busy) return
    busy = true
    const full = h("canvas", {width: w, height: hh}), c = full.getContext("2d")
    c.drawImage(k, 0, 0)
    things.forEach(o => stuff(c, o))
    try {
      const blob = await blobOf(full), id = Date.now()
      await shelf(s => s.put({id, user, w, h: hh, at: id, mirrored: 0, sand: 1, paint: blob, full: blob}))
      const n = (await myArt()).filter(a => a.sand).length
      if (game === g) {
        award(0)
        if (n >= 5) award(3)
      }
      chime()
      toast(icon("save"), L("انحفظت", "Saved"), L("تلقاها في رسوماتك بالمرسم", "Find it with your pictures in the Studio"))
    } catch { toast(icon("info"), L("ما قدرت أحفظها", "Could not save it"), L("المتصفح مانع الحفظ", "The browser blocked saving")) }
    busy = false
  }
  const wash = () => {
    if (tide) return
    tide = .001
    S.set("sea", .75, .9)
    award(1)
  }
  g.drag = (type, X, Y) => {
    if (type === "pointerup") {
      if (ring?.r > 60 && ++rings >= 5 && things.length >= 5) award(2)
      return at = way = held = ring = null
    }
    const p = [(X - B.x) / B.s, (Y - B.y) / B.s]
    if (type === "pointermove") {
      if (held) {
        held.x = clamp(p[0], 10, w - 10)
        held.y = clamp(p[1], 10, hh - 10)
      } else if (at && Math.hypot(p[0] - at[0], p[1] - at[1]) > 3) {
        drag(at, p)
        at = p
      }
      return
    }
    const b = btn.find(r => inBox(r, X, Y))
    if (b) return b[4]()
    if (tide || p[0] < 0 || p[1] < 0 || p[0] > w || p[1] > hh) return
    held = things.findLast(o => Math.hypot(o.x - p[0], o.y - p[1]) < o.r + 6)
    if (held) return beep(300, .04)
    if (["stone", "shell", "star"].includes(tool)) {
      if (things.length > 40) things.shift()
      held = {k: tool, x: p[0], y: p[1], r: tool === "stone" ? 16 + Math.random() * 20 : 15 + Math.random() * 6, a: Math.random() * TAU, n: rnd(99)}
      things.push(held)
      S.pop(tool === "stone" ? 380 : 1500, .12, .5, 2)
    } else if (tool === "ring") ring = {x: p[0], y: p[1], r: 8}
    else at = p
  }
  g.step = dt => {
    now += dt
    rub = Math.max(0, rub - dt * .5)
    S.hush(1)
    S.set("rub", rub, .05)
    if (!tide) S.set("sea", .12 + .07 * Math.sin(now * .5), .4)
    wet = Math.max(0, wet - dt * .12)
    if (ring) {
      const a = ring.r
      ring.r = Math.min(260, a + dt * 75)
      rub = .08
      each(ring.x - ring.r, ring.y - ring.r, ring.x + ring.r, ring.y + ring.r, (x, y, i) => {
        const d = Math.hypot(x - ring.x, y - ring.y)
        if (d < ring.r && d > a - 9) Z[i] = mix(Z[i], Math.cos(d / 14.5 * TAU) * 5 * Math.min(1, d / 14), .6)
      })
    }
    if (!tide) return
    const was = tide
    tide += dt
    if (was < 2.6 && tide >= 2.6) {
      things = []
      calm()
      dirty = [0, 0, w, hh]
      wet = 1
      S.set("sea", .12, 1.6)
    }
    if (tide > 6) tide = 0
  }
  const bake = () => {
    if (!dirty) return
    const [a, b, d, e] = dirty, p = img.data
    for (let y = b; y < e; y++) for (let x = a; x < d; x++) {
      const i = y * w + x, l = clamp(.64 + ((Z[x < w - 1 ? i + 1 : i] - Z[x ? i - 1 : i]) * .6 + (Z[y < hh - 1 ? i + w : i] - Z[y ? i - w : i]) * .7) * .1 + grit[i] + Z[i] * .012, 0, 1), q = i * 4
      p[q] = 122 + 130 * l
      p[q + 1] = 82 + 146 * l
      p[q + 2] = 56 + 132 * l
      p[q + 3] = 255
    }
    kc.putImageData(img, 0, 0, a, b, d - a, e - b)
    dirty = null
  }
  g.draw = c => {
    const {W, H} = view, low = W < 700 ? 160 : 66, s = Math.min((W - 24) / w, (H - 76 - low) / hh)
    B = {s, x: (W - w * s) / 2, y: 68 + (H - 76 - low - hh * s) / 2}
    bake()
    sky(c, W, H, "#6b4630", "#3a241a")
    box(c, B.x - 14, B.y - 10, w * s + 28, hh * s + 28, 6, "rgba(0,0,0,.4)")
    box(c, B.x - 12, B.y - 12, w * s + 24, hh * s + 24, 4, "#4a2d1c")
    box(c, B.x - 9, B.y - 9, w * s + 18, hh * s + 18, 3, "#7d5031")
    c.save()
    c.translate(B.x, B.y)
    c.scale(s, s)
    c.beginPath()
    c.rect(0, 0, w, hh)
    c.clip()
    c.drawImage(k, 0, 0)
    if (wet) {
      c.fillStyle = `rgba(74,44,26,${.42 * wet})`
      c.fillRect(0, 0, w, hh)
    }
    things.forEach(o => stuff(c, o))
    if (tide) {
      const u = tide < 2.6 ? Math.sin(tide / 2.6 * Math.PI / 2) : Math.max(0, 1 - ((tide - 2.6) / 3) ** 1.5), top = hh + 50 - u * (hh + 120)
      for (const [o, f] of [[0, "rgba(255,252,240,.85)"], [12, "rgba(90,170,172,.6)"], [60, "rgba(34,120,134,.6)"], [150, "rgba(16,82,102,.55)"]]) {
        c.fillStyle = f
        c.beginPath()
        c.moveTo(0, hh + 60)
        for (let x = 0; x <= w; x += 12) c.lineTo(x, top + o + Math.sin(x / 70 + now) * 14 + Math.sin(x / 23 + now * 1.7) * 5)
        c.lineTo(w, hh + 60)
        c.fill()
      }
    }
    c.restore()
    const t = (k, a, b) => ({t: L(a, b), on: tool === k, fn: () => { tool = k; beep(480, .05) }})
    btn = pills(c, [t("rake", "مشط", "Rake"), t("fine", "مشط ناعم", "Fine rake"), t("finger", "إصبع", "Finger"), t("ring", "دوائر", "Ripples"), t("flat", "سوّي الرمل", "Smooth"), t("stone", "حجر", "Stone"), t("shell", "محّارة", "Shell"), t("star", "نجمة بحر", "Starfish"), {t: L("موجة", "Wave"), fn: wash}, {t: L("احفظ", "Save"), fn: keep}], view, H - 2)
  }
  g.hush = S.hush
  g.close = S.close
  g.peek = () => ({Z, w, hh, get things() { return things }, get B() { return B }, get btn() { return btn }, get tide() { return tide }, set tool(v) { tool = v }})
  return g
}
MENU.sand = () => ({text: ["مشّط الرمل على مهلك، حط حجر ومحّار، وخل الموجة تمسحها وتبدأ من جديد", "Rake the sand slowly, lay stones and shells, then let a wave wipe it clean"], picks: [{label: ["ابدأ", "Start"], opt: {}}]})
