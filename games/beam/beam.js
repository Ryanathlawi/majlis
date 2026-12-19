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

MENU.beam = (_, {load}) => {
  const all = load("stars") || {}, n = Object.keys(all).length
  return {text: ["وصّل الضوء لكل البلورات", "Bring the light to every crystal"], grid: 1, now: Math.min(n, LEVELS.length - 1), picks: LEVELS.map((_, i) => ({label: String(i + 1), off: i > n + 1, opt: {n: i}, stars: all[i] || 0}))}
}
