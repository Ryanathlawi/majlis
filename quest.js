const TURN = {"/": (x, y) => [-y, -x], "\\": (x, y) => [y, x]}
const SHOOT = {">": [1, 0, 1], "<": [-1, 0, 1], "^": [0, -1, 1], "v": [0, 1, 1], "r": [1, 0, 2], "l": [-1, 0, 2], "u": [0, -1, 2], "d": [0, 1, 2]}
const FLIP = {"/": "\\", "\\": "/", "s": "z", "z": "s"}
const SLANT = {"/": "/", "\\": "\\", "s": "/", "z": "\\", "f": "/", "g": "\\"}
function trace(g) {
  const h = g.length, w = g[0].length, seg = [], lit = {}, seen = new Set, todo = []
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const e = SHOOT[g[y][x]]
    if (e) todo.push([x, y, ...e])
  }
  while (todo.length) {
    const [x, y, dx, dy, color] = todo.pop(), key = [x, y, dx, dy, color].join()
    if (seen.has(key)) continue
    seen.add(key)
    const a = x + dx, b = y + dy, q = g[b]?.[a]
    seg.push([x, y, a, b, color, !q || q === "#" || SHOOT[q] ? 1 : 0])
    if (!q || q === "#" || SHOOT[q]) continue
    if (SLANT[q]) {
      todo.push([a, b, ...TURN[SLANT[q]](dx, dy), color])
      if (q === "s" || q === "z") todo.push([a, b, dx, dy, color])
      continue
    }
    if ("123".includes(q)) lit[a + "," + b] = lit[a + "," + b] | color
    todo.push([a, b, dx, dy, color])
  }
  const need = []
  g.forEach((r, y) => r.forEach((q, x) => "123".includes(q) && need.push([x, y, +q])))
  return {seg, lit, need, solved: need.every(([x, y, m]) => ((lit[x + "," + y] || 0) & m) === m)}
}

const CHUNK = {
  a: ["...........o........", "..........###.......", ".....##.............", ".....##.............", "####################"],
  b: [".........o..........", "....................", "....................", "....................", "#####...####...#####"],
  c: ["..............o.....", "............====....", "........====........", ".....##....^^^^.....", "####################"],
  d: [".............o......", "............===.....", "....................", "....................", ".........B..........", "####################"],
  e: [".........o..........", "....................", "....................", "####M...........####"],
  f: ["...............o....", "..............######", "..............######", "..............######", "..............######", "..............######", ".........V....######", "####################"],
  g: [".......o............", "....................", ".....=====..........", "....................", "......W.......W.....", "####################"],
  h: ["..........o.........", "....................", "....................", ".....XX..XX..XX.....", "####............####"],
  i: [".........o..........", "........====........", "....................", "....====....====....", "....................", "........====........", ".....^^^^^^^^^^.....", "####################"],
  j: ["...........o........", "....................", "........==..........", "....................", "####.........#######"],
  k: ["...############.....", "...############.....", "....................", "........o...........", "......^^...^^.......", "####################"],
  l: [".........o..........", "....................", "....................", "....................", "####.V....V....#####"],
  m: ["......o.....o.......", "....................", "....................", "....................", "....................", "....................", "####..B.....B...####"],
  n: ["..............o.....", ".............====...", "......W.............", ".....=====..........", "................W...", "####.....###########"],
  S: ["####################"],
  E: ["..............E.....", "####################"]
}
const CHAPTERS = [
  {map: "abc", name: ["أول خطوة", "First step"], say: ["انطفت سُرج الديرة كلها، وبقى سراج واحد بيدك", "Every lamp in the village went out, except the one in your hand"], c: ["#050818", "#0d1638", "#1c2a5c", "#101a40", "#0a1130", "#3b3f63", "#6f76a8"]},
  {map: "CdGb", name: ["الوادي", "The valley"], say: ["كل سراج تولّعه يرجع لك إذا طحت", "Every lamp you light brings you back when you fall"], c: ["#07081d", "#1a1746", "#3a2a6a", "#1b1743", "#110e2e", "#473c68", "#8a78b8"]},
  {map: "jebi", name: ["الجناح", "The wing"], say: ["علّمك الصقر شي جديد، اضغط القفز مرتين", "The falcon taught you something, press jump twice"], c: ["#061420", "#0d3146", "#1d5a6c", "#0e2c3c", "#081e2b", "#2f5260", "#66a3a8"]},
  {map: "fhAd", name: ["البرج", "The tower"], say: ["اللي فوق ما يشوف الظل، اللي تحت يعيش فيه", "From above you cannot see the shadow, below you live in it"], c: ["#12091f", "#341845", "#6a2c5c", "#2a1438", "#1a0c26", "#5a3a52", "#b07a94"]},
  {map: "kelm", name: ["تحت الأرض", "Underground"], say: ["امش بهدوء، الظل يسمع", "Walk softly, the shadow listens"], c: ["#030a0d", "#08211f", "#0f3d35", "#072420", "#041613", "#27483f", "#5d9a80"]},
  {map: "nIfHj", name: ["العاصفة", "The storm"], say: ["الهوا قوي، بس سراجك أقوى", "The wind is strong, your lamp is stronger"], c: ["#130b08", "#3a1d14", "#7a3c22", "#33190f", "#1f0f09", "#6a452f", "#c08a58"]},
  {map: "lKmenh", name: ["آخر الليل", "The last of the night"], say: ["باقي سراج واحد، وأكبر ظل", "One lamp remains, and the largest shadow"], c: ["#08041a", "#23104a", "#5a2470", "#1e0e3e", "#120828", "#4a2f66", "#a06ac0"]},
  {map: "bJgCHmaBnjG", name: ["الفجر", "Dawn"], say: ["اركض ولا تلتفت", "Run and do not look back"], chase: 150, c: ["#1a1040", "#7a2f5c", "#ff9a5a", "#5a2450", "#331536", "#6a3c50", "#ffb27a"]}
]
const T = 32, FLOOR = 12, CYCLE = 6
function lampLevel(n) {
  const ch = CHAPTERS[n], list = ["S", ...ch.map, "E"], rows = Array.from({length: 13}, () => "")
  list.forEach(k => {
    const own = CHUNK[k], r = own || CHUNK[k.toLowerCase()].map(x => [...x].reverse().join(""))
    for (let i = 0; i < 13; i++) rows[i] += r[r.length - 13 + i] || ".".repeat(20)
  })
  const w = rows[0].length, lv = {n, w, rows, dj: n > 1, chase: ch.chase || 0, wisps: [], foes: [], rides: [], lamps: []}
  const at = (x, y) => x < 0 || x >= w ? "#" : y < 0 ? "." : rows[Math.min(y, 12)][x] === "#" || y <= 12 ? rows[Math.min(y, 12)][x] : "."
  lv.at = at
  for (let y = 0; y < 13; y++) for (let x = 0; x < w; x++) {
    const q = rows[y][x]
    if (q === "o") lv.wisps.push({x: x * T + 16, y: y * T + 16})
    if (q === "M") lv.rides.push({x: x * T + 48, y: y * T, ax: 9 * T, ay: 0})
    if (q === "V") lv.rides.push({x: x * T + 48, y: y * T, ax: 0, ay: -5 * T + (y === 12 ? T : 0)})
    if (q === "E") lv.gate = {x: x * T + 16, y: FLOOR * T}
    if (q === "W") {
      let a = x, b = x
      const solid = i => "#=".includes(at(i, y + 1)) && at(i, y) !== "#"
      while (solid(a - 1) && x - a < 3) a--
      while (solid(b + 1) && b - x < 3) b++
      lv.foes.push({a: a * T + 16, b: b * T + 16, y: (y + 1) * T})
    }
  }
  for (let i = 0; i < list.length; i++) lv.lamps.push({x: i * 20 * T + (i ? 48 : 112), y: FLOOR * T})
  return lv
}
const wave = t => (1 - Math.cos(t / CYCLE * TAU)) / 2
const ride = (r, t) => ({x: r.x + r.ax * wave(t), y: r.y + r.ay * wave(t)})
const foe = (f, t) => {
  const p = t / CYCLE % 1
  return {x: f.a + (f.b - f.a) * (p < .5 ? p * 2 : 2 - p * 2), y: f.y, f: p < .5 ? 1 : -1}
}
const born = (lv, i) => ({x: lv.lamps[i].x, y: lv.lamps[i].y, vx: 0, vy: 0, face: 1, coy: 0, buf: 0, held: 1, used: 0, on: -1, ground: 1, t: 0, gone: {}, slain: {}, ev: ""})
function lampStep(s, i, dt, lv) {
  const solid = (cx, cy) => {
    const q = lv.at(cx, cy)
    if (q === "#") return true
    return q === "X" && !(s.gone[cx + "," + cy] < s.t && s.gone[cx + "," + cy] + 2.6 > s.t)
  }
  s.ev = ""
  s.t += dt
  if (s.on >= 0) {
    const a = ride(lv.rides[s.on], s.t - dt), b = ride(lv.rides[s.on], s.t)
    s.x += b.x - a.x
    s.y = b.y
  }
  if (i.x) s.face = Math.sign(i.x)
  s.buf = i.j && !s.held ? .12 : s.buf - dt
  s.held = i.j
  s.coy -= dt
  const k = (s.ground ? 2400 : 1700) * dt, want = i.x * 232
  s.vx += clamp(want - s.vx, -k, k)
  s.vy = Math.min(s.vy + 1500 * dt, 780)
  if (!i.j && s.vy < -210 && !s.sprung) s.vy = -210
  if (s.vy > 0) s.sprung = 0
  if (s.buf > 0 && s.coy > 0) {
    s.vy = -565
    s.buf = s.coy = 0
    s.ev = "jump"
  } else if (s.buf > 0 && lv.dj && !s.used) {
    s.vy = -510
    s.buf = 0
    s.used = 1
    s.ev = "wing"
  }
  let nx = s.x + s.vx * dt
  const e = Math.sign(nx - s.x)
  if (e) {
    const cx = Math.floor((nx + e * 9) / T)
    for (let y = s.y - 25; y < s.y + 8; y += 12) if (solid(cx, Math.floor(Math.min(y, s.y - 1) / T))) {
      nx = e > 0 ? cx * T - 9.01 : (cx + 1) * T + 9.01
      s.vx = 0
      break
    }
  }
  s.x = nx
  const old = s.y, ny = s.y + s.vy * dt
  s.y = ny
  s.ground = 0
  s.on = -1
  const cols = [Math.floor((s.x - 8) / T), Math.floor((s.x + 8) / T)]
  if (s.vy >= 0) {
    const cy = Math.floor(ny / T)
    for (const cx of cols) {
      if (solid(cx, cy) || lv.at(cx, cy) === "=" && old <= cy * T + 1) {
        s.y = cy * T
        s.ground = 1
        if (lv.at(cx, cy) === "X") s.gone[cx + "," + cy] ??= s.t + .42
        if (s.gone[cx + "," + cy] + 2.6 < s.t) s.gone[cx + "," + cy] = s.t + .42
      } else if (lv.at(cx, cy) === "B" && old <= cy * T + 14 && ny >= cy * T + 8) {
        s.vy = -840
        s.y = cy * T + 8
        s.sprung = 1
        s.used = 0
        s.ev = "spring"
        return
      }
    }
    if (!s.ground) lv.rides.forEach((r, j) => {
      const p = ride(r, s.t)
      if (Math.abs(s.x - p.x) < 55 && old <= p.y + 7 && ny >= p.y - 3) {
        s.y = p.y
        s.ground = 1
        s.on = j
      }
    })
    if (s.ground) {
      if (s.vy > 300) s.ev = "land"
      s.vy = 0
      s.coy = .09
      s.used = 0
    }
  } else if (cols.some(cx => solid(cx, Math.floor((ny - 26) / T)))) {
    s.y = (Math.floor((ny - 26) / T) + 1) * T + 26
    s.vy = 0
  }
  if (s.y > 560) s.ev = "die"
  for (const x of [s.x - 5, s.x + 5]) if (lv.at(Math.floor(x / T), Math.floor((s.y - 3) / T)) === "^" && (s.y - 3) % T > 12) s.ev = "die"
  lv.foes.forEach((f, j) => {
    if (s.slain[j]) return
    const p = foe(f, s.t), d = p.y - s.y
    if (Math.abs(p.x - s.x) > 21 || d < -24 || d > 24) return
    if (s.vy > 0 && d > 5) {
      s.slain[j] = 1
      s.vy = -430
      s.sprung = 1
      s.used = 0
      s.ev = "stomp"
    } else s.ev = "die"
  })
}

function lantern(c, x, y, s, t, on = 1) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.strokeStyle = "#d9a95a"
  c.lineWidth = 1.6
  c.beginPath()
  c.arc(0, -9, 3.4, Math.PI, 0)
  c.stroke()
  box(c, -4.5, -8, 9, 2.6, 1, "#d9a95a")
  box(c, -4, -5.4, 8, 8, 1.5, on ? "#ffe9a8" : "#2a2c44")
  box(c, -5, 2.4, 10, 2.6, 1, "#d9a95a")
  if (on) {
    c.fillStyle = "#ff9d3a"
    c.beginPath()
    c.ellipse(0, -.6, 1.7, 2.8 + Math.sin(t * 13) * .5, 0, 0, TAU)
    c.fill()
  }
  c.restore()
}
function hero(c, x, y, s, face, run, air, t) {
  c.save()
  c.translate(x, y)
  c.scale(s * face, s)
  const b = run ? Math.sin(run * 14) : 0, lift = air ? -2 : Math.abs(b) * -1.6
  c.strokeStyle = "#1a1428"
  c.lineWidth = 4
  c.lineCap = "round"
  for (const k of [-1, 1]) {
    c.beginPath()
    c.moveTo(k * 2.5, -8)
    c.lineTo(k * 2.5 + (air ? -4 : b * k * 6), air ? -3 : -2 - Math.max(0, b * k) * 3)
    c.stroke()
  }
  c.translate(0, lift)
  c.fillStyle = "#e9e2d4"
  c.beginPath()
  c.moveTo(6, -21)
  c.quadraticCurveTo(9, -12, 7, -5)
  c.quadraticCurveTo(0, -3, -9 - (run || air ? 5 : 0), -5 + Math.sin(t * 9) * (run || air ? 2 : .6))
  c.quadraticCurveTo(-8, -14, -5, -21)
  c.fill()
  disc(c, 1, -24, 6.4, "#c58a5c")
  c.fillStyle = "#d8313f"
  c.beginPath()
  c.arc(0, -25, 7.2, Math.PI * .85, TAU * .98)
  c.quadraticCurveTo(-3, -24, -5, -14)
  c.lineTo(-11 - (run || air ? 4 : 0), -13 + Math.sin(t * 10) * 1.5)
  c.fill()
  c.strokeStyle = "#17111f"
  c.lineWidth = 2
  c.beginPath()
  c.moveTo(-6.5, -28)
  c.lineTo(7, -28)
  c.stroke()
  disc(c, 4, -24, 1.1, "#17111f")
  c.strokeStyle = "#e9e2d4"
  c.lineWidth = 3.4
  c.beginPath()
  c.moveTo(3, -17)
  c.lineTo(11, -14)
  c.stroke()
  lantern(c, 12, -5, .85, t)
  c.restore()
}
function shade(c, x, y, s, face, t) {
  c.save()
  c.translate(x, y)
  c.scale(s * face, s)
  c.fillStyle = "#0a0614"
  c.beginPath()
  c.moveTo(-14, 0)
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + i / 8 * Math.PI
    c.lineTo(Math.cos(a) * 14, Math.sin(a) * (20 + (i % 2) * 6 + Math.sin(t * 7 + i) * 2) - 2)
  }
  c.lineTo(14, 0)
  c.fill()
  for (const e of [1, 8]) disc(c, e, -12, 2.4, "#c58bff")
  c.restore()
}
function ruins(c, W, H, off, base, fill, n, seed) {
  const r = seeded(seed), span = 260
  c.fillStyle = fill
  for (let i = -1; i < W / span + 2; i++) {
    const k = i + Math.floor(off / span), q = seeded(seed + k * 31), x = k * span - off, h = 60 + q() * 120, w = 50 + q() * 70
    c.fillRect(x, base - h, w, H)
    if (q() > .5) {
      c.beginPath()
      c.arc(x + w / 2, base - h, w / 2, Math.PI, 0)
      c.fill()
    } else for (let j = 0; j < 4; j++) c.fillRect(x + j * w / 4, base - h - 10, w / 8, 12)
    c.fillRect(x + w + 30, base - h * .5, 34, H)
  }
}
function sunrise(c, W, H, t, L) {
  const p = clamp(t / 7, 0, 1), m = Math.min(W, H)
  sky(c, W, H, "#1a1040", "#7a2f5c", "#ff9a5a", "#ffd98a")
  c.fillStyle = `rgba(5,6,24,${.75 * (1 - p)})`
  c.fillRect(0, 0, W, H)
  const y = H * (.78 - p * .34)
  glow(c, W / 2, y, m * (.6 + p * .4), "#ffcf7a", .9)
  disc(c, W / 2, y, m * .15, "#fff0c0")
  ridge(c, W, H, .68, .05, 7, 1, "#8a3a5c")
  ruins(c, W, H, 40, H * .8, "#4a2148", 0, 9)
  const r = seeded(9)
  for (let i = 0; i < 26; i++) {
    const x = r() * W, yy = H * (.7 + r() * .12), on = p * 30 > i
    if (on) glow(c, x, yy, 26, "#ffc25a", .9)
    disc(c, x, yy, 2.6, on ? "#fff0c0" : "#20102a")
  }
  ridge(c, W, H, .86, .03, 5, 3, "#23102c")
  hero(c, W / 2, H * .845, m / 300, 1, 0, 0, t)
  c.save()
  c.globalAlpha = clamp(t - 2, 0, 1)
  words(c, L("رجع النور للديرة", "The light came home"), W / 2, H * .14, Math.min(50, W / 11), "#fff", 700)
  c.globalAlpha = clamp(t - 4, 0, 1)
  words(c, L("سراج، قصة ولعبة ريان الأثلاوي", "Siraj, a story and game by Ryan Alathlawi"), W / 2, H * .14 + 46, Math.min(21, W / 24))
  c.restore()
}

GAMES.lamp = ({view, ctl, beep, award, opt, load, save, L, chime}) => {
  const n = opt.n, ch = CHAPTERS[n], lv = lampLevel(n), fx = sparks(), g = {score: ""}, got = new Set(load("w" + n) || []), dark = document.createElement("canvas"), dc = dark.getContext("2d"), P = ch.c
  let at = 0, s = born(lv, 0), cam = 0, acc = 0, run = 0, dead = 0, falls = 0, age = 0, wall = -700, won = 0, end = 0
  const wisps = lv.wisps.map((w, i) => ({...w, i, has: got.has(i)}))
  const perish = () => {
    if (dead) return
    dead = .001
    falls++
    fx.add(s.x, s.y - 14, 34, "#ffd27a", 240, .9)
    beep(120, .4)
  }
  const tick = dt => {
    const k = ctl(0, 1)
    lampStep(s, {x: Math.abs(k.x) > .3 ? Math.sign(k.x) : 0, j: k.a || k.up ? 1 : 0}, dt, lv)
    if (s.ev === "jump") beep(420, .06)
    if (s.ev === "wing") {
      beep(640, .08)
      fx.add(s.x, s.y, 12, "#dfe9ff", 120)
    }
    if (s.ev === "spring") beep(300, .2)
    if (s.ev === "land") fx.add(s.x, s.y, 5, P[6], 60, .4)
    if (s.ev === "stomp") {
      beep(220, .15)
      fx.add(s.x, s.y, 18, "#c58bff")
    }
    if (s.ev === "die") return perish()
    run = Math.abs(s.vx) > 30 && s.ground ? run + dt : 0
    for (const w of wisps) if (!w.has && Math.hypot(w.x - s.x, w.y - s.y + 14) < 30) {
      w.has = true
      got.add(w.i)
      save("w" + n, [...got])
      fx.add(w.x, w.y, 24, "#bfe6ff", 180, .9)
      beep(1180, .25)
      if (CHAPTERS.every((_, i) => (load("w" + i) || []).length >= lampLevel(i).wisps.length)) award(3)
    }
    if (s.ground && s.on < 0 && lv.lamps[at + 1] && s.x >= lv.lamps[at + 1].x && s.y === FLOOR * T) {
      at++
      fx.add(lv.lamps[at].x, lv.lamps[at].y - 46, 26, "#ffcf6a", 150, .9)
      beep(700, .1)
      beep(940, .22)
    }
    if (lv.chase) {
      if (age > 2.5) wall = Math.max(wall + lv.chase * dt, s.x - 620)
      if (wall > s.x) perish()
    }
    if (s.x > lv.gate.x - 6 && s.ground) {
      won = .001
      chime()
    }
  }
  g.step = dt => {
    age += dt
    fx.step(dt)
    if (won) {
      won += dt
      if (n === 7 ? won > 11 : won > 1.1) finish()
      return
    }
    if (dead) {
      dead += dt
      if (dead < .75) return
      dead = 0
      const keep = s.t
      s = born(lv, at)
      s.t = keep
      wall = s.x - 720
      return
    }
    acc += dt
    while (acc >= 1 / 60 && !dead && !won) {
      acc -= 1 / 60
      tick(1 / 60)
    }
  }
  const finish = () => {
    g.over = true
    save("done", Math.max(load("done") || 0, n + 1))
    award(0)
    if (n >= 3) award(1)
    if (n === 7) award(2)
    if (n >= 2 && !falls) award(4)
    g.result = {title: n === 7 ? L("ختمت سراج", "You finished Siraj") : L(`خلص الفصل ${n + 1}`, `Chapter ${n + 1} complete`), text: L(`الأنوار ${got.size} من ${wisps.length}، والطيحات ${falls}`, `Lights ${got.size} of ${wisps.length}, falls ${falls}`), win: true, next: n < 7 ? {n: n + 1} : null}
  }
  g.draw = (c, t) => {
    const {W, H} = view
    if (won && n === 7) return sunrise(c, W, H, won, L)
    const want = clamp(s.x + s.face * 70 - W / 2, 0, lv.w * T - W)
    cam = age < .1 ? want : cam + (want - cam) * .07
    const oy = H - 13 * T - 64, x0 = Math.floor(cam / T), x1 = Math.ceil((cam + W) / T)
    sky(c, W, H, P[0], P[1], P[2])
    const r = seeded(n + 1)
    for (let i = 0; i < 70; i++) disc(c, r() * W, r() * H * .6, r() * 1.4, `rgba(255,255,255,${.15 + .5 * Math.abs(Math.sin(t * .6 * r() + i))})`)
    glow(c, W * .7 - cam * .02, H * .24, 130, P[6], .5)
    disc(c, W * .7 - cam * .02, H * .24, 30, n === 7 ? "#ffe0a0" : "#e8ecff")
    ruins(c, W, H, cam * .18, H * .74, P[3], 0, 11)
    ruins(c, W, H, cam * .4 + 90, H * .86, P[4], 0, 23)
    c.save()
    c.translate(-cam, oy)
    for (let x = x0; x <= x1; x++) for (let y = 0; y < 15; y++) {
      const q = y > 12 ? lv.at(x, 12) === "#" ? "#" : "." : lv.at(x, y), X = x * T, Y = y * T
      if (x < 0 || x >= lv.w) continue
      if (q === "#") {
        const v = (x * 7 + y * 13) % 5
        c.fillStyle = P[5]
        c.fillRect(X, Y, T + .6, T + .6)
        c.fillStyle = `rgba(0,0,0,${.1 + v * .035 + Math.max(0, y - 11) * .12})`
        c.fillRect(X + (y % 2 ? 1 : 0), Y + 1, T - 2, T - 2)
        if (y === 0 || y <= 12 && lv.at(x, y - 1) !== "#") {
          box(c, X - 1, Y, T + 2, 7, 2, P[6])
          if (v < 2) for (let i = 0; i < 3; i++) c.fillRect(X + 6 + i * 8, Y + 6, 4, 5 + (v + i) % 3 * 3)
        }
      } else if (q === "=") {
        box(c, X, Y, T + .6, 8, 2, P[6])
        c.fillStyle = "rgba(0,0,0,.35)"
        c.fillRect(X, Y + 6, T + .6, 3)
      } else if (q === "^") for (let i = 0; i < 3; i++) poly(c, i % 2 ? "#d7d2ea" : "#a8a2c6", X + i * 10.7, Y + T, X + i * 10.7 + 5.3, Y + 12, X + i * 10.7 + 10.7, Y + T)
      else if (q === "B") {
        const k = Math.abs(Math.sin(t * 3 + x)) * 2
        glow(c, X + 16, Y + 14, 40, "#5fe0c0", .5)
        box(c, X + 11, Y + 14, 10, 20, 3, "#d9cfe8")
        c.fillStyle = "#35b79a"
        c.beginPath()
        c.ellipse(X + 16, Y + 16 - k, 20, 11, 0, Math.PI, 0)
        c.fill()
        for (const d of [-9, 0, 9]) disc(c, X + 16 + d, Y + 11 - k, 2.2, "#d8fff3")
      } else if (q === "X") {
        const b = s.gone[x + "," + y], a = b === undefined || b + 2.6 < s.t ? 0 : b > s.t ? 1 : 2
        if (a < 2) {
          const j = a ? Math.sin(t * 60 + x) * 1.6 : 0
          box(c, X + 1 + j, Y, T - 2, 18, 4, "#b98a5a")
          box(c, X + 1 + j, Y, T - 2, 6, 3, "#e8c08a")
          c.fillStyle = "rgba(0,0,0,.3)"
          c.fillRect(X + 12 + j, Y + 6, 2, 10)
        }
      }
    }
    for (const q of lv.rides) {
      const p = ride(q, s.t)
      glow(c, p.x, p.y + 12, 64, "#ffb52e", .35)
      box(c, p.x - 48, p.y, 96, 14, 5, "#8a4a2a")
      for (let i = 0; i < 6; i++) poly(c, i % 2 ? "#fff3e0" : "#d8313f", p.x - 48 + i * 16, p.y + 7, p.x - 40 + i * 16, p.y, p.x - 32 + i * 16, p.y + 7, p.x - 40 + i * 16, p.y + 14)
    }
    const G = lv.gate
    glow(c, G.x, G.y - 46, 110, "#ffcf7a", .8)
    c.fillStyle = P[6]
    c.beginPath()
    c.arc(G.x, G.y - 62, 36, Math.PI, 0)
    c.lineTo(G.x + 36, G.y)
    c.lineTo(G.x - 36, G.y)
    c.fill()
    c.fillStyle = "#fff2c8"
    c.beginPath()
    c.arc(G.x, G.y - 58, 25, Math.PI, 0)
    c.lineTo(G.x + 25, G.y)
    c.lineTo(G.x - 25, G.y)
    c.fill()
    lv.lamps.forEach((l, i) => {
      const on = i <= at
      if (l.x < cam - 100 || l.x > cam + W + 100) return
      c.fillStyle = "#2b2440"
      c.fillRect(l.x - 2, l.y - 52, 4, 52)
      box(c, l.x - 8, l.y - 4, 16, 5, 2, "#2b2440")
      if (on) glow(c, l.x, l.y - 58, 70 + Math.sin(t * 5 + i) * 4, "#ffb52e", .8)
      lantern(c, l.x, l.y - 54, 1.7, t + i, on)
    })
    for (const w of wisps) {
      const y = w.y + Math.sin(t * 2.4 + w.i) * 5
      if (!w.has) glow(c, w.x, y, 38, "#8fd0ff", .9)
      disc(c, w.x, y, 5.5, w.has ? "rgba(190,220,255,.22)" : "#f2faff")
    }
    lv.foes.forEach((f, i) => {
      if (s.slain[i]) return
      const p = foe(f, s.t)
      shade(c, p.x, p.y, 1.05, p.f, t + i)
    })
    if (!dead && !won) hero(c, s.x, s.y, 1.12, s.face, run, !s.ground, t)
    c.restore()
    if (n < 7) {
      const k = .5
      if (dark.width !== Math.ceil(W * k) || dark.height !== Math.ceil(H * k)) {
        dark.width = Math.ceil(W * k)
        dark.height = Math.ceil(H * k)
      }
      dc.globalCompositeOperation = "source-over"
      dc.clearRect(0, 0, dark.width, dark.height)
      dc.fillStyle = "rgba(3,4,16,.6)"
      dc.fillRect(0, 0, dark.width, dark.height)
      dc.globalCompositeOperation = "destination-out"
      const hole = (x, y, q) => {
        if (x < cam - q || x > cam + W + q) return
        const X = (x - cam) * k, Y = (y + oy) * k, R = q * k, a = dc.createRadialGradient(X, Y, 0, X, Y, R)
        a.addColorStop(0, "#000")
        a.addColorStop(.45, "#000c")
        a.addColorStop(1, "#0000")
        dc.fillStyle = a
        dc.fillRect(X - R, Y - R, R * 2, R * 2)
      }
      if (!dead) hole(s.x, s.y - 14, 250 + Math.sin(t * 6) * 5)
      lv.lamps.forEach((l, i) => i <= at && hole(l.x, l.y - 54, 210))
      wisps.forEach(w => w.has || hole(w.x, w.y, 70))
      hole(G.x, G.y - 46, 190)
      c.drawImage(dark, 0, 0, W, H)
    }
    c.save()
    c.translate(-cam, oy)
    if (!dead && !won) glow(c, s.x + s.face * 13, s.y - 12, 74, "#ffb845", .55)
    lv.foes.forEach((f, i) => {
      if (s.slain[i]) return
      const p = foe(f, s.t)
      for (const e of [1, 8]) glow(c, p.x + e * p.f, p.y - 12.6, 9, "#c58bff", .9)
    })
    fx.draw(c)
    if (lv.chase) {
      const e = wall
      c.fillStyle = "#070310"
      c.beginPath()
      c.moveTo(cam - 50, -oy)
      for (let y = -oy; y < H; y += 22) c.lineTo(e + Math.sin(y * .05 + t * 6) * 16 + Math.sin(y * .13 - t * 9) * 10, y)
      c.lineTo(cam - 50, H)
      c.fill()
      for (let i = 0; i < 7; i++) if (Math.sin(t * 1.3 + i * 2) > -.3) for (const d of [0, 15]) disc(c, e - 60 - (i % 3) * 44 + d, 40 + i * 52 + Math.sin(t + i) * 10, 4, "#c58bff")
    }
    c.restore()
    const y = 30
    box(c, W / 2 - 14 - wisps.length * 13, y - 15, 28 + wisps.length * 26, 30, 15, "rgba(0,0,0,.5)")
    wisps.forEach((w, i) => disc(c, W / 2 + (i - (wisps.length - 1) / 2) * 26, y, 6.5, w.has ? "#bfe6ff" : "rgba(255,255,255,.2)"))
    const a = clamp(age, 0, 1) * clamp(6.5 - age, 0, 1)
    if (a > 0) {
      c.save()
      c.globalAlpha = a
      words(c, L(...ch.name), W / 2, H * .24, Math.min(46, W / 9), "#fff", 700)
      words(c, L(...ch.say), W / 2, H * .24 + 46, Math.min(20, W / 27))
      c.restore()
    }
    if (dead || won) {
      c.fillStyle = won ? `rgba(255,240,200,${clamp(won, 0, 1)})` : `rgba(0,0,0,${clamp(dead * 1.4, 0, .9)})`
      c.fillRect(0, 0, W, H)
    }
  }
  g.peek = () => ({s, lv, at, falls, warp: i => { at = i; s = born(lv, i) }})
  return g
}

const RAY = ["", "#ff4f7b", "#37d5ff", "#ffffff"]
function crystal(c, x, y, r, color, on, t) {
  if (on) glow(c, x, y, r * 2.6, color === "#ffffff" ? "#cfd8ff" : color, .9)
  c.save()
  c.translate(x, y + Math.sin(t * 2 + x) * r * .05)
  c.globalAlpha = on ? 1 : .55
  poly(c, color, 0, -r, r * .7, -r * .2, 0, r, -r * .7, -r * .2)
  poly(c, "rgba(255,255,255,.45)", 0, -r, r * .7, -r * .2, 0, -r * .05)
  poly(c, "rgba(0,0,0,.28)", -r * .7, -r * .2, 0, -r * .05, 0, r)
  c.globalAlpha = 1
  c.strokeStyle = on ? "#fff" : color
  c.lineWidth = r * .07
  c.beginPath()
  for (const p of [[0, -r], [r * .7, -r * .2], [0, r], [-r * .7, -r * .2], [0, -r]]) c.lineTo(...p)
  c.stroke()
  c.restore()
}
function mirror(c, x, y, s, a, split, fixed) {
  c.save()
  c.translate(x, y)
  disc(c, 0, 0, s * .4, fixed ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.1)")
  c.rotate(a)
  if (split) {
    box(c, -s * .4, -s * .07, s * .8, s * .14, s * .07, "rgba(180,220,255,.55)")
    c.strokeStyle = "#e8f6ff"
    c.lineWidth = s * .03
    c.stroke()
  } else {
    box(c, -s * .4, -s * .075, s * .8, s * .15, s * .07, fixed ? "#6d7390" : "#eef3ff")
    box(c, -s * .4, 0, s * .8, s * .075, s * .04, fixed ? "#4a4f6a" : "#93a3d8")
  }
  disc(c, 0, 0, s * .075, fixed ? "#3a3e58" : "#ffc861")
  c.restore()
}
function rays(c, list, t) {
  c.save()
  c.globalCompositeOperation = "lighter"
  for (const [w, a] of [[15, .16], [8, .32], [3, 1]]) for (const [x, y, u, v, k] of list) {
    c.globalAlpha = a * (.9 + Math.sin(t * 9) * .1)
    c.strokeStyle = w === 3 ? "#fff" : RAY[k]
    c.lineWidth = w
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.stroke()
  }
  c.restore()
}
const tilt = q => SLANT[q] === "/" ? -Math.PI / 4 : Math.PI / 4
GAMES.beam = ({view, beep, award, opt, load, save, L, chime}) => {
  const [par, text] = LEVELS[opt.n], cells = text.split("|").map(r => [...r]), h = cells.length, w = cells[0].length, g = {score: ""}, fx = sparks(), turn = cells.map(r => r.map(q => SLANT[q] ? tilt(q) : 0))
  let cur = null, moves = 0, now = trace(cells), done = 0, S, X, Y
  const spin = (x, y) => {
    const q = cells[y]?.[x]
    if (done || !FLIP[q]) return
    cells[y][x] = FLIP[q]
    moves++
    beep(520 + (x + y) * 25, .07)
    const was = Object.keys(now.lit).length
    now = trace(cells)
    if (Object.keys(now.lit).length > was) beep(980, .16)
    if (!now.solved) return
    done = .001
    chime()
  }
  g.dir = (x, y) => {
    if (!cur) cur = [Math.floor(w / 2), Math.floor(h / 2)]
    else cur = [clamp(cur[0] + x, 0, w - 1), clamp(cur[1] + y, 0, h - 1)]
    beep(300, .03)
  }
  g.act = () => cur ? spin(...cur) : g.dir(0, 0)
  g.tap = (x, y) => {
    cur = null
    spin(Math.floor((x - X) / S), Math.floor((y - Y) / S))
  }
  g.step = dt => {
    fx.step(dt)
    cells.forEach((r, y) => r.forEach((q, x) => {
      if (SLANT[q]) turn[y][x] += (tilt(q) - turn[y][x]) * Math.min(1, dt * 16)
    }))
    if (!done) return
    if (done < .3) for (const [x, y, m] of now.need) fx.add(X + (x + .5) * S, Y + (y + .5) * S, 3, RAY[m], 220, .9)
    done += dt
    if (done < 1.7) return
    const stars = moves <= par ? 3 : moves <= par * 2 + 1 ? 2 : 1, all = load("stars") || {}
    all[opt.n] = Math.max(all[opt.n] || 0, stars)
    save("stars", all)
    const n = Object.keys(all).length
    if (n >= 5) award(0)
    if (n >= 12) award(1)
    if (n >= LEVELS.length) award(2)
    if (Object.values(all).filter(v => v === 3).length >= 10) award(3)
    g.over = true
    g.result = {title: L(["", "حلّيتها", "حل ممتاز", "حل كامل"][stars], ["", "Solved", "Great", "Perfect"][stars]), text: L(`${moves} حركات، وأقل حل ${par}`, `${moves} moves, the shortest is ${par}`), win: true, next: opt.n < LEVELS.length - 1 ? {n: opt.n + 1} : null}
  }
  g.draw = (c, t) => {
    const {W, H} = view
    S = Math.min((W - 36) / w, (H - 130) / h)
    X = (W - S * w) / 2
    Y = 62 + (H - 110 - S * h) / 2
    sky(c, W, H, "#05071c", "#101445", "#2a1250")
    glow(c, W * .2, H * .2, H * .5, "#3a50ff", .28)
    glow(c, W * .82, H * .85, H * .5, "#ff3d9a", .2)
    box(c, X - 12, Y - 12, S * w + 24, S * h + 24, 22, "rgba(255,255,255,.05)")
    cells.forEach((r, y) => r.forEach((q, x) => {
      const a = X + x * S, b = Y + y * S
      box(c, a + 2, b + 2, S - 4, S - 4, S * .14, q === "#" ? "#2c3160" : "rgba(10,14,46,.72)")
      if (q === "#") box(c, a + 2, b + 2, S - 4, S * .18, S * .09, "#4a52908c")
      if (cur && cur[0] === x && cur[1] === y) {
        c.strokeStyle = "#fff"
        c.lineWidth = 3
        c.beginPath()
        c.roundRect(a + 2, b + 2, S - 4, S - 4, S * .14)
        c.stroke()
      }
    }))
    const mid = (x, y) => [X + (x + .5) * S, Y + (y + .5) * S]
    rays(c, now.seg.map(([x, y, u, v, k, stop]) => {
      const a = mid(x, y), b = mid(u, v)
      if (stop) {
        b[0] = a[0] + (b[0] - a[0]) * .5
        b[1] = a[1] + (b[1] - a[1]) * .5
      }
      return [...a, ...b, k]
    }), t)
    cells.forEach((r, y) => r.forEach((q, x) => {
      const [a, b] = mid(x, y), e = SHOOT[q]
      if (e) {
        glow(c, a, b, S * .7, RAY[e[2]], .8)
        c.save()
        c.translate(a, b)
        c.rotate(Math.atan2(e[1], e[0]))
        box(c, -S * .3, -S * .24, S * .5, S * .48, S * .1, "#e9ecff")
        box(c, S * .14, -S * .12, S * .2, S * .24, S * .05, RAY[e[2]])
        c.restore()
      } else if (SLANT[q]) mirror(c, a, b, S, turn[y][x], "sz".includes(q), "fg".includes(q))
      else if ("123".includes(q)) crystal(c, a, b, S * .32, RAY[+q], ((now.lit[x + "," + y] || 0) & +q) === +q, t)
    }))
    fx.draw(c)
    words(c, L(`المرحلة ${opt.n + 1}`, `Level ${opt.n + 1}`), W / 2, 24, 19, "#fff", 700)
    words(c, L(`الحركات ${moves}، وأقل حل ${par}`, `Moves ${moves}, shortest ${par}`), W / 2, H - 18, 16, "rgba(255,255,255,.8)")
    if (!opt.n && !moves) words(c, L("اضغط على المرايا لين يوصل الشعاع للبلورة", "Turn the mirrors until the beam reaches the crystal"), W / 2, 48, Math.min(17, W / 28))
  }
  g.peek = () => ({cells, now, spin, par})
  return g
}

MENU.lamp = (_, {load}) => {
  const done = load("done") || 0
  return {text: ["قصة في ثمان فصول، ولّع السُرج ورجّع النور", "A story in eight chapters, light the lamps and bring back the glow"], grid: 1, now: Math.min(done, 7), picks: CHAPTERS.map((ch, i) => ({label: String(i + 1), sub: ch.name, off: i > done, opt: {n: i}, note: `${(load("w" + i) || []).length}/${lampLevel(i).wisps.length}`}))}
}
MENU.beam = (_, {load}) => {
  const all = load("stars") || {}, n = Object.keys(all).length
  return {text: ["وصّل الضوء لكل البلورات", "Bring the light to every crystal"], grid: 1, now: Math.min(n, LEVELS.length - 1), picks: LEVELS.map((_, i) => ({label: String(i + 1), off: i > n + 1, opt: {n: i}, stars: all[i] || 0}))}
}

ART.lamp = (c, w, h, t) => {
  const wide = w > h * 1.2, m = Math.min(w, h), f = wide ? w * side(.32) : w / 2, r = seeded(2)
  sky(c, w, h, "#050818", "#131c4c", "#3a2a6a")
  for (let i = 0; i < 90; i++) disc(c, r() * w, r() * h * .7, r() * 1.6, `rgba(255,255,255,${.2 + .5 * Math.abs(Math.sin(t * .6 * r() + i))})`)
  glow(c, f + m * .3, h * .26, m * .34, "#9fb0ff", .5)
  disc(c, f + m * .3, h * .26, m * .085, "#eef0ff")
  c.save()
  c.scale(m / 600, m / 600)
  const q = 600 / m
  ruins(c, w * q, h * q, t * 5, h * q * .74, "#141c48", 0, 11)
  ruins(c, w * q, h * q, t * 11 + 70, h * q * .84, "#0c1232", 0, 23)
  c.restore()
  ridge(c, w, h, .83, .03, 5, 2, "#070a20")
  glow(c, f + m * .12, h * .68, m * .6, "#ffb52e", .75)
  hero(c, f, h * .835, m / 78, 1, 0, 0, t)
  for (let i = 0; i < 7; i++) {
    const a = t * .5 + i * 1.7, x = f + Math.cos(a) * m * (.22 + i * .04), y = h * .5 + Math.sin(a * 1.4) * m * .2
    glow(c, x, y, m * .045, "#8fd0ff", .9)
    disc(c, x, y, m * .007, "#fff")
  }
}
ART.beam = (c, w, h, t) => {
  const wide = w > h * 1.2, m = Math.min(w, h), x = wide ? w * side(.32) : w / 2, y = h * .53, d = m * .31
  sky(c, w, h, "#05071c", "#131857", "#34145c")
  glow(c, x - d, y - d, m * .7, "#3a50ff", .35)
  glow(c, x + d, y + d, m * .7, "#ff3d9a", .3)
  const A = [x - d * 1.15, y + d], B = [x - d * 1.15, y - d * .75], C = [x + d * 1.05, y - d * .75], D = [x + d * 1.05, y + d]
  rays(c, [[A[0], h + 20, ...B, 1], [...B, ...C, 1], [...C, ...D, 1], [wide ? x - m : -20, y + d, ...D, 2], [...D, x + d * 1.05, h + 20, 3]].map(r => r), t)
  mirror(c, ...B, m * .3, -Math.PI / 4)
  mirror(c, ...C, m * .3, Math.PI / 4)
  crystal(c, ...D, m * .16, "#ffffff", 1, t)
  crystal(c, x, y - d * .75, m * .1, RAY[1], 1, t + 1)
  crystal(c, x - d * .35, y + d, m * .1, RAY[2], 1, t + 2)
}
