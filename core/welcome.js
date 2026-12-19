const FACES = {
  list: {
    najm: {n: ["نجم", "Najm"], bg: ["#6f8fe8", "#1a2259"], moon: "#dfe8ff", head: [9, 80], draw: c => NAJM.draw(c, {t: 1})},
    rahaf: {n: ["رهف", "Rahaf"], bg: ["#e58a5c", "#4a2050"], moon: "#ffe0a8", head: [11, 74], zoom: 54, draw: c => RAHAF.draw(c, {t: 1})},
    hamad: {n: ["حمد", "Hamad"], bg: ["#5fc0a4", "#12424e"], moon: "#fff0c4"},
    salem: {n: ["أبو سالم", "Abu Salem"], bg: ["#f0b45c", "#7a3524"], moon: "#fff0cc"},
    noura: {n: ["أم نورة", "Umm Noura"], bg: ["#d8566a", "#3c1234"], moon: "#ffd2b8"},
    hessa: {n: ["الجدة حصة", "Grandmother Hessa"], bg: ["#b493ea", "#33215c"], moon: "#f4e6ff", zoom: 52}
  },
  kept: {},
  pic(k) {
    return FACES.kept[k] ||= (() => {
      const f = FACES.list[k], S = 320, e = document.createElement("canvas"), c = e.getContext("2d"), g = c.createLinearGradient(0, 0, 0, S)
      e.width = e.height = S
      g.addColorStop(0, f.bg[0])
      g.addColorStop(1, f.bg[1])
      c.fillStyle = g
      c.fillRect(0, 0, S, S)
      c.globalAlpha = .34
      disc(c, S * .5, S * .44, S * .37, f.moon)
      c.globalAlpha = .12
      disc(c, S * .5, S * .44, S * .45, f.moon)
      c.globalAlpha = 1
      c.save()
      const s = S / (f.zoom || 60), [x, y] = STAR.folk[k]?.head || f.head
      c.translate(S / 2 - x * s, S * .47 + y * s)
      c.scale(s, s)
      f.draw ? f.draw(c) : STAR.person(c, k, 1)
      c.restore()
      return e.toDataURL("image/jpeg", .9)
    })()
  }
}

const GATE = {
  shape(w, h) {
    const a = Math.min(w * (w > h ? .345 : .445), h * .72), cx = w / 2, top = h * .045, spring = h * .46, floor = h * .87
    const path = (d = 0) => {
      const p = new Path2D, A = a + d, T = top - d * 1.25
      p.moveTo(cx - A, floor)
      p.lineTo(cx - A, spring)
      p.bezierCurveTo(cx - A, spring - h * .2, cx - A * .52, T + h * .13, cx, T)
      p.bezierCurveTo(cx + A * .52, T + h * .13, cx + A, spring - h * .2, cx + A, spring)
      p.lineTo(cx + A, floor)
      return p
    }
    const edge = (u, d) => {
      const A = a + d, T = top - d * 1.25, v = 1 - u, q = (p0, p1, p2, p3) => v ** 3 * p0 + 3 * v * v * u * p1 + 3 * v * u * u * p2 + u ** 3 * p3
      return [A - q(0, 0, A * .48, A), q(spring, spring - h * .2, T + h * .13, T)]
    }
    const gap = w / 2 - a
    return {a, cx, top, spring, floor, path, edge, lamps: gap > 90 ? [cx - a - gap * .5, cx + a + gap * .5].map(x => [x, h * .4]) : []}
  },
  star8(c, x, y, r) {
    for (const turn of [0, Math.PI / 4]) for (let i = 0; i < 5; i++) {
      const a = turn + Math.PI / 4 + i * Math.PI / 2
      c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * r, y + Math.sin(a) * r)
    }
  },
  dunes: [[.6, .035, 1.3, .4, "#8a4a5c", "#5b3056"], [.645, .04, 1.9, 2.1, "#633552", "#3b2146"], [.7, .05, 1.1, 4.2, "#44264a", "#24163a"], [.775, .04, 1.6, 1.2, "#2d1a3c", "#130e26"]],
  ridge: ([y, a, f, p], x, w, h) => h * (y + a * (Math.sin(x / w * f * 5 + p) * .6 + Math.abs(Math.sin(x / w * f * 3.1 + p * 1.7)) * -.7 + .2)),
  far(c, w, h) {
    const sky = c.createLinearGradient(0, 0, 0, h * .62)
    ;[[0, "#060817"], [.3, "#11163c"], [.58, "#33265c"], [.78, "#7a3f63"], [.91, "#cf6f55"], [1, "#f7b46a"]].forEach(([at, v]) => sky.addColorStop(at, v))
    c.fillStyle = sky
    c.fillRect(0, 0, w, h)
    const rnd = seeded(41), band = (x, y, r, v) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, v)
      g.addColorStop(1, "rgba(0,0,0,0)")
      c.fillStyle = g
      c.fillRect(x - r, y - r, r * 2, r * 2)
    }
    for (let i = 0; i < 26; i++) {
      const u = i / 25
      band(w * (.2 + u * .62) + (rnd() - .5) * 60, h * (.5 - u * .46) + (rnd() - .5) * 50, h * (.07 + rnd() * .1), `rgba(${150 + rnd() * 60 | 0},${140 + rnd() * 40 | 0},230,.06)`)
    }
    for (let i = 0; i < 420; i++) {
      const y = rnd() ** 1.35 * h * .5
      disc(c, rnd() * w, y, .4 + rnd() ** 4 * 1.5, `rgba(240,240,255,${(.25 + rnd() * .6) * (1 - y / h / .54)})`)
    }
    const m = Math.min(w, h) * .052, mx = w > h ? w * .31 : w * .28, my = h * .25
    band(mx, my, m * 5, "rgba(255,236,200,.2)")
    const dx = m * .46, dy = -m * .24, R = m * .9, gap = Math.hypot(dx, dy), lean = Math.atan2(dy, dx), open = Math.acos((gap * gap + m * m - R * R) / (2 * gap * m)), from = s => Math.atan2(Math.sin(lean + s * open) * m - dy, Math.cos(lean + s * open) * m - dx)
    c.fillStyle = "#fff0d2"
    c.beginPath()
    c.arc(mx, my, m, lean + open, lean - open)
    c.arc(mx + dx, my + dy, R, from(-1), from(1), true)
    c.fill()
    band(w * .56, h * .61, h * .5, "rgba(255,170,90,.3)")
    GATE.dunes.forEach((d, i) => {
      const g = c.createLinearGradient(0, h * (d[0] - .06), 0, h * (d[0] + .2))
      g.addColorStop(0, d[4])
      g.addColorStop(1, d[5])
      c.fillStyle = g
      c.beginPath()
      c.moveTo(0, h)
      for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, GATE.ridge(d, x, w, h))
      c.lineTo(w, h)
      c.fill()
      c.strokeStyle = `rgba(255,190,130,${.34 - i * .08})`
      c.lineWidth = 1.4
      c.beginPath()
      for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, GATE.ridge(d, x, w, h))
      c.stroke()
      if (i === 1) GATE.oasis(c, w, h, d)
    })
  },
  oasis(c, w, h, d) {
    const k = h / 1080, at = w > h ? .66 : .72
    for (const [x, s] of [[at - .035, 1], [at - .012, 1.35], [at + .075, 1.15], [at + .095, .85]]) {
      const px = x * w, py = GATE.ridge(d, px, w, h) + 4, H = 92 * k * s, lean = 12 * k * s
      c.strokeStyle = c.fillStyle = "#23132f"
      c.lineWidth = 5 * k * s
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(px, py)
      c.quadraticCurveTo(px - lean * .2, py - H * .6, px + lean, py - H)
      c.stroke()
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI * (i + .2) / 7.4, L = 44 * k * s, ex = px + lean + Math.cos(a) * L, ey = py - H + Math.sin(a) * L * .5 + L * .42
        c.beginPath()
        c.moveTo(px + lean, py - H)
        c.quadraticCurveTo(px + lean + Math.cos(a) * L * .6, py - H + Math.sin(a) * L * .85, ex, ey)
        c.quadraticCurveTo(px + lean + Math.cos(a) * L * .5, py - H + Math.sin(a) * L * .5, px + lean, py - H)
        c.fill()
      }
    }
    for (const [x, s] of [[at + .022, 1.1], [at + .054, .8]]) {
      const px = x * w, py = GATE.ridge(d, px, w, h) + 7 * k, r = 38 * k * s, g = c.createRadialGradient(px, py - 8 * k, 0, px, py - 8 * k, r * 3)
      g.addColorStop(0, "rgba(255,176,84,.65)")
      g.addColorStop(1, "rgba(255,150,60,0)")
      c.fillStyle = g
      c.fillRect(px - r * 3, py - r * 3.2, r * 6, r * 6.4)
      c.fillStyle = "#1c0f27"
      c.beginPath()
      c.moveTo(px - r * 1.3, py)
      c.quadraticCurveTo(px - r * .5, py - r * .5, px - r * .3, py - r * .85)
      c.quadraticCurveTo(px, py - r * .6, px + r * .35, py - r * .8)
      c.quadraticCurveTo(px + r * .5, py - r * .45, px + r * 1.3, py)
      c.fill()
      c.fillStyle = "#ffbf66"
      c.beginPath()
      c.moveTo(px - r * .26, py)
      c.lineTo(px, py - r * .52)
      c.lineTo(px + r * .26, py)
      c.fill()
    }
  },
  near(c, w, h, G) {
    const k = h / 1080, wall = new Path2D
    wall.rect(-40, -40, w + 80, h + 80)
    wall.addPath(G.path())
    c.save()
    c.clip(wall, "evenodd")
    const g = c.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, "#130d1e")
    g.addColorStop(1, "#1d121f")
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    const spots = G.lamps.length ? G.lamps : [[G.cx - G.a, h * .1], [G.cx + G.a, h * .1]], reach = h * .46
    for (const [x, y] of spots) {
      const l = c.createRadialGradient(x, y, 0, x, y, reach)
      l.addColorStop(0, "rgba(214,120,56,.5)")
      l.addColorStop(.45, "rgba(140,64,48,.24)")
      l.addColorStop(1, "rgba(60,20,40,0)")
      c.fillStyle = l
      c.fillRect(x - reach, y - reach, reach * 2, reach * 2)
    }
    const step = 84 * k
    c.beginPath()
    for (let y = step * .3, r = 0; y < h; y += step / 2, r++) for (let x = w / 2 % step - step + (r % 2) * step / 2; x < w + step; x += step) {
      GATE.star8(c, x, y, step * .27)
      GATE.star8(c, x, y, step * .11)
    }
    c.lineWidth = 1.5 * k
    c.strokeStyle = "rgba(236,180,110,.1)"
    c.stroke()
    for (const [x, y] of spots) {
      const l = c.createRadialGradient(x, y, 0, x, y, reach)
      l.addColorStop(0, "rgba(255,206,130,.75)")
      l.addColorStop(1, "rgba(255,190,110,0)")
      c.strokeStyle = l
      c.stroke()
    }
    c.lineJoin = "round"
    for (const [d, lw, v] of [[34, 70, "#1a101d"], [34, 64, "#2a1823"], [4, 7, "#d9a04a"], [66, 4, "#b57f38"], [34, 1.5, "#8a5c33"]]) {
      c.lineWidth = lw * k
      c.strokeStyle = v
      c.stroke(G.path(d * k))
    }
    c.fillStyle = "#d9a04a"
    const gem = (x, y, r) => {
      c.beginPath()
      c.moveTo(x, y - r)
      c.lineTo(x + r * .72, y)
      c.lineTo(x, y + r)
      c.lineTo(x - r * .72, y)
      c.fill()
    }
    const pts = [[0, G.top - 34 * k * 1.25]], from = []
    for (let i = 0; i <= 200; i++) from.push(G.edge(i / 200, 34 * k))
    let gone = 0
    for (let i = 1; i <= 200; i++) {
      gone += Math.hypot(from[i][0] - from[i - 1][0], from[i][1] - from[i - 1][1])
      if (gone > 44 * k) pts.push(from[i]), gone = 0
    }
    for (let y = G.spring + 22 * k; y < G.floor; y += 44 * k) pts.push([G.a + 34 * k, y])
    for (const [x, y] of pts) for (const s of [-1, 1]) gem(G.cx + s * x, y, 9 * k)
    c.restore()
    const floor = c.createLinearGradient(0, G.floor, 0, h)
    floor.addColorStop(0, "#3a2030")
    floor.addColorStop(1, "#120b18")
    c.fillStyle = floor
    c.fillRect(0, G.floor, w, h - G.floor)
    const shine = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    shine.addColorStop(0, "rgba(255,176,110,.42)")
    shine.addColorStop(1, "rgba(255,150,90,0)")
    c.save()
    c.beginPath()
    c.rect(0, G.floor, w, h)
    c.clip()
    c.translate(G.cx, G.floor)
    c.scale(G.a * 1.15, h * .12)
    c.fillStyle = shine
    c.fillRect(-1, 0, 2, 1)
    c.restore()
    c.strokeStyle = "rgba(255,200,150,.09)"
    c.lineWidth = 1.5
    c.beginPath()
    for (let i = -14; i <= 14; i++) {
      c.moveTo(G.cx + i * 90 * k, G.floor)
      c.lineTo(G.cx + i * 210 * k, h)
    }
    c.stroke()
    const b = 26 * k, y = G.floor - b * .5
    c.fillStyle = "#7d1f2b"
    c.fillRect(0, y, w, b)
    c.fillStyle = "#1a0d16"
    c.fillRect(0, y, w, 3 * k)
    c.fillRect(0, y + b - 3 * k, w, 3 * k)
    c.fillStyle = "#f1e2c6"
    for (let i = -Math.ceil(w / 2 / (b * 1.2)); i <= w / 2 / (b * 1.2) + 1; i++) gem(G.cx + i * b * 1.2, y + b / 2, b * .3)
    const dim = c.createRadialGradient(w / 2, h * .5, 0, w / 2, h * .5, Math.max(w, h) * .68)
    dim.addColorStop(.55, "rgba(6,4,14,0)")
    dim.addColorStop(1, "rgba(6,4,14,.72)")
    c.fillStyle = dim
    c.fillRect(0, 0, w, h)
  },
  lantern(c, x, y, k, t) {
    const a = Math.sin(t * .9 + x) * .035, glow = .85 + Math.sin(t * 5 + x) * .05 + Math.sin(t * 7.7 + x) * .04
    c.save()
    c.translate(x, 0)
    c.rotate(a)
    c.strokeStyle = "#6d4a2a"
    c.lineWidth = 2.5 * k
    c.beginPath()
    c.moveTo(0, -20)
    c.lineTo(0, y - 62 * k)
    c.stroke()
    c.translate(0, y)
    c.scale(k, k)
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 210)
    g.addColorStop(0, `rgba(255,190,104,${.5 * glow})`)
    g.addColorStop(.35, `rgba(255,150,70,${.17 * glow})`)
    g.addColorStop(1, "rgba(255,130,50,0)")
    c.fillStyle = g
    c.fillRect(-210, -210, 420, 420)
    const glass = new Path2D("M-25-28H25L31 22 18 38H-18L-31 22Z")
    const lit = c.createRadialGradient(0, 8, 2, 0, 4, 44)
    lit.addColorStop(0, "#fff6da")
    lit.addColorStop(.4, "#ffcb72")
    lit.addColorStop(1, "#d2692c")
    c.fillStyle = lit
    c.fill(glass)
    c.strokeStyle = "#4b2d18"
    c.lineWidth = 3
    c.stroke(glass)
    c.lineWidth = 2
    c.beginPath()
    c.moveTo(-9, -28)
    c.lineTo(-12, 38)
    c.moveTo(9, -28)
    c.lineTo(12, 38)
    c.moveTo(-31, 22)
    c.lineTo(31, 22)
    c.stroke()
    c.beginPath()
    GATE.star8(c, 0, 0, 8)
    c.stroke()
    c.fillStyle = "#c18a3c"
    c.fill(new Path2D("M-29-28H29L20-38C16-52 5-54 0-64-5-54-16-52-20-38Z M-21 38H21L14 47H-14Z M-3 47H3L0 60Z"))
    c.restore()
  },
  layer(k, w, h, r, fn) {
    const sign = [w, h, r].join(), e = GATE[k] ||= document.createElement("canvas")
    if (e.sign !== sign) {
      e.sign = sign
      e.width = Math.round(w * r)
      e.height = Math.round(h * r)
      const x = e.getContext("2d")
      x.setTransform(r, 0, 0, r, 0, 0)
      fn(x)
    }
    return e
  },
  draw(c, w, h, t) {
    const r = c.getTransform().a, G = GATE.shape(w, h), k = h / 1080
    c.drawImage(GATE.layer("back", w, h, r, x => GATE.far(x, w, h)), 0, 0, w, h)
    const rnd = seeded(7)
    for (let i = 0; i < 46; i++) {
      const x = rnd() * w, y = rnd() * h * .42, s = (.5 + .5 * Math.sin(t * (.6 + rnd() * 1.6) + rnd() * 9)) * (1 - y / h / .5)
      STAR.spark(c, x, y, (2 + rnd() * 5) * k * s, "#fff6e2")
    }
    const u = t % 13 / 1.1
    if (u < 1) {
      const x = w * (.66 - u * .26), y = h * (.1 + u * .13), g = c.createLinearGradient(x, y, x + 150 * k, y - 75 * k)
      g.addColorStop(0, `rgba(255,250,235,${Math.sin(u * Math.PI)})`)
      g.addColorStop(1, "rgba(255,250,235,0)")
      c.strokeStyle = g
      c.lineWidth = 2.4 * k
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + 150 * k, y - 75 * k)
      c.stroke()
    }
    const d = GATE.dunes[2], W = w > h ? w * .5 : w * 1.1
    for (let i = 0; i < 4; i++) {
      const x = G.cx - G.a - 60 + ((t * 7 * k + i * 62 * k + W * .3) % (W + 200)), slope = GATE.ridge(d, x + 12, w, h) - GATE.ridge(d, x - 12, w, h)
      c.save()
      c.translate(x, GATE.ridge(d, x, w, h) + 2 + Math.abs(Math.sin(t * 2.4 + i)) * 1.2 * k)
      c.rotate(Math.atan(slope / 24))
      camel(c, 0, 0, 62 * k, 1, "#1a0f28")
      c.restore()
    }
    c.drawImage(GATE.layer("front", w, h, r, x => GATE.near(x, w, h, G)), 0, 0, w, h)
    for (const [x, y] of G.lamps) GATE.lantern(c, x, y, k * 1.25, t)
  }
}
