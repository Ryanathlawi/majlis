const rnd = n => Math.floor(Math.random() * n)

function slide(line) {
  const v = line.filter(Boolean), out = []
  let gain = 0
  for (let i = 0; i < v.length; i++) {
    if (v[i] === v[i + 1]) {
      out.push(v[i] * 2)
      gain += v[i] * 2
      i++
    } else out.push(v[i])
  }
  while (out.length < line.length) out.push(0)
  return [out, gain]
}

const GAMES = {
  caravan({W, H, beep}) {
    const S = 40, w = W / S, h = H / S, g = {score: 0}, q = []
    let body = [0, 1, 2].map(i => ({x: Math.floor(w / 2) - i, y: Math.floor(h / 2), f: 1})), old = body, d = [1, 0], acc = 0, food
    const place = () => {
      do food = {x: rnd(w), y: rnd(h)}
      while (body.some(p => p.x === food.x && p.y === food.y))
    }
    const rate = () => Math.max(.075, .15 - g.score * .0022)
    place()
    g.dir = (x, y) => {
      const l = q.at(-1) || d
      if (q.length < 3 && x * l[0] + y * l[1] === 0) q.push([x, y])
    }
    g.step = dt => {
      acc += dt
      if (acc < rate()) return
      acc -= rate()
      if (q.length) d = q.shift()
      const n = {x: (body[0].x + d[0] + w) % w, y: (body[0].y + d[1] + h) % h, f: d[0] || body[0].f}
      const eat = n.x === food.x && n.y === food.y, tail = eat ? body : body.slice(0, -1)
      if (tail.some(p => p.x === n.x && p.y === n.y)) {
        g.over = true
        return
      }
      old = body
      body = [n, ...tail]
      if (eat) {
        g.score++
        beep(620 + g.score * 14, .09)
        place()
      }
    }
    g.draw = (c, t) => {
      box(c, 0, 0, W, H, 22, "#f0c080")
      c.save()
      c.clip()
      c.fillStyle = "rgba(176,104,52,.13)"
      for (let y = 0; y < h; y++) for (let x = y % 2; x < w; x += 2) c.fillRect(x * S, y * S, S, S)
      const k = 1 + Math.sin(t * 5) * .08
      c.save()
      c.translate(food.x * S + S / 2, food.y * S + S / 2)
      c.scale(k, k)
      c.rotate(.5)
      c.fillStyle = "#7a2e16"
      c.beginPath()
      c.ellipse(0, 0, 10, 15, 0, 0, TAU)
      c.fill()
      c.fillStyle = "#d98a4e"
      c.beginPath()
      c.ellipse(-3, -4, 2.5, 6, 0, 0, TAU)
      c.fill()
      box(c, -3, -19, 6, 6, 2, "#4c7a3a")
      c.restore()
      const p = Math.min(1, acc / rate())
      for (let i = body.length - 1; i >= 0; i--) {
        const n = body[i], o = old[i] || n, jump = Math.abs(n.x - o.x) > 1 || Math.abs(n.y - o.y) > 1
        const x = jump ? n.x : mix(o.x, n.x, p), y = jump ? n.y : mix(o.y, n.y, p)
        camel(c, x * S + S / 2, y * S + S * .94, 46, n.f, i ? ["#8a3f26", "#a0522d"][i % 2] : "#4a1826", t * 2 + i)
      }
      c.restore()
    }
    return g
  },

  falcon({W, H, beep}) {
    const g = {score: 0}, X = W * .28, TW = 92
    let y = H * .45, v = 0, towers = [], next = 0, flap = 0
    g.act = () => {
      v = -430
      flap = 1
      beep(420, .05)
    }
    g.dir = (x, y) => y < 0 && g.act()
    g.step = dt => {
      const speed = 225 + g.score * 4
      v += 1250 * dt
      y += v * dt
      flap = Math.max(0, flap - dt * 3)
      next -= speed * dt
      if (next <= 0) {
        const gap = Math.max(165, 225 - g.score * 2.5)
        towers.push({x: W + 20, y: 70 + Math.random() * (H - gap - 150), gap})
        next = 330
      }
      for (const a of towers) {
        a.x -= speed * dt
        if (!a.ok && a.x + TW < X) {
          a.ok = 1
          g.score++
          beep(760, .08)
        }
        if (X + 26 > a.x && X - 26 < a.x + TW && (y - 17 < a.y || y + 17 > a.y + a.gap)) g.over = true
      }
      towers = towers.filter(a => a.x > -TW)
      if (y > H - 18 || y < -60) g.over = true
    }
    g.draw = (c, t) => {
      c.save()
      c.beginPath()
      c.roundRect(0, 0, W, H, 22)
      c.clip()
      ART.falcon(c, W, H, t * 2, true)
      for (const a of towers) {
        tower(c, a.x, -10, TW, a.y + 10)
        tower(c, a.x, a.y + a.gap, TW, H - a.y - a.gap)
        c.fillStyle = "#fff3e0"
        c.fillRect(a.x - 6, a.y - 12, TW + 12, 12)
        c.fillRect(a.x - 6, a.y + a.gap, TW + 12, 12)
      }
      falcon(c, X, y, 84, Math.max(-.45, Math.min(.9, v / 900)), flap > 0 ? Math.cos(flap * 9) : .75)
      c.restore()
    }
    return g
  },

  sadu({W, H, beep, keys}) {
    const g = {score: 0}, cols = W > H ? 12 : 8, rows = W > H ? 6 : 8, bw = (W - 40) / cols, bh = 30, C = ["#d8313f", "#fff3e0", "#f08a2e", "#a51f2d"]
    let px = W / 2, lives = 3, level = 0, bricks, x, y, vx, vy, hold
    const serve = () => {
      const a = -Math.PI / 2 + (Math.random() - .5) * .9, s = 400 + level * 50
      hold = .7
      x = px
      y = H - 62
      vx = Math.cos(a) * s
      vy = Math.sin(a) * s
    }
    const weave = () => {
      bricks = []
      for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) bricks.push({x: 20 + i * bw, y: 54 + r * bh, c: C[Math.floor(Math.abs(i - (cols - 1) / 2) + Math.abs(r - (rows - 1) / 2) + level) % 4]})
    }
    weave()
    serve()
    g.move = v => px = v
    g.step = dt => {
      px = Math.max(66, Math.min(W - 66, px + ((keys.ArrowRight || 0) - (keys.ArrowLeft || 0)) * 660 * dt))
      if (hold > 0) {
        hold -= dt
        x = px
        return
      }
      for (let n = 0; n < 3; n++) {
        x += vx * dt / 3
        y += vy * dt / 3
        if (x < 10 && vx < 0 || x > W - 10 && vx > 0) vx = -vx
        if (y < 10 && vy < 0) vy = -vy
        if (vy > 0 && y > H - 50 && y < H - 30 && Math.abs(x - px) < 74) {
          const s = Math.min(760, Math.hypot(vx, vy) * 1.008), a = (x - px) / 74 * 1.05
          vx = Math.sin(a) * s
          vy = -Math.cos(a) * s
          beep(300, .05)
        }
        const k = bricks.findIndex(b => x + 9 > b.x && x - 9 < b.x + bw && y + 9 > b.y && y - 9 < b.y + bh)
        if (k >= 0) {
          const b = bricks[k], ox = Math.min(x + 9 - b.x, b.x + bw - x + 9), oy = Math.min(y + 9 - b.y, b.y + bh - y + 9)
          if (ox < oy) vx = x < b.x + bw / 2 ? -Math.abs(vx) : Math.abs(vx)
          else vy = y < b.y + bh / 2 ? -Math.abs(vy) : Math.abs(vy)
          bricks.splice(k, 1)
          g.score += 10
          beep(500 + g.score % 80 * 4, .05)
        }
        if (!bricks.length) {
          level++
          weave()
          serve()
          beep(900, .25)
          return
        }
        if (y > H + 20) {
          lives--
          beep(150, .25)
          if (lives) serve()
          else g.over = true
          return
        }
      }
    }
    g.draw = c => {
      box(c, 0, 0, W, H, 22, "#1a090d")
      for (const b of bricks) {
        const mx = b.x + bw / 2, my = b.y + bh / 2
        box(c, b.x + 1.5, b.y + 1.5, bw - 3, bh - 3, 4, b.c)
        poly(c, "rgba(26,9,13,.5)", mx, my - 9, mx + 14, my, mx, my + 9, mx - 14, my)
      }
      box(c, px - 66, H - 42, 132, 16, 8, "#fff3e0")
      box(c, px - 22, H - 42, 44, 16, 0, "#d8313f")
      disc(c, x, y, 9, "#ffd27a")
      for (let i = 0; i < lives; i++) disc(c, W - 26 - i * 24, 26, 7, "#ffd27a")
    }
    return g
  },

  double({W, H, beep}) {
    const g = {score: 0}, B = Math.min(W, H) - 20, s = B / 4, ox = (W - B) / 2, oy = (H - B) / 2
    let a = Array(16).fill(0), pop = Array(16).fill(0)
    const add = () => {
      const free = a.flatMap((v, i) => v ? [] : [i]), i = free[rnd(free.length)]
      a[i] = Math.random() < .9 ? 2 : 4
      pop[i] = 1
    }
    const run = (x, y) => {
      const n = [...a]
      let gain = 0
      for (let l = 0; l < 4; l++) {
        const at = [0, 1, 2, 3].map(k => {
          const m = x + y > 0 ? 3 - k : k
          return x ? l * 4 + m : m * 4 + l
        })
        const [out, won] = slide(at.map(i => a[i]))
        gain += won
        at.forEach((i, k) => n[i] = out[k])
      }
      return {n, gain, moved: n.some((v, i) => v !== a[i])}
    }
    add()
    add()
    g.dir = (x, y) => {
      const r = run(x, y)
      if (!r.moved) return
      r.n.forEach((v, i) => {
        if (a[i] && v > a[i]) pop[i] = .5
      })
      a = r.n
      g.score += r.gain
      add()
      beep(r.gain ? 460 + Math.log2(r.gain) * 40 : 300, .06)
      g.over = ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, y]) => run(x, y).moved)
    }
    g.step = dt => pop = pop.map(p => Math.max(0, p - dt * 6))
    g.draw = c => {
      box(c, ox - 10, oy - 10, B + 20, B + 20, 26, "#0a2a23")
      a.forEach((v, i) => {
        const x = ox + i % 4 * s, y = oy + Math.floor(i / 4) * s
        box(c, x + 7, y + 7, s - 14, s - 14, s * .14, "rgba(255,255,255,.07)")
        if (!v) return
        const z = (s - 14) * (1 - pop[i] * .45)
        numTile(c, x + s / 2 - z / 2, y + s / 2 - z / 2, z, v)
      })
    }
    return g
  }
}
