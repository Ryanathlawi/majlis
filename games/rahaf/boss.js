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
    }
  }
}
