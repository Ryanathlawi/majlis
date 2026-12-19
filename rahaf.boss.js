STAR.boss = {
  worm: {
    hp: 34, w: 80, h: 80,
    start: b => Object.assign(b, {st: "hide", y: 600, segs: Array.from({length: 9}, () => [b.x, 600])}),
    open: b => b.st === "air" || b.st === "tired",
    touch: b => b.st === "air",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.3 : 1)
      if (b.st === "hide") {
        b.y = F + 46
        b.x += Math.sign(p.x - b.x) * Math.min(Math.abs(p.x - b.x), 240 * sp * dt)
        if ((b.dust = (b.dust || 0) - dt) <= 0) { b.dust = .06; k.fx.add(b.x + (Math.random() - .5) * 50, F, 2, "#a8875c", 100, .5, 3) }
        if (b.t > (b.again ? .7 : 1.9) / sp || b.t > .9 && Math.abs(p.x - b.x) < 20) {
          k.go("air", {vy: -1120, vx: Math.max(-280, Math.min(280, p.x - b.x))})
          k.jolt(.4)
          k.thud(.14)
          k.fx.add(b.x, F, 30, "#c4a37a", 260, .8, 4)
        }
      } else if (b.st === "air") {
        b.vy += k.G * .8 * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        if (b.y >= F && b.vy > 0) {
          b.y = F
          k.jolt(.35)
          k.thud(.12)
          k.fx.add(b.x, F, 24, "#c4a37a", 200, .7, 4)
          k.wave(b.x, -330 * sp, "#c4a37a")
          k.wave(b.x, 330 * sp, "#c4a37a")
          b.n++
          if (b.rage && b.n % 3) { b.again = 1; k.go("sink") } else { b.again = 0; k.go("tired") }
        }
      } else if (b.st === "tired") {
        if (!b.spat && b.t > .5) {
          b.spat = 1
          const n = b.rage ? 5 : 3
          for (let i = 0; i < n; i++) k.shot({x: b.x, y: b.y - 70, vx: (p.x - b.x) / 1.1 + (i - (n - 1) / 2) * 110, vy: -760, col: "#c4a37a"})
          k.tone(240, .4, .05, "triangle", 120)
        }
        if (b.t > 1.7 / sp) { b.spat = 0; k.go("sink") }
      } else if (b.st === "sink") {
        b.y += 220 * dt
        if (b.t > .4) k.go("hide")
      }
      b.segs.unshift([b.x, b.y])
      b.segs.length = 9
      for (let i = 1; i < 9; i++) {
        const [x, y] = b.segs[i - 1], q = b.segs[i], d = Math.hypot(q[0] - x, q[1] - y) || 1
        if (d > 26) { q[0] = x + (q[0] - x) / d * 26; q[1] = y + (q[1] - y) / d * 26 }
      }
    },
    draw(c, b, k) {
      const F = k.FLOOR, f = a => b.hit > 0 ? "#fff" : a
      if (b.st === "hide") {
        c.fillStyle = "#5a4636"
        c.beginPath()
        c.ellipse(b.x, F + 2, 50, 14 + Math.sin(k.t * 9) * 3, 0, Math.PI, 0)
        c.fill()
        return
      }
      for (let i = 8; i >= 0; i--) {
        const [x, y] = b.segs[i], r = 36 - i * 2.6
        disc(c, x, y - 36, r + 3, "#4d3a6a")
        disc(c, x, y - 36, r, f("#1c1430"))
        poly(c, "#6a5290", x - 5, y - 36 - r, x, y - 52 - r, x + 5, y - 36 - r)
      }
      const x = b.x, y = b.y - 42, m = b.st === "tired" ? 5 : 13
      disc(c, x, y, 42, f("#261b40"))
      for (let i = -2; i <= 2; i++) poly(c, "#6a5290", x + i * 15 - 7, y - 34, x + i * 17, y - 64 + Math.abs(i) * 8, x + i * 15 + 7, y - 34)
      c.fillStyle = "#0a0612"
      c.beginPath()
      c.ellipse(x, y + 16, 24, m, 0, 0, Math.PI * 2)
      c.fill()
      for (let i = -2; i <= 2; i++) {
        poly(c, "#e8dcc0", x + i * 9 - 4, y + 16 - m * .9, x + i * 9 + 4, y + 16 - m * .9, x + i * 9, y + 16 - m * .1)
        poly(c, "#e8dcc0", x + i * 9 - 4, y + 16 + m * .9, x + i * 9 + 4, y + 16 + m * .9, x + i * 9, y + 16 + m * .2)
      }
      k.eyes(c, x, y - 8, 15, 5.5, b.rage ? "255,90,70" : "255,170,70")
    }
  },

  mask: {
    hp: 42, w: 92, h: 104,
    start: b => Object.assign(b, {st: "drift", y: 330}),
    open: () => true,
    touch: b => b.st === "slam",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.3 : 1), ease = (x, y, v) => { b.x += (x - b.x) * Math.min(1, dt * v); b.y += (y - b.y) * Math.min(1, dt * v) }
      if (b.st === "drift") {
        ease(p.x + Math.sin(k.t * 1.4) * 170, F - 120 + Math.sin(k.t * 3) * 14, 2.4)
        if (b.t > 1.5 / sp) { b.n++; b.shots = 0; k.go(["shards", "aim", "quake"][b.n % 3]) }
      } else if (b.st === "shards") {
        ease(p.x + (b.x < p.x ? -230 : 230), F - 130, 2)
        if (b.t > .5 + b.shots * .26 / sp) {
          const d = Math.hypot(p.x - b.x, p.y - 36 - b.y + 52) || 1
          k.shot({x: b.x, y: b.y - 52, vx: (p.x - b.x) / d * 360 * sp, vy: (p.y - 36 - b.y + 52) / d * 360 * sp, g: 0, life: 3, r: 9, col: "#8fe2ff", lit: 1, shard: 1})
          k.ting(1600, .015)
          if (++b.shots >= (b.rage ? 8 : 5)) k.go("drift")
        }
      } else if (b.st === "aim") {
        ease(p.x, F - 250, b.t < .7 ? 7 : 0)
        if (b.t > 1.05 / sp) k.go("slam", {vy: 500})
      } else if (b.st === "slam") {
        b.vy += 4200 * dt
        b.y += b.vy * dt
        if (b.y >= F) {
          b.y = F
          k.jolt(.5)
          k.thud(.16)
          k.fx.add(b.x, F, 36, "#8fe2ff", 300, .7, 4)
          for (const s of [-1, 1]) k.wave(b.x, s * 360 * sp, "#5ec6ee")
          b.slams = (b.slams || 0) + 1
          k.go(b.rage && b.slams % 3 ? "aim" : "stuck")
        }
      } else if (b.st === "stuck") {
        if (b.t > 1.5 / sp) k.go("drift")
      } else if (b.st === "quake") {
        ease(b.x, F - 200, 3)
        if (!b.shots && b.t > .3) {
          b.shots = 1
          for (let i = -3; i <= 3; i++) k.strike({x: p.x + i * 118, w: 46, h: 150, warn: .95 / sp, d: .5, kind: "crystal"})
          if (b.rage) for (let i = -3; i <= 3; i++) k.strike({x: p.x + i * 118 + 59, w: 46, h: 150, warn: 1.8 / sp, d: .5, kind: "crystal"})
        }
        if (b.t > (b.rage ? 2.6 : 1.7)) k.go("drift")
      }
    },
    draw(c, b, k) {
      const j = b.st === "aim" && b.t > .7 ? (Math.random() - .5) * 8 : 0, x = b.x + j, y = b.y - 52, f = a => b.hit > 0 ? "#fff" : a
      k.glow(c, x, y, 150, "rgba(90,190,255,A)", .3)
      for (let i = 0; i < 8; i++) {
        const a = k.t * (b.rage ? 2.4 : 1.2) + i * Math.PI / 4, r = 74 + Math.sin(k.t * 2 + i) * 6, sx = x + Math.cos(a) * r, sy = y + Math.sin(a) * r * .7
        c.save()
        c.translate(sx, sy)
        c.rotate(a + Math.PI / 2)
        poly(c, i % 2 ? "#4fb4e0" : "#8fe2ff", -6, 0, 0, -20, 6, 0, 0, 12)
        c.restore()
      }
      poly(c, "#0d1a2c", x - 48, y - 34, x - 30, y - 56, x + 30, y - 56, x + 48, y - 34, x + 40, y + 26, x, y + 54, x - 40, y + 26)
      poly(c, f("#2c4a6e"), x - 43, y - 32, x - 27, y - 51, x + 27, y - 51, x + 43, y - 32, x + 35, y + 23, x, y + 48, x - 35, y + 23)
      poly(c, f("#3f6690"), x - 27, y - 51, x + 27, y - 51, x + 10, y - 30, x - 10, y - 30)
      poly(c, f("#1d3450"), x - 7, y - 26, x + 7, y - 26, x + 5, y + 14, x - 5, y + 14)
      for (const s of [-1, 1]) poly(c, "#06101c", x + s * 10, y - 14, x + s * 34, y - 22, x + s * 30, y - 4, x + s * 12, y)
      poly(c, "#06101c", x - 18, y + 22, x + 18, y + 22, x + 9, y + 32, x - 9, y + 32)
      k.eyes(c, x, y - 10, 21, 4.5, b.rage ? "255,110,90" : "140,225,255")
      c.strokeStyle = "rgba(140,225,255,.55)"
      c.lineWidth = 2
      c.beginPath()
      c.moveTo(x - 30, y + 4)
      c.lineTo(x - 18, y + 14)
      c.lineTo(x - 24, y + 26)
      if (b.rage) {
        c.moveTo(x + 26, y - 48)
        c.lineTo(x + 14, y - 30)
        c.lineTo(x + 24, y - 14)
      }
      c.stroke()
    }
  },

  jailer: {
    hp: 46, w: 60, h: 128,
    start: b => Object.assign(b, {st: "walk", y: 560, dir: -1}),
    open: () => true,
    touch: b => b.st === "rush" || b.st === "leap",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.3 : 1)
      if (b.st === "walk") {
        b.dir = Math.sign(p.x - b.x) || 1
        b.x += b.dir * 95 * sp * dt
        if (b.t > 1 / sp) { b.n++; b.shots = 0; k.go(["wind", "chain", "cages", "crouch"][b.n % 4]) }
      } else if (b.st === "wind") {
        if (b.t > .5 / sp) { k.go("rush"); k.thud(.1) }
      } else if (b.st === "rush") {
        b.x += b.dir * 640 * sp * dt
        if (Math.random() < .5) k.fx.add(b.x, F, 2, "#f2eef8", 120, .4, 3)
        if (b.t > .85 || b.x <= b.lo + 5 || b.x >= b.hi - 5) {
          if (b.rage && !b.shots) { b.shots = 1; b.dir = Math.sign(p.x - b.x) || 1; k.go("wind") } else k.go("rest")
        }
      } else if (b.st === "chain") {
        if (!b.shots && b.t > .4 / sp) {
          b.shots = 1
          b.hooks = [34, ...b.rage ? [104] : []].map(h => k.shot({x: b.x + b.dir * 30, y: F - h, vx: b.dir * 760 * sp, ax: -b.dir * 900 * sp, vy: 0, g: 0, life: 1.6 / sp, r: 13, col: "#d8d3e6", hook: 1, solid: 1}))
          k.ting(500, .04)
        }
        if (b.t > 2.1 / sp) { b.hooks = null; k.go("walk") }
      } else if (b.st === "cages") {
        if (b.shots < (b.rage ? 5 : 3) && b.t > .2 + b.shots * .45 / sp) {
          b.shots++
          k.strike({x: p.x + p.vx * .3, w: 84, h: 400, warn: .75 / sp, d: .45, kind: "cage"})
        }
        if (b.t > (b.rage ? 3.1 : 2.2) / sp) k.go("walk")
      } else if (b.st === "crouch") {
        if (b.t > .45 / sp) k.go("leap", {vy: -1150, vx: Math.max(-420, Math.min(420, (p.x - b.x) / .95))})
      } else if (b.st === "leap") {
        b.vy += k.G * dt
        b.x += b.vx * dt
        b.y += b.vy * dt
        if (b.y >= F) {
          b.y = F
          k.jolt(.45)
          k.thud(.15)
          for (const s of [-1, 1]) k.wave(b.x, s * 380 * sp, "#f2eef8")
          if (b.rage) for (const s of [-1, 1]) k.wave(b.x, s * 230 * sp, "#f2eef8")
          k.go("rest")
        }
      } else if (b.t > 1.2 / sp) k.go("walk")
    },
    draw(c, b, k) {
      const f = a => b.hit > 0 ? "#fff" : a, w = b.st === "wind" ? -.18 : b.st === "rush" ? .28 : b.st === "rest" ? .16 : 0, sq = b.st === "crouch" ? .84 : 1, st = b.st === "walk" ? Math.sin(k.t * 7) * 7 : b.st === "rush" ? Math.sin(k.t * 26) * 14 : 0
      for (const h of b.hooks || []) if (h.life > 0) {
        c.strokeStyle = "#8c84a2"
        c.lineWidth = 4
        c.setLineDash([7, 4])
        c.beginPath()
        c.moveTo(b.x + b.dir * 20, b.y - 70)
        c.lineTo(h.x, h.y)
        c.stroke()
        c.setLineDash([])
      }
      c.save()
      c.translate(b.x, b.y)
      c.scale(b.dir, sq)
      c.rotate(w)
      for (const s of [-1, 1]) poly(c, f(s < 0 ? "#544c68" : "#6e6684"), s * 13 - 9, -44, s * 13 + 9, -44, s * 13 + 11 + s * st, 0, s * 13 - 11 + s * st, 0)
      c.fillStyle = f("#8c84a2")
      c.beginPath()
      c.moveTo(-36, -34)
      c.quadraticCurveTo(-42, -92, -24, -104)
      c.lineTo(24, -104)
      c.quadraticCurveTo(42, -92, 36, -34)
      c.closePath()
      c.fill()
      box(c, -22, -92, 44, 50, 8, "#14101e")
      k.glow(c, 0, -66, 44, "rgba(255,230,160,A)", .6)
      disc(c, Math.sin(k.t * 3) * 4, -66 + Math.cos(k.t * 2) * 5, 6, "#fff3cf")
      c.fillStyle = f("#d8d3e6")
      for (let i = 0; i < 5; i++) c.fillRect(-21 + i * 10, -93, 3.5, 52)
      box(c, -26, -97, 52, 7, 3, f("#f2eef8"))
      box(c, -26, -45, 52, 7, 3, f("#f2eef8"))
      for (const s of [-1, 1]) {
        disc(c, s * 34, -96, 13, f("#bdb6cc"))
        poly(c, f("#f2eef8"), s * 28, -102, s * 46, -120, s * 42, -94)
      }
      poly(c, f("#bdb6cc"), -17, -104, -19, -130, -10, -142, 10, -142, 19, -130, 17, -104)
      for (const s of [-1, 0, 1]) poly(c, f("#f2eef8"), s * 11 - 5, -140, s * 13, -158 + Math.abs(s) * 5, s * 11 + 5, -140)
      c.fillStyle = "#14101e"
      c.fillRect(-11, -128, 26, 9)
      k.eyes(c, 4, -123.5, 6, 3, b.rage ? "255,90,70" : "255,200,110")
      c.strokeStyle = f("#e6e1f0")
      c.lineWidth = 7
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(30, -84)
      c.lineTo(40, -62)
      c.lineTo(96, -62)
      c.stroke()
      c.lineWidth = 5
      c.beginPath()
      c.arc(106, -62, 10, 0, Math.PI * 2)
      c.moveTo(78, -62)
      c.lineTo(78, -48)
      c.moveTo(88, -62)
      c.lineTo(88, -50)
      c.stroke()
      c.restore()
    }
  },

  mirage: {
    hp: 40, w: 64, h: 110,
    start: b => Object.assign(b, {st: "fade", y: 540, spots: [], real: 0, t: .2}),
    open: b => b.st !== "fade",
    touch: () => false,
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.25 : 1)
      b.y = F - 26 + Math.sin(k.t * 2.2) * 10
      if (b.st === "fade") {
        if (b.t > .7) {
          const n = b.rage ? 5 : 3, gap = Math.min(250, (b.hi - b.lo - 80) / n), mid = Math.max(b.lo + gap * (n - 1) / 2 + 20, Math.min(b.hi - gap * (n - 1) / 2 - 20, p.x + (Math.random() - .5) * 120))
          b.spots = Array.from({length: n}, (_, i) => ({x: mid + (i - (n - 1) / 2) * gap, up: 1}))
          b.real = Math.floor(Math.random() * n)
          b.x = b.spots[b.real].x
          b.n++
          b.shots = 0
          k.go(["show", "ring", "tide"][b.n % 3])
        }
        return
      }
      const hb = k.hb()
      if (hb) b.spots.forEach((s, i) => {
        if (i === b.real || !s.up || !k.overlap(hb, k.rect(s.x - 30, b.y - 106, s.x + 30, b.y))) return
        s.up = 0
        k.ting(420, .04)
        k.fx.add(s.x, b.y - 50, 26, "#8fe0d4", 220, .7, 4)
        for (let j = 0; j < 4; j++) k.shot({x: s.x, y: b.y - 60, vx: (j - 1.5) * 150, vy: -420, col: "#7fd8cc"})
      })
      if (b.st === "show") {
        if (b.shots < (b.rage ? 3 : 2) && b.t > .7 + b.shots * .8 / sp) {
          b.shots++
          for (const s of b.spots) if (s.up) {
            const d = Math.hypot(p.x - s.x, p.y - b.y + 30) || 1
            k.shot({x: s.x, y: b.y - 60, vx: (p.x - s.x) / d * 270 * sp, vy: (p.y - b.y + 30) / d * 270 * sp, g: 0, life: 3, r: 10, col: "#7fd8cc", lit: 1})
          }
          k.tone(520, .3, .03, "sine", 360)
        }
        if (b.t > 2.9 / sp) k.go("fade")
      } else if (b.st === "ring") {
        if (b.shots < (b.rage ? 3 : 2) && b.t > .6 + b.shots * .9 / sp) {
          const n = b.rage ? 14 : 10, o = b.shots++ * .3
          for (let i = 0; i < n; i++) k.shot({x: b.x, y: b.y - 60, vx: Math.cos(o + i * Math.PI * 2 / n) * 210 * sp, vy: Math.sin(o + i * Math.PI * 2 / n) * 210 * sp, g: 0, life: 3, r: 8, col: "#bff5ec", lit: 1})
          k.tone(340, .5, .04, "sine", 680)
        }
        if (b.t > (b.rage ? 3.2 : 2.5) / sp) k.go("fade")
      } else if (b.st === "tide") {
        if (b.shots < (b.rage ? 3 : 2) && b.t > .5 + b.shots * 1.1 / sp) {
          const s = b.shots++ % 2 ? -1 : 1
          k.wave(s > 0 ? b.lo : b.hi, s * 430 * sp, "#7fd8cc", 1.5)
          k.tone(120, .8, .05, "sine", 70)
        }
        if (b.t > (b.rage ? 3.7 : 2.7) / sp) k.go("fade")
      }
    },
    draw(c, b, k) {
      const a = b.st === "fade" ? 0 : Math.min(1, b.t * 4), y = b.y
      b.spots.forEach((s, i) => {
        const real = i === b.real, f = q => real && b.hit > 0 ? "#fff" : q
        if (!a || !s.up) return
        c.save()
        c.globalAlpha *= a * (real ? 1 : .72)
        c.translate(s.x, y)
        k.glow(c, 0, -54, 100, "rgba(110,225,210,A)", real ? .42 : .2)
        for (let j = -3; j <= 3; j++) {
          c.strokeStyle = f(j % 2 ? "#3f8f86" : "#6cc4b8")
          c.lineWidth = 7 - Math.abs(j)
          c.lineCap = "round"
          c.beginPath()
          c.moveTo(j * 8, -50)
          c.bezierCurveTo(j * 10 + Math.sin(k.t * 3 + j) * 10, -30, j * 8 - Math.sin(k.t * 3 + j) * 12, -14, j * 11 + Math.sin(k.t * 2.4 + j) * 12, 12)
          c.stroke()
        }
        c.fillStyle = f("#1a5450")
        c.beginPath()
        c.moveTo(-36, -46)
        c.bezierCurveTo(-44, -100, -18, -118, 0, -118)
        c.bezierCurveTo(18, -118, 44, -100, 36, -46)
        c.quadraticCurveTo(18, -34, 0, -46)
        c.quadraticCurveTo(-18, -34, -36, -46)
        c.fill()
        c.fillStyle = "rgba(190,255,245,.28)"
        c.beginPath()
        c.ellipse(-14, -92, 10, 18, .4, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = "#e8fffb"
        c.beginPath()
        c.ellipse(0, -72, 20, 22, 0, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = "#0b2a28"
        for (const q of [-1, 1]) {
          c.beginPath()
          c.ellipse(q * 8, -74, 4.5, 7, q * .2, 0, Math.PI * 2)
          c.fill()
        }
        c.beginPath()
        c.ellipse(0, -59, 3, real ? 5 : 2, 0, 0, Math.PI * 2)
        c.fill()
        if (real) k.eyes(c, 0, -74, 8, 2.4, "255,205,110")
        c.restore()
        if (real) {
          c.save()
          c.globalAlpha *= a * .5
          c.strokeStyle = "#bff5ec"
          c.lineWidth = 2
          for (let j = 0; j < 2; j++) {
            c.beginPath()
            c.ellipse(s.x, k.FLOOR + 3, 24 + (k.t * 30 + j * 24) % 48, 5, 0, 0, Math.PI * 2)
            c.stroke()
          }
          c.restore()
        }
      })
    }
  },

  storm: {
    hp: 52, w: 76, h: 80,
    start: b => Object.assign(b, {st: "spin", y: 480, dir: -1}),
    open: () => true,
    touch: b => b.st !== "down" && b.st !== "rise",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.3 : 1)
      const roam = v => {
        b.x += b.dir * v * sp * dt
        if (b.x <= b.lo + 10) b.dir = 1
        if (b.x >= b.hi - 10) b.dir = -1
      }
      if (b.st !== "down") b.y += (F - 66 + Math.sin(k.t * 2) * 16 - b.y) * Math.min(1, dt * 5)
      if (b.st === "spin") {
        roam(190)
        if (b.t > 1.8 / sp) { b.n++; b.shots = 0; k.go(["bolts", "pull", "rocks", "bolts", "down"][b.n % 5]) }
      } else if (b.st === "bolts") {
        roam(70)
        const n = b.rage ? 9 : 6
        if (b.shots < n && b.t > b.shots * .24 / sp) {
          const i = b.shots++
          k.strike({x: i % 3 === 2 ? p.x : p.x - 330 + (i * 0.618 % 1) * 660, w: 54, h: 480, warn: .85 / sp, d: .28, kind: "bolt"})
        }
        if (b.t > (b.rage ? 3.2 : 2.6) / sp) k.go("spin")
      } else if (b.st === "pull") {
        k.push((Math.sign(b.x - p.x)) * (b.rage ? 190 : 150))
        if (Math.random() < .4) k.fx.add(p.x + (Math.random() - .5) * 200, F - Math.random() * 150, 1, "#c8b496", 160, .5, 3)
        if (b.shots < 2 && b.t > .9 + b.shots) { b.shots++; k.wave(b.x, Math.sign(p.x - b.x) * 300 * sp, "#a8957a") }
        if (b.t > 2.6) k.go("spin")
      } else if (b.st === "rocks") {
        roam(110)
        if (b.shots < (b.rage ? 8 : 5) && b.t > .3 + b.shots * .25 / sp) {
          b.shots++
          k.shot({x: b.x, y: b.y - 90, vx: (p.x - b.x) / 1.15 + (Math.random() - .5) * 260, vy: -820, r: 14, col: "#6b625a", solid: 1})
          k.thud(.05)
        }
        if (b.t > 2.6 / sp) k.go("spin")
      } else if (b.st === "down") {
        b.y += (F - b.y) * Math.min(1, dt * 8)
        if (b.t > 2.4 / sp) k.go("spin")
      }
    },
    draw(c, b, k) {
      const F = k.FLOOR, x = b.x, y = b.y - 40, f = a => b.hit > 0 ? "#fff" : a, down = b.st === "down" ? Math.max(.15, 1 - b.t * 3) : Math.min(1, .15 + b.t * 3 + (b.st === "spin" ? 0 : 1))
      c.save()
      for (let i = 0; i < 16; i++) {
        const u = i / 15, w = (22 + u * u * 130) * (.5 + down * .5), yy = F - u * 270, o = Math.sin(k.t * 5 + i * .7) * 14 * u
        c.globalAlpha *= 1
        c.strokeStyle = `rgba(${150 - i * 4},${135 - i * 4},${115 - i * 3},${.6 * down})`
        c.lineWidth = 12
        c.beginPath()
        c.ellipse(x + o, yy, w, 9 + u * 10, 0, k.t * 9 + i, k.t * 9 + i + 4.4)
        c.stroke()
      }
      c.restore()
      k.glow(c, x, y, 110, b.rage ? "rgba(255,110,80,A)" : "rgba(255,210,130,A)", .5)
      c.fillStyle = f("#2a2522")
      c.beginPath()
      c.moveTo(x - 50, y)
      c.quadraticCurveTo(x, y - 46, x + 50, y)
      c.quadraticCurveTo(x, y + 46, x - 50, y)
      c.fill()
      c.fillStyle = f("#f4e6c8")
      c.beginPath()
      c.moveTo(x - 40, y)
      c.quadraticCurveTo(x, y - 34, x + 40, y)
      c.quadraticCurveTo(x, y + 34, x - 40, y)
      c.fill()
      const a = Math.atan2(k.p.y - 40 - y, k.p.x - x), ex = x + Math.cos(a) * 11, ey = y + Math.sin(a) * 5
      disc(c, ex, ey, 14, b.rage ? "#b8402c" : "#b8852e")
      disc(c, ex, ey, 7, "#120c08")
      disc(c, ex - 4, ey - 5, 3, "#fff")
      if (b.st === "down") {
        c.fillStyle = f("#3a3330")
        c.beginPath()
        c.moveTo(x - 50, y)
        c.quadraticCurveTo(x, y - 46, x + 50, y)
        c.quadraticCurveTo(x, y - 12, x - 50, y)
        c.fill()
      }
    }
  },

  eater: {
    hp: 64, w: 110, h: 86,
    start: b => Object.assign(b, {st: "glide", y: 340, dir: 1}),
    open: () => true,
    touch: b => b.st === "swoop",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.25 : 1), ease = (x, y, v) => { b.x += (x - b.x) * Math.min(1, dt * v); b.y += (y - b.y) * Math.min(1, dt * v) }
      if (b.st === "glide") {
        ease(p.x + Math.sin(k.t * 1.1) * 220, F - 190 + Math.sin(k.t * 2.4) * 18, 2.2)
        b.dir = Math.sign(p.x - b.x) || 1
        if (b.t > 1.4 / sp) { b.n++; b.shots = 0; k.go(["perch", "rain", "beam", "perch", "orbs", "land"][b.n % 6]) }
      } else if (b.st === "perch") {
        if (!b.shots) { b.shots = 1; b.dir = p.x > (b.lo + b.hi) / 2 ? -1 : 1; k.tone(760, .5, .05, "triangle", 420) }
        ease(p.x - b.dir * 330, F - 220, 4)
        if (b.t > 1 / sp) { b.from = b.x; b.to = p.x + b.dir * 340; k.go("swoop") }
      } else if (b.st === "swoop") {
        const u = Math.min(1, b.t * sp / .95)
        b.x = b.from + (b.to - b.from) * u
        b.y = F - 220 + Math.sin(u * Math.PI) * 216
        if (u >= 1) {
          b.passes = (b.passes || 0) + 1
          if (b.rage && b.passes % 2) { b.dir *= -1; b.from = b.x; b.to = p.x + b.dir * 340; k.go("swoop") } else k.go("glide")
        }
      } else if (b.st === "rain") {
        ease(p.x, F - 250, 3)
        if (b.shots < (b.rage ? 3 : 2) && b.t > .5 + b.shots * .9 / sp) {
          const o = b.shots++ % 2 * 46
          for (let i = -4; i <= 4; i++) k.shot({x: p.x + i * 92 + o, y: F - 420, vx: 0, vy: 60, g: 620 * sp, life: 4, r: 8, col: "#6f7fd0", lit: 1, feather: 1})
          k.swish()
        }
        if (b.t > (b.rage ? 3.4 : 2.4) / sp) k.go("glide")
      } else if (b.st === "beam") {
        ease(b.dir > 0 ? b.lo + 30 : b.hi - 30, F - 60, 4)
        if (b.shots < (b.rage ? 2 : 1) && b.t > .5 + b.shots * 1.25 / sp) {
          b.shots++
          k.strike({x: (b.lo + b.hi) / 2, w: b.hi - b.lo + 400, y: F - 10, h: 44, warn: .95 / sp, d: .4, kind: "beam"})
        }
        if (b.t > (b.rage ? 3.3 : 2.3) / sp) k.go("glide")
      } else if (b.st === "orbs") {
        ease(p.x, F - 230, 2)
        if (b.shots < (b.rage ? 6 : 4) && b.t > .4 + b.shots * .4 / sp) {
          const s = b.shots++ % 2 ? -1 : 1
          k.shot({x: b.x + s * 60, y: b.y - 30, vx: s * 160, vy: -90, g: 0, life: 4, r: 11, home: 190 * sp, col: "#ffd27a", lit: 1})
          k.ting(760 + b.shots * 60, .03)
        }
        if (b.t > 3 / sp) k.go("glide")
      } else if (b.st === "land") {
        ease(b.x, F, 6)
        if (b.t > 2.6 / sp) k.go("glide")
      }
    },
    draw(c, b, k) {
      const f = a => b.hit > 0 ? "#fff" : a, land = b.st === "land", w = land ? .9 : b.st === "swoop" ? .25 + Math.sin(k.t * 20) * .05 : Math.sin(k.t * 5) * .55
      k.glow(c, b.x, b.y - 44, 190, "rgba(90,110,230,A)", .3)
      c.save()
      c.translate(b.x, b.y - 44)
      c.scale(b.dir, 1)
      if (b.st === "swoop") c.rotate(Math.cos(Math.min(1, b.t / .95) * Math.PI) * .5)
      for (const z of [0, 1]) {
        c.save()
        c.translate(z ? -6 : 10, -8)
        c.rotate(w * (z ? 1 : .8) + (z ? 0 : .12))
        c.fillStyle = f(z ? "#141a44" : "#0b0f2c")
        c.beginPath()
        c.moveTo(14, 8)
        c.quadraticCurveTo(-20, -62, -120, -70)
        for (let i = 0; i < 6; i++) c.lineTo(-112 + i * 20, -44 + i * 11), c.lineTo(-108 + i * 22, -56 + i * 12)
        c.lineTo(10, 24)
        c.fill()
        for (let i = 0; i < 9; i++) {
          const u = i / 9
          disc(c, -18 - u * 84, -18 - u * 42 + (i * 7 % 13), 1.2 + i % 3 * .6, `rgba(220,230,255,${.5 + .5 * Math.sin(k.t * 3 + i)})`)
        }
        c.restore()
      }
      for (let i = -2; i <= 2; i++) poly(c, f("#0b0f2c"), -38, i * 4, -96 - Math.abs(i) * -8, i * 13 + 8, -40, i * 4 + 8)
      c.fillStyle = f("#1a2158")
      c.beginPath()
      c.ellipse(0, 4, 50, 28, -.1, 0, Math.PI * 2)
      c.fill()
      c.beginPath()
      c.ellipse(42, -16, 25, 22, 0, 0, Math.PI * 2)
      c.fill()
      poly(c, f("#e8b64c"), 60, -24, 90, -10, 80, -2, 60, -6)
      poly(c, f("#a87a22"), 60, -8, 80, -2, 62, 2)
      for (let i = 0; i < 3; i++) poly(c, f("#2c3a8a"), 30 + i * 8, -34, 18 + i * 8, -60 + i * 4, 40 + i * 7, -36)
      k.glow(c, 4, 6, 40, "rgba(255,220,130,A)", .35 + (b.hp / b.max) * .4)
      for (let i = 0; i < 7; i++) disc(c, -24 + i * 9, 2 + Math.sin(i * 2.3 + k.t) * 10, 1.8, "#ffe7b0")
      k.eyes(c, 48, -20, 0, 5, b.rage ? "255,90,70" : "255,215,120")
      c.restore()
    }
  }
}
