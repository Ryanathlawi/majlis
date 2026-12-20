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
  Object.assign(R, {g: [], p: [], m: null, mv: [], x: [], o: [["L", 1]].concat(R.intro ? [["Z", 4, null, R.intro]] : [])})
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
  trail: {ch: 1, n: ["درب القوافل", "The Caravan Trail"], l: "dunes", r: "ridge", prop: "P", way: [["flat", "c"], ["hills", "cj"], ["gap"], ["isles", "f"], ["flat", "h"], ["rest"], ["ferry"], ["perch", "jcc"], ["crumbs"], ["hills", "jcf"]]},
  gorge: {ch: 1, n: ["ممر الهبوب", "The Windy Gorge"], l: "ridge", r: "crater", way: [["flat", "j"], ["stones", "f"], ["bounce", "c"], ["hills", "-jf"], ["crumbs", "f"], ["perch", "jcz"], ["risers"], ["flat", "h"], ["rest"]]},
  veins: {ch: 2, theme: "cave", n: ["ممر الكريستال", "The Crystal Vein"], l: "under", r: "hall", prop: "K", way: [["flat", "s"], ["crumbs"], ["hills", "sj"], ["lift", "cs"], ["rest"], ["isles", "f"], ["perch", "szc"], ["bounce", "js"], ["risers", "f"], ["flat", "s"]]},
  roots: {ch: 2, theme: "cave", n: ["جذور المدينة", "Roots of the City"], l: "hall", r: "deep", prop: "K", way: [["flat", "j"], ["leap"], ["perch", "scj"], ["hops"], ["lift", "sj"], ["rest"], ["ferry", "f"], ["crumbs", "f"], ["leap"], ["hills", "sjf"], ["hops", "f"], ["rest"]]},
  roofs: {ch: 3, theme: "salt", n: ["سطوح الملح", "The Salt Roofs"], l: "salt1", r: "salt2", way: [["flat", "g"], ["relic"], ["climb", "g"], ["hops"], ["chimney", "s"], ["rest"], ["hills", "gz"], ["risers", "f"], ["climb", "g"], ["crumbs", "f"], ["flat", "h"]]},
  mine: {ch: 3, theme: "salt", n: ["منجم الملح", "The Salt Mine"], l: "salt2", r: "salt3", way: [["perch", "gsj"], ["chimney", "g"], ["leap"], ["ferry", "f"], ["climb", "s"], ["rest"], ["flat", "g"], ["hops", "f"], ["lift", "sg"], ["crumbs"], ["hills", "gsf"], ["rest"]]},
  grove: {ch: 4, theme: "oasis", n: ["غابة النخل", "The Palm Grove"], l: "oasis1", r: "oasis2", prop: "P", way: [["flat", "w"], ["isles", "fw"], ["bounce", "jg"], ["hops", "w"], ["perch", "sjg"], ["rest"], ["climb", "g"], ["risers", "w"], ["stones", "fw"], ["chimney", "j"], ["flat", "h"]]},
  glass: {ch: 4, theme: "oasis", n: ["البحيرة الساكنة", "The Still Lake"], l: "oasis2", r: "oasis3", prop: "P", way: [["hills", "gjw"], ["ferry", "w"], ["crumbs", "w"], ["climb", "s"], ["isles", "ww"], ["rest"], ["leap"], ["lift", "gj"], ["hops", "f"], ["perch", "whg"], ["risers", "w"], ["rest"]]},
  gale: {ch: 5, theme: "storm", n: ["وادي الهبوب", "The Howling Valley"], l: "storm1", r: "storm2", way: [["flat", "g"], ["gusts", "v"], ["hills", "hjv"], ["climb", "z"], ["gusts", "v"], ["perch", "sgj"], ["rest"], ["hops", "v"], ["chimney", "g"], ["crumbs", "v"], ["gusts"], ["flat", "g"]]},
  dark: {ch: 5, theme: "storm", n: ["ممر العتمة", "The Dark Pass"], l: "storm2", r: "storm3", way: [["stones", "vv"], ["bounce", "gs"], ["gusts", "v"], ["hops", "v"], ["rest"], ["risers", "w"], ["climb", "g"], ["ferry", "v"], ["hills", "hgv"], ["gusts", "v"], ["chimney", "z"], ["rest"]]},
  cliffs: {ch: 6, theme: "sky", n: ["الجرف المتجمد", "The Frozen Cliffs"], l: "peak1", r: "peak2", way: [["climb", "g"], ["crumbs", "v"], ["perch", "wsg"], ["gusts", "v"], ["chimney", "g"], ["rest"], ["hops", "w"], ["risers", "v"], ["climb", "z"], ["stones", "vw"], ["flat", "h"]]},
  aurora: {ch: 6, theme: "sky", n: ["جسر الأضواء", "The Bridge of Lights"], l: "peak2", r: "gate", way: [["isles", "ww"], ["gusts", "v"], ["hops", "v"], ["lift", "gs"], ["crumbs", "w"], ["rest"], ["chimney", "g"], ["risers", "w"], ["hops", "v"], ["hills", "hjv"], ["ferry", "v"], ["rest"]]},
  gate: {ch: 6, theme: "sky", n: ["باب السما", "The Gate of the Sky"], l: "aurora", r: "peak3", g: [[0, 13]], p: [[11, 9, 12], [11, 24, 27]], o: [["L", 1], ["R", 36]]}
})

STAR.foes = {
  c: {hp: 3, w: 40, h: 26},
  f: {hp: 2, w: 34, h: 34, air: 1},
  j: {hp: 3, w: 36, h: 34},
  s: {hp: 4, w: 36, h: 46},
  g: {hp: 5, w: 38, h: 62},
  w: {hp: 3, w: 34, h: 38, air: 1},
  v: {hp: 3, w: 46, h: 30, air: 1},
  h: {hp: 4, w: 54, h: 38},
  z: {hp: 4, w: 46, h: 10, st: "under"},
  m: {hp: 6, w: 44, h: 60},
  x: {hp: 3, w: 40, h: 28},
  a: {hp: 5, w: 54, h: 42, air: 1},
  k: {hp: 13, w: 58, h: 84, heavy: 1}
}

STAR.think = (e, dt, k) => {
  const p = k.p, dx = p.x - e.x, dy = p.y - 40 - (e.y - e.h / 2), d = Math.hypot(dx, dy) || 1, sp = k.sp, calm = e.hit <= 0, side = Math.sign(dx) || 1
  const walk = v => {
    if (calm) e.vx = Math.sign(e.vx || 1) * v
    e.vy = Math.min(e.vy + k.G * dt, 900)
    const s = Math.sign(e.vx)
    k.move(e, dt)
    const c = Math.floor((e.x + s * 24) / k.T), r = Math.floor(e.y / k.T)
    if (e.wall || e.x + s * 60 < 0 || e.x + s * 60 > k.wide || e.ground && !k.solid(c, r) && k.tile(c, r) !== "=") { e.vx = -s * v; return 1 }
  }
  const fall = () => {
    e.vy = Math.min(e.vy + k.G * dt, 900)
    if (k.tile(Math.floor((e.x + Math.sign(e.vx) * 34) / k.T), 14) === "^") e.vx = 0
    k.move(e, dt)
  }
  const fly = () => {
    e.x += e.vx * dt
    e.y += e.vy * dt
  }
  const on = (st, o) => Object.assign(e, {st, n: 0, ...o})
  e.cd -= dt
  e.n = (e.n || 0) + dt
  if (STAR.foes[e.k].air && calm) e.face = d < 460 ? side : Math.sign(e.vx) || 1
  if (e.k === "j") {
    if (e.ground) {
      if (calm) e.vx = 0
      e.face = side
      if (e.cd <= 0 && Math.abs(dx) < 400) {
        Object.assign(e, {vx: side * Math.min(230, Math.abs(dx) * 1.5) * sp, vy: -780, cd: 1.1 / sp})
        k.fx.add(e.x, e.y, 6, "#a8875c", 70, .4, 2)
      }
    }
    fall()
  } else if (e.k === "s") {
    e.vy = Math.min(e.vy + k.G * dt, 900)
    e.vx = 0
    k.move(e, dt)
    e.face = side
    if (e.cd <= 0 && d < 480) {
      e.cd = 2.1 / sp
      k.shot({x: e.x + side * 14, y: e.y - 44, vx: Math.max(-420, Math.min(420, dx / .8)), vy: -640, col: "#b6e08a"})
      k.tone(300, .16, .03, "triangle", 180)
    }
  } else if (e.k === "g") {
    e.q -= dt
    if (e.st === "walk") {
      walk(55 * sp)
      e.face = Math.sign(e.vx) || 1
      if (e.cd <= 0 && Math.abs(dy) < 60 && Math.abs(dx) < 320) Object.assign(e, {st: "wind", q: .5 / sp, dir: side})
    } else if (e.st === "wind") {
      e.vx = e.dir * .01
      if (e.q <= 0) { Object.assign(e, {st: "rush", q: .75}); k.thud(.05) }
    } else {
      e.vx = e.dir * 430 * sp
      if (walk(430 * sp) || e.q <= 0) Object.assign(e, {st: "walk", cd: 1.5, vx: e.dir * 50})
    }
  } else if (e.k === "h") {
    const near = Math.abs(dy) < 100 && Math.abs(dx) < 400
    if (e.st === "wind") {
      e.vx = 0
      fall()
      if (e.n > .42 / sp) { on("leap", {vx: e.face * 430 * sp, vy: -440}); k.tone(170, .22, .06, "sawtooth", 90) }
    } else if (e.st === "leap") {
      fall()
      if (e.ground && e.n > .1) on("walk", {cd: 1.2 / sp})
    } else if (near && e.cd <= 0) {
      e.face = side
      if (calm) e.vx = side * 215
      if (walk(215 * sp)) e.cd = .9
      else if (e.ground && Math.abs(dx) < 140) { on("wind"); k.tone(95, .4, .05, "sawtooth", 70) }
    } else {
      walk(near ? 80 : 50)
      e.face = Math.sign(e.vx) || 1
    }
  } else if (e.k === "z") {
    const near = Math.abs(p.y - e.y) < 110 && Math.abs(dx) < 420
    if (e.st === "under") {
      e.h = 10
      if (e.rum) {
        e.vx = 0
        if (e.n > .42 / sp) { e.rum = 0; e.h = 46; on("rise", {vy: -600, face: side}); k.thud(.08); k.fx.add(e.x, e.y, 22, "#c4a37a", 220, .7, 4) }
      } else {
        if (near) e.vx = side * 10
        walk((near ? 140 : 40) * sp)
        if (Math.random() < dt * 24) k.fx.add(e.x, e.y, 1, "#a8875c", 70, .4, 3)
        if (near && Math.abs(dx) < 34 && e.cd <= 0) { e.rum = 1; e.n = 0; k.tone(70, .4, .07, "triangle", 50) }
      }
    } else if (e.st === "rise") {
      fall()
      if (e.ground && e.n > .1) { e.h = 26; on("walk") }
    } else {
      e.h = 26
      if (near && e.n % .6 < dt) e.vx = side * 10
      walk(95 * sp)
      if (e.n > 2.4) { on("under", {cd: 1.3 / sp}); k.fx.add(e.x, e.y, 14, "#a8875c", 120, .5, 3) }
    }
    if (e.st !== "under" || near) e.face = e.st === "rise" ? e.face : Math.sign(e.vx) || side
  } else if (e.k === "m") {
    if (e.st === "wind") {
      e.vx = 0
      fall()
      if (e.n > (e.two ? .2 : .42) / sp) { on("rush", {vx: e.face * 540 * sp}); k.swish() }
    } else if (e.st === "rush") {
      if (walk(540 * sp)) e.vx = 0
      if (e.n > .26) {
        if (!e.two) { e.two = 1; e.face = side; on("wind") } else { e.two = 0; on("walk", {cd: 1.5 / sp, vx: e.face * 10}) }
      }
    } else if (e.st === "hop") {
      fall()
      if (e.ground && e.n > .1) on("walk", {cd: Math.min(e.cd, .25)})
    } else {
      e.face = d < 420 ? side : Math.sign(e.vx) || 1
      if (calm && d < 420) e.vx = side * 10
      walk(80 * sp)
      if (e.ground && k.hb() && d < 120 && Math.random() < dt * 7) on("hop", {vx: -side * 320, vy: -330})
      else if (e.ground && e.cd <= 0 && Math.abs(dx) < 190 && Math.abs(dy) < 70) { on("wind"); k.ting(980, .02) }
    }
  } else if (e.k === "x") {
    if (e.fuse > 0) {
      e.vx = 0
      fall()
      if ((e.fuse += dt * 1.3 * sp) > 1) k.burst(e)
    } else {
      if (d < 360 && Math.abs(dy) < 90 && calm) e.vx = side * 10
      walk((d < 360 ? 150 : 50) * sp)
      e.face = Math.sign(e.vx) || 1
      if (d < 84) { e.fuse = .01; k.tone(320, .7, .05, "triangle", 900) }
    }
  } else if (e.k === "k") {
    if (e.st === "wind") {
      e.vx = 0
      fall()
      if (e.n > .75 / sp) {
        on("slam")
        k.jolt(.35)
        k.thud(.16)
        for (const s of [-1, 1]) k.shot({x: e.x + s * 40, y: e.y - 14, vx: s * 320 * sp, vy: 0, g: 0, life: 1.5, r: 13, col: "#ff8a3a", lit: 1, solid: 1})
        for (const q of [-1, 0, 1]) k.shot({x: e.x + e.face * 20, y: e.y - 60, vx: dx / 1.05 + q * 120, vy: -720, r: 11, col: "#7a4a3a", solid: 1})
        k.fx.add(e.x + e.face * 34, e.y, 30, "#ff9a4a", 260, .7, 4)
      }
    } else if (e.st === "slam") {
      e.vx = 0
      fall()
      if (e.n > .7) on("walk", {cd: 1.7 / sp})
    } else {
      e.face = d < 460 ? side : Math.sign(e.vx) || 1
      if (d < 460) e.vx = side * 10
      walk(44 * sp)
      if (e.cd <= 0 && Math.abs(dx) < 230 && Math.abs(dy) < 110) { on("wind"); k.tone(80, .7, .07, "sawtooth", 120) }
    }
  } else if (e.k === "a") {
    if (e.st === "wind") {
      e.vx *= Math.max(0, 1 - dt * 6)
      e.vy *= Math.max(0, 1 - dt * 6)
      e.tilt = Math.atan2(dy, Math.abs(dx)) * .7
      if (e.n > .5 / sp) { on("rush", {vx: dx / d * 600 * sp, vy: dy / d * 600 * sp}); k.tone(140, .4, .06, "sawtooth", 60) }
    } else if (e.st === "rush") {
      if (e.n > .55 || e.y > p.y + 4) on("walk", {cd: 1.7 / sp})
    } else if (calm) {
      const to = d < 480 ? [p.x - side * 190, p.y - 80 + Math.sin(e.t * 1.4) * 26] : [e.x0 + Math.sin(e.t * .6) * 90, e.y0 + Math.sin(e.t) * 20]
      e.vx += (Math.max(-150, Math.min(150, to[0] - e.x)) * sp - e.vx) * dt * 2.4
      e.vy += (Math.max(-130, Math.min(130, to[1] - e.y)) * sp - e.vy) * dt * 2.4
      if (e.cd <= 0 && d < 330) on("wind")
    }
    fly()
  } else if (e.k === "w") {
    if (calm) {
      e.vx += ((d < 420 ? -dx / d * 40 * (d < 200 ? 2 : -.6) : e.x0 + Math.sin(e.t * .7) * 80 - e.x) - e.vx) * dt * 2
      e.vy = e.y0 + Math.sin(e.t * 1.6) * 26 - e.y
    }
    fly()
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
    fly()
  } else if (e.k === "c") {
    walk(70 * sp)
    e.face = Math.sign(e.vx) || 1
    e.sting = Math.max(0, 1 - d / 110)
  } else {
    if (calm && d < 300) {
      e.vx += (dx / d * 130 * sp - e.vx) * dt * 1.6
      e.vy += (dy / d * 130 * sp - e.vy) * dt * 1.6
    } else if (calm) {
      e.vx = e.x0 + Math.sin(e.t * .7) * 90 - e.x
      e.vy = e.y0 + Math.sin(e.t * 1.3) * 30 - e.y
    }
    fly()
  }
}
