const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const angle = a => Math.atan2(Math.sin(a), Math.cos(a))
const TEAM = ["#ff5a4d", "#4da3ff", "#ffc53d", "#5fd38a"]
const TEAMS = [["الأحمر", "Red"], ["الأزرق", "Blue"], ["الأصفر", "Yellow"], ["الأخضر", "Green"]]
const GLOW = {}
function glow(c, x, y, r, color, a = 1) {
  if (!GLOW[color]) {
    const k = GLOW[color] = document.createElement("canvas"), g = k.getContext("2d")
    k.width = k.height = 128
    const q = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    q.addColorStop(0, color)
    q.addColorStop(.3, color + "77")
    q.addColorStop(1, color + "00")
    g.fillStyle = q
    g.fillRect(0, 0, 128, 128)
  }
  c.save()
  c.globalCompositeOperation = "lighter"
  c.globalAlpha *= a
  c.drawImage(GLOW[color], x - r, y - r, r * 2, r * 2)
  c.restore()
}
function seeded(s) {
  return () => {
    s = s + 0x6D2B79F5 | 0
    let t = Math.imul(s ^ s >>> 15, 1 | s)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
function sparks() {
  let p = []
  return {
    add(x, y, n, color, v = 160, life = .6, r = 3) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * TAU, s = v * (.25 + Math.random() * .75), l = life * (.5 + Math.random() * .5)
        p.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l, m: l, color, r: r * (.5 + Math.random() * .7)})
      }
    },
    step(dt) {
      for (const q of p) {
        q.x += q.vx * dt
        q.y += q.vy * dt
        q.vx *= 1 - 2.4 * dt
        q.vy *= 1 - 2.4 * dt
        q.l -= dt
      }
      p = p.filter(q => q.l > 0)
    },
    draw(c) {
      c.save()
      for (const q of p) {
        c.globalAlpha = q.l / q.m
        disc(c, q.x, q.y, q.r, q.color)
      }
      c.restore()
    }
  }
}
function words(c, text, x, y, px, color = "#fff", weight = 600, align = "center") {
  c.font = `${weight} ${px}px Plex,sans-serif`
  c.textAlign = align
  c.textBaseline = "middle"
  c.fillStyle = color
  c.fillText(text, x, y)
}

const TRACKS = [
  {name: ["الكثبان", "The Dunes"], ground: "#e0a765", shade: "#c98a49", road: "#4b4148", edge: "#fff3e0", kerb: "#d8463c", line: "#ffd27a", deco: "palm", p: [[150, 300], [180, 125], [390, 85], [520, 200], [690, 95], [845, 160], [840, 395], [660, 470], [500, 350], [350, 465], [185, 455]]},
  {name: ["ليل المدينة", "City Night"], ground: "#0d1330", shade: "#141d45", road: "#1d2340", edge: "#37e0ff", kerb: "#ff3d9a", line: "#ffffff", deco: "block", night: 1, p: [[110, 290], [150, 115], [400, 90], [550, 185], [710, 85], [860, 160], [835, 305], [655, 315], [590, 425], [440, 480], [370, 330], [250, 300], [235, 450], [125, 440]]},
  {name: ["الساحل", "The Coast"], ground: "#e9cf9a", shade: "#2aa6b8", road: "#55606b", edge: "#ffffff", kerb: "#1f8fb0", line: "#fff3b0", deco: "sea", p: [[110, 280], [190, 110], [480, 85], [770, 105], [865, 235], [760, 340], [790, 470], [590, 485], [480, 310], [350, 215], [275, 340], [330, 475], [160, 440]]}
]
function route(p) {
  const raw = []
  for (let i = 0; i < p.length; i++) {
    const [a, b, d, e] = [-1, 0, 1, 2].map(k => p[(i + k + p.length) % p.length])
    for (let j = 0; j < 30; j++) {
      const t = j / 30
      raw.push([0, 1].map(k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t)))
    }
  }
  const out = [raw[0]]
  let left = 8
  for (let i = 0; i < raw.length; i++) {
    let [x, y] = raw[i]
    const n = raw[(i + 1) % raw.length]
    let d = Math.hypot(n[0] - x, n[1] - y)
    while (d >= left) {
      x += (n[0] - x) * left / d
      y += (n[1] - y) * left / d
      d -= left
      left = 8
      out.push([x, y])
    }
    left -= d
  }
  out.pop()
  return out.map((q, i) => {
    const a = out[(i - 2 + out.length) % out.length], b = out[(i + 2) % out.length]
    return {x: q[0], y: q[1], a: Math.atan2(b[1] - a[1], b[0] - a[0])}
  })
}
const ROAD = 78
function palm(c, x, y, s) {
  disc(c, x + s * .25, y + s * .3, s * .7, "rgba(0,0,0,.18)")
  c.strokeStyle = "#3f8a4a"
  c.lineCap = "round"
  c.lineWidth = s * .2
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + x
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(x + Math.cos(a) * s * .6, y + Math.sin(a) * s * .6, x + Math.cos(a + .35) * s, y + Math.sin(a + .35) * s)
    c.stroke()
  }
  disc(c, x, y, s * .16, "#6b3f24")
}
function paintTrack(tr, way) {
  const k = document.createElement("canvas"), c = k.getContext("2d"), r = seeded(7)
  k.width = 2400
  k.height = 1600
  c.scale(2, 2)
  c.translate(120, 120)
  const loop = (w, color, dash) => {
    c.beginPath()
    way.forEach(q => c.lineTo(q.x, q.y))
    c.closePath()
    c.setLineDash(dash || [])
    c.lineWidth = w
    c.strokeStyle = color
    c.stroke()
  }
  const free = (x, y, d) => way.every(q => Math.hypot(q.x - x, q.y - y) > d)
  c.fillStyle = tr.ground
  c.fillRect(-120, -120, 1200, 800)
  c.lineJoin = "round"
  if (tr.deco === "sea") {
    loop(300, "#f3e0b4")
    const sea = new Path2D
    sea.rect(-120, -120, 1200, 800)
    sea.moveTo(way[0].x, way[0].y)
    way.forEach(q => sea.lineTo(q.x, q.y))
    c.fillStyle = tr.shade
    c.fill(sea, "evenodd")
    for (const [w, col] of [[230, "#5cc9d1"], [196, "#fdf3d2"], [170, tr.ground]]) loop(w, col)
  } else for (let i = 0; i < 60; i++) {
    c.globalAlpha = .35
    c.strokeStyle = tr.shade
    c.lineWidth = 3
    const x = r() * 1200 - 120, y = r() * 800 - 120, w = 50 + r() * 120
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(x + w / 2, y - 22, x + w, y)
    c.stroke()
    c.globalAlpha = 1
  }
  if (tr.deco === "block") {
    for (let i = 0; i < 420; i++) {
      const x = r() * 1180 - 120, y = r() * 780 - 120, w = 28 + r() * 26
      if (!free(x + w / 2, y + w / 2, 74)) continue
      box(c, x + 6, y + 8, w, w, 4, "#060919")
      box(c, x, y, w, w, 4, ["#1c2757", "#232f68", "#182149"][i % 3])
      for (let a = 5; a < w - 6; a += 8) for (let b = 5; b < w - 6; b += 8) if (r() > .55) box(c, x + a, y + b, 4, 4, 1, ["#ffd27a", "#7fe6ff", "#ff8ac8"][Math.floor(r() * 3)])
    }
    c.shadowColor = tr.edge
    c.shadowBlur = 40
    loop(ROAD + 6, tr.edge)
    c.shadowBlur = 0
  } else {
    c.save()
    c.translate(5, 8)
    loop(ROAD + 14, "rgba(60,30,10,.25)")
    c.restore()
    for (let i = 0; i < 130; i++) {
      const x = r() * 1160 - 100, y = r() * 760 - 100
      if (!free(x, y, 64) || tr.deco === "sea" && free(x, y, 84)) continue
      r() > .35 ? palm(c, x, y, 15 + r() * 9) : (disc(c, x + 3, y + 4, 8, "rgba(0,0,0,.18)"), disc(c, x, y, 5 + r() * 5, tr.deco === "sea" ? "#cdb27a" : "#b87a42"))
    }
  }
  loop(ROAD + 12, tr.edge)
  loop(ROAD + 12, tr.kerb, [18, 18])
  loop(ROAD, tr.road)
  loop(2.5, tr.line, [16, 20])
  c.setLineDash([])
  const s = way[0]
  c.save()
  c.translate(s.x, s.y)
  c.rotate(s.a)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 8; j++) box(c, i * 8 - 8, -ROAD / 2 + j * ROAD / 8, 8, ROAD / 8, 0, (i + j) % 2 ? "#111" : "#fff")
  c.restore()
  return k
}
function car(c, x, y, a, color, s = 1) {
  c.save()
  c.translate(x, y)
  c.rotate(a)
  c.scale(s, s)
  box(c, -15, -7, 32, 17, 6, "rgba(0,0,0,.28)")
  for (const [i, j] of [[-11, -10], [-11, 6], [7, -10], [7, 6]]) box(c, i, j, 8, 4, 1.5, "#15161c")
  box(c, -16, -8, 32, 16, 6, color)
  box(c, -16, -2.5, 32, 5, 0, "rgba(255,255,255,.85)")
  box(c, -8, -6, 13, 12, 4, "#1a2033")
  box(c, 1, -5, 3, 10, 1.5, "#9fd6ff")
  box(c, -18, -8, 3, 16, 1, "#15161c")
  box(c, 13, -7, 3, 4, 1, "#fff7cf")
  box(c, 13, 3, 3, 4, 1, "#fff7cf")
  c.restore()
}

GAMES.race = ({view, ctl, beep, award, opt, L, chime}) => {
  const tr = TRACKS[opt.track], way = route(tr.p), N = way.length, LAPS = 4, map = paintTrack(tr, way), marks = document.createElement("canvas"), m = marks.getContext("2d"), fx = sparks()
  const g = {score: ""}
  let wait = 3.6, clock = 0, end = 0, place = 0, beat = 4
  marks.width = 1920
  marks.height = 1120
  m.scale(2, 2)
  m.lineCap = "round"
  const cars = TEAM.map((color, i) => {
    const k = N - 5 - i * 4, q = way[k], o = i % 2 ? 15 : -15
    return {i, color, bot: i >= opt.n, x: q.x - Math.sin(q.a) * o, y: q.y + Math.cos(q.a) * o, a: q.a, v: 0, vx: 0, vy: 0, at: k, d: k - N, nitro: 1, lost: 0, off: o * .8, skill: [.89, .92, .88, .935][i]}
  })
  const sorted = () => [...cars].sort((a, b) => (a.rank || 9) - (b.rank || 9) || b.d - a.d)
  const brain = u => {
    const q = way[(u.at + 9 + Math.round(u.v / 26)) % N], tx = q.x - Math.sin(q.a) * u.off, ty = q.y + Math.cos(q.a) * u.off
    const turn = angle(Math.atan2(ty - u.y, tx - u.x) - u.a), far = angle(way[(u.at + 26) % N].a - u.a)
    return {x: clamp(turn * 3.2, -1, 1), y: Math.abs(far) > 1.25 && u.v > 205 ? 1 : 0, a: Math.abs(far) < .25 && u.nitro > .6 || u.boost && Math.abs(far) < .5}
  }
  const drive = (u, dt) => {
    const k = u.bot || u.rank ? brain(u) : ctl(u.i, opt.n)
    if (u.rank) k.a = 0
    const q = way[u.at], gap = Math.hypot(q.x - u.x, q.y - u.y), off = gap > ROAD / 2 + 4
    u.boost = k.a && u.nitro > (u.boost ? 0 : .12)
    u.nitro = clamp(u.nitro + (u.boost ? -.62 : .11) * dt, 0, 1)
    const top = (off ? 105 : 232) * (u.bot ? u.skill : 1) * (u.boost ? 1.42 : 1) * (u.rank ? .6 : 1)
    u.v += (top - u.v) * (u.v > top ? 3.4 : u.boost ? 2.4 : 1.15) * dt
    if (k.y > .4) u.v = Math.max(60, u.v - 420 * dt)
    u.a += k.x * 3.5 * Math.min(1, u.v / 110) * dt
    const grip = 1 - Math.exp(-(off ? 4 : 6.2) * dt)
    u.vx += (Math.cos(u.a) * u.v - u.vx) * grip
    u.vy += (Math.sin(u.a) * u.v - u.vy) * grip
    const px = u.x, py = u.y, slip = Math.abs(angle(Math.atan2(u.vy, u.vx) - u.a))
    u.x = clamp(u.x + u.vx * dt, -60, 1020)
    u.y = clamp(u.y + u.vy * dt, -40, 600)
    if (u.v > 120 && (slip > .34 || off)) {
      m.strokeStyle = off ? "rgba(90,50,20,.1)" : "rgba(10,10,16,.22)"
      m.lineWidth = 3
      for (const o of [-6, 6]) {
        m.beginPath()
        m.moveTo(px - Math.sin(u.a) * o - Math.cos(u.a) * 10, py + Math.cos(u.a) * o - Math.sin(u.a) * 10)
        m.lineTo(u.x - Math.sin(u.a) * o - Math.cos(u.a) * 10, u.y + Math.cos(u.a) * o - Math.sin(u.a) * 10)
        m.stroke()
      }
      if (Math.random() < .4) fx.add(u.x - Math.cos(u.a) * 16, u.y - Math.sin(u.a) * 16, 1, off ? tr.ground : "#ffffff55", 30, .6, 7)
    }
    if (u.boost) fx.add(u.x - Math.cos(u.a) * 18, u.y - Math.sin(u.a) * 18, 1, "#7fe6ff", 50, .35, 5)
    let best = 1e9, step = 0
    for (let j = -8; j < 16; j++) {
      const w = way[(u.at + j + N) % N], e = Math.hypot(w.x - u.x, w.y - u.y)
      if (e < best) [best, step] = [e, j]
    }
    u.at = (u.at + step + N) % N
    const lap = Math.floor(u.d / N)
    u.d += step
    if (!u.bot && !u.rank && Math.floor(u.d / N) > lap && u.d > 0) beep(880, .15)
    u.lost = best > ROAD ? u.lost + dt : 0
    if (u.lost > 1.4) {
      const w = way[u.at]
      Object.assign(u, {x: w.x, y: w.y, a: w.a, v: 40, vx: 0, vy: 0, lost: 0})
      fx.add(w.x, w.y, 18, u.color)
    }
    if (u.d >= LAPS * N && !u.rank) {
      u.rank = ++place
      u.time = clock
      fx.add(u.x, u.y, 40, u.color, 260, 1)
      if (!u.bot) chime()
    }
  }
  g.step = dt => {
    fx.step(dt)
    if (wait > 0) {
      wait -= dt
      const n = Math.ceil(wait - .6)
      if (n < beat && n >= 0) beep(n ? 440 : 880, n ? .12 : .35)
      beat = n
      if (wait > .6) return
    }
    clock += dt
    cars.forEach(u => drive(u, dt))
    for (const a of cars) for (const b of cars) {
      if (a.i >= b.i) continue
      const x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 1
      if (d > 23) continue
      const p = (23 - d) / 2, hit = (a.vx - b.vx) * x / d + (a.vy - b.vy) * y / d
      a.x -= x / d * p
      a.y -= y / d * p
      b.x += x / d * p
      b.y += y / d * p
      if (hit <= 0) continue
      a.vx -= x / d * hit * .8
      a.vy -= y / d * hit * .8
      b.vx += x / d * hit * .8
      b.vy += y / d * hit * .8
      if (hit > 60) {
        fx.add((a.x + b.x) / 2, (a.y + b.y) / 2, 8, "#ffd27a")
        beep(140, .05)
      }
    }
    const human = cars.filter(u => !u.bot)
    if (human.every(u => u.rank) || place === 4) end += dt
    else if (place) end += dt * .12
    if (end > 1.6) finish()
  }
  const finish = () => {
    const list = sorted(), me = list.findIndex(u => !u.bot), pts = opt.pts ? [...opt.pts] : null
    g.over = true
    award(0)
    if (opt.n > 1) award(1)
    if (opt.n === 1 && me === 0) award(2)
    list.forEach((u, i) => {
      if (pts) pts[u.i] += [5, 3, 2, 1][i]
    })
    const who = u => u.bot ? L(...TEAMS[u.i]) : opt.n === 1 ? L("أنت", "You") : L(`اللاعب ${u.i + 1}`, `Player ${u.i + 1}`)
    g.result = {title: opt.n === 1 ? me === 0 ? L("فزت بالسباق", "You won the race") : L(`مركزك ${me + 1}`, `You finished ${["1st", "2nd", "3rd", "4th"][me]}`) : L(`فاز ${who(list[0])}`, `${who(list[0])} wins`), text: list.map((u, i) => `${i + 1} ${who(u)}`).join("   "), win: me === 0}
    if (!pts) return
    if (opt.track < 2) {
      g.result.next = {...opt, track: opt.track + 1, pts}
      g.result.text = L("النقاط  ", "Points  ") + cars.map(u => `${who(u)} ${pts[u.i]}`).join("   ")
    } else {
      const top = [...cars].sort((a, b) => pts[b.i] - pts[a.i] || a.i - b.i)
      g.result.title = !top[0].bot && opt.n === 1 ? L("أنت بطل البطولة", "You are the champion") : L(`بطل البطولة ${who(top[0])}`, `Champion ${who(top[0])}`)
      g.result.text = top.map(u => `${who(u)} ${pts[u.i]}`).join("   ")
      if (opt.n === 1 && !top[0].bot) award(3)
    }
  }
  g.draw = (c, t) => {
    const {W, H} = view, tall = H > W, top = tall ? 116 : 58, k = tall ? Math.min(W / 600, (H - top) / 980) : Math.min(W / 970, (H - top) / 590)
    c.fillStyle = tr.deco === "sea" ? tr.shade : tr.ground
    c.fillRect(0, 0, W, H)
    c.save()
    c.translate(W / 2, top + (H - top) / 2)
    c.scale(k, k)
    if (tall) c.rotate(Math.PI / 2)
    c.translate(-480, -282)
    c.drawImage(map, -120, -120, 1200, 800)
    c.drawImage(marks, 0, 0, 960, 560)
    for (const u of cars) {
      if (tr.night) {
        c.save()
        c.translate(u.x, u.y)
        c.rotate(u.a)
        c.scale(1.7, .7)
        glow(c, 42, 0, 44, "#fff2c0", .5)
        c.restore()
      }
      if (!u.bot) {
        c.strokeStyle = "#fff"
        c.lineWidth = 2
        c.beginPath()
        c.arc(u.x, u.y, 22 + Math.sin(t * 5) * 1.5, 0, TAU)
        c.stroke()
      }
      car(c, u.x, u.y, u.a, u.color, 1.05)
      if (u.boost) glow(c, u.x - Math.cos(u.a) * 20, u.y - Math.sin(u.a) * 20, 24, "#55d8ff", .9)
    }
    fx.draw(c)
    c.restore()
    const w = Math.min(150, (W - 40) / 4 - 8), list = sorted()
    list.forEach((u, i) => {
      const x = W / 2 + (i - 2) * (w + 8) + 4, y = tall ? 74 : 12
      box(c, x, y, w, 34, 17, "rgba(0,0,0,.62)")
      disc(c, x + 18, y + 17, 9, u.color)
      words(c, i + 1, x + 18, y + 18, 11, "#000", 700)
      words(c, u.rank ? "✓" : `${clamp(Math.floor(u.d / N) + 1, 1, LAPS)}/${LAPS}`, x + w - 26, y + 18, 14)
      box(c, x + 34, y + 14, w - 84, 7, 3.5, "rgba(255,255,255,.2)")
      box(c, x + 34, y + 14, (w - 84) * u.nitro, 7, 3.5, "#55d8ff")
    })
    if (wait > 0) {
      const n = Math.ceil(wait - .6), p = 1 - (wait - .6) % 1
      c.save()
      c.globalAlpha = n > 0 ? 1 - p * .5 : wait / .6
      words(c, n > 0 ? n : L("انطلق", "GO"), W / 2, H * .5, 110 + p * 40, "#fff", 700)
      c.restore()
      if (n > 0) words(c, L("يمين ويسار للدوران، وزر التسريع للنيترو", "Steer left and right, action button for nitro"), W / 2, H * .5 + 100, 20)
    }
  }
  g.peek = () => ({cars, N, place})
  return g
}

function star(c, r, n = 8, k = .765) {
  c.beginPath()
  for (let i = 0; i < n * 2; i++) {
    const a = i / n * Math.PI, q = i % 2 ? r * k : r
    c.lineTo(Math.cos(a) * q, Math.sin(a) * q)
  }
  c.closePath()
}
const STAGES = [["القرص", "The Disc"], ["الحلقة", "The Ring"], ["المربع الدوّار", "The Spinning Square"]]
function standing(kind, R, rot, x, y) {
  const d = Math.hypot(x, y)
  if (kind === 1) return d < R && d > R * .3
  if (kind === 2) {
    const a = Math.cos(-rot) * x - Math.sin(-rot) * y, b = Math.sin(-rot) * x + Math.cos(-rot) * y
    return Math.max(Math.abs(a), Math.abs(b)) < R * .84
  }
  return d < R
}
function floorPath(c, kind, R, rot) {
  c.beginPath()
  if (kind === 2) for (let i = 0; i < 4; i++) c.lineTo(Math.cos(rot + i * TAU / 4 + TAU / 8) * R * 1.188, Math.sin(rot + i * TAU / 4 + TAU / 8) * R * 1.188)
  else c.arc(0, 0, R, 0, TAU)
  c.closePath()
  if (kind !== 1) return
  c.moveTo(R * .3, 0)
  c.arc(0, 0, R * .3, 0, TAU, true)
}
function arenaFloor(c, kind, R, rot, t) {
  const g = c.createRadialGradient(0, -R * .3, 0, 0, 0, R * 1.15)
  g.addColorStop(0, "#3b2f78")
  g.addColorStop(1, "#1b1446")
  glow(c, 0, 20, R * 1.7, "#5b3bff", .45)
  c.save()
  c.translate(0, 26)
  floorPath(c, kind, R, rot)
  c.fillStyle = "#0c0826"
  c.fill("evenodd")
  c.restore()
  floorPath(c, kind, R, rot)
  c.fillStyle = g
  c.fill("evenodd")
  c.save()
  c.clip("evenodd")
  c.rotate(kind === 2 ? rot : t * .03)
  c.strokeStyle = "rgba(255,205,120,.3)"
  c.lineWidth = 2
  for (const k of [.95, .74, .5]) {
    star(c, R * k)
    c.fillStyle = "rgba(255,207,122,.05)"
    c.fill()
    c.stroke()
    c.rotate(TAU / 16)
  }
  c.restore()
  floorPath(c, kind, R, rot)
  c.strokeStyle = "#ffcf7a"
  c.lineWidth = 5
  c.stroke()
}
function fighter(c, x, y, r, color, lx, ly, t) {
  c.save()
  c.translate(x, y)
  c.fillStyle = "rgba(0,0,0,.3)"
  c.beginPath()
  c.ellipse(0, r * .75, r * .95, r * .4, 0, 0, TAU)
  c.fill()
  disc(c, 0, 0, r, color)
  disc(c, -r * .3, -r * .35, r * .42, "rgba(255,255,255,.28)")
  const n = Math.hypot(lx, ly) || 1, ex = lx / n * r * .24, ey = ly / n * r * .2, blink = t % 3.2 < .12 ? .12 : 1
  for (const s of [-1, 1]) {
    c.fillStyle = "#fff"
    c.beginPath()
    c.ellipse(ex + s * r * .33, ey, r * .24, r * .3 * blink, 0, 0, TAU)
    c.fill()
    disc(c, ex * 1.5 + s * r * .33, ey * 1.5, r * .12 * blink, "#14101f")
  }
  c.strokeStyle = "#14101f"
  c.lineWidth = r * .17
  c.beginPath()
  c.ellipse(0, -r * .62, r * .62, r * .2, 0, 0, TAU)
  c.stroke()
  c.restore()
}

GAMES.arena = ({view, ctl, beep, award, opt, L, chime}) => {
  const g = {score: ""}, wins = [0, 0, 0, 0], fx = sparks(), R0 = 250, GOAL = 3
  let round = 0, men, time, R, rot, wait, done, orb, champ, shake = 0
  const kind = () => opt.stage === 3 ? round % 3 : opt.stage
  const ok = (x, y) => standing(kind(), R, rot, x, y)
  const start = () => {
    men = TEAM.map((color, i) => {
      const a = i / 4 * TAU + TAU / 8
      return {i, color, bot: i >= opt.n, x: Math.cos(a) * 165, y: Math.sin(a) * 165, vx: 0, vy: 0, lx: -Math.cos(a), ly: -Math.sin(a), cool: 0, big: 0, fall: 0, held: 1, mood: Math.random()}
    })
    time = done = 0
    R = R0
    rot = 0
    wait = 2.4
    orb = null
    champ = null
  }
  start()
  const brain = (u, dt) => {
    const foes = men.filter(v => v !== u && !v.fall)
    const f = foes.sort((a, b) => Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y))[0]
    const d0 = Math.hypot(u.x, u.y) || 1, safe = kind() === 1 ? R * .65 : 0
    const home = {x: u.x / d0 * safe - u.x, y: u.y / d0 * safe - u.y}
    const ahead = [.3, .55].every(k => ok(u.x + u.vx * k, u.y + u.vy * k))
    let go = f ? {x: f.x + f.vx * .2 - u.x, y: f.y + f.vy * .2 - u.y} : home
    if (orb && Math.hypot(orb.x - u.x, orb.y - u.y) < 170) go = {x: orb.x - u.x, y: orb.y - u.y}
    if (!ahead || !ok(u.x * 1.12, u.y * 1.12) || kind() === 1 && d0 < R * .45) go = home
    const n = Math.hypot(go.x, go.y) || 1, x = go.x / n, y = go.y / n
    const hit = f && n < 135 && go !== home && ok(u.x + x * 165, u.y + y * 165) && Math.random() < dt * (1.4 + u.mood * 1.4)
    return {x, y, a: hit}
  }
  g.step = dt => {
    fx.step(dt)
    shake = Math.max(0, shake - dt * 3)
    if (wait > 0) {
      const n = Math.ceil(wait)
      wait -= dt
      if (Math.ceil(wait) < n) beep(wait > 0 ? 440 : 880, .12)
      return
    }
    time += dt
    R = R0 - Math.min(125, Math.max(0, time - 5) * 3.6)
    rot += dt * (kind() === 2 ? .32 : 0)
    if (!orb && time > 4 && Math.random() < dt * .16) {
      const a = Math.random() * TAU, d = R * (.4 + Math.random() * .35)
      if (ok(Math.cos(a) * d, Math.sin(a) * d)) orb = {x: Math.cos(a) * d, y: Math.sin(a) * d}
    }
    if (orb && !ok(orb.x, orb.y)) orb = null
    for (const u of men) {
      if (u.fall) {
        u.fall += dt
        u.x += u.vx * dt * .5
        u.y += u.vy * dt * .5
        continue
      }
      const k = u.bot ? brain(u, dt) : ctl(u.i, opt.n), n = Math.max(u.bot ? 1.14 : 1, Math.hypot(k.x, k.y))
      u.cool -= dt
      u.big -= dt
      if (k.x || k.y) {
        u.lx = k.x / n
        u.ly = k.y / n
      }
      u.vx += (k.x / n * 720 - u.vx * 2.4) * dt
      u.vy += (k.y / n * 720 - u.vy * 2.4) * dt
      if (k.a && (u.bot || !u.held) && u.cool <= 0) {
        const l = Math.hypot(u.lx, u.ly) || 1
        u.vx += u.lx / l * 430
        u.vy += u.ly / l * 430
        u.cool = 1.15
        u.dash = .28
        fx.add(u.x, u.y, 12, u.color)
        beep(520, .07)
      }
      u.held = k.a
      u.dash = Math.max(0, (u.dash || 0) - dt)
      u.x += u.vx * dt
      u.y += u.vy * dt
      if (orb && Math.hypot(orb.x - u.x, orb.y - u.y) < 42) {
        orb = null
        u.big = 6
        fx.add(u.x, u.y, 30, "#ffe08a")
        beep(1040, .2)
      }
      if (!ok(u.x, u.y)) {
        u.fall = .001
        shake = 1
        fx.add(u.x, u.y, 26, u.color, 240)
        beep(130, .35)
      }
    }
    for (const a of men) for (const b of men) {
      if (a.i >= b.i || a.fall || b.fall) continue
      const x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 1, ra = a.big > 0 ? 33 : 24, rb = b.big > 0 ? 33 : 24
      if (d >= ra + rb) continue
      const ma = a.big > 0 ? 2.6 : 1, mb = b.big > 0 ? 2.6 : 1, over = ra + rb - d, nx = x / d, ny = y / d
      a.x -= nx * over * mb / (ma + mb)
      a.y -= ny * over * mb / (ma + mb)
      b.x += nx * over * ma / (ma + mb)
      b.y += ny * over * ma / (ma + mb)
      const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny
      if (rel <= 0) continue
      const j = rel * (a.dash || b.dash ? 2.3 : 1.75) / (1 / ma + 1 / mb)
      a.vx -= nx * j / ma
      a.vy -= ny * j / ma
      b.vx += nx * j / mb
      b.vy += ny * j / mb
      if (rel > 120) {
        fx.add((a.x + b.x) / 2, (a.y + b.y) / 2, 10, "#fff3c4")
        shake = Math.max(shake, rel / 900)
        beep(200 + rel / 6, .06)
      }
    }
    const live = men.filter(u => !u.fall)
    if (live.length > 1) return
    if (!done && live[0]) {
      champ = live[0]
      wins[champ.i]++
      if (champ.bot) beep(300, .3)
      else {
        chime()
        award(0)
      }
    }
    done += dt
    if (done < 1.9) return
    const top = wins.findIndex(w => w >= GOAL)
    if (top < 0) {
      round++
      start()
      return
    }
    const human = top < opt.n
    g.over = true
    if (opt.n > 1) award(1)
    if (opt.n === 1 && human) {
      award(2)
      if (wins.every((w, i) => i === top || !w)) award(3)
    }
    const who = human ? opt.n === 1 ? L("أنت", "You") : L(`اللاعب ${top + 1}`, `Player ${top + 1}`) : L(...TEAMS[top])
    g.result = {title: human && opt.n === 1 ? L("الساحة لك", "The arena is yours") : L(`فاز ${who}`, `${who} wins`), text: wins.map((w, i) => `${L(...TEAMS[i])} ${w}`).join("   "), win: human}
  }
  g.draw = (c, t) => {
    const {W, H} = view, k = Math.min(W / 620, (H - 70) / 590), s = shake * 5
    sky(c, W, H, "#0a0720", "#1a1048", "#2c1550")
    const r = seeded(3)
    for (let i = 0; i < 90; i++) disc(c, r() * W, r() * H, r() * 1.5, `rgba(255,255,255,${.2 + .4 * Math.abs(Math.sin(t * r() + i))})`)
    c.save()
    c.translate(W / 2 + Math.sin(t * 70) * s, 48 + (H - 48) / 2 + Math.cos(t * 60) * s)
    c.scale(k, k)
    const draw = u => {
      const z = u.fall ? Math.max(0, 1 - u.fall * 1.3) : 1, rr = (u.big > 0 ? 33 : 24) * z
      if (!z) return
      if (u.big > 0) glow(c, u.x, u.y, 74, "#ffcf6a", .8)
      if (u.dash) glow(c, u.x, u.y, 60, u.color, .9)
      fighter(c, u.x, u.y + (u.fall ? u.fall * 120 : 0), rr, u.color, u.lx, u.ly, t + u.i)
      if (!u.bot && !u.fall) {
        poly(c, "#fff", u.x - 7, u.y - rr - 20, u.x + 7, u.y - rr - 20, u.x, u.y - rr - 10)
        if (u.cool > 0) box(c, u.x - 16, u.y + rr + 8, 32 * (1 - u.cool / 1.15), 4, 2, "#fff")
      }
    }
    men.filter(u => u.fall).forEach(draw)
    arenaFloor(c, kind(), R, rot, t)
    if (orb) {
      glow(c, orb.x, orb.y, 46 + Math.sin(t * 6) * 6, "#ffcf6a")
      c.save()
      c.translate(orb.x, orb.y)
      c.rotate(t)
      star(c, 15, 4, .45)
      c.fillStyle = "#fff6d8"
      c.fill()
      c.restore()
    }
    men.filter(u => !u.fall).sort((a, b) => a.y - b.y).forEach(draw)
    fx.draw(c)
    c.restore()
    TEAM.forEach((color, i) => {
      const x = W / 2 + (i - 1.5) * 88, y = H > W ? 92 : 29
      box(c, x - 40, y - 16, 80, 32, 16, "rgba(0,0,0,.55)")
      disc(c, x - 24, y, 8, color)
      for (let j = 0; j < GOAL; j++) disc(c, x - 4 + j * 15, y, 5, j < wins[i] ? "#ffd27a" : "rgba(255,255,255,.2)")
    })
    if (wait > 0) {
      words(c, Math.ceil(wait), W / 2, H / 2, 120, "#fff", 700)
      if (!round) words(c, L("ادفعهم برّا الساحة، وزر الأكشن يعطيك دفعة", "Push everyone off, the action button dashes"), W / 2, H / 2 + 100, 20)
    } else if (champ) words(c, L(`الجولة لـ${L(...TEAMS[champ.i])}`, `${TEAMS[champ.i][1]} takes the round`), W / 2, H / 2, 46, "#fff", 700)
  }
  g.peek = () => ({men, wins, round})
  return g
}

function players(pads) {
  return [[1, "لاعب واحد", "1 player", "ضد الكمبيوتر", "Against the computer"], [2, "لاعبين", "2 players", "الأسهم وEnter، وWASD وSpace", "Arrows and Enter, WASD and Space"], [3, "3 لاعبين", "3 players", "يحتاج يد تحكم", "Needs a controller"], [4, "4 لاعبين", "4 players", "يحتاج يدين تحكم", "Needs two controllers"]]
    .map(([n, a, e, s, z]) => ({label: [a, e], sub: [s, z], go: [n], off: pads < n - 2}))
}
const MENU = {
  race: ([n], {pads}) => n ? {text: ["اختر الحلبة", "Pick a track"], picks: [...TRACKS.map((t, i) => ({label: t.name, opt: {n, track: i}})), {label: ["البطولة", "Championship"], sub: ["الثلاث حلبات بالنقاط", "All three tracks for points"], opt: {n, track: 0, pts: [0, 0, 0, 0]}}]} : {text: ["كم لاعب؟", "How many players?"], picks: players(pads)},
  arena: ([n], {pads}) => n ? {text: ["اختر الساحة، وأول واحد يفوز بثلاث جولات ياخذها", "Pick an arena, first to three rounds wins"], picks: [...STAGES.map((s, i) => ({label: s, opt: {n, stage: i}})), {label: ["الكل", "All of them"], sub: ["تتغير كل جولة", "Changes every round"], opt: {n, stage: 3}}]} : {text: ["كم لاعب؟", "How many players?"], picks: players(pads)}
}

ART.race = (c, w, h, t) => {
  const wide = w > h * 1.2, m = Math.min(w, h), f = wide ? w * side(.32) : w / 2, y = h * .46
  sky(c, w, h * .5, "#3a1250", "#c03a5a", "#ffb066")
  disc(c, f, y, m * .2, "#ffe2a0")
  ridge(c, w, h, .48, .05, 8, 1, "#7a2a4c")
  c.fillStyle = "#d58a4a"
  c.fillRect(0, y + h * .03, w, h)
  for (let i = 0; i < 9; i++) {
    const a = (i + t * .9 % 1) / 9, q = y + h * .03 + a * a * h * .6
    c.fillStyle = `rgba(150,80,40,${.1 + a * .25})`
    c.fillRect(0, q, w, a * a * h * .05)
  }
  const top = y + h * .03, foot = h * 1.02
  poly(c, "#fff3e0", f - m * .025, top, f + m * .025, top, f + m * .98, foot, f - m * .98, foot)
  poly(c, "#3c3440", f - m * .02, top, f + m * .02, top, f + m * .88, foot, f - m * .88, foot)
  for (let i = 0; i < 8; i++) {
    const a = (i + t * 1.6 % 1) / 8, b = a + .05, u = top + a * a * (foot - top), v = top + b * b * (foot - top)
    poly(c, "#ffd27a", f - m * .03 * a, u, f + m * .03 * a, u, f + m * .03 * b, v, f - m * .03 * b, v)
  }
  const back = (x, yy, s, color) => {
    c.save()
    c.translate(x, yy)
    c.scale(s, s)
    glow(c, 0, 26, 90, "#ff7a3a", .5)
    c.fillStyle = "rgba(0,0,0,.35)"
    c.beginPath()
    c.ellipse(0, 34, 66, 12, 0, 0, TAU)
    c.fill()
    box(c, -56, 8, 24, 28, 7, "#15161c")
    box(c, 32, 8, 24, 28, 7, "#15161c")
    box(c, -58, -14, 116, 36, 14, color)
    poly(c, color, -40, -12, -28, -42, 28, -42, 40, -12)
    poly(c, "#1a2033", -32, -14, -23, -36, 23, -36, 32, -14)
    box(c, -60, -24, 120, 8, 4, "#15161c")
    box(c, -50, -6, 24, 9, 4, "#ffe2d0")
    box(c, 26, -6, 24, 9, 4, "#ffe2d0")
    glow(c, -38, -2, 30, "#ff3a2a", .8)
    glow(c, 38, -2, 30, "#ff3a2a", .8)
    box(c, -16, 6, 32, 10, 3, "#fff3e0")
    c.restore()
  }
  back(f + m * .2 + Math.sin(t * .8) * m * .02, h * .62, m / 900, "#4da3ff")
  back(f - m * .13 + Math.sin(t) * m * .03, h * .78, m / 520, "#ff5a4d")
}
ART.arena = (c, w, h, t) => {
  const wide = w > h * 1.2, m = Math.min(w, h), r = seeded(5)
  sky(c, w, h, "#0a0720", "#221258", "#4a1a66")
  for (let i = 0; i < 80; i++) disc(c, r() * w, r() * h, r() * 1.7, `rgba(255,255,255,${.2 + .5 * Math.abs(Math.sin(t * r() + i))})`)
  c.save()
  c.translate(wide ? w * side(.31) : w / 2, h * (wide ? .55 : .54))
  c.scale(m / 620, m / 620 * .74)
  arenaFloor(c, 0, 265, 0, t)
  c.scale(1, 1 / .74)
  const k = Math.sin(t * 1.5) * 8
  ;[[-118, 24, 3, 1, 0], [8, -88, 1, 0, 1], [132, 8, 2, -1, 0], [-8 + k, 78, 0, 1, -.6]].forEach(([x, y, i, a, b]) => {
    if (!i) glow(c, x, y, 105, "#ff5a4d", .9)
    fighter(c, x, y, i ? 46 : 58, TEAM[i], a, b, t + i)
  })
  c.restore()
}
