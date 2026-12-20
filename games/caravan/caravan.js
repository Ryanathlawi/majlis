const BEDU = {
  R: 44,
  h(x, z) {
    const r = Math.hypot(x, z), rim = ease(clamp((r - 40) / 26, 0, 1)), lake = Math.hypot((x + 3) / 1.25, z + 2)
    return (noise2(x * .07 + 3, z * .07) - .5) * 1.5 * clamp((lake - 8) / 8, 0, 1) + rim * (9 + duneAt(x, z) * .9 + noise2(x * .03, z * .03) * 10) - 1.5 * ease(clamp((9.2 - lake) / 4, 0, 1))
  },
  hues: [[1, 1, 1], [1.28, 1.24, 1.2], [.74, .6, .5], [1.1, .96, .82], [.5, .4, .36], [1.36, 1.34, 1.32]],
  parts: once(() => {
    const {el, cap, min} = SDF, C = "#c99a66", D = "#a97c4e"
    const body = sculpt(q => {
      const f = p => {
        let d = min(el(p, 0, 1.36, 0, .33, .36, .74), el(p, 0, 1.4, .46, .27, .36, .36), .16)
        d = min(d, el(p, 0, 1.72, -.06, .2, .34, .34), .26)
        d = min(d, el(p, 0, 1.34, -.56, .28, .32, .32), .14)
        d = min(d, cap(p, [0, 1.4, .62], [0, 1.22, .98], .19, .13), .16)
        return min(d, cap(p, [0, 1.22, .98], [0, 1.5, 1.24], .125, .1), .1)
      }
      q.blob(f, [-.5, .85, -1.05], [.5, 2.2, 1.45], .04, p => [p[1] > 1.86 ? D : p[1] < 1.12 ? "#b98a58" : C, MT.cloth])
      q.tube([[0, 1.46, -.86], [0, 1.28, -.98], [0, .98, -.98]], t => .03 - t * .012, D, MT.cloth, 7)
      q.ball(0, .93, -.98, .05, "#6b4a30", MT.cloth, .1)
    })
    const head = sculpt(q => {
      const f = p => {
        let d = min(cap(p, [0, 0, 0], [0, .42, .1], .098, .078), el(p, 0, .52, .17, .095, .1, .15), .08)
        d = min(d, cap(p, [0, .5, .22], [0, .45, .42], .072, .06), .06)
        d = min(d, el(p, 0, .425, .41, .058, .04, .06), .03)
        for (const s of [-1, 1]) d = min(d, el(p, s * .062, .555, .21, .03, .026, .04), .03)
        return d
      }
      q.blob(f, [-.2, -.14, -.16], [.2, .68, .54], .021, p => [p[2] > .41 ? "#b58a5e" : p[1] > .6 ? D : C, MT.cloth])
      for (const s of [-1, 1]) {
        q.ball(s * .083, .55, .2, .024, "#120b09", MT.glass, .026, .03, 12)
        q.tube([[s * .084, .58, .17], [s * .1, .583, .2], [s * .086, .576, .235]], .009, "#4a3020", MT.cloth, 5)
        q.ball(s * .085, .62, .08, .028, D, MT.cloth, .05, .02, 10)
        q.ball(s * .026, .475, .468, .011, "#3a261a", MT.matte, .007, .009, 8)
        q.tube([[s * .07, .52, .33], [s * .088, .53, .16], [s * .06, .6, .06]], .009, "#a3312c", MT.cloth, 5)
      }
      q.tube(Array.from({length: 15}, (_, i) => [Math.sin(i / 14 * TAU) * .076, .485 + Math.cos(i / 14 * TAU) * .07, .33]), .01, "#a3312c", MT.cloth, 5)
      q.tube([[-.032, .425, .455], [0, .42, .468], [.032, .425, .455]], .005, "#5c3d29", MT.matte, 5)
      for (let i = 0; i < 5; i++) q.ball((i - 2) * .035, .4 - Math.abs(i - 2) * -.01, .31, .016, ["#f2c14e", "#2c7a78"][i % 2], MT.cloth, .03, .016, 8)
    })
    const thigh = sculpt(q => {
      q.tube([[0, .08, 0], [0, -.2, .02], [0, -.5, 0]], t => .125 - t * .06, C, MT.cloth, 10)
      q.ball(0, -.5, .01, .068, D, MT.cloth, .075, .07, 10)
    }), shin = sculpt(q => {
      q.tube([[0, 0, 0], [0, -.28, 0], [0, -.5, 0]], t => .056 - Math.sin(t * Math.PI) * .014, C, MT.cloth, 9)
      q.ball(0, -.53, .035, .085, D, MT.cloth, .05, .11, 12)
    })
    const load = v => sculpt(q => {
      const a = ["#a33a34", "#2c6e73", "#7a3a5c"][v], b = ["#f2c14e", "#f0e2c6", "#e59a45"][v]
      q.field(-.48, -.46, .48, .42, 26, 12, (x, z) => 1.06 + Math.sqrt(Math.max(0, .5 - x * x * 1.7)) * 1.2 + Math.max(0, .2 - Math.abs(z) * .5) * (1 - Math.abs(x) * 2) - .16, p => [Math.abs(Math.abs(p[2]) - .33) < .045 || Math.abs(Math.abs(p[0]) - .4) < .04 ? b : a, MT.rug])
      for (const s of [-1, 1]) {
        for (let i = 0; i < 9; i++) q.tube([[s * .485, 1.06, -.42 + i * .1], [s * .5, .92, -.42 + i * .1]], .012, i % 2 ? b : a, MT.cloth, 5)
        q.ball(s * .47, 1.3, -.02, .15, ["#c9a26a", "#8c5a3a", "#b98a4a"][v], MT.rug, .23, .33, 14)
        q.tube([[s * .35, 1.62, .14], [s * .62, 1.3, .14], [s * .4, 1.1, .14]], .014, "#4d3220", MT.matte, 5)
        q.tube([[s * .35, 1.62, -.18], [s * .62, 1.3, -.18], [s * .4, 1.1, -.18]], .014, "#4d3220", MT.matte, 5)
      }
      q.tube([[-.2, 1.9, .26], [0, 2.08, .28], [.2, 1.9, .26]], .03, "#6b4426", MT.wood, 7)
      q.tube([[-.2, 1.9, -.38], [0, 2.08, -.4], [.2, 1.9, -.38]], .03, "#6b4426", MT.wood, 7)
    })
    return {body, head, thigh, shin, load: [load(0), load(1), load(2)]}
  }),
  put(s, M, {t = 0, walk = 0, seed = 0, hue = 0, load = -1, sit = 0, look = 0, lamp = 0, chew = 1} = {}) {
    const b = BEDU.parts(), c = BEDU.hues[hue % 6], go = walk ? 1 : 0, sway = Math.sin(walk * .5) * .035 * go, R = M4.mul(M, pose(0, -sit * .78 + Math.abs(Math.sin(walk)) * .03 * go, 0, 0, Math.sin(walk) * .012 * go, sway)), tt = t + seed * 5.1
    s.put(b.body, R, c)
    const nod = Math.sin(walk + .6) * .07 * go + Math.sin(tt * .7) * .04, H = M4.mul(R, pose(0, 1.48, 1.2, look + Math.sin(tt * .43) * .22 * (1 - go * .6), nod + .02, Math.sin(tt * 3.1) * .02 * chew))
    s.put(b.head, H, c)
    if (load >= 0) s.put(b.load[load % 3], R)
    for (const [i, x, z] of [[0, -.17, .46], [1, .17, .46], [2, -.18, -.54], [3, .18, -.54]]) {
      const p = walk * .5 + (i % 2) * Math.PI + (i > 1 ? -.5 : 0), a = Math.sin(p) * .42 * go, lift = Math.max(0, Math.cos(p)) * go, hip = M4.mul(R, pose(x, 1.12, z, 0, sit ? i < 2 ? -1.35 : 1.2 : -a, 0)), knee = sit ? i < 2 ? 2.8 : -2.75 : lift * .85 * (i < 2 ? 1 : 1) + Math.max(0, a) * .1
      s.put(b.thigh, hip, c)
      s.put(b.shin, M4.mul(hip, pose(0, -.5, 0, 0, knee)), c)
    }
    if (lamp > .05) {
      const L = M4.mul(R, pose(.6, 1.02, .36, 0, Math.sin(walk + tt) * .12, 0, .62))
      s.put(SCENERY.lantern(), L, [1, 1, 1], lamp * .5)
      const p = placed(L)
      s.lamp([p[0], p[1] + .2, p[2]], 6.5, [2.6, 1.5, .6].map(v => v * lamp))
    }
    return {head: placed(M4.mul(H, pose(0, .46, .34))), tail: placed(M4.mul(R, pose(0, 1.32, -.9))), top: M4.mul(R, pose(0, 1.1, -.04))}
  },
  rope(s, a, b) {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .3, (a[2] + b[2]) / 2]
    s.put(BONE(), boneAt(a, m, .013), [.5, .36, .22])
    s.put(BONE(), boneAt(m, b, .013), [.5, .36, .22])
  },
  basket: once(() => sculpt(q => {
    q.lathe([[0, 0], [.3, 0], [.4, .2], [.42, .32], [.38, .32], [.34, .2], [0, .18]], "#c9a26a", MT.rug, {seg: 20})
    const r = seeded(3)
    for (let i = 0; i < 46; i++) {
      const a = r() * TAU, o = Math.sqrt(r()) * .33
      q.at(Math.sin(a) * o, .3 + (.34 - o) * .5 * r() + .02, Math.cos(a) * o, () => q.ball(0, 0, 0, .055, ["#7a2e16", "#a04a1c", "#5e2010", "#c2762a"][i % 4], MT.paint, .085, .055, 8), r() * 6, 1.2, r() * 6)
    }
    q.tube(Array.from({length: 13}, (_, i) => [Math.cos(i / 12 * Math.PI) * .4, .3 + Math.sin(i / 12 * Math.PI) * .38, 0]), .022, "#a87b45", MT.wood, 6)
  })),
  gold: once(() => sculpt(q => {
    q.lathe([[0, 0], [.1, 0], [.12, .03], [.05, .08], [.16, .16], [.21, .3], [.15, .44], [.07, .5], [.1, .55], [0, .66]], "#f2c14e", MT.metal, {seg: 20})
    q.tube([[.18, .24, 0], [.34, .34, 0], [.42, .5, 0], [.47, .5, 0]], t => .035 - t * .016, "#f2c14e", MT.metal, 8)
    q.tube([[-.15, .42, 0], [-.32, .38, 0], [-.3, .2, 0], [-.18, .18, 0]], .02, "#f2c14e", MT.metal, 7)
  })),
  step: once(() => sculpt(q => q.ball(0, 0, 0, 1, "#b98a58", MT.matte, .12, 1.25, 10))),
  blocks: [],
  land(s) {
    if (!BEDU.made) BEDU.made = {
      sand: sculpt(q => q.field(-130, -130, 130, 130, 170, 170, BEDU.h, p => {
        const l = Math.hypot((p[0] + 3) / 1.25, p[2] + 2), g = clamp(1 - Math.abs(l - 9.6) / 2.6, 0, 1) * .8 * noise2(p[0] * .5, p[2] * .5)
        return [lerp3([.9, .68, .43], [.42, .5, .22], g), MT.sand]
      })),
      water: sculpt(q => q.lathe([[12, -.62], [0, -.62]], "#1f7f86", MT.water, {seg: 40, zs: .8}))
    }
    s.fix(BEDU.made.sand, M4.id())
    s.fix(BEDU.made.water, pose(-3, 0, -2))
    const r = seeded(21), out = [], on = (m, x, z, k, ry, rad, sink = 0) => {
      s.fix(m, pose(x, BEDU.h(x, z) - sink, z, ry, 0, 0, k))
      if (rad) out.push([x, z, rad])
    }
    for (let i = 0; i < 17; i++) {
      const a = i / 17 * TAU + r() * .25, q = 10.4 + r() * 2.2
      if (i % 6 === 0) continue
      on(SCENERY.palm(), -3 + Math.sin(a) * q * 1.22, -2 + Math.cos(a) * q, .8 + r() * .45, r() * 6, .5)
    }
    for (const [x, z, k, ry] of [[21, -14, 1, -.6], [27, -6, 1, -1.2], [-29, 14, 1, 1.7]]) on(SCENERY.tent(), x, z, k, ry, 3.4, .05)
    for (const [x, z, ry] of [[-26, -24, .8], [-19, -29, .3]]) on(SCENERY.house(), x, z, 1, ry, 3.4, .15)
    on(SCENERY.barjeel(), -32, -19, 1, .4, 2.3, .15)
    for (const [x, z, k] of [[16, 22, 2.2], [-14, 29, 1.7], [32, 12, 2], [7, -31, 1.5]]) on(SCENERY.rock(), x, z, k, x, k * .95, .25)
    for (let i = 0; i < 26; i++) {
      const a = r() * TAU, q = 46 + r() * 34
      on(i % 3 ? SCENERY.palm() : SCENERY.rock(), Math.sin(a) * q, Math.cos(a) * q, i % 3 ? .8 + r() * .5 : 2 + r() * 2, r() * 6, 0, .3)
    }
    for (let i = 0; i < 8; i++) s.fix(SCENERY.mesa(), pose(Math.sin(i * .8 + .3) * (125 + r() * 30), 2, Math.cos(i * .8 + .3) * (125 + r() * 30), r() * 6, 0, 0, 17 + r() * 14, 13 + r() * 13, 17 + r() * 14))
    for (let i = 0; i < 90; i++) {
      const a = r() * TAU, q = 12 + r() * 50
      on(SCENERY.shrub(), Math.sin(a) * q, Math.cos(a) * q, .6 + r() * .8, r() * 6, 0, .04)
    }
    for (const [x, z] of [[17.6, -10.6], [23, -2.4], [-25.4, 13]]) on(SCENERY.fire(), x, z, 1, 0, .8)
    BEDU.blocks = out
  },
  fires: [[17.6, -10.6], [23, -2.4], [-25.4, 13]],
  glow(s, t, n) {
    for (const [x, z] of BEDU.fires) flames(s, x, BEDU.h(x, z) + .1, z, t + x, .8 + n * .4)
    if (n > .3) for (let i = 0; i < 40; i++) {
      const a = i * 2.4 + Math.sin(t * .3 + i) * .4, q = 9 + (i * 3.7 % 8)
      s.puff(-3 + Math.sin(a) * q * 1.2, .6 + Math.sin(t * .8 + i * 2) * .5 + (i % 4) * .4, -2 + Math.cos(a) * q, .07, [1.6, 2.2, .7], n * Math.max(0, Math.sin(t * 2.2 + i * 1.9)), 1)
    }
  }
}

GAMES.caravan = ({view, ctl, beep, L, opt}) => {
  const E = land(), s = E.scene(), g = {score: 0}, SKY = ["dawn", "day", "gold", "dusk", "night"], first = Math.max(0, SKY.indexOf(opt.sky)), GAP = 2.75
  let path = [], x = 16, z = 4, a = -1.2, want = -1.2, speed = 0, now = 0, n = 3, grown = 3, dates, jar = null, jarAt = 14, pops = [], steps = [], over = 0, crash = null, ready = 1.6, hint = 7, cam = null, walked = 0, marks = 0, tapped = 0
  BEDU.land(s)
  s.spread = [17, 85]
  for (let i = 0; i < 400; i++) path.push([x - Math.sin(a) * i * .1, z - Math.cos(a) * i * .1, a])
  const at = i => path[Math.min(path.length - 1, Math.round(i * GAP * 10))], free = (p, q, m) => Math.hypot(p, q) < 38 && Math.hypot((p + 3) / 1.25, q + 2) > 11.4 && BEDU.blocks.every(b => Math.hypot(b[0] - p, b[1] - q) > b[2] + m), clear = (p, q) => Array.from({length: Math.ceil(n)}, (_, i) => at(i)).every(c => Math.hypot(c[0] - p, c[1] - q) > 3)
  const place = near => {
    for (let i = 0; i < 400; i++) {
      const k = Math.random() * TAU, o = near + Math.random() * 16, p = i < 200 ? x + Math.sin(k) * o : (Math.random() - .5) * 72, q = i < 200 ? z + Math.cos(k) * o : (Math.random() - .5) * 72
      if (free(p, q, 1.6) && clear(p, q)) return [p, q, now]
    }
    return [20, 2, now]
  }
  dates = place(8)
  const pop = (text, p, color) => pops.push({text, p: [...p], color, t: 0})
  g.tap = (u, v) => {
    if (!g.VP) return
    const h = onScreen(g.VP, [x, 1, z], view.W, view.H)
    if (h) [want, tapped] = [Math.atan2(u - h[0], v - h[1]), 1]
  }
  g.step = dt => {
    now += dt
    E.pace(dt)
    pops = pops.filter(p => (p.t += dt) < 1.2)
    if (over) {
      over += dt
      if (over > 1.8) g.over = true
      return
    }
    if (ready > 0) return ready -= dt
    hint -= dt
    const k = ctl(0, 1), m = Math.hypot(k.x, k.y)
    if (m > .3) {
      want = Math.atan2(k.x, k.y)
      tapped = 0
    }
    const top = (4.3 + Math.min(3.4, g.score * .085)) * (k.a ? 1.45 : 1)
    speed += (top - speed) * Math.min(1, dt * 3)
    a = angle(a + clamp(angle(want - a), -2.75 * dt, 2.75 * dt))
    let p = x + Math.sin(a) * speed * dt, q = z + Math.cos(a) * speed * dt
    const lake = Math.hypot((p + 3) / 1.25, q + 2)
    for (const b of [...BEDU.blocks, ...lake < 9.4 ? [[-3, -2, 0]] : []]) {
      const o = Math.hypot(p - b[0], q - b[1]), rad = b[2] + .9
      if (b[2] ? o >= rad : lake >= 9.4) continue
      const ux = (p - b[0]) / o, uz = (q - b[1]) / o
      if (b[2]) [p, q] = [b[0] + ux * rad, b[1] + uz * rad]
      else [p, q] = [p + ux * speed * dt, q + uz * speed * dt]
      const side = Math.sign(Math.sin(a) * uz * -1 + Math.cos(a) * ux) || 1
      a = angle(a + side * dt * 2.2)
      if (tapped) want = a
    }
    const o = Math.hypot(p, q)
    if (o > 42) {
      p *= 42 / o
      q *= 42 / o
      a = angle(a + Math.sign(angle(Math.atan2(-p, -q) - a)) * dt * 3)
      if (tapped) want = a
    }
    const d = Math.hypot(p - x, q - z)
    walked += d
    for (let i = Math.hypot(p - path[0][0], q - path[0][1]); i >= .1; i -= .1) {
      const t = path[0], l = Math.hypot(p - t[0], q - t[1]) || 1
      path.unshift([t[0] + (p - t[0]) * .1 / l, t[1] + (q - t[1]) * .1 / l, a])
    }
    path.length = Math.min(path.length, Math.ceil((n + 4) * GAP * 10) + 400)
    ;[x, z] = [p, q]
    grown += (n - grown) * Math.min(1, dt * 1.5)
    marks += d
    if (marks > .55) {
      marks = 0
      const c = at(Math.max(0, n - 1)), e = Math.random() < .5 ? -.18 : .18
      steps.push([c[0] + Math.cos(c[2]) * e, c[1] - Math.sin(c[2]) * e, c[2]])
      if (steps.length > 260) steps.shift()
    }
    if (Math.hypot(dates[0] - x, dates[1] - z) < 1.75) {
      g.score++
      n++
      pop("+1", [dates[0], 2.4, dates[1]], "#ffe08a")
      ;[0, 4, 7].forEach((v, i) => conf.sfx && note(440 * 2 ** ((v + g.score % 12) / 12), .5, .035, "triangle", .004, i * .06))
      dates = place(9)
    }
    if (!jar && now > jarAt) jar = [...place(12), 9]
    if (jar) {
      jar[3] -= dt
      if (Math.hypot(jar[0] - x, jar[1] - z) < 1.7) {
        g.score += 3
        pop(L("+3 دلة ذهب", "+3 golden dallah"), [jar[0], 2.6, jar[1]], "#ffd04a")
        ;[0, 5, 9, 12].forEach((v, i) => conf.sfx && note(587 * 2 ** (v / 12), .7, .03, "sine", .004, i * .07))
        jar[3] = 0
      }
      if (jar[3] <= 0) [jar, jarAt] = [null, now + 16]
    }
    for (let i = 2; i < n; i++) {
      const c = at(i)
      if (Math.hypot(c[0] - x - Math.sin(a) * .8, c[1] - z - Math.cos(a) * .8) > .95) continue
      over = .001
      crash = c
      speed = 0
      beep(120, .5)
      pop(L("صدمت في جمالك", "You bumped your own camels"), [x, 3.4, z], "#ff9a86")
      return
    }
  }
  g.draw = (c, t) => {
    const {W, H} = view, tall = H > W, sky = first + now / 62, i = Math.floor(sky)
    s.clear()
    s.t = now
    s.mood = mixMood(MOODS[SKY[i % 5]], MOODS[SKY[(i + 1) % 5]], ease(clamp((sky - i - .6) / .4, 0, 1)))
    const night = clamp(s.mood.star, 0, 1)
    BEDU.glow(s, now, night)
    const y = BEDU.h(x, z), zoom = (1 + Math.min(.55, n * .014)) * (tall ? 1.35 : 1), eye = [x * .94 + Math.sin(a) * 1.4, y + 8.2 * zoom, z * .97 + 10.4 * zoom + Math.cos(a) * .8], look = [x + Math.sin(a) * 2.2, y + .6, z + Math.cos(a) * 1.6 - 2.2]
    cam ||= {eye, look}
    cam.eye = lerp3(cam.eye, eye, .05)
    cam.look = lerp3(cam.look, look, .07)
    let last = null
    for (let j = 0; j < n; j++) {
      const q = at(j), e = path[Math.min(path.length - 1, Math.round(j * GAP * 10) + 6)], f = path[Math.max(0, Math.round(j * GAP * 10) - 6)], cy = BEDU.h(q[0], q[1]), face = Math.atan2(f[0] - e[0], f[1] - e[1]) || q[2], tilt = Math.atan2(BEDU.h(e[0], e[1]) - BEDU.h(f[0], f[1]), 1.2), k = clamp(grown - j, .05, 1)
      const b = BEDU.put(s, pose(q[0], cy, q[1], j ? face : a, tilt * .7, 0, k * (j ? 1 : 1.08)), {t: now, walk: over || ready > 0 ? 0 : walked * 3.1 - j * 1.3, seed: j, hue: j ? j * 5 + (j >> 2) : 1, load: j ? j : 0, lamp: night, look: j ? 0 : clamp(angle(want - a), -.6, .6)})
      if (!j) folk(s, "hamad", M4.mul(b.top, pose(0, .18, -.02)), {t: now, sit: 1, act: "hold", mood: over ? -1 : 1, look: clamp(angle(want - a), -.7, .7)})
      if (last && k > .7) BEDU.rope(s, last, b.head)
      last = b.tail
      if (!over && speed > 1 && j % 2 === 0) s.puff(q[0] - Math.sin(face) * .5 + Math.sin(now * 9 + j) * .2, cy + .12 + (now * 1.5 + j * .3) % 1 * .3, q[1] - Math.cos(face) * .5, .22 + (now * 1.5 + j * .3) % 1 * .3, [.85, .66, .45].map(v => v * (1 - night * .8)), .16 * (1 - (now * 1.5 + j * .3) % 1))
    }
    for (const p of steps) s.put(BEDU.step(), pose(p[0], BEDU.h(p[0], p[1]) + .002, p[1], p[2], 0, 0, .085), [.8, .76, .72])
    const bob = Math.sin(now * 2.6) * .1, born = ease(clamp((now - dates[2]) * 2.4, 0, 1)), dy = BEDU.h(dates[0], dates[1])
    s.put(BEDU.basket(), pose(dates[0], dy + .3 + bob, dates[1], now * .8, 0, 0, 1.5 * born))
    s.lamp([dates[0], dy + 1.6, dates[1]], 6, [1.7, 1.1, .4].map(v => v * (.5 + night)))
    for (let j = 0; j < 14; j++) {
      const p = (now * .5 + j / 14) % 1
      s.puff(dates[0] + Math.sin(j * 2.4 + now) * .7, dy + p * 3.2, dates[1] + Math.cos(j * 2.4 + now) * .7, .075, [3, 2, .7], (1 - p) * .8, 1)
    }
    if (jar) {
      const jy = BEDU.h(jar[0], jar[1]), k = Math.min(1, jar[3] * 1.5) * (jar[3] < 3 ? .85 + Math.abs(Math.sin(now * 8)) * .25 : 1)
      s.put(BEDU.gold(), pose(jar[0], jy + .5 + bob, jar[1], now * 1.6, 0, 0, 1.7 * k), [1, 1, 1], .25)
      s.lamp([jar[0], jy + 1.8, jar[1]], 8, [3, 2.1, .7])
    }
    const VP = g.VP = E.show(c, s, {eye: cam.eye, at: cam.look, focus: [x, y, z - 2], fov: .88}, W, H), far = onScreen(VP, [dates[0], dy + 1, dates[1]], W, H)
    if (!far || far[0] < 30 || far[0] > W - 30 || far[1] < 70 || far[1] > H - 30) {
      const q = Math.atan2(dates[1] - z, dates[0] - x), px = W / 2 + Math.cos(q) * (W / 2 - 46), py = H / 2 + Math.sin(q) * (H / 2 - 60)
      c.save()
      c.translate(px, clamp(py, 84, H - 46))
      disc(c, 0, 0, 22, "rgba(20,12,18,.6)")
      c.rotate(q)
      poly(c, "#ffd27a", 13, 0, -6, -9, -6, 9)
      c.restore()
    }
    for (const p of pops) {
      const q = onScreen(VP, [p.p[0], p.p[1] + p.t * 1.2, p.p[2]], W, H)
      if (!q) continue
      c.save()
      c.globalAlpha = Math.min(1, (1.2 - p.t) * 2)
      c.shadowColor = "#000a"
      c.shadowBlur = 10
      words(c, p.text, clamp(q[0], 110, W - 110), q[1], 28, p.color, 700)
      c.restore()
    }
    if (hint > 0 && !over) {
      c.save()
      c.globalAlpha = Math.min(1, hint)
      words(c, touchy() ? L("اضغط المكان اللي تبي القافلة تروح له", "Tap where you want the caravan to go") : L("الأسهم أو WASD للاتجاه، ومسطرة المسافة تسرّع", "Arrows or WASD to steer, Space to hurry"), W / 2, H - 78, Math.min(20, W / 26), "#fff", 700)
      words(c, L("كل سلة تمر تضم جمل للقافلة، لا تقطع طريقك على جمالك", "Every basket of dates adds a camel, do not cut across your own line"), W / 2, H - 48, Math.min(17, W / 30), "#ffe6b8")
      c.restore()
    }
    if (over) {
      c.fillStyle = `rgba(10,6,14,${Math.min(.5, over * .35)})`
      c.fillRect(0, 0, W, H)
    }
  }
  g.close = () => s.drop()
  g.peek = () => ({at: () => [x, z, a], dates: () => dates, n: () => n, blocks: BEDU.blocks, body: i => at(i), grow: v => { n += v; g.score += v }, skip: v => now += v})
  return g
}

MENU.caravan = (path, o) => menuOf("caravan", path, o, {
  text: ["اجمع التمر وكبّر قافلتك حول الواحة", "Gather dates and grow your caravan around the oasis"],
  picks: [["dawn", "من الفجر", "From dawn"], ["gold", "وقت الغروب", "At sunset"], ["night", "تحت النجوم", "Under the stars"]].map(([k, a, e], i) => ({label: i ? [a, e] : ["المسير", "Set out"], sub: i ? undefined : [a, e], opt: {sky: k}})),
  how: [["الاتجاه", "Direction", "الأسهم أو WASD", "Arrows or WASD"], ["تسريع", "Hurry", "مسطرة المسافة أو Enter", "Space or Enter"], ["سلة التمر", "Date basket", "نقطة وجمل جديد", "A point and a new camel"], ["الدلة الذهبية", "Golden dallah", "ثلاث نقاط بدون جمل", "Three points, no camel"], ["انتبه", "Careful", "لا تصدم في جمالك", "Do not hit your camels"]]
})
theatre("caravan", E => {
  const s = E.scene()
  BEDU.land(s)
  return {
    s, shots: [14, 14, 12],
    draw(i, u, t, side, tall) {
      if (i === 1) {
        const x = 18.4, z = -8.4, y = (a, b) => BEDU.h(a, b)
        s.mood = MOODS.night
        s.spread = [8, 50]
        BEDU.glow(s, t, 1)
        for (const [who, a, b, ry, act, m] of [["hamad", 16.2, -9.6, 1.9, "talk", 1], ["salem", 17.2, -8.9, 2.9, "stand", .6], ["saad", 18.9, -9.3, -2.3, u % 6 < 3 ? "cheer" : "stand", 1]]) folk(s, who, pose(a, y(a, b) + (act === "talk" ? 0 : 0), b, ry), {t, act, talk: who === "hamad" ? .8 : 0, mood: m, seed: a})
        BEDU.put(s, pose(13.4, y(13.4, -12.4), -12.4, 1.1), {t, sit: 1, load: 0, hue: 1, seed: 1, lamp: 1})
        BEDU.put(s, pose(21, y(21, -8), -8, -2.2), {t, sit: 1, load: 1, hue: 2, seed: 2})
        BEDU.put(s, pose(12.5, y(12.5, -8.6), -8.6, 1.5), {t, load: 2, hue: 5, seed: 3, look: Math.sin(t * .4) * .5})
        const a = .25 + u * .02
        return {eye: [x + Math.sin(a) * 7.4, 1.9, z + Math.cos(a) * 7.4], at: [17.4 + side * (tall ? 0 : 2.2), 1.5, -10], fov: .82, focus: [17.5, 0, -10]}
      }
      const R = i ? 21 : 20.5, w = 1.15, k = (i ? 1 : -1) * .05, base = (i ? -.5 : .35) + u * k
      s.mood = i ? MOODS.dawn : MOODS.gold
      s.spread = i ? [16, 80] : [13, 75]
      BEDU.glow(s, t, 0)
      let last = null, lead
      for (let j = 0; j < 9; j++) {
        const a = base - Math.sign(k) * j * 2.75 / R, x = Math.sin(a) * R, z = Math.cos(a) * R, ry = a + Math.sign(k) * Math.PI / 2
        const b = BEDU.put(s, pose(x, BEDU.h(x, z), z, ry), {t, walk: u * Math.abs(k) * R * 3.1 * w - j * 1.3 + 20, seed: j, hue: j * 5 + 1, load: j})
        if (!j) {
          lead = [x, z, ry]
          folk(s, "hamad", M4.mul(b.top, pose(0, .18, -.02)), {t, sit: 1, act: "hold", mood: 1})
        }
        if (last) BEDU.rope(s, last, b.head)
        last = b.tail
      }
      const [x, z, ry] = lead, fx = Math.sin(ry), fz = Math.cos(ry)
      if (i) return {eye: [x + 2 - fx * 4, 13 - u * .35, z + 12], at: [x - fx * 5 + side * (tall ? 0 : 5), .6, z - fz * 5 - 1], fov: .8, focus: [x - fx * 5, 0, z - fz * 5]}
      const q = [x + fx * (5.4 - u * .16) + fz * -2.6, BEDU.h(x, z) + 1.05, z + fz * (5.4 - u * .16) + fx * 2.6], d = [x - fx * 2 - q[0], z - fz * 2 - q[2]], l = Math.hypot(...d)
      return {eye: q, at: [x - fx * 2 - d[1] / l * side * (tall ? 0 : 1.9), 1.95, z - fz * 2 + d[0] / l * side * (tall ? 0 : 1.9)], fov: .86, focus: [x - fx * 5, 0, z - fz * 5]}
    }
  }
})
