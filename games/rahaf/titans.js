(() => {
  const {part, bone, limb, eye, fang, wire, rope, veins, mix, up, dn, pal, claw, kinds} = STAR.den, {PI, sin, cos, abs, max, min, atan2, hypot} = Math
  const P = {
    dune: {id: "dune", top: "#c98f62", base: "#6a3f3c", low: "#1b0e18", rim: "rgba(255,214,170,.55)"},
    rock: {id: "rock", top: "#8fb0d2", base: "#3c5474", low: "#0d1626", rim: "rgba(170,235,255,.75)"},
    iron: {id: "iron", top: "#fffaf4", base: "#a79cb4", low: "#37304a", rim: "rgba(255,255,255,.7)"},
    hide: {id: "hide", top: "#8a7666", base: "#4a3d38", low: "#15100f", rim: "rgba(255,226,180,.5)"},
    void: {id: "void", top: "#5a6ad8", base: "#1c2460", low: "#070a22", rim: "rgba(160,180,255,.75)"}
  }
  const crystal = (c, x, y, w, h, a, hue, hit) => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    const q = hit ? ["#fff", "#fff", "#fff"] : hue
    poly(c, q[0], -w, 0, -w * .7, -h * .74, 0, -h, 0, 0)
    poly(c, q[1], 0, 0, 0, -h, w * .7, -h * .74, w, 0)
    poly(c, q[2], -w * .7, -h * .74, 0, -h, w * .7, -h * .74, 0, -h * .62)
    wire(c, [[0, -h * .62], [0, -2]], .7, "rgba(255,255,255,.55)")
    c.restore()
  }
  const ICE = ["#bdf2ff", "#3f9fd0", "#f2fdff"]

  STAR.boss.worm.draw = (c, b, k) => {
    const F = k.FLOOR, hit = b.hit > 0, t = k.t
    if (b.st === "hide") {
      for (let i = 3; i >= 0; i--) {
        c.fillStyle = ["#a8805c", "#8a6448", "#6b4a38", "#503628"][i]
        c.beginPath()
        c.ellipse(b.x + sin(t * 13 + i) * 3, F + 3, 70 - i * 13 + sin(t * 9 + i) * 4, 22 - i * 4 + sin(t * 11 + i) * 3, 0, PI, 0)
        c.fill()
      }
      for (let i = 0; i < 9; i++) disc(c, b.x - 50 + i * 12, F - 8 - abs(sin(t * 8 + i * 2)) * 18, 1.5 + i % 3, "#c4a37a")
      return
    }
    const S = b.segs, pts = []
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) pts.push([S[i][0] + (S[i + 1][0] - S[i][0]) * j / 3, S[i][1] - 38 + (S[i + 1][1] - S[i][1]) * j / 3])
    for (let i = pts.length - 1; i >= 1; i--) {
      const [x, y] = pts[i], q = pts[i - 1], a = atan2(q[1] - y, q[0] - x), r = (38 - i * .95) * (1 + sin(t * 5 - i * .6) * .03)
      c.save()
      c.translate(x, y)
      c.rotate(a)
      c.scale(r / 20, r / 20)
      if (Math.cos(a) < 0) c.scale(1, -1)
      part(c, "wormseg", [[-9, -15], [-3, -20], [5, -19], [9, -13], [10, 0], [9, 13], [4, 19], [-4, 20], [-9, 14], [-10, 0]], {pal: P.dune, tex: "grit", n: .5, rw: 1.6}, hit)
      if (!hit) {
        wire(c, [[8, -14], [10.4, 0], [8, 14]], 1.1, "rgba(16,6,14,.55)")
        if (i % 3 === 0) { part(c, "wormspur", [[-3, -18], [-6, -27], [-13, -33, 1], [-2, -27], [4, -18]], {pal: P.dune, top: "#f0d8b0"}); disc(c, 0, -6, 2.4, "rgba(20,6,14,.6)"); disc(c, -.5, -6.6, 1, "#ffb070") }
      }
      c.restore()
    }
    const [x, y] = pts[0], tired = b.st === "tired", a = tired ? -.5 + sin(t * 2) * .1 : b.st === "air" ? atan2(b.vy, b.vx || 1) : -PI / 2, open = tired ? .35 + sin(t * 5) * .1 : 1
    c.save()
    c.translate(x, y)
    c.rotate(a)
    if (cos(a) < 0) c.scale(1, -1)
    part(c, "wormhead", [[-24, -32], [-4, -42], [16, -38], [26, -24], [30, 0], [26, 24], [16, 38], [-4, 42], [-24, 32], [-30, 0]], {pal: P.dune, tex: "grit", n: .5, rw: 2}, hit)
    for (const [q, s] of [[-1, 1], [1, 1], [-.34, .9], [.34, .9]]) {
      c.save()
      c.translate(17, q * 28)
      c.rotate(q * (.16 + open * .7))
      c.scale(s, q < 0 ? s : -s)
      part(c, "wormjaw", [[-6, 12], [-4, -10], [12, -15], [30, -9], [42, 5, 1], [26, 4], [10, 12]], {pal: P.dune, tex: "grit", n: .5, rw: 1.4}, hit)
      if (!hit) for (let i = 0; i < 5; i++) fang(c, 8 + i * 6, 8 - i * 1, 9, 1.9, 3)
      c.restore()
    }
    if (!hit) {
      const g = c.createRadialGradient(22, 0, 2, 22, 0, 30)
      g.addColorStop(0, "#050208")
      g.addColorStop(.55, "#3a0a18")
      g.addColorStop(1, "#8a3040")
      c.fillStyle = g
      c.beginPath()
      c.ellipse(21, 0, 12 + open * 4, 24, 0, 0, PI * 2)
      c.fill()
      for (const [n, r, l] of [[18, 1, 9], [13, .66, 7]]) for (let i = 0; i < n; i++) {
        const q = i / n * PI * 2 + t * (r < 1 ? -.6 : .4), ex = 21 + cos(q) * (12 + open * 4) * r, ey = sin(q) * 24 * r, d = hypot(21 - ex, ey) || 1
        c.save()
        c.translate(ex, ey)
        c.rotate(atan2(-ey, 21 - ex) - PI / 2)
        fang(c, 0, 0, l, 1.7, 0, r < 1 ? "#d8c09a" : "#f6ead0")
        c.restore()
      }
    }
    for (const s of [-1, 1]) { eye(c, k, 2, s * 25, 5, b.rage ? "255,80,60" : "255,176,80", 1, hit); eye(c, k, -10, s * 28, 3, b.rage ? "255,80,60" : "255,176,80", 1, hit) }
    c.restore()
    for (let i = 0; i < 5; i++) if (b.st === "air") disc(c, x + sin(i * 7 + t * 9) * 46, y + 20 + (t * 160 + i * 31) % 90, 1.6 + i % 3, "rgba(196,163,122,.7)")
  }

  STAR.boss.mask.draw = (c, b, k) => {
    const hit = b.hit > 0, t = k.t, j = b.st === "aim" && b.t > .7 ? (Math.random() - .5) * 8 : 0, stuck = b.st === "stuck", hue = b.rage ? ["#ffd2c2", "#d0503f", "#fff1e8"] : ICE, rgb = b.rage ? "255,120,90" : "120,220,255"
    c.save()
    c.translate(b.x + j, b.y - 52)
    k.glow(c, 0, 0, 150, `rgba(${rgb},A)`, .26)
    const ring = front => {
      for (let i = 0; i < 9; i++) {
        const a = t * (b.rage ? 2.2 : 1.1) + i * PI * 2 / 9, z = sin(a)
        if (z > 0 !== front) continue
        const s = .75 + z * .3
        c.save()
        c.translate(cos(a) * 88, z * 20 + sin(t * 2 + i) * 5 + 4)
        c.globalAlpha *= front ? 1 : .6
        crystal(c, 0, 10 * s, 6 * s, 30 * s, sin(t + i) * .3, hue, hit)
        c.restore()
      }
    }
    ring(false)
    for (const [x, y, w, h, a] of [[-30, -40, 10, 40, -.62], [-17, -48, 11, 52, -.28], [0, -50, 12, 64, 0], [17, -48, 11, 50, .28], [31, -40, 10, 38, .62]]) crystal(c, x, y, w, h + sin(t * 2 + x) * 2, a, hue, hit)
    for (const [x, y, h, a] of [[-20, 36, 30, PI + .25], [-7, 44, 40, PI + .08], [8, 44, 36, PI - .1], [21, 36, 28, PI - .28]]) crystal(c, x, y, 8, h, a, hue, hit)
    part(c, "warden", [[-44, -30], [-30, -52], [0, -60], [30, -52], [44, -30], [44, 4], [32, 30], [14, 50], [0, 54], [-14, 50], [-32, 30], [-44, 4]], {pal: P.rock, tex: "crack", k: 26, rw: 2.4, seed: 17}, hit)
    if (!hit) {
      part(c, "brow", [[-40, -16], [-30, -32], [-8, -24], [0, -14], [8, -24], [30, -32], [40, -16], [26, -12], [8, -8], [0, -2], [-8, -8], [-26, -12]], {pal: P.rock, rw: 1.6, tex: "grit", n: .3})
      part(c, "nose", [[-6, -10], [0, -14], [6, -10], [10, 14], [0, 19], [-10, 14]], {pal: P.rock, rw: 1.2})
      for (const s of [-1, 1]) {
        part(c, "cheek" + s, [[s * 12, 12], [s * 32, 2], [s * 37, 14], [s * 24, 30], [s * 14, 26]], {pal: P.rock, tex: "crack", k: 3})
        c.fillStyle = "#04080f"
        c.beginPath()
        c.moveTo(s * 9, -6)
        c.quadraticCurveTo(s * 22, -17, s * 35, -10)
        c.quadraticCurveTo(s * 24, 3, s * 9, -6)
        c.fill()
        if (!stuck) { k.glow(c, s * 21, -7, 26, `rgba(${rgb},A)`, .9); disc(c, s * 21, -7, 4.4, `rgb(${rgb})`); disc(c, s * 21, -7, 2, "#fff") } else wire(c, [[s * 12, -6], [s * 32, -8]], 2, `rgba(${rgb},.6)`)
      }
      c.fillStyle = "#04080f"
      c.beginPath()
      c.ellipse(0, 33, 17, stuck ? 3 : 6 + max(0, sin(t * 3)) * 3, 0, 0, PI * 2)
      c.fill()
      for (let i = -3; i <= 3; i++) { fang(c, i * 4.6, 29, 5, 2, 0, "#a8c4dc"); fang(c, i * 4.6, 38, -5, 2, 0, "#8aa8c4") }
      veins(c, k, [[[-26, -44], [-19, -36], [-22, -28]], [[24, -48], [16, -38], [20, -30]], [[-30, 18], [-24, 24], [-27, 32]], ...b.rage ? [[[0, -58], [4, -44], [-3, -36], [2, -24]], [[30, 10], [22, 20], [26, 30], [16, 42]]] : []], rgb)
    }
    ring(true)
    c.restore()
  }

  STAR.boss.jailer.draw = (c, b, k) => {
    const hit = b.hit > 0, t = k.t, p = P.iron, rush = b.st === "rush", wind = b.st === "wind", rest = b.st === "rest", crouch = b.st === "crouch", air = b.st === "leap", ph = b.x * b.dir * .6 / (rush ? 70 : 34), st = rush ? 70 : 34
    for (const h of b.hooks || []) if (h.life > 0) {
      const x0 = b.x + b.dir * 30, y0 = b.y - 78, n = Math.ceil(hypot(h.x - x0, h.y - y0) / 11)
      for (let i = 0; i < n; i++) { c.save(); c.translate(x0 + (h.x - x0) * i / n, y0 + (h.y - y0) * i / n + sin(i / n * PI) * 6); c.rotate(atan2(h.y - y0, h.x - x0)); c.strokeStyle = i % 2 ? "#e8e2f0" : "#847a98"; c.lineWidth = 2.4; c.beginPath(); c.ellipse(0, 0, 7, i % 2 ? 2 : 4, 0, 0, PI * 2); c.stroke(); c.restore() }
    }
    c.save()
    c.translate(b.x, b.y)
    c.scale(b.dir, 1)
    c.fillStyle = "rgba(0,0,0,.35)"
    c.beginPath()
    c.ellipse(0, 1, 52, 6, 0, 0, PI * 2)
    c.fill()
    const hip = -54 + (crouch ? 16 : rest ? 9 : 0) + (rush ? 4 : 0), leg = (f, far) => {
      const [dx, dy] = air ? [far ? 14 : -16, -8] : STAR.den.gait(ph + f, st, rush ? 20 : 11), fx = dx + (far ? 8 : -8), q = far ? dn(p.base, .5) : p.base
      limb(c, far ? 10 : -10, hip, fx, dy - 8, 27, 27, -1, [11, 8.5, 6], q, hit)
      c.save()
      c.translate(fx, dy)
      part(c, "jboot" + far, [[-11, -18], [5, -20], [9, -10], [20, -5], [21, 0, 1], [-11, 0, 1]], {pal: p, tex: "crack", k: 5, top: far ? p.base : p.top, base: q}, hit)
      c.restore()
    }
    leg(.5, 1)
    c.translate(0, hip)
    c.rotate(wind ? -.2 : rush ? .34 : rest ? .22 : sin(t * 1.6) * .02)
    const lift = wind ? -.7 : rush ? .2 : b.st === "cages" ? -1.3 : 0
    c.save()
    c.translate(24, -60)
    c.rotate(.5 + lift)
    bone(c, 0, 0, 9, 24, 6, 7.5, dn(p.base, .35), hit)
    bone(c, 24, 6, 7, 44, -6, 6, dn(p.base, .35), hit)
    c.translate(44, -6)
    c.rotate(-.35)
    bone(c, -22, 0, 3.4, 62, 0, 3.4, "#8a7a6a", hit)
    c.strokeStyle = hit ? "#fff" : "#f2ecf8"
    c.lineWidth = 6
    c.beginPath()
    c.arc(74, 0, 12, 0, PI * 2)
    c.stroke()
    for (const x of [36, 48]) part(c, "keytooth", [[-4, 2, 1], [-4, 17, 1], [5, 19, 1], [5, 2, 1]].map(q => q), {pal: p}, hit, c.translate(x, 0)), c.translate(-x, 0)
    c.restore()
    part(c, "jbelt", [[-26, -8], [0, -13], [26, -8], [29, 9], [0, 17], [-29, 9]], {pal: p, tex: "crack", k: 6, rw: 1.4}, hit)
    for (let i = 0; i < 7; i++) {
      const x = -22 + i * 7.2, l = 26 + i % 3 * 7, w = sin(t * 2.2 + i) * 3 - (rush ? 16 : 0)
      c.fillStyle = hit ? "#fff" : i % 2 ? "#6a5a80" : "#453a5c"
      c.beginPath()
      c.moveTo(x - 4, 4)
      c.quadraticCurveTo(x - 5 + w * .4, l * .6, x - 3 + w, l + 4)
      c.lineTo(x + 1 + w, l - 4)
      c.lineTo(x + 5 + w, l + 2)
      c.quadraticCurveTo(x + 5 + w * .4, l * .5, x + 4, 4)
      c.fill()
    }
    part(c, "jback", [[-34, -18], [-42, -50], [-30, -72], [0, -80], [30, -72], [42, -50], [32, -18], [0, -8]], {pal: p, tex: "crack", k: 22, rw: 2.2, seed: 23}, hit)
    if (!hit) {
      const g = c.createRadialGradient(2, -44, 4, 2, -44, 30)
      g.addColorStop(0, "#3a2a44")
      g.addColorStop(1, "#08060e")
      c.fillStyle = g
      c.beginPath()
      c.ellipse(2, -44, 25, 27, 0, 0, PI * 2)
      c.fill()
      const sx = 2 + sin(t * 3) * 5, sy = -44 + cos(t * 2.3) * 7
      k.glow(c, sx, sy, 50, "rgba(255,226,150,A)", .75)
      STAR.spark(c, sx, sy, 10 + sin(t * 6) * 1.5, "#fff6d8")
    }
    for (let i = -3; i <= 3; i++) { c.save(); c.translate(2 + i * 7.4, -44); bone(c, i * 1.2, -27 + abs(i) * 2.4, 2.1, i * 1.2, 27 - abs(i) * 2.4, 2.1, p.top, hit); c.restore() }
    for (const y of [-58, -32]) bone(c, -22, y, 2.6, 26, y, 2.6, p.base, hit)
    c.save()
    c.translate(4, -76)
    c.rotate(rest ? .25 : sin(t * .9) * .04)
    for (const [x, y, l, a] of [[-14, -22, 24, -.6], [-5, -30, 30, -.22], [6, -31, 32, .08], [16, -25, 22, .42]]) crystal(c, x, y, 6, l, a, ["#ffffff", "#a89cb8", "#ffffff"], hit)
    part(c, "jhelm", [[-18, 4], [-21, -14], [-14, -30], [2, -35], [18, -28], [23, -12], [20, 3], [10, 12], [-6, 11]], {pal: p, tex: "crack", k: 9, rw: 1.8}, hit)
    if (!hit) {
      poly(c, "#08050e", -2, -18, 24, -15, 22, -7, 0, -9)
      for (const x of [6, 16]) { k.glow(c, x, -12, 18, `rgba(${b.rage ? "255,80,60" : "255,190,90"},A)`, 1); disc(c, x, -12, 2.4, "#fff2c8") }
      for (let i = 0; i < 5; i++) wire(c, [[3 + i * 4, -3], [3 + i * 3.4, 7]], 1.4, "rgba(10,6,16,.8)")
    }
    c.restore()
    for (const [x, f] of [[30, 1], [-32, ""]]) {
      c.save()
      c.translate(x, -66)
      part(c, "jpauld" + f, [[-15, 12], [-19, -4], [-8, -17], [8, -17], [18, -4], [14, 12], [0, 8]], {pal: p, tex: "crack", k: 5, rw: 1.8}, hit)
      for (const [dx, a, l] of [[-8, -.5, 18], [2, 0, 25], [10, .5, 17]]) crystal(c, dx, -11, 4.4, l, a + (f ? .15 : -.15), ["#ffffff", "#a89cb8", "#ffffff"], hit)
      c.restore()
    }
    bone(c, -32, -58, 9, -36, -32 + sin(t * 2) * 2, 8, p.base, hit)
    bone(c, -36, -32 + sin(t * 2) * 2, 7.6, -18, -14, 6, p.base, hit)
    part(c, "jfist", [[-28, -14], [-20, -23], [-9, -20], [-7, -9], [-16, -3], [-26, -5]], {pal: p}, hit)
    c.restore()
    c.save()
    c.translate(b.x, b.y)
    c.scale(b.dir, 1)
    leg(0, "")
    c.restore()
  }

  STAR.boss.mirage.draw = (c, b, k) => {
    const a = b.st === "fade" ? 0 : min(1, b.t * 4), J = {...kinds.deepjelly, hi: "236,255,252", core: "150,255,236"}, G = {...J, rgb: "90,190,190", core: "90,170,180", hi: "200,236,236"}
    b.spots.forEach((s, i) => {
      if (!a || !s.up) return
      const real = i === b.real, hit = real && b.hit > 0
      c.save()
      c.globalAlpha *= a * (real ? 1 : .7)
      c.translate(s.x, b.y - 18)
      c.save()
      c.scale(2.35, 2.35)
      J.f(c, {flash: hit ? 1 : 0, t: k.t + i, cd: b.st === "ring" ? .2 : 2, vx: 0}, k, real ? J : G)
      c.restore()
      if (!hit) {
        c.translate(0, -56 + sin(k.t * 2 + i) * 2)
        part(c, "mirface", [[-17, -12], [-11, -25], [0, -29], [11, -25], [17, -12], [13, 6], [5, 18], [0, 20], [-5, 18], [-13, 6]], {pal: {top: "#ffffff", base: "#c4ece6", low: "#3f8a88", rim: "rgba(255,255,255,.8)"}, tex: "crack", k: 5, rw: 1.4})
        for (const q of [-1, 1]) {
          c.fillStyle = "#062a2c"
          c.beginPath()
          c.moveTo(q * 2.4, -7)
          c.quadraticCurveTo(q * 8, -15, q * 14, -9)
          c.quadraticCurveTo(q * 8, -2, q * 2.4, -7)
          c.fill()
          if (real) { k.glow(c, q * 8, -8, 12, "rgba(255,205,110,A)", .9); disc(c, q * 8, -8, 2.2, "#ffe9a8") }
          wire(c, [[q * 8, -1], [q * 7.4, 6], [q * 8.4, 12]], .9, "rgba(40,130,130,.7)")
        }
        c.fillStyle = "#0b3a3a"
        c.beginPath()
        c.ellipse(0, 10, 3.6, real ? 5 + sin(k.t * 5) : 1.4, 0, 0, PI * 2)
        c.fill()
      }
      c.restore()
      if (real) {
        c.save()
        c.globalAlpha *= a * .5
        c.strokeStyle = "#bff5ec"
        c.lineWidth = 2
        for (let j = 0; j < 2; j++) { c.beginPath(); c.ellipse(s.x, k.FLOOR + 3, 24 + (k.t * 30 + j * 24) % 48, 5, 0, 0, PI * 2); c.stroke() }
        c.restore()
      }
    })
  }

  STAR.boss.storm.draw = (c, b, k) => {
    const F = k.FLOOR, x = b.x, y = b.y - 40, t = k.t, hit = b.hit > 0, down = b.st === "down" ? max(.15, 1 - b.t * 3) : min(1, .15 + b.t * 3 + (b.st === "spin" ? 0 : 1))
    const funnel = front => {
      c.lineCap = "butt"
      if (!front) {
        const g = c.createLinearGradient(x - 170, 0, x + 170, 0)
        g.addColorStop(.1, "rgba(120,98,76,0)")
        g.addColorStop(.4, `rgba(138,114,88,${.42 * down})`)
        g.addColorStop(.62, `rgba(96,78,62,${.5 * down})`)
        g.addColorStop(.9, "rgba(120,98,76,0)")
        c.fillStyle = g
        c.beginPath()
        for (let i = 0; i <= 40; i++) { const s = i <= 20 ? 1 : -1, u = i <= 20 ? i / 20 : (40 - i) / 20; c.lineTo(x + sin(t * 4 + u * 7) * 18 * u + s * (20 + u * u * 150) * (.45 + down * .55), F - u * 290) }
        c.fill()
      }
      for (let i = 0; i < 72; i++) {
        const u = i / 71, w = (20 + u * u * 150) * (.45 + down * .55), yy = F - u * 290, o = sin(t * 4 + u * 7) * 18 * u, a0 = t * (10 - u * 4) + i * 1.9
        for (let j = 0; j < 3; j++) {
          const a = a0 + j * 2.1, s = sin(a + .9)
          if (s > 0 !== front) continue
          c.strokeStyle = `rgba(${212 - i + j * 14},${186 - i + j * 12},${150 - i + j * 8},${(.12 + i * 7 % 5 * .045) * down})`
          c.lineWidth = .8 + u * 2.6 + i * 3 % 4 * .5
          c.beginPath()
          c.ellipse(x + o, yy, w, 7 + u * 15, .05, a, a + 1.7)
          c.stroke()
        }
      }
      for (let i = 0; i < 16; i++) {
        const u = (i * .618 + t * .2) % 1, a = t * (7 - u * 3) + i * 2.4
        if (sin(a) > 0 !== front) continue
        const w = (30 + u * u * 160) * (.45 + down * .55), s = 3 + i % 4 * 2
        c.save()
        c.globalAlpha *= down
        c.translate(x + cos(a) * w + sin(t * 4 + u * 7) * 18 * u, F - u * 280 + sin(a) * (8 + u * 14))
        c.rotate(t * 6 + i)
        part(c, "rubble" + i % 3, [[[-5, -3], [0, -6], [5, -2], [4, 4], [-3, 5]], [[-7, -1], [2, -4], [7, 0], [3, 3]], [[-4, -4], [4, -5], [6, 3], [-2, 6]]][i % 3], {pal: P.hide}, 0, c.scale(s / 5, s / 5))
        c.restore()
      }
    }
    funnel(false)
    k.glow(c, x, y, 120, b.rage ? "rgba(255,100,70,A)" : "rgba(255,205,120,A)", .42)
    c.save()
    c.translate(x, y)
    for (let i = 0; i < 9; i++) {
      const q = i / 9 * PI * 2 + sin(t + i) * .1, l = 62 + sin(t * 3 + i * 2) * 8
      rope(c, [[cos(q) * 34, sin(q) * 22], [cos(q + .2) * 48, sin(q + .2) * 34], [cos(q + .5 + sin(t * 2 + i) * .2) * l, sin(q + .5 + sin(t * 2 + i) * .2) * l * .74]], 7, 1, P.hide.base, hit)
    }
    part(c, "stormlid", [[-56, 0, 1], [-38, -27], [0, -38], [38, -27], [56, 0, 1], [38, 27], [0, 38], [-38, 27]], {pal: P.hide, tex: "grit", n: .6, rw: 2.2}, hit)
    const lid = b.st === "down" ? .28 : sin(t * .9) > .985 ? .1 : 1
    c.save()
    c.beginPath()
    c.moveTo(-44, 0)
    c.quadraticCurveTo(0, -48 * lid, 44, 0)
    c.quadraticCurveTo(0, 48 * lid, -44, 0)
    c.clip()
    if (hit) { c.fillStyle = "#fff"; c.fillRect(-60, -60, 120, 120) } else {
      const g = c.createRadialGradient(-6, -8, 4, 0, 0, 48)
      g.addColorStop(0, "#fffdf2")
      g.addColorStop(.6, "#ecd9b8")
      g.addColorStop(1, "#8a4a38")
      c.fillStyle = g
      c.fillRect(-60, -50, 120, 100)
      for (let i = 0; i < 14; i++) { const q = i / 14 * PI * 2; wire(c, [[cos(q) * 46, sin(q) * 26], [cos(q + .1) * 34, sin(q + .08) * 18], [cos(q - .05) * 24, sin(q) * 14]], .9, "rgba(170,40,30,.6)") }
      const a = atan2(k.p.y - 40 - y, k.p.x - x), ex = cos(a) * 14, ey = sin(a) * 6, rgb = b.rage ? ["#ffb08a", "#c0301c", "#4a0c0a"] : ["#ffe9a0", "#c8861e", "#4a260a"], q = c.createRadialGradient(ex, ey, 4, ex, ey, 18)
      q.addColorStop(0, rgb[2])
      q.addColorStop(.55, rgb[0])
      q.addColorStop(.9, rgb[1])
      q.addColorStop(1, rgb[2])
      disc(c, ex, ey, 18, q)
      c.strokeStyle = "rgba(60,20,4,.4)"
      c.lineWidth = .8
      for (let i = 0; i < 26; i++) { const z = i / 26 * PI * 2; c.beginPath(); c.moveTo(ex + cos(z) * 8, ey + sin(z) * 8); c.lineTo(ex + cos(z + .06) * 17, ey + sin(z + .06) * 17); c.stroke() }
      c.fillStyle = "#050204"
      c.beginPath()
      c.ellipse(ex, ey, b.rage ? 3 : 6, 12, 0, 0, PI * 2)
      c.fill()
      c.fillStyle = "rgba(255,255,255,.9)"
      c.beginPath()
      c.ellipse(ex - 6, ey - 7, 3.6, 2.4, -.5, 0, PI * 2)
      c.fill()
      c.fillStyle = "rgba(20,6,4,.35)"
      c.fillRect(-60, -50, 120, 34 - 12 * lid)
    }
    c.restore()
    c.restore()
    c.globalAlpha *= .75
    funnel(true)
  }

  STAR.boss.eater.draw = (c, b, k) => {
    const hit = b.hit > 0, t = k.t, land = b.st === "land", swoop = b.st === "swoop", u = min(1, b.t * 1.1 / .95), O = {...kinds.eagle, name: "eat", pal: P.void, k: 2.5, quill: "#0c1140", foot: "#c8963c", belly: "#0a0d2c", head: (c, e, k, o, hit) => {
      c.translate(17, -11)
      for (let i = 0; i < 5; i++) { c.save(); c.translate(-3 - i * 1.4, -4 + i * .6); c.rotate(-2.3 - i * .16 + sin(t * 3 + i) * .05); part(c, "crest", [[0, -1.6], [10, -2], [21, 0, 1], [10, 1.8], [0, 1.6]], {pal: P.void, rw: .8}, hit); if (!hit) disc(c, 18, 0, 1, "#ffe7b0"); c.restore() }
      part(c, "eatbeaklow", [[4, 1], [11, 2], [15, 4.4], [9, 5.4], [3, 4.4]], {pal: P.void, top: "#d89a2c", base: "#8a5a1c"}, hit, c.save() || c.rotate(b.st === "beam" || b.st === "orbs" || swoop ? .4 : .05))
      c.restore()
      part(c, "eathead", [[-10, 5], [-8, -4], [0, -8], [7, -5], [9, 0], [5, 5], [-3, 8]], {pal: P.void, tex: "plume", size: 2.2, rw: .8}, hit)
      part(c, "eatbeak", [[6, -4], [13, -3.6], [18, 1], [16.6, 7, 1], [12.4, 2.8], [6, 2.4]], {pal: P.void, top: "#ffe9a0", base: "#d89a2c", low: "#4a2410", rw: .8}, hit)
      eye(c, k, 3.2, -1.2, 2, b.rage ? "255,80,60" : "255,215,120", 1, hit)
      if (!hit) wire(c, [[-2, -4.6], [6, -2.8]], 1.4, "#060820")
    }}
    k.glow(c, b.x, b.y - 44, 200, "rgba(90,110,230,A)", .26)
    c.save()
    c.translate(b.x, b.y - (land ? 14 : 8))
    const e = {k: "v", q: swoop ? 1 : 0, t, flash: hit ? 1 : 0, face: b.dir, vx: 500, vy: cos(u * PI) * 420, flap: land ? -.2 + sin(t * 3) * .06 : sin(t * (b.st === "glide" ? 4.4 : 6))}
    O.f(c, e, k, O)
    c.restore()
    if (!hit) for (let i = 0; i < 22; i++) {
      const q = i * 2.4, r = 14 + i * 4.4
      disc(c, b.x + cos(q + t * .2) * r * 1.15, b.y - 50 + sin(q + t * .2) * r * .62, 1.1 + i % 3 * .6, `rgba(232,238,255,${.35 + .6 * max(0, sin(t * 3 + i * 1.7))})`)
    }
    k.glow(c, b.x, b.y - 42, 34, "rgba(255,220,130,A)", .3 + b.hp / b.max * .35)
  }
})()
