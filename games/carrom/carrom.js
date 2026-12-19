const DISC = 14, STRIKER = 19, HOLE = 25, HALF = 250
const HOLES = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [x * (HALF - 16), y * (HALF - 16)])
const LINE = 182, REACH = 138
function rack() {
  const list = [{x: 0, y: 0, k: 2}]
  for (let i = 0; i < 6; i++) list.push({x: Math.cos(i * Math.PI / 3) * DISC * 2.04, y: Math.sin(i * Math.PI / 3) * DISC * 2.04, k: i % 2})
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, r = DISC * (i % 2 ? 3.54 : 4.08)
    list.push({x: Math.cos(a) * r, y: Math.sin(a) * r, k: i % 2 ? i % 4 === 1 ? 0 : 1 : i % 4 ? 1 : 0})
  }
  return list.map(d => ({...d, vx: 0, vy: 0, r: DISC}))
}
function carromStep(list, dt, hit) {
  let live = false
  for (const d of list) {
    const v = Math.hypot(d.vx, d.vy)
    if (!v) continue
    const n = Math.max(0, v - 330 * dt)
    d.vx *= n / v
    d.vy *= n / v
    if (n) live = true
    d.x += d.vx * dt
    d.y += d.vy * dt
    const e = HALF - d.r
    if (Math.abs(d.x) > e && d.x * d.vx > 0) {
      d.vx *= -.78
      hit?.(v * .5, d)
    }
    if (Math.abs(d.y) > e && d.y * d.vy > 0) {
      d.vy *= -.78
      hit?.(v * .5, d)
    }
    d.x = clamp(d.x, -e, e)
    d.y = clamp(d.y, -e, e)
  }
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j], x = b.x - a.x, y = b.y - a.y, m = a.r + b.r
    if (Math.abs(x) > m || Math.abs(y) > m) continue
    const q = Math.hypot(x, y) || .01
    if (q >= m) continue
    const u = x / q, v = y / q, A = a.r === STRIKER ? 1.7 : 1, B = b.r === STRIKER ? 1.7 : 1, push = (m - q) / (A + B), s = (a.vx - b.vx) * u + (a.vy - b.vy) * v
    a.x -= u * push * B
    a.y -= v * push * B
    b.x += u * push * A
    b.y += v * push * A
    if (s <= 0) continue
    const p = 1.9 * s / (A + B)
    a.vx -= p * B * u
    a.vy -= p * B * v
    b.vx += p * A * u
    b.vy += p * A * v
    hit?.(s, a)
  }
  const down = []
  for (let i = list.length - 1; i >= 0; i--) if (HOLES.some(([x, y]) => Math.hypot(list[i].x - x, list[i].y - y) < HOLE - 4)) down.push(...list.splice(i, 1))
  return {live, down}
}
const free = (list, x, y, r) => list.every(d => Math.hypot(d.x - x, d.y - y) > d.r + r)
function carromShot(list, who, level, owed, rnd = Math.random) {
  const base = who ? -LINE : LINE, mine = list.filter(d => d.k === who || d.k === 2 && list.filter(q => q.k === who).length < 9), shots = []
  for (const d of mine) for (const [hx, hy] of HOLES) {
    const a = Math.atan2(hy - d.y, hx - d.x), gx = d.x - Math.cos(a) * (DISC + STRIKER), gy = d.y - Math.sin(a) * (DISC + STRIKER)
    for (let i = -4; i <= 4; i++) {
      const x = i * REACH / 4, b = Math.atan2(gy - base, gx - x)
      if (Math.abs(angle(a - b)) > 1.2 || !free(list, x, base, STRIKER)) continue
      for (const v of [560, 820]) shots.push({x, a: b, v, n: Math.abs(angle(a - b))})
    }
  }
  shots.sort((a, b) => a.n - b.n)
  for (let i = 0; i < 6; i++) shots.splice(i * 3, 0, {x: 0, a: (who ? 1 : -1) * Math.PI / 2 + (rnd() - .5) * 1.6, v: 900})
  let best = null, top = -1e9
  for (const s of shots.slice(0, [10, 26, 70][level])) {
    const sim = list.map(d => ({...d})), st = {x: s.x, y: base, vx: Math.cos(s.a) * s.v, vy: Math.sin(s.a) * s.v, r: STRIKER, k: 3}
    if (!free(sim, s.x, base, STRIKER)) continue
    sim.push(st)
    let score = 0
    for (let i = 0; i < 700; i++) {
      const r = carromStep(sim, 1 / 120)
      for (const d of r.down) score += d.k === 3 ? -26 : d.k === who ? owed ? 16 : 10 : d.k === 2 ? 14 : -11
      if (!r.live) break
    }
    if (score > top) [top, best] = [score, s]
  }
  const slip = [.05, .02, .006][level]
  return {...best, a: best.a + (rnd() - .5) * 2 * slip}
}

GAMES.carrom = ({view, ctl, beep, award, opt, L, chime, save, load}) => {
  const g = {score: ""}, solo = opt.n === 1, names = solo ? [L("أنت", "You"), L("الكمبيوتر", "Computer")] : [L("الأبيض", "White"), L("الأسود", "Black")], fx = sparks()
  let list = rack(), turn = 0, st, phase = "place", aim = 0, power = 0, gauge = 0, held = 1, lag = 0, think = 0, plan = null, shot = [], owed = -1, queen = -1, note_ = "", noteAt = 0, now = 0, pull = null, S, X, Y, done = 0, quiet = 0
  const left = k => list.filter(d => d.k === k).length
  const tell = t => {
    note_ = t
    noteAt = now
  }
  const serve = () => {
    st = {x: 0, y: turn ? -LINE : LINE, vx: 0, vy: 0, r: STRIKER, k: 3}
    for (let i = 0; i < 40 && !free(list, st.x, st.y, STRIKER); i++) st.x = (i % 2 ? 1 : -1) * i * REACH / 40
    aim = turn ? Math.PI / 2 : -Math.PI / 2
    phase = "place"
    pull = null
    think = .9
    plan = null
    held = 1
  }
  const back = d => {
    let x = 0, y = 0
    for (let i = 0; i < 200 && !free(list, x, y, DISC); i++) {
      x = Math.cos(i * 2.4) * Math.sqrt(i) * 9
      y = Math.sin(i * 2.4) * Math.sqrt(i) * 9
    }
    list.push({...d, x, y, vx: 0, vy: 0, r: DISC})
  }
  const shoot = v => {
    st.vx = Math.cos(aim) * v
    st.vy = Math.sin(aim) * v
    list.push(st)
    phase = "roll"
    shot = []
    quiet = 0
    beep(240, .09)
  }
  const settle = () => {
    list = list.filter(d => d.k !== 3)
    const foul = shot.some(d => d.k === 3), own = shot.filter(d => d.k === turn), red = shot.find(d => d.k === 2), other = 1 - turn
    let again = own.length > 0 && !foul
    if (foul) {
      own.forEach(back)
      const spare = 9 - left(turn)
      if (!own.length && spare > 0) back({k: turn})
      if (red) back(red)
      if (owed === turn) {
        back({k: 2})
        owed = -1
      }
      tell(L("المضرب طاح، رجعت لك حبة", "Striker down, one piece comes back"))
    } else if (red) {
      if (own.length) {
        queen = turn
        tell(L("الملكة لك", "The queen is yours"))
        chime()
        if (!turn) award(1)
      } else {
        owed = turn
        again = true
        tell(L("غطّ الملكة بحبة من حباتك", "Cover the queen with one of your own"))
      }
    } else if (owed === turn) {
      if (own.length) {
        queen = turn
        tell(L("الملكة لك", "The queen is yours"))
        chime()
        if (!turn) award(1)
      } else {
        back({k: 2})
        tell(L("رجعت الملكة للنص", "The queen goes back"))
      }
      owed = -1
    }
    if (!turn && !foul && own.length >= 2) award(2)
    for (const k of [0, 1]) if (!left(k) && !done) {
      if (queen < 0 && owed < 0) {
        back({k: 2})
        back({k})
        tell(L("لازم الملكة قبل آخر حبة", "The queen must go before your last piece"))
      } else win(k)
    }
    if (done) return
    if (!again) turn = other
    serve()
  }
  const win = k => {
    done = .001
    phase = "end"
    tell(L(`فاز ${names[k]}`, `${names[k]} wins`))
    chime()
    const human = !solo || !k
    if (human) award(0)
    if (solo && !k && opt.level === 2) award(3)
    g.result = {title: solo ? k ? L("فاز الكمبيوتر", "The computer wins") : L("كفو عليك", "Well played") : L(`فاز ${names[k]}`, `${names[k]} wins`), text: L(`الحبات الباقية للخاسر ${left(1 - k)}`, `${left(1 - k)} pieces left on the board`), win: human, next: solo && !k && opt.level < 2 ? {n: 1, level: opt.level + 1} : null}
  }
  const bot = () => solo && turn
  const ready = () => !bot() && ["place", "aim", "power"].includes(phase)
  g.act = () => {}
  g.drag = (type, x, y) => {
    if (!ready()) return
    const a = (x - X) / S, b = (y - Y) / S
    if (type === "pointerdown") {
      if (Math.hypot(a - st.x, b - st.y) < 46) pull = [a, b, "shot"]
      else if (Math.abs(b - st.y) < 44) pull = [a, b, "slide"]
      else pull = [a, b, "shot"]
    }
    if (!pull) return
    if (pull[2] === "slide") {
      const n = clamp(a, -REACH, REACH)
      if (free(list, n, st.y, STRIKER)) st.x = n
    } else {
      const u = a - pull[0], v = b - pull[1], q = Math.hypot(u, v)
      if (q > 8) {
        aim = Math.atan2(-v, -u)
        power = clamp((q - 8) / 130, 0, 1)
        phase = "aim"
      } else power = 0
    }
    if (type === "pointerup") {
      const go = pull[2] === "shot" && power > .06
      pull = null
      if (go) shoot(260 + power * 900)
      power = 0
    }
  }
  g.step = dt => {
    now += dt
    fx.step(dt)
    if (done) {
      done += dt
      if (done > 2) g.over = true
      return
    }
    if (phase === "roll") {
      lag += dt
      while (lag > 1 / 240) {
        lag -= 1 / 240
        const r = carromStep(list, 1 / 240, v => v > 50 && beep(260 + Math.min(500, v * .6), .02))
        for (const d of r.down) {
          shot.push(d)
          fx.add(d.x, d.y, 16, ["#f3e4c3", "#2a2022", "#d5392c", "#2c6e73"][d.k], 130, .5)
          beep(d.k === 3 ? 150 : 820, .16)
        }
        quiet = r.live ? 0 : quiet + 1 / 240
        if (quiet > .25) {
          settle()
          return
        }
      }
      return
    }
    if (bot()) {
      think -= dt
      if (think > .45) return
      plan ||= carromShot(list, 1, opt.level, owed === 1)
      st.x += (plan.x - st.x) * Math.min(1, dt * 9)
      aim += angle(plan.a - aim) * Math.min(1, dt * 9)
      if (think > -.5) return
      st.x = plan.x
      aim = plan.a
      return shoot(plan.v)
    }
    if (pull) return
    const o = ctl(opt.n === 1 ? 0 : turn, opt.n), press = o.a && !held
    held = o.a
    if (phase === "place") {
      const n = clamp(st.x + o.x * 170 * dt, -REACH, REACH)
      if (free(list, n, st.y, STRIKER)) st.x = n
      else if (o.x) for (let k = n; Math.abs(k) <= REACH; k += Math.sign(o.x) * 4) if (free(list, k, st.y, STRIKER)) {
        st.x = k
        break
      }
      if (press) phase = "aim"
    } else if (phase === "aim") {
      aim += o.x * dt * 1.1 * (turn ? -1 : 1)
      power = 0
      if (press) {
        phase = "power"
        gauge = 0
      }
    } else {
      gauge += dt * 1.1
      power = 1 - Math.abs(gauge % 2 - 1)
      if (press) {
        shoot(260 + power * 900)
        power = 0
      }
    }
  }
  const board = document.createElement("canvas")
  const bake = () => {
    const c = board.getContext("2d"), r = seeded(4)
    board.width = board.height = 1200
    c.scale(2, 2)
    c.translate(300, 300)
    box(c, -296, -296, 592, 592, 26, "#4a2320")
    box(c, -286, -286, 572, 572, 20, "#6d342b")
    box(c, -HALF - 6, -HALF - 6, HALF * 2 + 12, HALF * 2 + 12, 10, "#32171a")
    c.save()
    c.beginPath()
    c.rect(-HALF, -HALF, HALF * 2, HALF * 2)
    c.clip()
    c.fillStyle = "#e3b878"
    c.fillRect(-HALF, -HALF, HALF * 2, HALF * 2)
    c.lineCap = "round"
    for (let i = 0; i < 900; i++) {
      const y = -HALF + r() * HALF * 2, x = -HALF + r() * HALF * 2, w = 20 + r() * 70
      limb(c, `rgba(176,112,52,${.1 + r() * .25})`, .6 + r() * 1.3, x, y, x + w / 2, y + r() * 4 - 2, x + w, y)
    }
    c.restore()
    for (const [x, y] of HOLES) {
      disc(c, x, y, HOLE + 3, "#b98444")
      disc(c, x, y, HOLE, "#1d1215")
    }
    const red = "#93302a", ring = (x, y, q, w) => {
      c.strokeStyle = red
      c.lineWidth = w
      c.beginPath()
      c.arc(x, y, q, 0, TAU)
      c.stroke()
    }
    ring(0, 0, 70, 3)
    ring(0, 0, 60, 1.6)
    for (let i = 0; i < 8; i++) {
      c.save()
      c.rotate(i * Math.PI / 4)
      oval(c, 35, 0, 21, 6, i % 2 ? "#93302a" : "#c5642f")
      c.restore()
    }
    for (let i = 0; i < 4; i++) {
      c.save()
      c.rotate(i * Math.PI / 2)
      c.fillStyle = red
      c.fillRect(-REACH, LINE - STRIKER, REACH * 2, 1.6)
      c.fillRect(-REACH, LINE + STRIKER, REACH * 2, 1.6)
      for (const x of [-REACH, REACH]) {
        ring(x, LINE, STRIKER, 1.6)
        disc(c, x, LINE, 11, red)
      }
      limb(c, red, 1.6, 120, 120, 196, 196)
      ring(112, 112, 14, 1.4)
      c.restore()
    }
  }
  bake()
  const coin = (c, d) => {
    const [a, b] = [["#f3e4c3", "#b9a273"], ["#2b2023", "#75595a"], ["#d5392c", "#f3b9a0"], ["#2c6e73", "#bfe0d6"]][d.k]
    disc(c, d.x + 2, d.y + 3, d.r, "rgba(40,16,10,.4)")
    disc(c, d.x, d.y, d.r, a)
    c.strokeStyle = b
    c.lineWidth = 1.3
    for (const k of d.k === 3 ? [.78] : [.74, .42]) {
      c.beginPath()
      c.arc(d.x, d.y, d.r * k, 0, TAU)
      c.stroke()
    }
    if (d.k === 3) for (let i = 0; i < 4; i++) oval(c, d.x, d.y, d.r * .6, 2.4, b, i * Math.PI / 4)
  }
  g.draw = c => {
    const {W, H} = view, tall = H > W
    S = Math.min(W - 16, H - (tall ? 210 : 34)) / 592
    X = W / 2
    Y = H / 2 + (tall ? 0 : 8)
    c.fillStyle = "#1f4a4e"
    c.fillRect(0, 0, W, H)
    c.fillStyle = "#1a4145"
    for (let i = -H; i < W; i += 46) poly(c, "#1a4145", i, 0, i + 16, 0, i + 16 + H, H, i + H, H)
    c.save()
    c.translate(X, Y)
    c.scale(S, S)
    box(c, -290, -284, 592, 592, 26, "rgba(0,0,0,.3)")
    c.drawImage(board, -300, -300, 600, 600)
    if (ready()) {
      const p = [...list]
      let x = st.x, y = st.y, d = 0
      while (d++ < 130 && Math.abs(x) < HALF - 10 && Math.abs(y) < HALF - 10 && free(p, x, y, STRIKER)) {
        x += Math.cos(aim) * 4
        y += Math.sin(aim) * 4
        if (d % 4 === 0 && d > 5 && phase !== "place") disc(c, x, y, 2.4, "#5c2320")
      }
      if (phase !== "place") {
        c.strokeStyle = "#5c2320"
        c.lineWidth = 2
        c.beginPath()
        c.arc(x, y, STRIKER, 0, TAU)
        c.stroke()
      } else {
        const k = 30 + Math.sin(now * 5) * 3
        for (const s of [-1, 1]) poly(c, "#5c2320", st.x + s * k, st.y - 8, st.x + s * (k + 11), st.y, st.x + s * k, st.y + 8)
      }
    }
    list.forEach(d => coin(c, d))
    if (phase !== "roll" && phase !== "end") coin(c, st)
    fx.draw(c)
    if (power > .02) {
      const a = turn && !bot() ? -1 : 1
      box(c, -120, a * 262 - 8, 240, 16, 8, "#1d1215")
      box(c, -117, a * 262 - 5, 234 * power, 10, 5, power > .75 ? "#d5392c" : power > .4 ? "#e9a62f" : "#f3e4c3")
    }
    c.restore()
    for (const k of [0, 1]) {
      const n = 9 - left(k), on = k === turn && phase !== "end", w = tall ? Math.min(220, W / 2 - 20) : Math.min(190, X - 296 * S - 24)
      if (w < 70) continue
      const x = tall ? k ? W - w - 12 : 12 : L(k ? 12 : W - w - 12, k ? W - w - 12 : 12), y = tall ? H - 92 : H / 2 - 60
      box(c, x, y, w, tall ? 76 : 120, 14, on ? "#f3e4c3" : "rgba(10,30,32,.6)")
      const ink = on ? "#32171a" : "#f3e4c3"
      words(c, names[k], x + w / 2, y + 24, 18, ink, 700)
      for (let i = 0; i < 9; i++) {
        const q = tall ? 8 : 9, per = tall ? 9 : 5, a = x + w / 2 + (i % per - (Math.min(per, 9 - Math.floor(i / per) * per) - 1) / 2) * (q * 2 + 3), b = y + (tall ? 54 : 58 + Math.floor(i / per) * 24)
        disc(c, a, b, q, i < n ? k ? "#2b2023" : "#fff9ea" : on ? "rgba(50,23,26,.16)" : "rgba(243,228,195,.16)")
        if (i < n) {
          c.strokeStyle = k ? "#b99a8a" : "#b9a273"
          c.lineWidth = 1.2
          c.stroke()
        }
      }
      if (queen === k || owed === k) disc(c, x + w - 16, y + 20, 9, owed === k ? "rgba(213,57,44,.45)" : "#d5392c")
    }
    const tip = now - noteAt < 2.6 && note_ ? note_ : ready() && now < 24 ? phase === "place" ? L("حرّك المضرب، أو اسحبه لورا وافلت", "Move the striker, or pull it back and let go") : phase === "aim" && !pull ? L("صوّب يمين ويسار ثم اضغط", "Aim left and right, then press") : "" : ""
    if (tip) {
      const y = tall ? 92 : 30
      c.font = "700 19px Plex,sans-serif"
      const w = c.measureText(tip).width + 44
      box(c, W / 2 - w / 2, y - 20, w, 40, 20, "#32171a")
      words(c, tip, W / 2, y + 1, 19, "#f3e4c3", 700)
    }
  }
  serve()
  g.peek = () => ({list, st, turn, phase, left, opt, shoot: (x, a, v) => { st.x = x; aim = a; shoot(v) }, clear: k => { list = list.filter(d => d.k !== k); queen = k }, ready})
  return g
}
MENU.carrom = ([n]) => n ? {text: ["اختر الصعوبة", "Pick a difficulty"], picks: [["هادي", "Easy"], ["متمكن", "Skilled"], ["محترف", "Master"]].map((label, level) => ({label, opt: {n: 1, level}}))} : {text: ["اضرب حباتك في الزوايا قبل خصمك، ولا تنسى الملكة الحمرا", "Flick your pieces into the corners first, and mind the red queen"], picks: [{label: ["لاعب واحد", "1 player"], sub: ["ضد الكمبيوتر", "Against the computer"], go: [1]}, {label: ["لاعبين", "2 players"], sub: ["الأبيض بالأسهم، والأسود WASD", "White uses arrows, black uses WASD"], opt: {n: 2}}]}
