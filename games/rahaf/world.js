STAR.beats = {
  flat: {w: 12, g: [[0, 13]], f: [[7]]},
  hills: {w: 20, g: [[0, 13], [4, 12], [8, 11], [13, 12], [17, 13]], p: [[7, 9, 12]], f: [[10], [15], [11, 4]]},
  gap: {w: 13, g: [[0, 13], [4, -1], [9, 13]], f: [[6, 7]]},
  isles: {w: 24, g: [[0, 13], [4, -1], [21, 13]], p: [[11, 6, 8], [9, 11, 12], [11, 15, 17]], f: [[11, 4], [17, 7]]},
  stones: {w: 33, g: [[0, 13], [4, -1], [8, 12], [11, -1], [15, 11], [18, -1], [22, 12], [25, -1], [29, 13]], f: [[13, 6], [20, 6]]},
  ferry: {w: 26, g: [[0, 13], [4, -1], [22, 13]], m: [[12, 5, 3, 12, 0, 6]], f: [[13, 7]]},
  risers: {w: 30, g: [[0, 13], [4, -1], [26, 13]], m: [[12, 6, 2, 0, -3, 4], [9, 11, 2, 0, 3, 3.6], [12, 16, 2, 0, -3, 4.2], [9, 21, 2, 0, 3, 3.8]], f: [[14, 5]]},
  lift: {w: 20, g: [[0, 13], [8, 4], [14, 13]], m: [[13, 5, 2, 0, -8, 6]], f: [[11], [17]]},
  crumbs: {w: 28, g: [[0, 13], [4, -1], [25, 13]], x: [[12, 6, 7], [11, 10, 11], [11, 14, 15], [12, 18, 19], [12, 22, 23]], f: [[13, 6]]},
  bounce: {w: 18, g: [[0, 13], [7, 5], [13, 13]], o: [["U", 4]], f: [[10], [15]]},
  perch: {w: 22, g: [[0, 13], [6, 11], [10, 9], [15, 11], [19, 13]], f: [[12], [8], [17]]},
  leap: {w: 16, g: [[0, 13], [4, -1], [11, 13]]},
  hops: {w: 35, g: [[0, 13], [4, -1], [11, 12], [14, -1], [21, 12], [24, -1], [31, 13]], f: [[17, 6]]},
  climb: {w: 20, g: [[0, 13], [7, 4], [10, 13]], f: [[16]]},
  chimney: {w: 24, g: [[0, 13], [6, 7], [8, 13], [11, 4], [14, 13]], f: [[19]]},
  gusts: {w: 26, g: [[0, 13], [4, -1], [22, 13]], o: [["A", 6], ["A", 12], ["A", 18]], f: [[15, 4]]},
  rest: {w: 12, g: [[0, 13]], o: [["B", 6]]},
  relic: {w: 12, g: [[0, 13]], o: [["D", 6, null, "climb"]]}
}

STAR.pave = R => {
  Object.assign(R, {g: [], p: [], m: null, mv: [], x: [], o: [["L", 1]]})
  let at = 0
  for (const [name, foes = ""] of R.way) {
    const b = STAR.beats[name]
    R.g.push(...b.g.map(([c, top]) => [c + at, top]))
    R.p.push(...(b.p || []).map(([r, a, z]) => [r, a + at, z + at]))
    R.x.push(...(b.x || []).map(([r, a, z]) => [r, a + at, z + at]))
    R.mv.push(...(b.m || []).map(([r, c, ...q]) => [r, c + at, ...q]))
    R.o.push(...(b.o || []).map(([k, c, ...q]) => [k, c + at, ...q]), ...[...foes].flatMap((k, i) => k === "-" ? [] : [[k, b.f[i][0] + at, b.f[i][1]]]))
    if (R.prop && name !== "relic") R.o.push([R.prop, at + 2])
    at += b.w
  }
  R.o.push(["R", at - 2])
}

Object.assign(STAR.rooms, {
  trail: {ch: 1, n: ["درب القوافل", "The Caravan Trail"], l: "dunes", r: "ridge", prop: "P", way: [["flat", "c"], ["hills", "cj"], ["gap"], ["isles", "f"], ["flat", "j"], ["rest"], ["ferry"], ["perch", "jcc"], ["crumbs"], ["hills", "jcf"]]},
  gorge: {ch: 1, n: ["ممر الهبوب", "The Windy Gorge"], l: "ridge", r: "crater", way: [["flat", "j"], ["stones", "f"], ["bounce", "c"], ["hills", "-jf"], ["crumbs", "f"], ["perch", "jcj"], ["risers"], ["flat", "j"], ["rest"]]},
  veins: {ch: 2, theme: "cave", n: ["ممر الكريستال", "The Crystal Vein"], l: "under", r: "hall", prop: "K", way: [["flat", "s"], ["crumbs"], ["hills", "sj"], ["lift", "cs"], ["rest"], ["isles", "f"], ["perch", "sjc"], ["bounce", "js"], ["risers", "f"], ["flat", "s"]]},
  roots: {ch: 2, theme: "cave", n: ["جذور المدينة", "Roots of the City"], l: "hall", r: "deep", prop: "K", way: [["flat", "j"], ["leap"], ["perch", "scj"], ["hops"], ["lift", "sj"], ["rest"], ["ferry", "f"], ["crumbs", "f"], ["leap"], ["hills", "sjf"], ["hops", "f"], ["rest"]]},
  roofs: {ch: 3, theme: "salt", n: ["سطوح الملح", "The Salt Roofs"], l: "salt1", r: "salt2", way: [["flat", "g"], ["relic"], ["climb", "g"], ["hops"], ["chimney", "s"], ["rest"], ["hills", "gj"], ["risers", "f"], ["climb", "g"], ["crumbs", "f"], ["flat", "g"]]},
  mine: {ch: 3, theme: "salt", n: ["منجم الملح", "The Salt Mine"], l: "salt2", r: "salt3", way: [["perch", "gsj"], ["chimney", "g"], ["leap"], ["ferry", "f"], ["climb", "s"], ["rest"], ["flat", "g"], ["hops", "f"], ["lift", "sg"], ["crumbs"], ["hills", "gsf"], ["rest"]]},
  grove: {ch: 4, theme: "oasis", n: ["غابة النخل", "The Palm Grove"], l: "oasis1", r: "oasis2", prop: "P", way: [["flat", "w"], ["isles", "fw"], ["bounce", "jg"], ["hops", "w"], ["perch", "sjg"], ["rest"], ["climb", "g"], ["risers", "w"], ["stones", "fw"], ["chimney", "j"], ["flat", "g"]]},
  glass: {ch: 4, theme: "oasis", n: ["البحيرة الساكنة", "The Still Lake"], l: "oasis2", r: "oasis3", prop: "P", way: [["hills", "gjw"], ["ferry", "w"], ["crumbs", "w"], ["climb", "s"], ["isles", "ww"], ["rest"], ["leap"], ["lift", "gj"], ["hops", "f"], ["perch", "wsg"], ["risers", "w"], ["rest"]]},
  gale: {ch: 5, theme: "storm", n: ["وادي الهبوب", "The Howling Valley"], l: "storm1", r: "storm2", way: [["flat", "g"], ["gusts", "v"], ["hills", "gjv"], ["climb", "s"], ["gusts", "v"], ["perch", "sgj"], ["rest"], ["hops", "v"], ["chimney", "g"], ["crumbs", "v"], ["gusts"], ["flat", "g"]]},
  dark: {ch: 5, theme: "storm", n: ["ممر العتمة", "The Dark Pass"], l: "storm2", r: "storm3", way: [["stones", "vv"], ["bounce", "gs"], ["gusts", "v"], ["hops", "v"], ["rest"], ["risers", "w"], ["climb", "g"], ["ferry", "v"], ["hills", "ggv"], ["gusts", "v"], ["chimney", "s"], ["rest"]]},
  cliffs: {ch: 6, theme: "sky", n: ["الجرف المتجمد", "The Frozen Cliffs"], l: "peak1", r: "peak2", way: [["climb", "g"], ["crumbs", "v"], ["perch", "wsg"], ["gusts", "v"], ["chimney", "g"], ["rest"], ["hops", "w"], ["risers", "v"], ["climb", "s"], ["stones", "vw"], ["flat", "g"]]},
  aurora: {ch: 6, theme: "sky", n: ["جسر الأضواء", "The Bridge of Lights"], l: "peak2", r: "gate", way: [["isles", "ww"], ["gusts", "v"], ["hops", "v"], ["lift", "gs"], ["crumbs", "w"], ["rest"], ["chimney", "g"], ["risers", "w"], ["hops", "v"], ["hills", "ggv"], ["ferry", "v"], ["rest"]]},
  gate: {ch: 6, theme: "sky", n: ["باب السما", "The Gate of the Sky"], l: "aurora", r: "peak3", g: [[0, 13]], p: [[11, 9, 12], [11, 24, 27]], o: [["L", 1], ["R", 36]]}
})

STAR.foes = {
  c: {hp: 3, w: 40, h: 26},
  f: {hp: 2, w: 34, h: 34, air: 1},
  j: {hp: 3, w: 36, h: 34},
  s: {hp: 4, w: 36, h: 46},
  g: {hp: 5, w: 38, h: 62},
  w: {hp: 3, w: 34, h: 38, air: 1},
  v: {hp: 3, w: 46, h: 30, air: 1}
}

STAR.think = (e, dt, k) => {
  const p = k.p, dx = p.x - e.x, dy = p.y - 40 - (e.y - e.h / 2), d = Math.hypot(dx, dy) || 1, sp = k.sp, calm = e.hit <= 0
  const walk = v => {
    if (calm) e.vx = Math.sign(e.vx || 1) * v
    e.vy = Math.min(e.vy + k.G * dt, 900)
    const s = Math.sign(e.vx)
    k.move(e, dt)
    const c = Math.floor((e.x + s * 24) / k.T), r = Math.floor(e.y / k.T)
    if (e.wall || e.ground && !k.solid(c, r) && k.tile(c, r) !== "=") { e.vx = -s * v; return 1 }
  }
  e.cd -= dt
  if (e.k === "j") {
    e.vy = Math.min(e.vy + k.G * dt, 900)
    if (e.ground) {
      if (calm) e.vx = 0
      if (e.cd <= 0 && Math.abs(dx) < 400) {
        Object.assign(e, {vx: Math.sign(dx) * Math.min(230, Math.abs(dx) * 1.5) * sp, vy: -780, cd: 1.1 / sp})
        k.fx.add(e.x, e.y, 6, "#a8875c", 70, .4, 2)
      }
    }
    const c = Math.floor((e.x + Math.sign(e.vx) * 30) / k.T)
    if (e.vx && k.tile(c, 14) === "^") e.vx = 0
    k.move(e, dt)
  } else if (e.k === "s") {
    e.vy = Math.min(e.vy + k.G * dt, 900)
    e.vx = 0
    k.move(e, dt)
    e.face = Math.sign(dx) || 1
    if (e.cd <= 0 && d < 480) {
      e.cd = 2.1 / sp
      k.shot({x: e.x, y: e.y - 44, vx: Math.max(-420, Math.min(420, dx / .8)), vy: -640, col: "#b6e08a"})
      k.tone(300, .16, .03, "triangle", 180)
    }
  } else if (e.k === "g") {

    e.q -= dt
    if (e.st === "walk") {
      walk(55 * sp)
      if (e.cd <= 0 && Math.abs(dy) < 60 && Math.abs(dx) < 320) Object.assign(e, {st: "wind", q: .5 / sp, dir: Math.sign(dx)})
    } else if (e.st === "wind") {
      e.vx = e.dir * .01
      if (e.q <= 0) { Object.assign(e, {st: "rush", q: .75}); k.thud(.05) }
    } else {
      e.vx = e.dir * 430 * sp
      if (walk(430 * sp) || e.q <= 0) Object.assign(e, {st: "walk", cd: 1.5, vx: e.dir * 50})
    }
  } else if (e.k === "w") {
    if (calm) {
      e.vx += ((d < 420 ? -dx / d * 40 * (d < 200 ? 2 : -.6) : e.x0 + Math.sin(e.t * .7) * 80 - e.x) - e.vx) * dt * 2
      e.vy = e.y0 + Math.sin(e.t * 1.6) * 26 - e.y
    }
    e.x += e.vx * dt
    e.y += e.vy * dt
    if (e.cd <= 0 && d < 440) {
      e.cd = 2.5 / sp
      k.shot({x: e.x, y: e.y - 18, vx: dx / d * 200 * sp, vy: dy / d * 200 * sp, g: 0, life: 3.4, r: 9, col: "#9fd8ff", lit: 1})
      k.tone(620, .3, .02, "sine", 420)
    }
  } else if (e.k === "v") {
    e.q -= dt
    if (e.q > 0) {
      if (e.y > p.y - 6) e.q = 0
    } else if (calm) {
      e.vx = e.x0 + Math.sin(e.t * .9) * 120 - e.x
      e.vy = (e.y0 + Math.sin(e.t * 2) * 16 - e.y) * 1.6
      if (e.cd <= 0 && Math.abs(dx) < 210 && dy > 40) {
        Object.assign(e, {q: .9, cd: 2.3 / sp, vx: dx / d * 520 * sp, vy: dy / d * 520 * sp})
        k.tone(900, .25, .03, "triangle", 520)
      }
    }
    e.x += e.vx * dt
    e.y += e.vy * dt
  } else if (e.k === "c") walk(70 * sp)
  else {
    if (calm && d < 300) {
      e.vx += (dx / d * 130 * sp - e.vx) * dt * 1.6
      e.vy += (dy / d * 130 * sp - e.vy) * dt * 1.6
    } else if (calm) {
      e.vx = e.x0 + Math.sin(e.t * .7) * 90 - e.x
      e.vy = e.y0 + Math.sin(e.t * 1.3) * 30 - e.y
    }
    e.x += e.vx * dt
    e.y += e.vy * dt
  }
}

STAR.beast = (c, e, k) => {
  const PI = Math.PI, hit = e.flash > 0, f = a => hit ? "#fff" : a, s = e.face || Math.sign(e.vx) || 1, t = e.t
  const path = (pts, fill) => {
    c.fillStyle = fill
    c.beginPath()
    pts.forEach(([x, y, a, b], i) => i ? a == null ? c.lineTo(x, y) : c.quadraticCurveTo(x, y, a, b) : c.moveTo(x, y))
    c.closePath()
    c.fill()
  }
  if (e.k === "j") {
    const up = e.ground ? Math.max(0, 1 - Math.max(0, e.cd) * 2) * 6 : -6
    c.scale(s, 1)
    c.lineCap = "round"
    c.strokeStyle = "#1a1230"
    c.lineWidth = 4
    for (const x of [-12, 10]) {
      c.beginPath()
      c.moveTo(x * .6, -14 + up)
      c.lineTo(x - 8, -22 + up)
      c.lineTo(x, 0)
      c.stroke()
    }
    path([[-19, -14 + up], [-18, -36 + up, 2, -36 + up], [22, -34 + up, 22, -16 + up], [6, -6 + up, -19, -14 + up]], f("#4a2f52"))
    path([[-15, -22 + up], [-8, -34 + up, 4, -32 + up], [2, -24 + up, -15, -22 + up]], f("#7a4a6e"))
    k.glow(c, 14, -22 + up, 14, "rgba(255,120,90,A)", .7)
    disc(c, 14, -22 + up, 3, "#ffb09a")
  } else if (e.k === "s") {
    const o = Math.max(0, .35 - Math.max(0, e.cd)) * 20
    c.lineCap = "round"
    c.strokeStyle = f("#2e4a36")
    c.lineWidth = 7
    c.beginPath()
    c.moveTo(0, 0)
    c.quadraticCurveTo(-6 * s + Math.sin(t * 2) * 2, -14, 0, -28)
    c.stroke()
    for (const x of [-1, 1]) path([[0, 0], [x * 14, -14, x * 24, -4], [x * 12, 0, 0, 0]], f("#3d6b48"))
    for (let i = 0; i < 5; i++) {
      const a = -PI / 2 + (i - 2) * (.42 + o * .04)
      c.save()
      c.translate(0, -30)
      c.rotate(a + PI / 2)
      path([[-5, 0], [-9, -13, 0, -20], [9, -13, 5, 0]], f(i % 2 ? "#8a3a5a" : "#b04e6e"))
      c.restore()
    }
    k.glow(c, 0, -36, 18, "rgba(190,240,130,A)", .4 + o * .05)
    disc(c, 0, -34, 5 + o * .4, "#d9f5a0")
  } else if (e.k === "g") {
    const w = e.st === "wind" ? -.22 : e.st === "rush" ? .3 : 0, d = e.st === "walk" ? s : e.dir, st = Math.sin(t * (e.st === "rush" ? 24 : 8)) * 6
    c.scale(d, 1)
    c.rotate(w)
    for (const x of [-1, 1]) path([[x * 7 - 5, -18], [x * 7 + 5, -18], [x * 7 + 4 + x * st, 0], [x * 7 - 5 + x * st, 0]], f("#2c2740"))
    path([[-17, -14], [-20, -44, -9, -54], [0, -58, 10, -54], [20, -42, 16, -14]], f("#8e87a6"))
    path([[-12, -18], [-13, -40, -5, -50], [-2, -30, -4, -18]], f("#b9b3cc"))
    path([[-9, -52], [-10, -70, 2, -72], [14, -70, 12, -52]], f("#6b6484"))
    c.fillStyle = "#16121f"
    c.fillRect(1, -64, 11, 5)
    k.glow(c, 8, -62, 14, "rgba(255,90,70,A)", e.st === "walk" ? .5 : 1)
    c.fillStyle = "#ff9a80"
    c.fillRect(5, -63, 5, 3)
    c.strokeStyle = f("#d8d3e6")
    c.lineWidth = 4
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(-10, -34)
    c.lineTo(38, -36)
    c.stroke()
    path([[36, -42], [54, -36], [36, -30]], f("#f4f0ff"))
  } else if (e.k === "w") {
    k.glow(c, 0, -18, 46, "rgba(130,200,255,A)", .5 + Math.sin(t * 4) * .1)
    c.strokeStyle = f("rgba(140,200,235,.6)")
    c.lineWidth = 3
    c.lineCap = "round"
    for (let i = -2; i <= 2; i++) {
      c.beginPath()
      c.moveTo(i * 5, -14)
      c.quadraticCurveTo(i * 7 + Math.sin(t * 4 + i) * 6, 2, i * 6 + Math.sin(t * 3 + i) * 8, 16)
      c.stroke()
    }
    path([[-17, -14], [-18, -40, 0, -40], [18, -40, 17, -14], [8, -8, 0, -14], [-8, -8, -17, -14]], f("#3a6f92"))
    path([[-11, -22], [-10, -36, 0, -36], [-2, -26, -11, -22]], f("#8fd0ee"))
    for (const x of [-6, 6]) disc(c, x, -20, 3, "#f2fbff")
  } else if (e.k === "v") {
    const dive = e.q > 0, w = dive ? .9 : Math.sin(t * 8) * .7
    if (dive) c.rotate(Math.atan2(e.vy, e.vx) - (s > 0 ? 0 : PI))
    c.scale(s, 1)
    for (const z of [1, .7]) path([[4, -14], [-8, -20 - w * 22 * z, -34 * z, -18 - w * 26 * z], [-26 * z, -10, -20 * z, -6], [-10, -6, 4, -8]], f(z === 1 ? "#4d443c" : "#6d6154"))
    path([[-16, -12], [-4, -22, 12, -18], [22, -16, 18, -10], [2, -2, -16, -12]], f("#332d28"))
    path([[17, -17], [30, -12], [17, -10]], f("#e0b060"))
    disc(c, 13, -15, 2.2, "#ffe09a")
  }
}
