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
