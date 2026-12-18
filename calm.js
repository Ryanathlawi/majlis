function air(parts) {
  const a = sound(), out = a.createGain(), N = a.sampleRate, buf = a.createBuffer(1, N * 5, N), d = buf.getChannelData(0), G = {}
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  out.connect(master)
  const srcs = Object.entries(parts).map(([k, [type, f, q]], i) => {
    const s = a.createBufferSource(), b = a.createBiquadFilter(), g = G[k] = a.createGain()
    s.buffer = buf
    s.loop = true
    b.type = type
    b.frequency.value = f
    b.Q.value = q
    g.gain.value = 0
    s.connect(b).connect(g).connect(out)
    s.start(0, i)
    return s
  })
  const me = {
    hush(v) { out.gain.setTargetAtTime(conf.sfx ? v * conf.fx / 10 : 0, a.currentTime, .12) },
    set(k, v, t = .6) { G[k].gain.setTargetAtTime(v, a.currentTime, t) },
    pop(f, len, v, q = 3) {
      const s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(), n = a.currentTime
      s.buffer = buf
      b.type = "bandpass"
      b.frequency.value = f
      b.Q.value = q
      g.gain.setValueAtTime(v, n)
      g.gain.exponentialRampToValueAtTime(.0001, n + len)
      s.connect(b).connect(g).connect(out)
      s.start(n, Math.random() * 4, len + .05)
    },
    close() {
      out.gain.setTargetAtTime(0, a.currentTime, .2)
      setTimeout(() => {
        srcs.forEach(s => s.stop())
        out.disconnect()
      }, 1500)
    }
  }
  me.hush(1)
  return me
}
const inBox = (r, x, y) => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]
function pills(c, list, view, y0) {
  const gap = 8, hh = 42, lines = [[]]
  c.font = "600 17px Plex,sans-serif"
  const w = list.map(p => c.measureText(p.t).width + 34)
  let x = 0
  list.forEach((p, i) => {
    if (x + w[i] > view.W - 20 && lines.at(-1).length) {
      lines.push([])
      x = 0
    }
    lines.at(-1).push(i)
    x += w[i] + gap
  })
  const out = []
  lines.forEach((ln, j) => {
    const y = y0 - (lines.length - j) * (hh + gap)
    let at = (view.W - ln.reduce((a, i) => a + w[i] + gap, -gap)) / 2
    for (const i of root.dir === "rtl" ? [...ln].reverse() : ln) {
      box(c, at, y, w[i], hh, 21, list[i].on ? "#e8b64c" : "rgba(20,14,10,.72)")
      words(c, list[i].t, at + w[i] / 2, y + hh / 2 + 1, 17, list[i].on ? "#1a1406" : "#f4e8d0", 600)
      out.push([at, y, w[i], hh, list[i].fn])
      at += w[i] + gap
    }
  })
  return out
}

GAMES.dots = ({view, beep, opt, L, load, save, award, chime}) => {
  const N = 36, [key, cols, data] = PIXELS[opt.n], ink = cols.split(" "), want = [...data].map(Number), g = {score: ""}, seen = load("p" + opt.n) || "", got = want.map((_, i) => seen[i] === "1" ? 1 : 0)
  if (got.every(Boolean)) got.fill(0)
  const left = ink.map((_, k) => want.filter((q, i) => q === k && !got[i]).length), pops = [], sheet = document.createElement("canvas"), dark = ink.map(q => hex(q).reduce((a, b) => a + b) < 360), brush = matchMedia("(hover:none)").matches ? 1.5 : 1.15
  let rung = 0, step = 4, cur = Math.max(0, left.findIndex(Boolean)), now = 0, idle = 0, dirty = true, at = null, swab = [], B = {}, spot = null, run = 0, end = 0, size = 0
  const keep = () => save("p" + opt.n, got.join(""))
  const choose = k => {
    if (!left[k]) return
    cur = k
    idle = 0
    dirty = true
    bell(523 * 2 ** ([0, 2, 4, 7, 9, 12][k % 6] / 12), .03)
  }
  const fill = (x, y) => {
    let n = 0
    for (let j = Math.floor(y - brush); j <= y + brush; j++) for (let i = Math.floor(x - brush); i <= x + brush; i++) {
      const p = j * N + i
      if (i < 0 || j < 0 || i >= N || j >= N || got[p] || want[p] !== cur || Math.hypot(i + .5 - x, j + .5 - y) > brush) continue
      got[p] = 1
      left[cur]--
      pops.push([i, j, now, cur])
      n++
    }
    if (!n) return
    idle = 0
    dirty = true
    if (now - rung > .18) {
      rung = now
      step = clamp(step + [-1, 1, 1, 2, -2][Math.random() * 5 | 0], 0, 9)
      bell(294 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21][step] / 12), .028)
    }
    if (left[cur]) return
    keep()
    run = 0
    const next = left.findIndex(Boolean)
    if (next >= 0) {
      bell(587, .05)
      bell(880, .04)
      cur = next
      return
    }
    end = .001
    chime()
    const done = {...load("done"), [key]: 1}, all = Object.keys(done).length
    save("done", done)
    award(0)
    if (all >= 5) award(1)
    if (all >= PIXELS.length) award(2)
  }
  const cellAt = (x, y) => [(x - B.x) / B.s, (y - B.y) / B.s]
  g.drag = (type, x, y) => {
    if (end) return
    if (type === "pointerdown") {
      spot = null
      const k = swab.findIndex(q => Math.hypot(x - q[0], y - q[1]) < q[2] + 5)
      if (k >= 0) return choose(k)
      at = cellAt(x, y)
      fill(...at)
    } else if (type === "pointermove" && at) {
      const to = cellAt(x, y), n = Math.ceil(Math.hypot(to[0] - at[0], to[1] - at[1]) * 1.5)
      for (let i = 1; i <= n && !end; i++) fill(mix(at[0], to[0], i / n), mix(at[1], to[1], i / n))
      at = to
    } else if (type === "pointerup" && at) {
      at = null
      keep()
    }
  }
  g.dir = (x, y) => {
    spot ||= [N / 2, N / 2]
    spot = [clamp(spot[0] + x, 0, N - 1), clamp(spot[1] + y, 0, N - 1)]
  }
  g.act = () => {
    if (end || !spot) return
    const k = want[spot[1] * N + spot[0]]
    if (k !== cur) choose(k)
    fill(spot[0] + .5, spot[1] + .5)
    keep()
  }
  g.type = e => {
    const n = +e.key - 1
    if (!(n >= 0 && n < ink.length)) return false
    choose(n)
    return true
  }
  g.step = dt => {
    now += dt
    idle += dt
    while (pops.length && now - pops[0][2] > .3) pops.shift()
    if (!end) return
    end += dt
    if (end < 4.2) return
    const next = PIXELS.findIndex((p, i) => i !== opt.n && !load("done")[p[0]])
    g.result = {win: 1, title: L("اكتملت اللوحة", "Picture finished"), text: L("شوفها كاملة، تستاهل تعلّقها", "Take a good look, it deserves a frame"), next: next >= 0 && {n: next}}
    g.over = true
  }
  const bake = () => {
    const q = size, c = sheet.getContext("2d")
    sheet.width = sheet.height = q * N
    c.textAlign = "center"
    c.textBaseline = "middle"
    c.font = `600 ${Math.round(q * .56)}px Plex,sans-serif`
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const p = j * N + i, k = want[p]
      if (got[p]) {
        c.fillStyle = ink[k]
        c.fillRect(i * q, j * q, q, q)
        c.fillStyle = (i * 7 + j * 13) % 5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.05)"
        c.fillRect(i * q, j * q, q, q)
        continue
      }
      c.fillStyle = k === cur ? "#e9c877" : "#f7efdc"
      c.fillRect(i * q, j * q, q, q)
      c.strokeStyle = "rgba(80,50,30,.2)"
      c.strokeRect(i * q + .5, j * q + .5, q, q)
      c.fillStyle = k === cur ? "#3a2214" : "rgba(58,34,20,.5)"
      c.fillText(k + 1, (i + .5) * q, (j + .55) * q)
    }
    dirty = false
  }
  g.draw = c => {
    const {W, H} = view, tall = H > W, S = tall ? Math.min(W - 24, H - 220) : Math.min(H - 92, W - 160), x = tall ? (W - S) / 2 : (W - S - 90) / 2, y = 72, q = Math.max(6, Math.ceil(S * c.getTransform().a / N))
    B = {x, y, s: S / N}
    const bg = c.createRadialGradient(W / 2, H * .4, 40, W / 2, H / 2, Math.max(W, H) * .75)
    bg.addColorStop(0, "#5b4334")
    bg.addColorStop(1, "#241812")
    c.fillStyle = bg
    c.fillRect(0, 0, W, H)
    if (q !== size || dirty) {
      size = q
      bake()
    }
    box(c, x - 14, y - 12, S + 28, S + 30, 6, "rgba(0,0,0,.35)")
    box(c, x - 12, y - 14, S + 24, S + 26, 4, "#fbf4e2")
    c.imageSmoothingEnabled = false
    c.drawImage(sheet, x, y, S, S)
    c.imageSmoothingEnabled = true
    if (end) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const v = end * 21 - Math.hypot(i - N / 2, j - N / 2)
      if (v <= 0 || v >= 5) continue
      c.fillStyle = `rgba(255,246,214,${.75 * (1 - v / 5)})`
      c.fillRect(x + i * B.s, y + j * B.s, B.s + .5, B.s + .5)
    }
    for (const [i, j, t, k] of pops) {
      const u = (now - t) / .3, r = B.s * (1 + (1 - u) * .9)
      c.globalAlpha = 1 - u * .5
      box(c, x + (i + .5) * B.s - r / 2, y + (j + .5) * B.s - r / 2, r, r, r * .2, ink[k])
      c.globalAlpha = 1
    }
    if (idle > 5 && !end) {
      c.fillStyle = `rgba(196,48,38,${.3 + .3 * Math.sin(now * 5)})`
      want.forEach((k, i) => k === cur && !got[i] && c.fillRect(x + i % N * B.s, y + Math.floor(i / N) * B.s, B.s, B.s))
    }
    if (spot && !end) {
      c.strokeStyle = "#b3262c"
      c.lineWidth = 3
      c.strokeRect(x + spot[0] * B.s, y + spot[1] * B.s, B.s, B.s)
    }
    const r = tall ? Math.min(30, (W - 40) / 10 - 4) : 24
    swab = ink.map((k, i) => {
      const a = tall ? W / 2 + (i % 5 - 2) * (r * 2 + 22) : x + S + 66, b = tall ? y + S + 58 + Math.floor(i / 5) * (r * 2 + 14) : y + S / 2 + (i - (ink.length - 1) / 2) * Math.min(56, S / ink.length)
      if (i === cur && !end) disc(c, a, b, r + 5, "#fbf4e2")
      c.globalAlpha = left[i] ? 1 : .35
      disc(c, a, b, r, k)
      words(c, left[i] ? i + 1 : "✓", a, b + 1, r * .85, dark[i] ? "#fbf4e2" : "#241812", 700)
      c.globalAlpha = 1
      return [a, b, r]
    })
  }
  g.close = keep
  g.peek = () => ({want, got, left, choose, fill, get cur() { return cur }, get B() { return B }})
  return g
}
MENU.dots = (_, {load}) => {
  const done = load("done") || {}
  return {text: ["اختر لوحة، وكل رقم له لون", "Pick a picture, every number has its colour"], grid: 2, picks: PIXELS.map(([k], n) => {
    const p = Math.round(((load("p" + n) || "").split("1").length - 1) / 12.96)
    return {label: ITEMS[0].find(x => x.key === k).name, sub: done[k] ? ["اكتملت", "Finished"] : p ? `${p}%` : ["جديدة", "New"], opt: {n}}
  })}
}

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

const SKIES = [
  [["بنات نعش", "The Big Dipper"], ["نجمتين من طرفها يدلونك على جهة الشمال", "Two stars at its edge point the way north"], [[0, .3], [.2, .18], [.36, .3], [.54, .42], [.6, .74], [.92, .8], [.97, .46]], "01 12 23 34 45 56 36"],
  [["الجوزا", "Orion"], ["نجمها Rigel اسمه من العربي، رجل الجوزا", "Its star Rigel takes its name from Arabic, the leg of Orion"], [[.28, .05], [.7, .1], [.42, .5], [.5, .47], [.58, .44], [.3, .95], [.76, .9]], "01 02 14 23 34 25 46 56"],
  [["ذات الكرسي", "Cassiopeia"], ["خمس نجوم على شكل حرف W", "Five stars in the shape of a W"], [[0, .2], [.26, .74], [.5, .36], [.74, .84], [1, .26]], "01 12 23 34"],
  [["الدجاجة", "Cygnus"], ["نجمها Deneb اسمه من ذنب الدجاجة", "Its star Deneb comes from the Arabic for the tail"], [[.1, .1], [.36, .36], [.62, .6], [.94, .96], [.12, .74], [.66, .02]], "01 12 23 14 15"],
  [["العقرب", "Scorpius"], ["النجمة الحمرا في وسطها اسمها قلب العقرب", "The red star in the middle is the heart of the scorpion"], [[.86, .02], [.94, .2], [.9, .38], [.7, .28], [.58, .4], [.5, .62], [.42, .84], [.2, .96], [.04, .82], [.1, .62]], "03 13 23 34 45 56 67 78 89"],
  [["الثريا", "The Pleiades"], ["كانوا يعرفون بطلوعها مواسم البحر والزرع", "Her rising marked the seasons for sailing and planting"], [[.3, .3], [.46, .16], [.66, .24], [.6, .5], [.78, .62], [.4, .62], [.2, .74]], "01 12 23 34 35 05 56"],
  [["العقاب", "Aquila"], ["نجمها Altair اسمه من النسر الطائر", "Its star Altair comes from the Arabic for the flying eagle"], [[.5, .1], [.42, .02], [.62, .2], [.5, .5], [.06, .3], [.96, .5], [.56, .94]], "01 02 03 34 35 36"],
  [["القيثارة", "Lyra"], ["نجمها Vega اسمه من النسر الواقع", "Its star Vega comes from the Arabic for the landing eagle"], [[.5, .02], [.36, .24], [.6, .26], [.42, .92], [.68, .9]], "01 12 02 13 24 34"]
]
const DALLAH = new Path2D("M-18 0C-34-14-30-40-14-50L-9-66C-14-72-10-82 0-84V-94H4V-84C14-82 16-72 11-66L15-52 48-62 44-50 20-32C28-18 26-6 18 0Z")
GAMES.camp = ({view, beep, L, load, save, award, chime}) => {
  const g = {score: ""}, S = air({fire: ["lowpass", 260, .6], hiss: ["highpass", 3800, .5], rain: ["highpass", 1500, .4], wind: ["bandpass", 320, 1.2]}), r = seeded(5), stars = Array.from({length: 240}, () => [r(), r() ** 1.3, .4 + r() ** 5 * 1.6, r() * TAU]), drops = Array.from({length: 150}, () => [Math.random(), Math.random(), .7 + Math.random() * .6])
  let now = 0, bits = [], fire = .62, logs = 3, pot = 0, heat = 0, full = 0, drunk = 0, stick = null, air_ = "clear", rain = 0, wind = 0, n = (load("sky") || 0) % SKIES.length, links = {}, done = 0, from = null, hand = null, hits = {}, btn = [], warm = 0, tip = [L("اسحب من نجمة لنجمة ووصّلها ببعض", "Drag from star to star to join them"), 0], shoot = null, next = 9
  const pair = (a, b) => a < b ? `${a}${b}` : `${b}${a}`, say = t => tip = [t, now]
  const spots = () => {
    const b = Math.min(view.W * .62, 470), x = (view.W - b) / 2
    return SKIES[n][2].map(([u, v]) => [x + u * b, 82 + v * 172])
  }
  const fresh = () => {
    n = (n + 1) % SKIES.length
    links = {}
    done = 0
    from = null
  }
  const spark = (x, y, k) => {
    for (let i = 0; i < k; i++) bits.push({x: x + (Math.random() - .5) * 50, y, vx: (Math.random() - .5) * 50, vy: -50 - Math.random() * 130, t: 0, d: 1 + Math.random() * 1.8})
  }
  const join = (x, y) => {
    const to = spots().findIndex((q, i) => i !== from && Math.hypot(q[0] - x, q[1] - y) < 34), key = to >= 0 && pair(from, to), all = SKIES[n][3].split(" ")
    if (!key || links[key]) return
    if (!all.includes(key)) return note(196, .35, .03)
    links[key] = now || .001
    bell(523 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19][(Object.keys(links).length - 1) % 9] / 12), .05)
    if (!all.every(q => links[q])) return
    done = now
    chime()
    const got = {...load("seen"), [n]: 1}
    save("seen", got)
    save("sky", n + 1)
    if (Object.keys(got).length === SKIES.length) award(2)
  }
  g.drag = (type, x, y) => {
    if (type === "pointermove") return hand = [x, y]
    if (type === "pointerup") {
      if (from !== null) join(x, y)
      if (stick?.t > .08) {
        const t = stick.t
        S.pop(900, .18, .3, 1)
        say(t > 1 ? L("احترقت، بس عادي تنوكل", "Burnt, still edible though") : t > .55 ? L("ذهبية وتذوب، على كيفك", "Golden and melting, perfect") : L("يبي لها شوي زيادة", "It needed a little longer"))
        if (t > .55 && t <= 1) award(1)
      }
      return from = stick = hand = null
    }
    hand = [x, y]
    const b = btn.find(q => inBox(q, x, y))
    if (b) return b[4]()
    const on = k => Math.hypot(x - hits[k][0], y - hits[k][1]) < hits[k][2]
    if (shoot && Math.hypot(x - shoot.x, y - shoot.y) < 60) {
      shoot = null
      chime()
      return say(L("تمنّى أمنية", "Make a wish"))
    }
    if (on("bag")) {
      stick = {t: 0}
      return say(L("قرّبها من النار وهي معك", "Hold it close to the fire"))
    }
    if (on("pot")) {
      if (pot === 1) return say(L("باقي ما غلت", "Not boiling yet"))
      if (!pot) {
        pot = 1
        heat = 0
        S.pop(500, .15, .5, 4)
        return say(L("القهوة على النار، اصبر عليها", "The coffee is on, give it a minute"))
      }
      pot = 0
      full = 1
      S.set("hiss", 0, .1)
      S.pop(700, .9, .25, 1)
      return say(L("تفضل فنجانك", "Here is your cup"))
    }
    if (on("cup") && full) {
      full = 0
      drunk++
      S.pop(1200, .35, .16, .8)
      award(0)
      return say(L(["عليك بالعافية", "قهوة تعدّل الراس", "الله يعزك"][drunk % 3], ["Enjoy", "That hits the spot", "One more for the road"][drunk % 3]))
    }
    if (on("wood")) {
      fire = Math.min(1, fire + .3)
      logs = logs % 5 + 1
      spark(view.W / 2, view.H - 150, 26)
      S.pop(180, .25, .9, 1.5)
      return S.pop(2400, .1, .4, 2)
    }
    const i = spots().findIndex(q => Math.hypot(q[0] - x, q[1] - y) < 34)
    if (i < 0 || done) return
    from = i
    beep(392, .12)
  }
  g.step = dt => {
    const {W, H} = view, soft = Math.min(1, dt * .7)
    now += dt
    S.hush(1)
    rain += ((air_ === "rain" ? 1 : 0) - rain) * soft
    wind += ({wind: 1, rain: .35, clear: .12}[air_] - wind) * soft
    fire = Math.max(.1, fire - dt * (.0075 + rain * .006))
    if (fire > .2 && (warm += dt) > 480) award(3)
    S.set("fire", .25 + fire * .8)
    S.set("rain", rain * .16)
    S.set("wind", wind * (.5 + .35 * Math.sin(now * .6)))
    if (Math.random() < dt * (2 + fire * 11)) S.pop(900 + Math.random() * 3600, .015 + Math.random() * .05, .12 + Math.random() ** 3 * .7, 2)
    if (rain < .2 && Math.random() < dt * .55) for (let i = 0; i < 3; i++) setTimeout(() => S.pop(4600, .05, .05, 30), i * 70)
    if (Math.random() < dt * fire * 14) spark(W / 2, H - 160, 1)
    bits = bits.filter(b => {
      b.t += dt
      b.x += (b.vx + wind * 60 + Math.sin(now * 6 + b.d * 9) * 16) * dt
      b.y += b.vy * dt
      return b.t < b.d
    })
    if (pot === 1 && (heat += dt * (.4 + fire)) > 12) {
      pot = 2
      S.set("hiss", .05, .5)
      say(L("فارت القهوة، شيلها", "The coffee is boiling, take it off"))
    }
    if (stick && hand) {
      const d = Math.hypot(hand[0] - W / 2, hand[1] - H + 190)
      if (d < 120) stick.t = Math.min(1.3, stick.t + dt * (1 - d / 150) * .34 * (.4 + fire))
    }
    if (done && now - done > 8) fresh()
    if ((next -= dt) < 0 && rain < .3) {
      next = 16 + Math.random() * 26
      shoot = {x: W * (.2 + Math.random() * .6), y: 50 + Math.random() * 60, t: 0}
    }
    if (!shoot) return
    shoot.t += dt
    shoot.x -= dt * 190
    shoot.y += dt * 74
    if (shoot.t > 1.7) shoot = null
  }
  const flame = (c, x, y, w, t, color) => {
    const lean = wind * 26 + Math.sin(now * 3.1 + x) * 6
    c.fillStyle = color
    c.beginPath()
    c.moveTo(x - w * .5, y)
    c.bezierCurveTo(x - w * .75, y - t * .35, x - w * .2 + lean * .3, y - t * .55, x + lean + Math.sin(now * 9 + w) * 7, y - t)
    c.bezierCurveTo(x + w * .3 + lean * .3, y - t * .6, x + w * .75, y - t * .3, x + w * .5, y)
    c.fill()
  }
  const heaven = (c, W, gy) => {
    sky(c, W, gy + 20, rain > .5 ? "#0a0f18" : "#060a1c", "#141c3c", "#3d2b46", "#7a4440")
    for (const [u, v, s, p] of stars) {
      c.globalAlpha = (.45 + .35 * Math.sin(now * 1.3 + p)) * (1 - rain * .92) * (1 - v * .7)
      disc(c, u * W, v * gy, s, "#fff4dc")
    }
    c.globalAlpha = 1
    if (shoot) {
      const q = c.createLinearGradient(shoot.x, shoot.y, shoot.x + 110, shoot.y - 43)
      q.addColorStop(0, `rgba(255,248,224,${1 - shoot.t / 1.7})`)
      q.addColorStop(1, "rgba(255,248,224,0)")
      limb(c, q, 3, shoot.x, shoot.y, shoot.x + 110, shoot.y - 43)
    }
    const p = spots()
    for (const [k, t] of Object.entries(links)) {
      const [a, b] = [p[k[0]], p[k[1]]], u = clamp((now - t) * 3, 0, 1)
      limb(c, `rgba(255,216,140,${.8 - rain * .4})`, 2.2, ...a, mix(a[0], b[0], u), mix(a[1], b[1], u))
    }
    if (from !== null && hand) {
      c.setLineDash([3, 8])
      limb(c, "rgba(255,240,200,.5)", 2.2, ...p[from], ...hand)
      c.setLineDash([])
    }
    p.forEach(([x, y], i) => {
      const q = c.createRadialGradient(x, y, 0, x, y, 20)
      q.addColorStop(0, `rgba(255,232,176,${.6 + .25 * Math.sin(now * 2 + i)})`)
      q.addColorStop(1, "rgba(255,232,176,0)")
      disc(c, x, y, 20, q)
      disc(c, x, y, from === i ? 5 : 3.4, "#fffaf0")
    })
  }
  g.draw = c => {
    const {W, H} = view, gy = H - 190, X = W / 2, Y = H - 130, e = fire * (.9 + .1 * Math.sin(now * 13) * Math.sin(now * 7.3)), small = Math.min(1, W / 700)
    heaven(c, W, gy)
    ridge(c, W, H, (gy - 26) / H, .035, 4, 1.2, "#2a1a2c")
    ridge(c, W, H, (gy + 6) / H, .02, 6, 3, "#1f1420")
    const tx = X - Math.min(W * .36, 330), tw = 200 * small + 40, peak = gy - 110 * small - 20, tent = [tx - tw * .62, gy + 34, tx - tw * .1, peak, tx + tw * .2, peak + 6, tx + tw * .62, gy + 34], lit = c.createLinearGradient(tx + tw * .6, 0, tx - tw * .4, 0)
    lit.addColorStop(0, `rgba(220,120,58,${.5 * e})`)
    lit.addColorStop(1, "rgba(220,120,58,0)")
    poly(c, "#171017", ...tent)
    poly(c, lit, ...tent)
    poly(c, "#0d080c", tx + tw * .02, gy + 34, tx + tw * .16, gy - 60 * small, tx + tw * .34, gy + 34)
    for (let i = 0; i < 6; i++) poly(c, `rgba(179,38,44,${.35 + e * .4})`, tx - tw * .52 + i * tw * .19, gy + 22, tx - tw * .44 + i * tw * .19, gy + 8, tx - tw * .36 + i * tw * .19, gy + 22)
    c.fillStyle = "#2b1a14"
    c.fillRect(0, gy + 24, W, H - gy)
    const glow = c.createRadialGradient(X, Y - 10, 10, X, Y - 10, 420)
    glow.addColorStop(0, `rgba(255,150,60,${.75 * e})`)
    glow.addColorStop(.35, `rgba(200,90,34,${.34 * e})`)
    glow.addColorStop(1, "rgba(120,40,20,0)")
    c.fillStyle = glow
    c.fillRect(0, 0, W, H)
    const rug = Math.min(W * .3, 250)
    c.save()
    c.translate(X + Math.min(W * .34, 300), Y + 44)
    c.transform(1, 0, -.35, .42, 0, 0)
    box(c, -rug / 2, -70, rug, 140, 4, "#7e1f22")
    for (let i = 0; i < 7; i++) for (const y of [-44, 14]) poly(c, i % 2 ? "#e9c98e" : "#1d1210", -rug / 2 + 14 + i * rug / 7.4, y + 30, -rug / 2 + 14 + (i + .5) * rug / 7.4, y, -rug / 2 + 14 + (i + 1) * rug / 7.4, y + 30)
    c.restore()
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * TAU
      disc(c, X + Math.cos(a) * 76, Y + 12 + Math.sin(a) * 24, 13, Math.sin(a) > 0 ? "#57443a" : "#2c211d")
    }
    for (let i = 0; i < Math.max(2, logs); i++) {
      const a = (i - 2) * .42
      limb(c, i % 2 ? "#3c2317" : "#54301c", 15, X - Math.cos(a) * 50, Y + 14 - i * 3, X + Math.cos(a) * 46, Y - 6 - Math.sin(a) * 26)
    }
    c.globalCompositeOperation = "lighter"
    for (const [dx, w, t, col] of [[-22, 50, 92, "rgba(190,50,12,.75)"], [20, 54, 106, "rgba(200,62,14,.7)"], [0, 60, 146, "rgba(226,92,20,.7)"], [-6, 40, 104, "rgba(250,150,40,.65)"], [6, 24, 64, "rgba(255,220,130,.7)"]]) flame(c, X + dx, Y + 8, w * (.5 + e * .6), t * (.25 + e) * (1 + Math.sin(now * 8 + dx) * .1), col)
    for (const b of bits) disc(c, b.x, b.y, 1.8 * (1 - b.t / b.d) + .4, `rgba(255,170,70,${1 - b.t / b.d})`)
    c.globalCompositeOperation = "source-over"
    const px = pot ? X + 4 : X + 122 * Math.max(.75, small), py = pot ? Y - 22 : Y + 34
    c.save()
    c.translate(px, py)
    c.scale(.9, .9)
    const brass = c.createLinearGradient(-30, 0, 30, 0)
    brass.addColorStop(0, "#f0c873")
    brass.addColorStop(.5, "#b27a2c")
    brass.addColorStop(1, "#5b3716")
    c.fillStyle = brass
    c.fill(DALLAH)
    c.strokeStyle = "#8a5a20"
    c.lineWidth = 6
    c.beginPath()
    c.arc(-24, -36, 18, 1.2, 4.6)
    c.stroke()
    c.restore()
    hits = {pot: [px, py - 42, 52], cup: [X + 180 * Math.max(.72, small), Y + 48, 30], wood: [X - 150 * Math.max(.82, small), Y + 34, 56], bag: [X - 58 * Math.max(.8, small), Y + 60, 34]}
    if (pot === 2) for (let i = 0; i < 5; i++) {
      const u = (now * .6 + i / 5) % 1
      disc(c, px + 44 + Math.sin(now * 2 + i) * 8 + wind * u * 50, py - 58 - u * 70, 5 + u * 13, `rgba(240,232,220,${.24 * (1 - u)})`)
    }
    c.save()
    c.translate(...hits.cup)
    c.fillStyle = "#f2e6cf"
    c.beginPath()
    c.moveTo(-15, -14)
    c.bezierCurveTo(-13, 6, -8, 12, 0, 12)
    c.bezierCurveTo(8, 12, 13, 6, 15, -14)
    c.fill()
    c.fillStyle = full ? "#9a6a2c" : "#c9b795"
    c.beginPath()
    c.ellipse(0, -14, 15, 4.6, 0, 0, TAU)
    c.fill()
    c.restore()
    const [wx, wy] = hits.wood
    for (const [a, b] of [[-28, 14], [0, 14], [28, 14], [-14, 0], [14, 0], [0, -14]]) {
      limb(c, "#4a2c1b", 17, wx + a - 12, wy + b - 6, wx + a + 8, wy + b)
      disc(c, wx + a + 9, wy + b, 8, "#a8784c")
      disc(c, wx + a + 9, wy + b, 4, "#8a5c36")
    }
    const [bx, by] = hits.bag
    box(c, bx - 24, by - 14, 48, 28, 8, "#d9cdb6")
    for (let i = 0; i < 4; i++) box(c, bx - 20 + i * 10.5, by - 22 + i % 2 * 4, 11, 14, 4, "#fffaf0")
    if (stick && hand) {
      const t = stick.t
      limb(c, "#6b4426", 4, hand[0] + 120, hand[1] + 130, ...hand)
      c.save()
      c.translate(...hand)
      c.rotate(-.8)
      box(c, -14, -18, 28, 34, 9, t > 1 ? "#2a1a14" : `rgb(${mix(255, 196, t)},${mix(250, 128, t)},${mix(240, 52, t)})`)
      c.restore()
      if (t > 1) flame(c, hand[0], hand[1] - 6, 18, 34, "rgba(255,150,40,.8)")
    }
    if (rain > .02) {
      c.strokeStyle = `rgba(190,205,225,${.3 * rain})`
      c.lineWidth = 1.2
      c.beginPath()
      for (const d of drops) {
        const y = (d[1] + now * 1.5 * d[2]) % 1 * H, x = d[0] * W
        c.moveTo(x, y)
        c.lineTo(x - 3, y + 20 * d[2])
      }
      c.stroke()
    }
    c.save()
    c.shadowColor = "#000"
    c.shadowBlur = 8
    if (done) {
      c.globalAlpha = clamp(Math.min(now - done, 8 - now + done) * .8, 0, 1)
      words(c, L(...SKIES[n][0]), X, 284, 34 * Math.max(.8, small), "#ffe3a6", 700)
      rows(c, L(...SKIES[n][1]), 17, W - 40).forEach((q, i) => words(c, q, X, 318 + i * 25, 17, "#f3e6c8", 600))
    } else if (now - tip[1] < 6) {
      c.globalAlpha = clamp(Math.min((now - tip[1]) * 3, 6 - now + tip[1]), 0, 1)
      words(c, tip[0], X, 330, 19, "#fbeccb", 600)
    }
    c.restore()
    const t = (k, a, b) => ({t: L(a, b), on: air_ === k, fn: () => { air_ = k; beep(420, .05) }})
    btn = pills(c, [t("clear", "ليلة صافية", "Clear night"), t("rain", "مطر", "Rain"), t("wind", "هوا", "Wind"), {t: L("نجوم ثانية", "Other stars"), fn: () => { fresh(); beep(520, .08) }}], view, H + 2)
  }
  g.hush = S.hush
  g.close = S.close
  g.peek = () => ({spots, SKIES, get hits() { return hits }, get n() { return n }, get fire() { return fire }, get pot() { return pot }, get full() { return full }, get btn() { return btn }, get done() { return done }})
  return g
}
MENU.camp = (_, {load}) => {
  const k = Object.keys(load("seen") || {}).length
  return {text: [`شب نارك وسوّ قهوتك ووصّل النجوم، وما فيه خسارة هنا. عرفت ${k} من 8 تشكيلات`, `Light the fire, make coffee and join the stars, nothing to lose here. ${k} of 8 constellations found`], picks: [{label: ["اقعد عند النار", "Sit by the fire"], opt: {}}]}
}
