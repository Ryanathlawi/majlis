GAMES.falcon = ({W, H, beep}) => {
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
    skyline(c, W, H, t * 2)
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
}
