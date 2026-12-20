const SHAHEEN = {
  mid: z => Math.sin(z * .0105) * 26 + Math.sin(z * .0233 + 1) * 9,
  ground(x, z) {
    const w = Math.abs(x - SHAHEEN.mid(z)), n = noise2(x * .06, z * .06), big = noise2(x * .014 + 5, z * .014), wall = ease(clamp((w - 23 - n * 7) / 17, 0, 1)), step = wall * 4, lift = (Math.floor(step) + ease(clamp((step % 1) * 2.4 - .7, 0, 1))) / 4
    return .45 + n * 1.1 - 2.3 * Math.exp(-((w / 7.5) ** 2)) + lift * (13 + big * 22) + wall * n * 3
  },
  bird: once(() => {
    const body = sculpt(q => {
      const f = p => {
        let d = SDF.cap(p, [0, .01, -.14], [0, -.005, .2], .1, .05)
        d = SDF.min(d, SDF.el(p, 0, -.012, -.09, .098, .1, .17), .06)
        d = SDF.min(d, SDF.el(p, 0, .052, -.28, .064, .066, .078), .08)
        return SDF.min(d, SDF.cap(p, [0, 0, .2], [0, .008, .34], .04, .016), .05)
      }
      q.blob(f, [-.16, -.16, -.4], [.16, .16, .4], .0095, p => {
        const back = p[1] > .028 - Math.max(0, -p[2] - .2) * .12, hood = p[2] < -.2 && (p[1] > .06 || Math.abs(Math.abs(p[0]) - .042) < .014 && p[1] > -.01), bar = Math.sin(p[2] * 120) > .5 && p[2] > -.16
        return [hood ? "#2c2a30" : back ? bar ? "#4c4f5c" : "#5d616f" : bar ? "#a98c6c" : "#f0e2c6", MT.matte]
      })
      q.at(0, .05, -.345, () => {
        q.tube([[0, .012, .01], [0, .008, -.025], [0, -.012, -.045], [0, -.034, -.042]], t => .02 * (1 - t * .86), "#39404a", MT.paint, 8)
        q.ball(0, .012, .004, .02, "#f0b92f", MT.paint, .016, .014, 10)
      })
      for (const s of [-1, 1]) {
        q.ball(s * .05, .068, -.305, .0165, "#f0b92f", MT.paint, .0165, .0165, 12)
        q.ball(s * .053, .068, -.308, .0145, "#0b0708", MT.glass, .0145, .0145, 12)
      }
    })
    const feather = (q, a, b, w, c, up = .004) => {
      const d = V3.norm(b.map((v, i) => v - a[i])), x = V3.norm(V3.cross(d, [0, 1, 0])), P = (t, k) => a.map((v, i) => v + (b[i] - v) * t + x[i] * k * w * (t < .7 ? .75 + t * .35 : 1 - (t - .7) * 3.1) + (i === 1 ? up * (1 - Math.abs(k)) : 0))
      for (const [t, e] of [[0, .35], [.35, .7], [.7, .9], [.9, 1]]) for (const k of [-1, 0]) q.quad(P(t, k), P(t, k + 1), P(e, k + 1), P(e, k), t > .3 && Math.floor(t * 9) % 2 ? lerp3(rgb3(c), [.95, .86, .7], .14) : c, MT.plume, V3.norm([x[0] * k * .25, 1, x[2] * k * .25]))
    }
    const arm = s => sculpt(q => {
      q.tube([[0, 0, -.07], [s * .18, .012, -.115], [s * .4, 0, -.09]], t => .04 - t * .015, "#5d616f", MT.matte, 8, .5)
      for (let i = 0; i < 9; i++) feather(q, [s * (.03 + i * .045), .004, -.085], [s * (.05 + i * .052), -.006, .2 - i * .006], .04, i % 2 ? "#4a4d59" : "#565a67")
      for (let i = 0; i < 9; i++) feather(q, [s * (.02 + i * .046), .014, -.095], [s * (.03 + i * .05), .009, .06], .036, "#686d7c")
    })
    const hand = s => sculpt(q => {
      q.tube([[0, 0, -.09], [s * .12, .006, -.1], [s * .3, 0, -.03]], t => .028 * (1 - t * .7), "#5d616f", MT.matte, 8, .5)
      for (let i = 0; i < 9; i++) {
        const u = i / 8
        feather(q, [s * u * .17, .003, -.08], [s * (.03 + u * .6), -.004, .2 - u * .09 - u * u * .06], .034 - u * .008, i % 2 ? "#33353f" : "#3d404b")
      }
      for (let i = 0; i < 6; i++) feather(q, [s * i * .03, .012, -.09], [s * (.02 + i * .05), .008, .05 - i * .01], .03, "#626776")
    })
    const tail = sculpt(q => {
      for (let i = -4; i <= 4; i++) feather(q, [i * .006, .01 - Math.abs(i) * .002, 0], [i * .034, -Math.abs(i) * .003, .32 - Math.abs(i) * .012], .024, i % 2 ? "#4a4d59" : "#5a5e6b")
    })
    const leg = sculpt(q => {
      q.ball(0, -.02, 0, .032, "#efe1c4", MT.matte, .055, .038, 12)
      q.tube([[0, -.05, 0], [0, -.12, .004]], .011, "#f0b92f", MT.paint, 8)
      for (const [x, z] of [[-.028, -.045], [0, -.055], [.028, -.045], [0, .035]]) {
        q.tube([[0, -.12, 0], [x * .7, -.122, z * .7], [x, -.132, z]], .0085, "#f0b92f", MT.paint, 6)
        q.tube([[x, -.132, z], [x * 1.25, -.15, z * 1.3]], t => .006 * (1 - t * .9), "#1b1718", MT.paint, 5)
      }
    })
    return {body, tail, leg, arm: [arm(-1), arm(1)], hand: [hand(-1), hand(1)]}
  }),
  put(s, M, {t = 0, flap = 0, fold = 0, perch = 0, look = 0, nod = 0, ruffle = 0} = {}) {
    const b = SHAHEEN.bird(), R = M4.mul(M, pose(0, 0, 0, look * .35, perch * 1.05 + nod * .2, 0, 1 + ruffle * .05)), a = Math.sin(t), e = Math.sin(t - .75)
    s.put(b.body, R)
    s.put(b.tail, M4.mul(R, pose(0, .006, .3, 0, perch * .18 - a * flap * .12, 0, 1 - fold * .35, 1, 1)))
    for (const i of [0, 1]) {
      const g = i ? 1 : -1, up = (a * .62 * flap + .1) * (1 - perch), f = Math.max(fold, perch)
      const A = M4.mul(R, M4.mul(pose(g * .06, .045, -.06), pose(0, 0, 0, -g * (f * 1.22), f * -.1, g * (up - f * .35 + ruffle * .5), 1 - f * .25)))
      s.put(b.arm[i], A)
      s.put(b.hand[i], M4.mul(A, pose(g * .4, 0, 0, -g * f * .42, 0, g * (e * .5 * flap - .06) * (1 - f))))
      s.put(b.leg, M4.mul(R, perch ? pose(g * .04, -.07, .05, 0, -1.05) : pose(g * .035, -.055, .13, 0, 1.2, 0, .8)))
    }
  },
  ring: once(() => sculpt(q => q.tube(Array.from({length: 49}, (_, i) => [Math.sin(i / 48 * TAU), Math.cos(i / 48 * TAU), 0]), .045, "#ff9a1c", MT.glow, 8))),
  star: once(() => sculpt(q => {
    for (const r of [0, Math.PI / 4]) q.at(0, 0, 0, () => q.tube([0, 1, 2, 3, 4].map(i => [Math.sin(i * Math.PI / 2) * 1.18, Math.cos(i * Math.PI / 2) * 1.18, 0]), .022, "#ffc04a", MT.glow, 6), 0, 0, r)
  })),
  moods: ["dawn", "day", "gold", "dusk", "night"],
  sky(d) {
    const k = d / 620, i = Math.floor(k), n = SHAHEEN.moods.length
    return mixMood(MOODS[SHAHEEN.moods[i % n]], MOODS[SHAHEEN.moods[(i + 1) % n]], ease(clamp((k - i - .62) / .38, 0, 1)))
  },
  land(E, s) {
    const bits = new Map, LEN = 48
    const chunk = n => {
      const z1 = -n * LEN, z0 = z1 - LEN, c = SHAHEEN.mid(z1 - LEN / 2), r = seeded(n * 91 + 7), list = []
      const mesh = sculpt(q => q.field(c - 96, z0, c + 96, z1, 88, 22, SHAHEEN.ground, (p, v) => {
        const w = Math.abs(p[0] - SHAHEEN.mid(p[2])), green = clamp(1 - (w - 5) / 9, 0, 1) * clamp(noise2(p[0] * .2, p[2] * .2) * 2, 0, 1)
        return v[1] < .74 ? [lerp3([.78, .48, .32], [.7, .4, .28], noise2(p[0] * .1, p[1] * .3)), MT.rock] : [lerp3(p[1] > 8 ? [.86, .6, .42] : [.88, .7, .47], [.42, .5, .22], green * .8), MT.sand]
      }))
      const water = sculpt(q => {
        for (let i = 0; i < 12; i++) {
          const a = z1 - i * LEN / 12, b = a - LEN / 12, x = SHAHEEN.mid(a), y = SHAHEEN.mid(b)
          q.quad([x - 12, -.08, a], [x + 12, -.08, a], [y + 12, -.08, b], [y - 12, -.08, b], "#1f7f86", MT.water, [0, 1, 0])
        }
      })
      const on = (m, u, z, k, ry = r() * TAU, sink = 0, t) => {
        const x = SHAHEEN.mid(z) + u
        list.push([m, pose(x, SHAHEEN.ground(x, z) - sink, z, ry, 0, 0, k), t])
      }
      for (let i = 0; i < 13; i++) on(SCENERY.palm(), (r() < .5 ? -1 : 1) * (7.5 + r() * 12), z1 - r() * LEN, .75 + r() * .55)
      for (let i = 0; i < 10; i++) on(SCENERY.rock(), (r() - .5) * 60, z1 - r() * LEN, .5 + r() * 1.6, undefined, .2)
      for (let i = 0; i < 26; i++) on(SCENERY.shrub(), (r() < .5 ? -1 : 1) * (5.6 + r() * 14), z1 - r() * LEN, .7 + r() * .8, undefined, .05)
      if (n % 3 === 1) {
        const g = r() < .5 ? -1 : 1, z = z1 - LEN / 2
        for (let i = 0; i < 4; i++) on(SCENERY.house(), g * (15 + (i % 2) * 6.5), z + (i - 1.5) * 7.4, .95, -g * Math.PI / 2 + (r() - .5) * .3, .1)
        on(SCENERY.barjeel(), g * 20.5, z - 1, 1.05, r(), .1)
      }
      if (n % 4 === 2) for (const g of [-1, 1]) on(SCENERY.tent(), g * 14, z1 - LEN * (.3 + r() * .4), 1, -g * Math.PI / 2, .1)
      for (let i = 0; i < 3; i++) list.push([SCENERY.mesa(), pose(c + (r() < .5 ? -1 : 1) * (88 + r() * 50), 12 + r() * 6, z1 - r() * LEN, r() * 6, 0, 0, 14 + r() * 14, 16 + r() * 18, 14 + r() * 14)])
      return {mesh, water, list}
    }
    return {
      draw(z, ahead = 8) {
        const n = Math.floor(-z / LEN) - 1
        let made = 0
        for (let i = n; i < n + ahead; i++) {
          if (!bits.has(i) && (made++ < 1 || bits.size < ahead - 1)) bits.set(i, chunk(i))
          const b = bits.get(i)
          if (!b) continue
          s.put(b.mesh, M4.id())
          s.put(b.water, M4.id())
          for (const x of b.list) s.put(...x)
        }
        for (const [i, b] of bits) if (i < n || i > n + ahead + 2) {
          E.free(b.mesh)
          E.free(b.water)
          bits.delete(i)
        }
      },
      drop() {
        for (const b of bits.values()) {
          E.free(b.mesh)
          E.free(b.water)
        }
        bits.clear()
      }
    }
  }
}

GAMES.falcon = ({view, ctl, beep, L, opt, save, load}) => {
  const E = land(), s = E.scene(), ground = SHAHEEN.land(E, s), g = {score: 0}, r = seeded(Date.now() & 65535), from = {dawn: 0, day: 620, gold: 1240, night: 2480}[opt.sky] || 0
  let x = 0, y = 9, vx = 0, vy = 0, d = 0, speed = 21, force = 1, flap = 0, beat = 0, tuck = 0, hurt = 0, chain = 0, now = 0, over = 0, shake = 0, gates = [], blocks = [], next = 60, aim = [0, 9], pops = [], lines = [], flock = [], ready = 2.2, hint = 7
  s.spread = [16, 95]
  const spawn = () => {
    aim = [clamp(aim[0] + (r() - .5) * (14 + Math.min(10, g.score * .3)), -13, 13), clamp(aim[1] + (r() - .5) * 12, 3.2, 17)]
    const low = r() < .16
    if (low) aim[1] = 2.2
    const arch = !low && r() < .22
    gates.push({z: next, u: arch ? clamp(aim[0], -8, 8) : aim[0], y: arch ? 5.4 : aim[1], low, arch, R: arch ? 3 : Math.max(1.9, 2.7 - g.score * .015)})
    if (arch) blocks.push({z: next, u: clamp(aim[0], -8, 8), kind: "arch", k: 6.4})
    for (let i = 0; i < (g.score > 4 ? 2 : 1); i++) {
      const u = (r() - .5) * 34
      if (Math.abs(u - aim[0]) < 4.6) continue
      const z = next + 14 + r() * 14
      blocks.push(r() < .55 ? {z, u, kind: "tower", k: 1 + r() * .7, ry: r()} : {z, u, kind: "mesa", k: 3 + r() * 2, h: 5 + r() * 6, ry: r() * 6})
    }
    if (r() < .5) flock.push({z: next + 60, u: (r() - .5) * 20, y: 6 + r() * 8, n: 5 + Math.floor(r() * 6)})
    next += Math.max(33, 46 - g.score * .3)
  }
  const pop = (text, color) => pops.push({text, color, t: 0})
  const hit = why => {
    if (hurt > 0 || over) return
    hurt = 1.6
    force -= .34
    chain = 0
    shake = 1
    beep(130, .25)
    pop(why, "#ff9a86")
  }
  g.step = dt => {
    now += dt
    E.pace(dt)
    if (over) {
      over += dt
      vy -= 9 * dt
      y = Math.max(1, y + vy * dt)
      d += speed * .5 * dt
      if (over > 1.5) g.over = true
      return
    }
    if (ready > 0) ready -= dt
    const k = ctl(0, 1), live = ready <= 0
    hint -= dt
    tuck += ((k.a && live ? 1 : 0) - tuck) * Math.min(1, dt * 6)
    speed += ((21 + Math.min(17, g.score * .42)) * (1 + tuck * .55) - speed) * Math.min(1, dt * 2)
    vx += (k.x * (17 + tuck * 3) - vx) * Math.min(1, dt * 5)
    vy += (-k.y * 13 - tuck * 1.5 - vy) * Math.min(1, dt * 4.5)
    x = clamp(x + vx * dt, -19, 19)
    y = clamp(y + vy * dt, .9, 23)
    d += speed * dt
    beat += dt * (9 + Math.max(0, vy) * .9)
    flap += ((vy > 1.5 ? 1 : .35 + .35 * Math.sin(now * .9)) * (1 - tuck) - flap) * Math.min(1, dt * 4)
    if (live) force -= dt * (.032 + Math.min(.03, g.score * .0009) + tuck * .03)
    hurt -= dt
    shake = Math.max(0, shake - dt * 2.4)
    while (next < d + 250) spawn()
    for (const q of gates) if (!q.done && q.z < d) {
      q.done = 1
      if (Math.hypot(x - q.u, y - q.y) < q.R + .25) {
        chain++
        const n = (q.low ? 2 : 1) + (chain >= 5 ? 1 : 0)
        g.score += n
        q.won = now
        force = Math.min(1, force + .17)
        ;[0, 4, 7].forEach((v, i) => conf.sfx && note(523 * 2 ** ((v + Math.min(12, chain)) / 12), .5, .03, "sine", .004, i * .05))
        pop(chain >= 5 ? L(`+${n} سلسلة ${chain}`, `+${n} chain ${chain}`) : `+${n}`, "#ffe08a")
      } else chain = 0
    }
    for (const b of blocks) {
      const dz = b.z - d, du = Math.abs(x - b.u)
      if (Math.abs(dz) > 5) continue
      if (b.kind === "tower" && Math.abs(dz) < 1.4 * b.k && du < 1.35 * b.k + .5 && y < 9.6 * b.k) hit(L("برج", "Tower"))
      if (b.kind === "mesa" && Math.hypot(dz, du * 1.1) < b.k * .95 && y < b.h * 1.42) hit(L("صخرة", "Rock"))
      if (b.kind === "arch" && Math.abs(dz) < 1.6) {
        const q = Math.hypot((x - b.u) / 1, y / 1.1) / b.k
        if (q > .84 && q < 1.48) hit(L("قوس", "Arch"))
      }
    }
    gates = gates.filter(q => q.z > d - 12)
    blocks = blocks.filter(q => q.z > d - 14)
    flock = flock.filter(q => q.z > d - 10)
    const X = SHAHEEN.mid(-d) + x, floor = SHAHEEN.ground(X, -d)
    if (y < Math.max(.5, floor + .55)) {
      y = Math.max(.5, floor + .55)
      vy = Math.max(vy, 2)
      if (floor > .2 && k.y > .5) hit(L("الأرض", "Ground"))
    }
    pops = pops.filter(p => (p.t += dt) < 1.1)
    if (force > 0) return
    over = .001
    vy = -1
    beep(170, .4)
  }
  g.draw = (c, t) => {
    const {W, H} = view, z = -d, X = SHAHEEN.mid(z) + x, slope = (SHAHEEN.mid(z - 6) - SHAHEEN.mid(z + 2)) / 8, P = [X, y, z], far = SHAHEEN.mid(z - 14) + x * .72, jig = () => (Math.random() - .5) * shake * .3
    s.clear()
    s.t = now
    s.mood = SHAHEEN.sky(d + from)
    s.wind = 1.6
    ground.draw(z)
    const cam = {eye: [SHAHEEN.mid(z + 5) + x * .86 + jig(), Math.max(y + 1.15 - vy * .035, 1.1) + jig(), z + 4.6 + tuck * .8], at: [far, y * .9 + 1.1, z - 14], focus: [X, y * .4, z - 11], roll: -vx * .011, fov: .98 + tuck * .16}
    if (hurt <= 0 || Math.floor(now * 14) % 2 || over) SHAHEEN.put(s, pose(...P, Math.atan(-slope) - vx * .028, vy * .035 - tuck * .22 + (over ? -.7 : 0), -vx * .045, 1.75), {t: beat, flap, fold: tuck * .62 + (over ? .5 : 0), look: -vx * .05})
    const night = s.mood.star
    if (night > .3) s.lamp([X, y + 1.4, z - 1], 14, [1.2, 1, .7].map(v => v * night))
    for (const q of gates) {
      const gx = SHAHEEN.mid(-q.z) + q.u, won = q.won ? now - q.won : 0
      if (won > .5) continue
      const R = q.R * (1 + won * 1.4) * (1 + Math.sin(now * 3 + q.z) * .02), ry = Math.atan(-(SHAHEEN.mid(-q.z - 3) - SHAHEEN.mid(-q.z + 3)) / 6)
      s.put(SHAHEEN.ring(), pose(gx, q.y, -q.z, ry, 0, now * .4, R), q.low ? [.12, 1.15, 9] : [1, 1, 1], .07 + won * 1.6)
      s.put(SHAHEEN.star(), pose(gx, q.y, -q.z, ry, 0, -now * .5, R * 1.02), q.low ? [.12, 1.15, 9] : [1, 1, 1], .05 + won * 1.6)
      if (q.z - d < 60) s.lamp([gx, q.y, -q.z], 12, q.low ? [.5, 1.6, 1.8] : [1.9, 1.25, .45])
      if (won) for (let i = 0; i < 18; i++) s.puff(gx + Math.sin(i * .35) * R * (1 + won), q.y + Math.cos(i * .35) * R * (1 + won), -q.z - won * speed * .7, .16 * (1 - won * 2), [3, 2, .6], 1, 1)
    }
    for (const b of blocks) {
      const bx = SHAHEEN.mid(-b.z) + b.u, gy = SHAHEEN.ground(bx, -b.z)
      if (b.kind === "tower") s.put(SCENERY.barjeel(), pose(bx, Math.min(0, gy) - .2, -b.z, b.ry, 0, 0, b.k))
      else if (b.kind === "mesa") s.put(SCENERY.mesa(), pose(bx, Math.min(0, gy) - .5, -b.z, b.ry, 0, 0, b.k, b.h, b.k))
      else s.put(SCENERY.arch(), pose(bx, -.6, -b.z, 0, 0, 0, b.k))
    }
    for (const q of flock) {
      const fly = Math.max(0, 46 - (q.z - d)), fx = SHAHEEN.mid(-q.z) + q.u
      for (let i = 0; i < q.n; i++) s.put(SCENERY.bird(), pose(fx + ((i + 1) >> 1) * (i % 2 ? 1 : -1) * 1.1 + fly * .12 * (q.u > 0 ? 1 : -1), q.y + fly * .16 + Math.sin(now * 2 + i) * .2, -q.z - ((i + 1) >> 1) * .9 - fly * .2, 0, 0, Math.sin(now * 13 + i * 2) * .5, 1.4))
    }
    if (tuck > .1) for (let i = 0; i < 26; i++) {
      const a = i * 2.4, o = 2.2 + (i * .37 % 1) * 5, q = (now * 2.6 + i * .137) % 1
      for (let j = 0; j < 4; j++) s.puff(X + Math.sin(a) * o, y + Math.cos(a) * o * .7, z + 4 - (1 - q) * 34 - j * .35, .035, [1, 1, 1], tuck * .22, 1)
    }
    for (let i = 0; i < 40; i++) {
      const q = (i * 17.31 - d * .9) % 60, zz = z - 30 + ((q % 60) + 60) % 60 - 24
      s.puff(X + Math.sin(i * 12.9) * 17 + Math.sin(now * .5 + i) * 1.5, 1 + (i * 3.7 % 11), zz, .05, s.mood.sc, .14, 1)
    }
    E.show(c, s, cam, W, H)
    const wide = Math.min(280, W * .5), bx = W / 2 - wide / 2, by = 64, low = force < .3
    box(c, bx - 4, by - 4, wide + 8, 18, 9, "rgba(10,8,20,.5)")
    if (force > .02) box(c, L(bx + wide * (1 - force), bx), by, wide * force, 10, 5, low && Math.sin(now * 12) > 0 ? "#ff6a55" : low ? "#ff9a55" : "#ffd27a")
    words(c, L("النفَس", "Stamina"), W / 2, by + 27, 14, "#fff3dc")
    for (const p of pops) {
      c.save()
      c.globalAlpha = 1 - p.t / 1.1
      words(c, p.text, W / 2, H * .36 - p.t * 46, 34, p.color, 700)
      c.restore()
    }
    if (hint > 0 && !over) {
      c.save()
      c.globalAlpha = Math.min(1, hint)
      const a = touchy() ? L("اسحب بيسار الشاشة توجّه الشاهين، واضغط يمينها ينقض", "Drag on the left to steer, hold the right to dive") : L("الأسهم أو WASD توجّه الشاهين، ومسطرة المسافة ينقض", "Arrows or WASD steer, Space dives"), q = Math.min(20, W / 27)
      words(c, a, W / 2, H - 78, q, "#fff", 700)
      words(c, L("كل حلقة ترجّع نفَسه، والزرقا فوق الماء بنقطتين", "Every ring restores stamina, blue ones over the water are worth two"), W / 2, H - 48, q * .84, "#ffe6b8")
      c.restore()
    }
    if (over) {
      c.fillStyle = `rgba(8,6,16,${Math.min(.5, over * .4)})`
      c.fillRect(0, 0, W, H)
    }
  }
  g.close = () => ground.drop()
  g.tap = () => {}
  g.peek = () => ({gates, blocks, at: () => [x, y, d], put: (a, b) => { [x, y] = [a, b] }, full: () => force = 1, jump: v => { d += v; next += v }, get force() { return force }})
  return g
}

MENU.falcon = (path, o) => menuOf("falcon", path, o, {
  text: ["شاهين حر بين وديان العلا وأبراج الديرة", "A wild falcon among the valleys and wind towers"],
  picks: [["dawn", "من الفجر", "From dawn"], ["gold", "من الغروب", "From sunset"], ["night", "ليلة قمرا", "Moonlit night"]].map(([k, a, e], i) => ({label: i ? [a, e] : ["طيران", "Fly"], sub: i ? undefined : [a, e], opt: {sky: k}})),
  how: [["توجيه الشاهين", "Steer", "الأسهم أو WASD", "Arrows or WASD"], ["الانقضاض", "Dive", "مسطرة المسافة أو Enter", "Space or Enter"], ["الحلقة الذهبية", "Golden ring", "نقطة ونفَس", "One point and stamina"], ["الحلقة الزرقا", "Blue ring", "نقطتين", "Two points"], ["خمس حلقات ورا بعض", "Five in a row", "نقطة زيادة", "A bonus point"]]
})
theatre("falcon", E => {
  const s = E.scene(), ground = SHAHEEN.land(E, s), perch = sculpt(q => {
    q.cyl(0, 0, 0, .03, 1, "#b98a4a", MT.metal)
    q.lathe([[0, .98], [.05, 1], [.09, 1.05], [.1, 1.1], [.06, 1.13], [0, 1.135]], "#8c2f2a", MT.rug)
    q.tube([[0, .02, 0], [0, -.4, 0]], .02, "#8a5c2a", MT.metal)
  }), Z = -70, X = SHAHEEN.mid(Z) + 9.5, Y = SHAHEEN.ground(X, Z)
  return {
    shots: [13, 11, 10],
    draw(i, u, t, side, tall) {
      if (i === 0) {
        s.mood = MOODS.dawn
        s.spread = [5, 60]
        ground.draw(Z + 30, 7)
        s.put(perch, pose(X, Y, Z))
        s.put(SCENERY.tent(), pose(X + 7.5, Y - .2, Z - 4.5, -1.1))
        s.put(SCENERY.fire(), pose(X - 2.6, Y, Z - 2.4, 0, 0, 0, .8))
        flames(s, X - 2.6, Y + .1, Z - 2.4, t, .7)
        folk(s, "khaled", pose(X + .78, Y, Z - .35, -.7), {t, act: u > 5 && u < 9 ? "reach" : "stand", from: "stand", mix: clamp((u - 5) * 1.4, 0, 1), look: -.55, mood: 1, talk: u > 6 && u < 8 ? .7 : 0})
        const turn = Math.sin(t * .8) * .7 + Math.sin(t * 2.3) * .2
        SHAHEEN.put(s, pose(X, Y + 1.33, Z, .5 + turn * .25, 0, 0, 1.15), {perch: 1, t, look: turn, nod: Math.sin(t * 1.7) * .4, ruffle: u > 9 && u < 10.6 ? Math.abs(Math.sin(u * 16)) : 0})
        return {eye: [X - side * .62 + .1, Y + 1.5, Z + 2.5 - u * .045], at: [X + side * (tall ? 0 : -.72) * -1, Y + 1.38, Z], fov: tall ? .95 : .72, focus: [X, Y + 1, Z]}
      }
      const dive = i === 2, d = 140 + i * 210 + u * (dive ? 34 : 22), z = -d, x = SHAHEEN.mid(z), y = dive ? Math.max(1.7, 22 - u * 3.6) + Math.max(0, u - 6) * 1.1 : 7.5 + Math.sin(u * .6) * 2
      s.mood = dive ? MOODS.gold : MOODS.day
      s.spread = [12, 90]
      ground.draw(z + 12, 8)
      SHAHEEN.put(s, pose(x, y, z, Math.sin(u * .7) * .16, dive && u < 5.6 ? -.42 : .1, Math.sin(u * .7) * .4, 1.8), {t: t * 9, flap: dive && u < 5.6 ? 0 : .8, fold: dive && u < 5.6 ? .62 : 0})
      for (let k = 0; k < 9; k++) s.put(SCENERY.bird(), pose(x + 5 + ((k + 1) >> 1) * (k % 2 ? 1 : -1), y + 2.5 + Math.sin(t * 2 + k) * .15, z - 13 - ((k + 1) >> 1) * .9, 0, 0, Math.sin(t * 13 + k * 2) * .5, 1.3))
      const a = dive ? 1.1 - u * .08 : -1.9 + u * .13
      return {eye: [x + Math.sin(a) * 3.6, Math.max(y + .7 - (dive ? .3 : 0), 1), z + Math.cos(a) * 3.6], at: [x + (tall ? 0 : side * Math.cos(a) * 1.25), y + .15, z - (tall ? 0 : side * Math.sin(a) * 1.25)], fov: tall ? 1.1 : .86, focus: [x, y * .5, z]}
    },
    s
  }
})
