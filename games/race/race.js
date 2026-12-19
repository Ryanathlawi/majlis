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

MENU.race = ([n], {pads}) => n ? {text: ["اختر الحلبة", "Pick a track"], picks: [...TRACKS.map((t, i) => ({label: t.name, opt: {n, track: i}})), {label: ["البطولة", "Championship"], sub: ["الثلاث حلبات بالنقاط", "All three tracks for points"], opt: {n, track: 0, pts: [0, 0, 0, 0]}}]} : {text: ["كم لاعب؟", "How many players?"], picks: players(pads)}
