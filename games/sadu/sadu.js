GAMES.sadu = ({W, H, beep, keys}) => {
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
}
