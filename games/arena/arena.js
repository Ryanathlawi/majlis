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

MENU.arena = ([n], {pads}) => n ? {text: ["اختر الساحة، وأول واحد يفوز بثلاث جولات ياخذها", "Pick an arena, first to three rounds wins"], picks: [...STAGES.map((s, i) => ({label: s, opt: {n, stage: i}})), {label: ["الكل", "All of them"], sub: ["تتغير كل جولة", "Changes every round"], opt: {n, stage: 3}}]} : {text: ["كم لاعب؟", "How many players?"], picks: players(pads)}
