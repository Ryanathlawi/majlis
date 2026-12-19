GAMES.caravan = ({W, H, beep}) => {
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
}
