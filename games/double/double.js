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

GAMES.double = ({W, H, beep}) => {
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
