STAR.den = (() => {
  const {PI, sin, cos, abs, max, min, hypot, atan2, floor, acos} = Math, lib = {}, tint = {}
  const rand = s => () => (s = s * 16807 % 2147483647) / 2147483647
  const mix = (a, b, k) => tint[a + b + k] ||= "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("")
  const up = (a, k) => mix(a, "#ffffff", k), dn = (a, k) => mix(a, "#05040c", k)
  const curve = pts => pts.flatMap((p, i) => {
    const n = pts.length, q = pts[(i + 1) % n], a = pts[(i + n - 1) % n], b = pts[(i + 2) % n]
    const m0 = p[2] ? [0, 0] : [(q[0] - a[0]) / 2, (q[1] - a[1]) / 2], m1 = q[2] ? [0, 0] : [(b[0] - p[0]) / 2, (b[1] - p[1]) / 2]
    return [0, 1, 2, 3, 4, 5, 6].map(j => {
      const t = j / 7, u = t * t, v = u * t
      return [0, 1].map(d => (2 * v - 3 * u + 1) * p[d] + (v - 2 * u + t) * m0[d] + (3 * u - 2 * v) * q[d] + (v - u) * m1[d])
    })
  })
  const within = (P, x, y) => {
    let on = false
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) on = !on
    return on
  }
  const forge = (pts, o) => {
    const P = curve(pts), path = new Path2D, rim = new Path2D, dark = new Path2D, lite = new Path2D, edge = new Path2D, r = rand(o.seed || 7), xs = P.map(p => p[0]), ys = P.map(p => p[1])
    const x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), turn = Math.sign(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0))
    P.forEach((p, i) => i ? path.lineTo(...p) : path.moveTo(...p))
    path.closePath()
    const inside = () => {
      for (let i = 0; i < 30; i++) {
        const x = x0 + (x1 - x0) * r(), y = y0 + (y1 - y0) * r()
        if (within(P, x, y)) return [x, y]
      }
    }
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length], l = hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (q[1] - p[1]) / l * turn, ny = -(q[0] - p[0]) / l * turn
      if (ny < -.25) { rim.moveTo(...p); rim.lineTo(...q) }
      if (o.tex === "fur" && o.shag !== 0) for (let k = 0; k < l * 2.6; k++) {
        const u = r(), a = (o.dir ?? PI) + (r() - .5) * .7, d = (o.len || 4) * (.6 + r() * .7) * (o.shag || 1), x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u
        if (cos(a) * nx + sin(a) * ny < -.25) continue
        edge.moveTo(x - nx, y - ny)
        edge.lineTo(x + cos(a) * d * .8 + nx * d * .35, y + sin(a) * d * .8 + ny * d * .35)
      }
    })
    const area = (x1 - x0) * (y1 - y0), n = o.tex ? Math.round(min(1500, area * (o.n || .35) * (o.tex === "fur" ? 1.9 : 1.5))) : 0
    for (let i = 0; i < n; i++) {
      const p = inside()
      if (!p) break
      const [x, y] = p, to = r() < .5 ? dark : lite
      if (o.tex === "fur") {
        const a = (o.dir ?? PI) + (r() - .5) * .8, d = (o.len || 4) * (.6 + r() * .6)
        to.moveTo(x, y)
        to.quadraticCurveTo(x + cos(a) * d * .5, y + sin(a) * d * .5 + .4, x + cos(a) * d, y + sin(a) * d + .9)
      } else if (o.tex === "grit") { const d = .14 + r() * .34; to.moveTo(x + d, y); to.arc(x, y, d, 0, 7) }
    }
    if (o.tex === "scale" || o.tex === "plume") {
      const g = o.size || 2.4
      for (let y = y0, k = 0; y < y1; y += g * .8, k++) for (let x = x0 + (k % 2) * g / 2; x < x1; x += g) if (within(P, x - g / 2, y) && within(P, x + g / 2, y) && within(P, x, y + g * .7)) {
        dark.moveTo(x - g / 2, y)
        dark.quadraticCurveTo(x, y + g * (o.tex === "plume" ? 1.7 : 1.1), x + g / 2, y)
        lite.moveTo(x - g * .25, y + g * .1)
        lite.lineTo(x + g * .1, y + g * .35)
      }
    }
    if (o.tex === "crack") for (let i = 0; i < (o.k || 6); i++) {
      let p = inside(), a = r() * 7
      if (!p) break
      dark.moveTo(...p)
      for (let j = 0; j < 5; j++) {
        a += (r() - .5) * 1.8
        const q = [p[0] + cos(a) * (x1 - x0) * .11, p[1] + sin(a) * (y1 - y0) * .11]
        if (!within(P, ...q)) break
        dark.lineTo(...q)
        p = q
      }
    }
    return {path, rim, dark, lite, edge, o, box: [x0, y0, x1, y1]}
  }
  const part = (c, key, pts, o, hit) => {
    const q = lib[key] ||= forge(pts, o)
    if (hit) { c.fillStyle = "#fff"; c.fill(q.path); return q }
    const p = o.pal
    if (!q.g) {
      q.g = c.createLinearGradient(0, q.box[1], (q.box[2] - q.box[0]) * -.12, q.box[3])
      q.g.addColorStop(0, o.top || p.top)
      q.g.addColorStop(o.mid || .42, o.base || p.base)
      q.g.addColorStop(1, o.low || p.low)
    }
    c.lineCap = "round"
    if (o.tex === "fur") { c.strokeStyle = q.g; c.lineWidth = o.lw || .5; c.stroke(q.edge) }
    c.fillStyle = q.g
    c.fill(q.path)
    if (o.tex) {
      c.lineWidth = o.tex === "fur" ? .3 : o.tex === "crack" ? .55 : .42
      c.strokeStyle = c.fillStyle = o.dark || "rgba(4,2,12,.36)"
      o.tex === "grit" ? c.fill(q.dark) : c.stroke(q.dark)
      c.strokeStyle = c.fillStyle = o.lite || "rgba(255,244,224,.2)"
      o.tex === "grit" ? c.fill(q.lite) : c.stroke(q.lite)
    }
    if (o.marks) {
      c.strokeStyle = o.ink || "rgba(18,12,16,.62)"
      for (const [a, b, d, e, w] of o.marks) {
        c.lineWidth = w
        c.beginPath()
        c.moveTo(a, b)
        c.quadraticCurveTo((a + d) / 2 - 1.4, (b + e) / 2, d, e)
        c.stroke()
      }
    }
    c.strokeStyle = o.rim || p.rim || "rgba(214,224,255,.42)"
    c.lineWidth = (o.rw || 1) * .5
    c.stroke(q.rim)
    return q
  }
  const bone = (c, x0, y0, w0, x1, y1, w1, col, hit, rim) => {
    const a = atan2(y1 - y0, x1 - x0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = max(w0, w1), s = cos(a) < 0 ? 1 : -1, ux = -sin(a) * s, uy = cos(a) * s
    if (hit) c.fillStyle = "#fff"
    else {
      const g = c.createLinearGradient(mx + ux * w, my + uy * w, mx - ux * w, my - uy * w)
      g.addColorStop(0, up(col, rim ?? .32))
      g.addColorStop(.35, col)
      g.addColorStop(1, dn(col, .6))
      c.fillStyle = g
    }
    c.beginPath()
    c.arc(x0, y0, w0, a + PI / 2, a - PI / 2)
    c.arc(x1, y1, w1, a - PI / 2, a + PI / 2)
    c.closePath()
    c.fill()
  }
  const seg = (c, key, x0, y0, x1, y1, w0, w1, o, hit) => {
    const l = hypot(x1 - x0, y1 - y0), n = Math.round(l)
    c.save()
    c.translate(x0, y0)
    c.rotate(atan2(y1 - y0, x1 - x0))
    part(c, key + n, [[-w0 * .85, 0], [0, -w0], [n * .45, -(w0 * .55 + w1 * .55)], [n, -w1], [n + w1 * .7, 0], [n, w1], [n * .45, w0 * .5 + w1 * .6], [0, w0]], o, hit)
    c.restore()
  }
  const knee = (x0, y0, x1, y1, a, b, way) => {
    const d = min(a + b - .01, max(abs(a - b) + .01, hypot(x1 - x0, y1 - y0))), t = atan2(y1 - y0, x1 - x0), k = acos(max(-1, min(1, (a * a + d * d - b * b) / (2 * a * d))))
    return [x0 + cos(t + k * way) * a, y0 + sin(t + k * way) * a]
  }
  const limb = (c, x0, y0, x1, y1, a, b, way, w, col, hit) => {
    const [kx, ky] = knee(x0, y0, x1, y1, a, b, way)
    bone(c, x0, y0, w[0], kx, ky, w[1], col, hit)
    bone(c, kx, ky, w[1], x1, y1, w[2], col, hit)
    return [kx, ky]
  }
  const gait = (ph, stride, lift) => {
    const u = ph - floor(ph)
    if (u < .6) return [stride * (.5 - u / .6), 0]
    const k = (u - .6) / .4
    return [stride * (k * k * (3 - 2 * k) - .5), -sin(k * PI) * lift]
  }
  const pace = (e, s, stride) => {
    e.ph = (e.ph || 0) + (e.x - (e.px ?? e.x)) * s * .6 / stride
    e.px = e.x
    return e.ph
  }
  const eye = (c, k, x, y, r, rgb, slit, hit) => {
    k.glow(c, x, y, r * 4, `rgba(${rgb},A)`, .34)
    disc(c, x, y, r, hit ? "#fff" : `rgb(${rgb})`)
    c.fillStyle = "#0a0508"
    c.beginPath()
    slit ? c.ellipse(x + r * .15, y, r * .26, r * .85, 0, 0, PI * 2) : c.arc(x + r * .2, y, r * .5, 0, PI * 2)
    c.fill()
    disc(c, x - r * .25, y - r * .4, r * .25, "rgba(255,255,255,.95)")
  }
  const fang = (c, x, y, l, w, a = 0, col = "#f3ead6") => {
    c.fillStyle = col
    c.beginPath()
    c.moveTo(x - w, y)
    c.quadraticCurveTo(x + a * .4, y + l * .6, x + a, y + l)
    c.quadraticCurveTo(x + w + a * .3, y + l * .4, x + w, y)
    c.fill()
  }
  const shade = (c, w, y = 0) => {
    c.fillStyle = "rgba(0,0,0,.34)"
    c.beginPath()
    c.ellipse(0, y + 1, w, 3, 0, 0, PI * 2)
    c.fill()
  }
  const wire = (c, pts, w, col) => {
    c.strokeStyle = col
    c.lineWidth = w
    c.lineCap = c.lineJoin = "round"
    c.beginPath()
    pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p))
    c.stroke()
  }
  const rope = (c, pts, w0, w1, col, hit) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = i / (pts.length - 1), b = (i + 1) / (pts.length - 1)
      bone(c, ...pts[i], w0 + (w1 - w0) * a, ...pts[i + 1], w0 + (w1 - w0) * b, col, hit)
    }
  }

  const pal = {
    sand: {id: "sand", top: "#e0b77c", base: "#9a6a40", low: "#33201a"},
    tawny: {id: "tawny", top: "#e2a868", base: "#a8653a", low: "#3a1f1c"},
    ash: {id: "ash", top: "#b9ab98", base: "#74675a", low: "#231e20"},
    snow: {id: "snow", top: "#ffffff", base: "#aebbd8", low: "#454e74"},
    night: {id: "night", top: "#5e5688", base: "#332c52", low: "#100c1e"},
    crypt: {id: "crypt", top: "#6f8fb4", base: "#354a68", low: "#0d1420", rim: "rgba(150,225,255,.6)"},
    salt: {id: "salt", top: "#fffaf2", base: "#b6abc0", low: "#453d55"},
    moss: {id: "moss", top: "#a3c67c", base: "#4d7550", low: "#13251e", rim: "rgba(190,255,220,.5)"},
    gold: {id: "gold", top: "#f5cf7c", base: "#a86d26", low: "#371c10"},
    glass: {id: "glass", top: "#f4e6ff", base: "#8f6bd0", low: "#2a1858", rim: "rgba(255,220,255,.85)"},
    ember: {id: "ember", top: "#6b4a44", base: "#33211f", low: "#0e0707", rim: "rgba(255,150,80,.8)"},
    deep: {id: "deep", top: "#5fa3ae", base: "#1f4a5c", low: "#061420", rim: "rgba(130,255,240,.65)"}
  }
  const veins = (c, k, lines, rgb, a = 1) => {
    c.save()
    c.globalCompositeOperation = "lighter"
    c.lineCap = "round"
    for (const [w, o] of [[2.6, .25], [1, .9]]) {
      c.strokeStyle = `rgba(${rgb},${o * a * (.7 + .3 * sin(k.t * 3))})`
      c.lineWidth = w
      for (const l of lines) {
        c.beginPath()
        l.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p))
        c.stroke()
      }
    }
    c.restore()
  }

  const hound = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, v = abs(e.vx), run = v > 130, st = run ? o.L * .95 : o.L * .5, ph = pace(e, s, st), air = e.ground ? 0 : e.vy < 0 ? 1 : -1, crouch = e.st === "wind" ? 1 : 0
    const breath = sin(t * 2.6) * .5, bob = run ? sin(ph * 2 * PI) * 2.2 : abs(sin(ph * 2 * PI)) * .8, y = -o.H + crouch * 5 + bob - breath * .3, half = o.L / 2, w = o.leg || 3.4
    c.scale(s * (o.k || 1), o.k || 1)
    if (e.ground) shade(c, o.L * .8)
    const tilt = air ? -air * .22 : crouch ? .1 : run ? sin(ph * 2 * PI) * .07 : 0
    const foot = (i, hind) => {
      if (air) return air > 0 ? hind ? [-half - 11 + i * 4, -3] : [half + 15 - i * 5, -o.H * .62] : hind ? [-half + 3 + i * 4, -o.H * .3] : [half + 9 - i * 5, -2]
      const [dx, dy] = gait(ph + (run ? [0, .12, .5, .62] : [0, .5, .25, .75])[i + (hind ? 0 : 2)], st, run ? 10 : 5)
      return [(hind ? -half - 2 : half + 1) + dx + (hind ? -1 : 1) * crouch * 3, dy]
    }
    const coat = far => ({pal: p, tex: "fur", len: 2.2, n: .8, shag: .4, dir: .2, rim: "rgba(0,0,0,0)", top: far ? dn(p.base, .35) : mix(p.top, p.base, .35), base: far ? dn(p.base, .5) : p.base, low: far ? p.low : dn(p.base, .45)})
    const leg = (i, hind, far) => {
      const [fx, fy] = foot(i, hind), col = far ? dn(p.base, .5) : p.base, hy = y + (hind ? -half : half) * sin(tilt)
      if (hind) {
        const ax = fx - 4.5, ay = fy - 8.5
        const [kx, ky] = knee(-half + 1, hy + 3, ax, ay, o.H * .5, o.H * .46, -1)
        seg(c, p.id + o.name + "lo" + far, kx, ky, ax, ay, w * 1.08, w * .62, coat(far), hit)
        seg(c, p.id + o.name + "hi" + far, -half + 1, hy + 3, kx, ky, w * 2.2, w * 1.2, coat(far), hit)
        bone(c, ax, ay, w * .62, fx, fy - 1.6, w * .55, col, hit)
      } else {
        const ax = fx - 1.5, ay = fy - 6
        const [kx, ky] = knee(half - 2, hy + 4, ax, ay, o.H * .46, o.H * .44, 1)
        seg(c, p.id + o.name + "fo" + far, kx, ky, ax, ay, w * .92, w * .6, coat(far), hit)
        seg(c, p.id + o.name + "ar" + far, half - 2, hy + 4, kx, ky, w * 1.8, w, coat(far), hit)
        bone(c, ax, ay, w * .6, fx, fy - 1.6, w * .55, col, hit)
      }
      bone(c, fx - .6, fy - 1.5, 1.7, fx + 3.4, fy - 1.1, 1.3, col, hit)
      if (!hit) for (const q of [2.2, 3.6, 4.8]) wire(c, [[fx + q - .6, fy - .8], [fx + q + .9, fy]], .6, "#1a1214")
    }
    leg(1, 1, "far")
    leg(1, 0, "far")
    c.save()
    c.translate(0, y)
    c.rotate(tilt)
    const tail = Array.from({length: 7}, (_, i) => [-half - 5 - i * o.tail * (run ? 1 : .62), -5 + i * (run ? -.6 : i * .34 + .9) + sin(t * 3 + i * .7) * i * .5])
    rope(c, tail, 2.6, o.tuft ? 1 : 1.6, dn(p.base, .1), hit)
    if (o.tuft) part(c, p.id + "tuft" + o.name, [[4, -2], [-3, -3.4], [-13, 0], [-4, 3.4], [3, 2.2]].map(q => [q[0], q[1]]), {pal: p, tex: "fur", len: 5, top: p.base}, hit)
    c.restore()
    c.save()
    c.translate(0, y)
    c.rotate(tilt)
    c.scale(1, 1 + breath * .015)
    part(c, p.id + "body" + o.name, o.body, {pal: p, tex: "fur", len: o.fur || 4, n: .55, dir: PI - .12, marks: o.marks, seed: 11}, hit)
    if (o.mane) part(c, p.id + "mane" + o.name, o.mane, {pal: p, tex: "fur", len: 8, n: .9, dir: PI + .75, top: dn(p.base, .3), base: dn(p.base, .45), shag: 1.3, seed: 5}, hit)
    if (o.lava && !hit) veins(c, k, [[[-half, -2], [-8, 2], [-3, -4], [5, 1], [half - 2, -3]], [[-12, 5], [-6, 2], [-2, 6]], [[6, 1], [9, 6], [14, 4]]], "255,120,40")
    c.restore()
    leg(0, 1, "")
    leg(0, 0, "")
    const hx = half + o.neck[0], hy = y + o.neck[1] + half * sin(tilt) + (run ? -bob * .5 : sin(t * 1.7) * .7) + crouch * 4
    c.save()
    c.translate(half - 1, y - 2 + half * sin(tilt))
    seg(c, p.id + o.name + "neck", -2, 1, o.neck[0] - 2, o.neck[1] + 3, (o.nw || 8) * 1.05, (o.nw || 8) * .74, {...coat(""), dir: PI}, hit)
    c.restore()
    c.translate(hx, hy)
    c.rotate((crouch ? .16 : 0) + (run ? -.05 : sin(t * .9) * .05) - air * .12)
    o.head(c, e, k, o, hit, e.bite ?? (crouch ? .5 : air ? .6 : run ? .34 : .04 + max(0, sin(t * 2.6)) * .08))
  }
  const dogface = (c, e, k, o, hit, open) => {
    const p = o.pal
    const ear = (x, far) => {
      c.save()
      c.translate(x, -8)
      c.rotate(-.35 + (open > .3 ? -.4 : 0) + sin(e.t * 2.3) * .04)
      part(c, p.id + "ear" + o.name + far, o.ear || [[-3.4, 2], [-3, -4], [0, -10, 1], [3.4, -3], [3.2, 2]], {pal: p, tex: "fur", len: 2, dir: PI * 1.4, low: far ? p.low : p.base, base: far ? dn(p.base, .5) : p.base, top: far ? dn(p.base, .3) : p.top}, hit)
      if (!far && !hit) poly(c, dn(p.base, .6), -1.2, 1, .2, -6.4, 1.8, 1)
      c.restore()
    }
    ear(1.5, 1)
    c.save()
    c.translate(3.5, 2.2)
    c.rotate(open * .75)
    part(c, p.id + "jaw" + o.name, [[-3, -2], [5, -.8], [12, -.4], [13, 1], [7, 3], [-2, 3]], {pal: p, tex: "fur", len: 2, dir: PI, top: p.low, base: p.base}, hit)
    if (!hit) {
      c.fillStyle = "#5a1420"
      c.beginPath()
      c.ellipse(5, -1, 6.5, 1.3 + open, 0, PI, 0)
      c.fill()
      for (const x of [3, 5, 7, 9]) fang(c, x, -.4, -1.6, .7)
      fang(c, 11, -.4, -3.4, .9)
    }
    c.restore()
    part(c, p.id + "skull" + o.name, o.skull || [[-8, -3], [-5, -9], [1, -10.4], [5.5, -7.4], [9, -4.6], [15.5, -3.6], [18.6, -1.4], [17.4, 1.8], [10, 2.6], [3, 4.6], [-5, 5]], {pal: p, tex: "fur", len: 2.8, n: .9, dir: PI - .1, seed: 3}, hit)
    if (!hit) {
      for (const x of [7.5, 9.5, 11.5, 13.2]) fang(c, x, 1.6, 1.8, .7)
      fang(c, 15.4, 1, 4, 1, -.5)
      disc(c, 18, -1.7, 1.9, "#120b0e")
      disc(c, 17.6, -2.4, .6, "rgba(255,255,255,.5)")
      wire(c, [[16.8, 1.2], [11, 1.8], [6, 3.4]], .7, "rgba(10,4,8,.8)")
      if (open > .3) for (const i of [0, 1]) wire(c, [[11 + i * 2, -3.4 + i * .3], [13 + i * 2, -2.4]], .5, "rgba(10,4,8,.55)")
      wire(c, [[3.2, -6.4], [8.2, -4.6]], 1.3, dn(p.base, .7))
    }
    eye(c, k, 6.2, -4.2, 1.5, o.eye, 0, hit)
    ear(-2, 0)
  }
  const catface = (c, e, k, o, hit, open) => {
    const p = o.pal, ear = (x, far) => {
      c.save()
      c.translate(x, -8.6)
      c.rotate(-.18 - open * .7)
      part(c, p.id + "cear" + far, [[-3.6, 2], [-2.6, -5], [.6, -12, 1], [3.2, -4], [3.4, 2]], {pal: p, top: "#171015", base: far ? dn(p.base, .5) : p.base, low: p.base, mid: .5}, hit)
      wire(c, [[.6, -11.5], [.2, -15], [-1.2, -17.6]], .9, hit ? "#fff" : "#120c10")
      wire(c, [[.6, -11.5], [1.6, -15]], .7, hit ? "#fff" : "#120c10")
      c.restore()
    }
    ear(2.2, 1)
    c.save()
    c.translate(3, 2.6)
    c.rotate(open * .8)
    part(c, p.id + "cjaw", [[-2, -2], [4, -1], [8, -.6], [8.4, 1.4], [4, 3.2], [-2, 3]], {pal: p, top: p.low, base: p.top, low: p.base}, hit)
    if (!hit) { c.fillStyle = "#6a1826"; c.fillRect(1, -1.6, 6, 1.4 + open); fang(c, 7, -.6, -2.6, .8) }
    c.restore()
    part(c, p.id + "cskull", [[-7.4, -3], [-5, -8.6], [1, -10.4], [6, -7.6], [9.4, -3.6], [12.4, -1.8], [12.8, 1], [9.4, 3.4], [3, 5], [-5, 4.4]], {pal: p, tex: "fur", len: 2.4, n: .9, dir: PI - .1, seed: 3}, hit)
    if (!hit) {
      c.fillStyle = "rgba(255,246,230,.75)"
      c.beginPath()
      c.ellipse(9.6, 1, 3, 2, .1, 0, PI * 2)
      c.fill()
      poly(c, "#3a1a20", 11, -2, 13.2, -1.7, 12, .2)
      fang(c, 9.6, 2, 3.4, .9, -.3)
      for (const i of [-1, 0, 1]) wire(c, [[9, .8], [15, .6 + i * 2.2]], .3, "rgba(255,255,255,.6)")
      wire(c, [[4, -7], [8, -4.6]], 1.1, "#1a0f12")
      wire(c, [[7.4, -2.4], [8.6, .6]], .8, "#1a0f12")
    }
    eye(c, k, 6.4, -3.8, 1.8, o.eye, 1, hit)
    ear(-2.2, 0)
  }

  const bug = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || Math.sign(e.vx) || 1, p = o.pal, t = e.t, ph = pace(e, s, o.stride || 9), air = e.ground === 0 && e.k !== "c" ? 1 : 0, q = o.k || 1, n = o.legs || 4
    c.scale(s * q, q)
    if (!air) shade(c, o.reach)
    const row = far => {
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1) * 2 - 1, hx = (o.hip || 0) + u * o.span, [dx, dy] = air ? [-u * 4, -6 + sin(t * 20 + i) * 1.5] : gait(ph + (i % 2) * .5 + (far ? .25 : 0), o.stride || 9, 4), fx = hx + u * o.reach * .62 + (far ? 2 : 0) + dx, fy = dy - (far ? 1.5 : 0), w = o.thick || 1.5, col = far ? dn(p.base, .55) : p.base
        const [kx, ky] = limb(c, hx, o.y + (far ? -1 : 1), fx, fy, o.a, o.b, u < 0 ? 1 : -1, [w * 1.25, w, .35], col, hit)
        if (o.hairy && !hit) for (let j = 1; j < 4; j++) wire(c, [[kx + (fx - kx) * j / 4, ky + (fy - ky) * j / 4], [kx + (fx - kx) * j / 4 + 1.8, ky + (fy - ky) * j / 4 - 1.6]], .35, up(col, .25))
      }
    }
    row(1)
    c.save()
    if (!air && o.sway !== 0) c.translate(0, sin(ph * PI * 4) * .5 + (e.st === "wind" ? 2 : 0))
    if (air) c.rotate(-.2)
    o.torso(c, e, k, o, hit, row)
    c.restore()
  }
  const claw = (c, x, y, a, sc, open, p, hit) => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    c.scale(sc, sc)
    part(c, p.id + "palm", [[-2, -2.6], [4, -4.4], [9, -3.6], [17, -1.4, 1], [10, .4], [5, 3.4], [-1, 2.6]], {pal: p, tex: "grit", n: .5}, hit)
    c.translate(5, 2)
    c.rotate(open)
    part(c, p.id + "thumb", [[-1, -1], [5, -1.2], [11.5, -2.6, 1], [7, 2], [1, 2.4]], {pal: p}, hit)
    c.restore()
  }
  const scorpion = (c, e, k, o, hit, row) => {
    const p = o.pal, t = e.t, wag = e.sting || 0, pts = [[-17, -9]]
    let a = PI + .35
    for (let i = 0; i < 6; i++) {
      a += .48 + sin(t * 1.6 + i * .4) * .03 - wag * .06
      pts.push([pts[i][0] + cos(a) * 7.4, pts[i][1] + sin(a) * 7.4])
    }
    for (const z of [1]) {
      const [x, y] = knee(13, -9, 24, -9 + sin(t * 1.4) * 1, 7, 7, -z)
      bone(c, 13, -10, 1.7, x, y, 1.7, dn(p.base, .5), hit)
      bone(c, x, y, 1.6, 24, -10, 1.6, dn(p.base, .5), hit)
      claw(c, 24, -11, -.22, .62, .2 + max(0, sin(t * 3)) * .35, {...p, id: p.id + "far", top: p.base, base: dn(p.base, .4)}, hit)
    }
    pts.slice(0, 6).forEach((q, i) => {
      bone(c, ...q, 3.7 - i * .28, ...pts[i + 1], 3.3 - i * .28, p.base, hit, .5)
      if (!hit && i) disc(c, q[0] - .6, q[1] - 1.2, .9, up(p.top, .45))
    })
    const [tx, ty] = pts[6], ta = a + .5
    c.save()
    c.translate(tx, ty)
    c.rotate(ta)
    part(c, p.id + "sting", [[-2, -2.6], [3, -3.6], [6.4, -1], [12.5, 3.6, 1], [5, 3], [-1, 2.6]], {pal: p, low: "#1a0810"}, hit)
    if (wag) k.glow(c, 12, 3.6, 12, "rgba(255,120,60,A)", wag)
    c.restore()
    part(c, p.id + "scorp", [[-19, -8], [-13, -14.4], [-2, -16], [9, -14.6], [17, -10.6], [17, -6.8], [8, -4.6], [-10, -4.4]], {pal: p, tex: "grit", n: .8, rw: 1.2}, hit)
    if (!hit) for (let i = 0; i < 6; i++) {
      const x = -13 + i * 4.2
      wire(c, [[x, -13.6 - sin(i * .5) * 1.8], [x + 1.4, -9.6], [x, -5]], .9, "rgba(6,3,10,.6)")
      wire(c, [[x + 1, -13.8 - sin(i * .5) * 1.8], [x + 2.2, -10.4]], .6, "rgba(255,240,214,.4)")
    }
    if (o.lava && !hit) veins(c, k, [[[-14, -10], [-6, -8], [0, -12], [8, -9]], [[-2, -7], [4, -6]]], "255,120,40")
    eye(c, k, 13.4, -11.6, 1.2, o.eye, 0, hit)
    eye(c, k, 10.2, -13, .8, o.eye, 0, hit)
    row(0)
    const [x, y] = knee(12, -7, 25, -6, 8, 8, 1)
    bone(c, 12, -7.5, 2.2, x, y, 2.1, p.base, hit)
    bone(c, x, y, 2.1, 24, -7, 1.9, p.base, hit)
    claw(c, 24, -7, -.05, .86, .24 + max(0, sin(t * 3 + 2)) * .4, p, hit)
  }
  const spider = (c, e, k, o, hit, row) => {
    const p = o.pal, t = e.t, b = 1 + sin(t * 3) * .02
    c.save()
    c.translate(-14, -15)
    c.scale(b, b)
    part(c, p.id + "abd", [[9, 1], [6, -8], [-3, -11.5], [-13, -7], [-16, 2], [-10, 9], [1, 9]], {pal: p, tex: "fur", len: 3.4, n: .7, dir: PI * .9, marks: [[-9, -8, -11, 5, 1.6], [-4, -10, -5, 7, 1.6], [2, -9, 1, 7, 1.4]], seed: 9}, hit)
    if (!hit) for (const [x, y] of [[-6, -5], [-1, -7], [-9, 0]]) disc(c, x, y, 1.1, o.spot || "#e8c27a")
    c.restore()
    part(c, p.id + "ceph", [[-5, -13], [0, -19], [8, -19], [13, -14.5], [12, -9], [4, -7], [-4, -9]], {pal: p, tex: "fur", len: 2.4, n: .9, dir: PI}, hit)
    for (const z of [0, 1]) {
      const m = (e.ground ? .15 + max(0, sin(t * 5)) * .12 : .6) * (z ? 1 : .7)
      c.save()
      c.translate(11.5 - z, -11 + z)
      c.rotate(m)
      bone(c, 0, 0, 2.3, 1.6, 4.4, 1.9, z ? p.base : dn(p.base, .5), hit)
      fang(c, 1.8, 5, 5.4, 1.1, -1.8, "#1c0d12")
      c.restore()
    }
    for (const [x, y, r] of [[10.6, -15.4, 1.5], [7.4, -16.8, 1.1], [12.6, -13.4, .8], [5, -17.4, .7]]) eye(c, k, x, y, r, o.eye, 0, hit)
    row(0)
  }
  const crab = (c, e, k, o, hit, row) => {
    const p = o.pal, t = e.t
    for (const z of [1]) {
      bone(c, 10, -12, 2, 19, -18, 1.9, dn(p.base, .5), hit)
      claw(c, 19, -19, -.7 + sin(t * 2) * .1, .7, .3 + max(0, sin(t * 2.6)) * .3, {...p, id: p.id + "far", top: p.base, base: dn(p.base, .4)}, hit)
    }
    for (const z of [0, 1]) {
      const x = 5 + z * 5, y = -23 + z + sin(t * 1.7 + z) * .6
      bone(c, x - 1, -15, 1, x, y, .9, p.base, hit)
      disc(c, x, y - 1, 2, hit ? "#fff" : "#140c14")
      disc(c, x + .5, y - 1.6, .7, `rgb(${o.eye})`)
    }
    part(c, p.id + "shell", [[-18, -9, 1], [-14, -16], [-3, -20], [9, -18], [17, -11, 1], [11, -5.6], [-9, -5]], {pal: p, tex: "grit", n: .9, rw: 1.3, seed: 4}, hit)
    if (!hit) {
      for (const [x, y, r] of [[-10, -13, 1.4], [-5, -16, 1.8], [1, -13, 1.2], [6, -15, 1.5], [-2, -10, 1]]) { disc(c, x, y, r, "rgba(8,4,12,.35)"); disc(c, x - .3, y - .5, r * .6, up(p.top, .2)) }
      wire(c, [[8, -8], [12, -8.6]], .9, "rgba(10,4,10,.8)")
    }
    row(0)
    const [x, y] = knee(11, -8, 23, -12, 8, 8, 1)
    bone(c, 11, -8, 2.6, x, y, 2.5, p.base, hit)
    bone(c, x, y, 2.5, 22, -12, 2.3, p.base, hit)
    claw(c, 21, -12, -.45 + sin(t * 1.8) * .08, 1.12, .28 + max(0, sin(t * 2.6 + 1)) * .4, p, hit)
  }
  const beetle = (c, e, k, o, hit, row) => {
    const p = o.pal, t = e.t
    for (const z of [0, 1]) wire(c, [[17, -11], [23, -16 + z * 2 + sin(t * 3 + z) * 1.4], [28, -14 + z * 3 + sin(t * 3 + z) * 2]], .8, hit ? "#fff" : p.base)
    part(c, p.id + "bhead", [[9, -13], [14, -15], [19, -11], [19, -7], [13, -5], [9, -6]], {pal: p}, hit)
    part(c, p.id + "horn", [[16, -13], [20, -18], [26, -23, 1], [22, -14], [18, -9]], {pal: p}, hit)
    part(c, p.id + "elytra", [[-19, -5, 1], [-18, -14], [-8, -22], [4, -20], [12, -12], [11, -5]], {pal: p, rw: 1.3, tex: "grit", n: .25}, hit)
    if (!hit) {
      for (let i = 0; i < 4; i++) wire(c, [[-15 + i * 5, -15 - i * 1.6], [-12 + i * 5, -10], [-13 + i * 5, -5.6]], .6, "rgba(4,2,10,.5)")
      c.fillStyle = "rgba(255,255,255,.42)"
      c.beginPath()
      c.ellipse(-5, -18, 6.5, 1.8, -.12, 0, PI * 2)
      c.fill()
      wire(c, [[19, -8], [23, -6.4], [21.6, -4]], 1.2, "#140a10")
    }
    if (o.lava) {
      const u = e.fuse ?? 0
      if (!hit) veins(c, k, [[[-16, -8], [-10, -13], [-5, -9], [1, -15], [8, -10]], [[-11, -6], [-4, -9]], [[1, -15], [-2, -20]]], "255,130,40", 1 + u)
      if (u) { k.glow(c, -4, -12, 40 + u * 30, "rgba(255,140,50,A)", .4 + u * .5); c.globalAlpha *= 1 }
    }
    eye(c, k, 15.6, -11, 1.4, o.eye, 0, hit)
    row(0)
  }

  const lizard = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || Math.sign(e.vx) || 1, p = o.pal, t = e.t, ph = pace(e, s, 12), w = sin(ph * PI * 2)
    c.scale(s * (o.k || 1), o.k || 1)
    shade(c, 30)
    const leg = (hx, f, far) => {
      const [dx, dy] = gait(ph + f, 12, 5), fx = hx + dx + (hx > 0 ? 4 : -2), fy = dy - (far ? 1.4 : 0), col = far ? dn(p.base, .5) : p.base
      limb(c, hx, -9, fx, fy - 1, 8, 8, hx > 0 ? 1 : -1, [3.1, 2.3, 1.3], col, hit)
      for (const q of [-.5, .1, .7]) wire(c, [[fx, fy - 1], [fx + 4 * cos(q * .6), fy - .6 + q * .8]], 1, hit ? "#fff" : col)
    }
    leg(11, .5, 1)
    leg(-11, 0, 1)
    rope(c, Array.from({length: 12}, (_, i) => [-13 - i * 3.6, -9 + i * .62 + sin(ph * PI * 2 - i * .55) * i * .42]), 5.2, .5, p.base, hit)
    part(c, p.id + "liz", [[-17, -9], [-12, -14], [0, -16], [11, -15.4], [18, -14], [18, -8], [9, -4.6], [-8, -4.4]], {pal: p, tex: "scale", size: 2.1, marks: o.marks || [[-9, -14, -10, -8, 1.6], [-3, -15, -4, -8, 1.6], [3, -15, 2, -8, 1.6], [9, -14.6, 8, -8, 1.5]], ink: "rgba(16,10,8,.42)"}, hit)
    if (!hit) for (let i = 0; i < 9; i++) poly(c, up(p.base, .2), -13 + i * 3.2, -14 - sin(i / 8 * PI) * 2, -14 + i * 3.2, -17.6 - sin(i / 8 * PI) * 2.4, -10.6 + i * 3.2, -14.4 - sin(i / 8 * PI) * 2)
    if (o.lava && !hit) veins(c, k, [[[-14, -9], [-7, -11], [-1, -8], [7, -12], [15, -9]], [[-24, -8], [-18, -9]]], "255,120,40")
    leg(12, 0)
    leg(-11, .5)
    c.translate(17, -12)
    c.rotate(w * .06 - .05)
    const open = e.bite || max(0, sin(t * .8) - .9) * 3
    c.save()
    c.rotate(open * .5)
    part(c, p.id + "lizjaw", [[0, 1], [8, 1.6], [15, 1.4], [14, 3.4], [5, 5], [-1, 4.4]], {pal: p, top: p.low, base: p.top}, hit)
    c.restore()
    const f = max(0, sin(t * 2.2)) ** 8
    if (f > .05) wire(c, [[14, 1.6], [14 + f * 7, 1 + sin(t * 30)], [14 + f * 10, sin(t * 30) - .8], [14 + f * 7, 1 + sin(t * 30)], [14 + f * 10, sin(t * 30) + 2.2]], .8, "#e0506a")
    part(c, p.id + "lizhead", [[-3, -3], [3, -5.6], [8, -4.4], [15, -1.4], [17, .8], [14, 2.4], [4, 2.8], [-3, 3.6]], {pal: p, tex: "scale", size: 1.7}, hit)
    eye(c, k, 6.4, -2.4, 1.5, o.eye, 1, hit)
    if (!hit) disc(c, 15, -.2, .5, "#120a0a")
  }

  const toad = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || Math.sign(e.vx) || 1, p = o.pal, t = e.t, air = !e.ground, sq = air ? 0 : max(0, 1 - max(0, e.cd) * 3) * 4, puff = air ? 0 : max(0, sin(t * 2.4)) * 2.4
    c.scale(s * 1.1, 1.1)
    if (!air) shade(c, 22)
    const hind = far => {
      const col = far ? dn(p.base, .5) : p.base, hx = -11, hy = -10 + sq, [kx, ky, ax, ay, fx, fy] = air ? [-21, -5, -31, 3, -40, 9] : [1, -14 + sq, -13, -4, 1, 0]
      bone(c, hx, hy, 4.6, kx, ky, 3.4, col, hit)
      bone(c, kx, ky, 3.3, ax, ay, 2, col, hit)
      bone(c, ax, ay, 1.9, fx, fy - 1, 1.3, col, hit)
      for (const q of [-2.4, 0, 2.4]) wire(c, [[fx, fy - 1], [fx + (air ? -5 : 5), fy - .6 + q * (air ? 1 : .3)]], 1, hit ? "#fff" : col)
    }
    hind(1)
    part(c, p.id + "toad", [[-18, -8], [-13, -19], [-2, -25], [8, -26], [16, -22], [20, -16], [16, -9], [5, -4], [-9, -3.6]].map(q => [q[0], q[1]]), {pal: p, tex: "grit", n: 1.1, seed: 21}, hit)
    if (!hit) {
      for (const [x, y, r] of [[-11, -14, 1.7], [-6, -19, 2.1], [0, -21, 1.6], [-3, -14, 1.5], [-12, -9, 1.3], [5, -19, 1.2], [1, -16, 1]]) { disc(c, x, y + .5, r, "rgba(6,14,10,.45)"); disc(c, x, y, r * .85, up(p.base, .18)); disc(c, x - .4, y - .5, r * .3, "rgba(255,255,255,.5)") }
      c.fillStyle = up(p.top, .25)
      c.beginPath()
      c.ellipse(13, -9.5, 6 + puff, 4 + puff, -.2, 0, PI * 2)
      c.fill()
      wire(c, [[6, -14], [13, -13], [19.6, -16]], .9, "rgba(8,12,8,.85)")
    }
    limbs: for (const z of [1]) { bone(c, 9, -10 + sq * .5, 2.8, air ? 18 : 13, air ? -8 : -5, 2, p.base, hit); bone(c, air ? 18 : 13, air ? -8 : -5, 2, air ? 26 : 12, air ? -12 : -1, 1.3, p.base, hit) }
    hind(0)
    disc(c, 10.4, -25, 4, hit ? "#fff" : p.base)
    eye(c, k, 11, -25.4, 2.8, o.eye, 0, hit)
    if (!hit) { c.fillStyle = "#0a0508"; c.beginPath(); c.ellipse(11.2, -25.2, 2, .8, 0, 0, PI * 2); c.fill() }
  }

  const cobra = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, cd = e.cd, wind = cd < .4 ? 1 - max(0, cd) / .4 : 0, fire = max(0, 1 - (2.1 - cd) * 3) * (cd > 1.6 ? 1 : 0), sway = sin(t * 1.9) * 3
    c.scale(s * (o.k || 1), o.k || 1)
    shade(c, 22)
    for (let i = 0; i < 3; i++) {
      c.save()
      c.translate(-3 + i * 1.6, -4.5 - i * 6)
      c.scale(1 - i * .2, 1)
      part(c, p.id + "coil", [[-20, 0], [-13, -5], [0, -6], [13, -5], [20, 0], [13, 5], [0, 5.6], [-13, 5]], {pal: p, tex: "scale", size: 2.6}, hit)
      if (!hit) for (const x of [-13, -6, 1, 8, 14]) wire(c, [[x, -4.4], [x + 2, 0], [x, 4.4]], 2, "rgba(14,8,12,.3)")
      c.restore()
    }
    rope(c, [[-14, -3], [-22, -2], [-27, -3.6 + sin(t * 4)], [-31, -6 + sin(t * 4) * 1.6]], 2.4, .5, p.base, hit)
    const hx = 6 + sway - wind * 9 + fire * 14, hy = -47 + wind * 3 + fire * 5 + sin(t * 2.5), pts = []
    for (let i = 0; i <= 9; i++) {
      const u = i / 9, v = 1 - u
      pts.push([v ** 3 * -2 + 3 * v * v * u * -15 + 3 * v * u * u * (hx - 13) + u ** 3 * (hx - 3), v ** 3 * -16 + 3 * v * v * u * -27 + 3 * v * u * u * (hy + 12) + u ** 3 * (hy + 3)])
    }
    rope(c, pts, 5.6, 4.2, p.base, hit)
    if (!hit) for (let i = 1; i < 9; i++) wire(c, [[pts[i][0] + 1.6, pts[i][1] - 1.2], [pts[i][0] + 4.6, pts[i][1] + .4]], 1, up(p.top, .3))
    c.translate(hx, hy)
    c.rotate(.04 * sway - wind * .25 + fire * .1)
    c.save()
    c.scale(1 + wind * .12, 1)
    part(c, p.id + "hood", [[-1, -8], [-8, -3], [-12, 6], [-9, 16], [-3, 21], [3, 16], [5, 6], [4, -4]], {pal: p, tex: "scale", size: 2.1}, hit)
    if (!hit) {
      wire(c, [[-7, 4], [-5.4, 8], [-7.6, 11]], 1.3, up(p.top, .35))
      for (let i = 0; i < 5; i++) wire(c, [[-1, 1 + i * 3.4], [3.4 - i * .3, 1.6 + i * 3.2]], .8, up(p.top, .25))
    }
    c.restore()
    const open = wind * .35 + fire * .8
    c.save()
    c.translate(0, -2)
    c.rotate(open * .7)
    part(c, p.id + "cobjaw", [[-3, -1], [4, 0], [11, .4], [10, 2.4], [2, 3.4], [-3, 2.4]], {pal: p, top: p.low, base: p.top}, hit)
    c.restore()
    if (open > .1 && !hit) {
      c.fillStyle = "#7a2236"
      c.beginPath()
      c.moveTo(-1, -3)
      c.lineTo(11, -2.4)
      c.lineTo(10 * cos(open * .7), -2 + 10 * sin(open * .7))
      c.fill()
      fang(c, 9, -2.6, 5, .8, -.8)
      fang(c, 6.6, -2.6, 4, .7, -.6)
    } else {
      const f = max(0, sin(t * 3)) ** 5
      if (f > .05) wire(c, [[11, -2], [11 + f * 6, -1.6], [11 + f * 9, -3.4], [11 + f * 6, -1.6], [11 + f * 9, 0]], .7, "#d8405a")
    }
    part(c, p.id + "cobhead", [[-5, -3], [-2, -8], [4, -8], [10, -5.4], [13, -3.4], [11, -1.6], [2, -1], [-4, -.4]], {pal: p, tex: "scale", size: 1.8}, hit)
    eye(c, k, 5.4, -5.2, 1.4, o.eye, 1, hit)
    if (wind) k.glow(c, 10, -1, 12, "rgba(170,240,110,A)", wind * .8)
  }
  const trap = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, wind = e.cd < .4 ? 1 - max(0, e.cd) / .4 : 0, fire = e.cd > 1.7 ? 1 : 0, open = .34 + wind * .5 - fire * .24 + sin(t * 1.6) * .05
    c.scale(s, 1)
    shade(c, 24)
    for (const [a, l] of [[-.2, 24], [.35, 18], [PI + .2, 24], [PI - .4, 17], [-.75, 15], [PI + .8, 15]]) {
      c.save()
      c.translate(0, -2)
      c.rotate(a + sin(t * 1.3 + l) * .03)
      c.scale(l / 24, abs(cos(a)) > .9 ? 1 : .9)
      part(c, p.id + "leaf", [[0, 0, 1], [7, -4], [16, -3.6], [24, 0, 1], [16, 3], [7, 3]], {pal: p}, hit)
      if (!hit) wire(c, [[1, 0], [21, 0]], .6, "rgba(220,255,200,.45)")
      c.restore()
    }
    const sway = sin(t * 1.5) * 2.4 - wind * 5 + fire * 4
    rope(c, [[0, -2], [-5, -12], [-5 + sway * .4, -22], [0 + sway, -31]], 3.2, 2.4, p.base, hit)
    for (const i of [1, 2, 3]) if (!hit) fang(c, -6 + i * 1.5, -8 - i * 6, -3, .9, -3, p.low)
    c.translate(sway + 1, -33)
    c.rotate(-.3)
    const lobe = d => {
      c.save()
      c.rotate(d * open)
      c.scale(1, d)
      part(c, p.id + "lobe" + d, [[-5, 0], [-3, 8], [8, 12.6], [20, 9], [25, 2], [18, 0], [6, -1]], {pal: p, top: d < 0 ? "#f07a96" : p.top, base: d < 0 ? "#a33a58" : p.base, low: p.low, tex: "grit", n: .4}, hit)
      c.fillStyle = hit ? "#fff" : "#c94a6a"
      c.beginPath()
      c.moveTo(-3, 1)
      c.quadraticCurveTo(10, 6, 24, 2)
      c.quadraticCurveTo(12, -1, -3, 1)
      c.fill()
      for (let i = 0; i < 8; i++) wire(c, [[4 + i * 2.8, 1.8 + sin(i * .5) * 1.2], [6 + i * 3, -4.6 + sin(i * .5)]], .9, hit ? "#fff" : "#f2f6c8")
      c.restore()
    }
    lobe(-1)
    k.glow(c, 9, 0, 20, "rgba(190,240,120,A)", .3 + wind * .7)
    if (!hit) for (const [x, y] of [[8, 1], [12, -1], [15, 1.6]]) disc(c, x, y, 1.3, "#e6ffb0")
    lobe(1)
  }

  const bat = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, f = sin(t * 13 + sin(t * 2)), sc = o.k || 1
    c.translate(0, -17 - f * 2.4)
    c.scale(s * sc, sc)
    const wing = (far) => {
      c.save()
      c.translate(far ? 3 : -1, -3)
      c.scale(far ? .92 : 1, .12 + f * .95)
      const g = c.createLinearGradient(0, -40, 0, 6)
      g.addColorStop(0, hit ? "#fff" : far ? dn(p.base, .5) : mix(p.base, o.skin || "#a0506a", .45))
      g.addColorStop(1, hit ? "#fff" : far ? dn(p.low, .3) : dn(p.base, .35))
      c.fillStyle = g
      c.beginPath()
      c.moveTo(3, 2)
      c.lineTo(7, -22)
      c.quadraticCurveTo(10, -32, 8, -43)
      c.quadraticCurveTo(-1, -35, -13, -43)
      c.quadraticCurveTo(-14, -31, -28, -30)
      c.quadraticCurveTo(-22, -20, -31, -11)
      c.quadraticCurveTo(-18, -7, -10, 5)
      c.fill()
      if (!hit) {
        for (const q of [[8, -43], [-13, -43], [-28, -30], [-31, -11]]) {
          c.strokeStyle = far ? dn(p.base, .3) : up(p.base, .25)
          c.lineWidth = 1
          c.beginPath()
          c.moveTo(7, -22)
          c.quadraticCurveTo((7 + q[0]) / 2 + 2, (-22 + q[1]) / 2 - 3, ...q)
          c.stroke()
        }
        c.strokeStyle = "rgba(0,0,0,.2)"
        c.lineWidth = .5
        for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(2 - i * 3, -18); c.quadraticCurveTo(-3 - i * 4, -26 + i * 2, -7 - i * 3, -33 + i * 4); c.stroke() }
      }
      bone(c, 2, 1, 2, 7, -22, 1.2, far ? dn(p.base, .4) : p.base, hit)
      fang(c, 7.6, -23, -4, .8, 2, "#1a1014")
      c.restore()
    }
    wing(1)
    part(c, p.id + "batbody", [[10, -5], [4, -9], [-6, -7], [-13, 0], [-12, 7], [-3, 8], [6, 5]], {pal: p, tex: "fur", len: 4, n: 1, dir: PI * .85, seed: 13}, hit)
    for (const q of [-9, -5]) wire(c, [[q, 7], [q - 2, 11], [q, 12]], .9, hit ? "#fff" : p.low)
    c.save()
    c.translate(11, -5)
    c.rotate(.1 - f * .05)
    for (const [x, far] of [[3, 1], [-1.5, 0]]) {
      c.save()
      c.translate(x, -5)
      c.rotate(-.25 + far * .2)
      part(c, p.id + "batear" + far, [[-3, 2], [-4, -6], [-1, -14, 1], [3, -6], [3, 2]], {pal: p, top: far ? dn(p.base, .4) : p.top, base: far ? dn(p.base, .5) : mix(p.base, "#b06070", .4)}, hit)
      c.restore()
    }
    part(c, p.id + "bathead", [[-6, 0], [-4, -6.4], [2, -7], [6, -3.4], [9.4, -1], [9, 2.4], [3, 5], [-4, 4.6]], {pal: p, tex: "fur", len: 2, n: 1.1, dir: PI}, hit)
    if (!hit) {
      part(c, p.id + "batnose", [[6, -2], [8, -5.4, 1], [10, -1.6], [9, 1.4], [6.6, 1]], {pal: p, top: "#d8808c", base: "#8a4454", low: "#4a1f30"})
      c.fillStyle = "#3a0c18"
      c.beginPath()
      c.ellipse(6.6, 3, 2.8, 1.1 + max(0, sin(t * 4)) * .8, .2, 0, PI * 2)
      c.fill()
      fang(c, 5.6, 2, 2.2, .5)
      fang(c, 8, 1.8, 2.2, .5)
    }
    eye(c, k, 3.8, -2.6, 1.3, o.eye, 0, hit)
    c.restore()
    wing(0)
  }
  const bird = (c, e, k, o) => {
    const hit = e.flash > 0, p = o.pal, t = e.t, dive = e.k === "v" ? e.q > 0 : 0, s = e.face || Math.sign(e.vx) || 1, f = e.flap !== undefined && !dive ? e.flap : dive ? .34 : sin(t * (o.beat || 7)), sc = o.k || 1, ink = o.quill || dn(p.base, .5)
    c.translate(0, -15 - (dive ? 0 : f * 3))
    if (dive) c.rotate(atan2(e.vy, abs(e.vx)) * s)
    c.scale(s * sc, sc)
    const wing = far => {
      c.save()
      c.translate(far ? 4 : 0, -4)
      if (dive) c.rotate(-1.15)
      c.scale(far ? .9 : 1, dive ? .6 : .14 + f * .9)
      const N = 13
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1), x = u < .5 ? -4 + u * 24 : 8 - (u - .5) * 14, y = -u * 34, a = -PI + u * 1.32, l = 22 + u * 16 - (u > .85 ? (u - .85) * 40 : 0)
        c.save()
        c.translate(x, y)
        c.rotate(a)
        c.scale(l / 30, 1)
        part(c, p.id + o.name + "quill" + (far ? 1 : 0), [[0, -2], [14, -3], [27, -1.8], [31, .6], [24, 2.6], [10, 2.6], [0, 1.6]], {pal: p, top: far ? dn(ink, .3) : up(ink, .18), base: far ? dn(ink, .45) : ink, low: dn(ink, .6), rim: far ? "rgba(255,255,255,.05)" : "rgba(220,226,255,.28)", rw: .6}, hit)
        if (!hit) wire(c, [[1, 0], [28, .4]], .5, "rgba(0,0,0,.4)")
        c.restore()
      }
      part(c, p.id + o.name + "covert" + (far ? 1 : 0), [[-14, 3], [-18, -8], [-12, -22], [-2, -34], [6, -38], [11, -28], [10, -14], [8, 1]], {pal: p, tex: "plume", size: 4.4, top: far ? dn(p.base, .3) : p.top, base: far ? dn(p.base, .5) : p.base, low: far ? p.low : dn(p.base, .3)}, hit)
      c.restore()
    }
    wing(1)
    for (let i = -2; i <= 2; i++) {
      c.save()
      c.translate(-13, 1)
      c.rotate(PI + i * .13 + (dive ? 0 : f * .06))
      c.scale(.72, 1)
      part(c, p.id + o.name + "quill0", [[0, -2], [14, -3], [27, -1.8], [31, .6], [24, 2.6], [10, 2.6], [0, 1.6]], {pal: p, top: up(ink, .18), base: ink, low: dn(ink, .6), rim: "rgba(220,226,255,.28)", rw: .6}, hit)
      c.restore()
    }
    for (const z of [0, 1]) {
      const x = -3 + z * 4
      if (dive) { bone(c, x, 6, 2, x + 12, 11, 1.2, o.foot || "#c8963c", hit); for (const q of [-.5, 0, .5]) wire(c, [[x + 12, 11], [x + 17, 11 + q * 6], [x + 19, 14 + q * 6]], 1.2, hit ? "#fff" : "#1c1410") } else { bone(c, x, 6, 1.8, x - 5, 11, 1, o.foot || "#c8963c", hit); wire(c, [[x - 5, 11], [x - 9, 12], [x - 8, 14]], 1, hit ? "#fff" : "#1c1410") }
    }
    part(c, p.id + o.name + "trunk", o.trunk || [[15, -8], [8, -11], [-4, -9], [-16, -3], [-17, 1], [-8, 7], [4, 8], [13, 2]], {pal: p, tex: "plume", size: 3.4, low: o.belly || p.low}, hit)
    o.head(c, e, k, o, hit, dive)
    wing(0)
  }
  const vulture = (c, e, k, o, hit, dive) => {
    const p = o.pal, hx = dive ? 27 : 22, hy = dive ? -7 : -9
    rope(c, [[11, -5], [16, -5 + (dive ? -1 : 3)], [hx - 1, hy + 1]], 4.4, 3, "#b8765e", hit)
    part(c, p.id + "ruff", [[6, -10], [12, -11], [16, -6], [14, 1], [8, 4], [5, -2]], {pal: p, tex: "fur", len: 4, n: 1, dir: PI * .8, top: "#f2e8d6", base: "#a99a88", low: "#4c423e"}, hit)
    c.translate(hx, hy)
    part(c, p.id + "vhead", [[-4, 1], [-3, -4], [2, -5.4], [6, -3], [7, .6], [2, 3.6], [-3, 3.4]], {pal: p, top: "#e8a88c", base: "#a8604c", low: "#4c2420", tex: "grit", n: 1.4}, hit)
    part(c, p.id + "vbeak", [[5, -3.4], [11, -3.6], [15, -.4], [14.6, 4.4, 1], [11.4, 1.6], [5, 2]], {pal: p, top: "#f0dcb0", base: "#a8843c", low: "#2a1c14"}, hit)
    if (!hit) { disc(c, 8, -1.8, .6, "#1a0f0a"); wire(c, [[5, .8], [12, .8]], .5, "#2a1810") }
    eye(c, k, 2.8, -1.8, 1.3, o.eye, 0, hit)
  }
  const eagle = (c, e, k, o, hit, dive) => {
    const p = o.pal
    c.translate(dive ? 18 : 16, -10)
    part(c, p.id + "ehead", [[-9, 5], [-6, -3], [0, -6.4], [6, -4.4], [8, 0], [4, 4], [-3, 7]], {pal: p, tex: "plume", size: 2.6, top: o.crown || p.top, base: o.crown ? mix(o.crown, p.base, .4) : p.base}, hit)
    part(c, p.id + "ebeak", [[6, -3.4], [12, -3], [15.4, 1], [14.4, 5.4, 1], [11.4, 2.2], [6, 2.4]], {pal: p, top: "#ffe08a", base: "#d89a2c", low: "#3a2410"}, hit)
    if (!hit) { wire(c, [[-1, -3.6], [5.4, -2.2]], 1.2, dn(p.base, .6)); wire(c, [[5, 1], [12, 1.2]], .5, "#4a2c10") }
    eye(c, k, 3.2, -.9, 1.5, o.eye, 0, hit)
  }
  const owl = (c, e, k, o, hit) => {
    const p = o.pal
    c.translate(13, -9)
    part(c, p.id + "ohead", [[-8, 4], [-9, -4], [-3, -10], [5, -10], [10, -4], [9, 4], [1, 8]], {pal: p, tex: "plume", size: 2.8}, hit)
    if (!hit) {
      for (const x of [-.6, 6.4]) { disc(c, x, -1.4, 4.1, up(p.top, .5)); c.strokeStyle = "rgba(60,60,90,.35)"; c.lineWidth = .5; c.beginPath(); c.arc(x, -1.4, 3.6, 0, PI * 2); c.stroke() }
      fang(c, 3.4, 0, 4.2, 1.3, .3, "#2c2430")
    }
    eye(c, k, -.4, -1.6, 2.1, o.eye, 0, hit)
    eye(c, k, 6.4, -1.6, 2.1, o.eye, 0, hit)
  }
  const locust = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, b = sin(t * 46)
    c.translate(0, -17)
    c.scale(s * (o.k || 1), o.k || 1)
    c.rotate(-.1 + sin(t * 3) * .06)
    const wing = (a, l, far) => {
      c.save()
      c.translate(2, -5)
      c.rotate(a + b * .5)
      const g = c.createLinearGradient(0, 0, -l, 0)
      g.addColorStop(0, hit ? "#fff" : o.film || "rgba(255,230,170,.75)")
      g.addColorStop(1, "rgba(255,240,210,.14)")
      c.fillStyle = g
      c.globalAlpha *= far ? .5 : .85
      c.beginPath()
      c.ellipse(-l / 2, 0, l / 2, 5.4, 0, 0, PI * 2)
      c.fill()
      c.strokeStyle = "rgba(90,50,20,.5)"
      c.lineWidth = .5
      for (const q of [-.16, -.05, .05, .16]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(-l * .95, q * l * .7); c.stroke() }
      c.restore()
    }
    wing(.9, 32, 1)
    wing(.5, 26, 1)
    if (o.thin) rope(c, Array.from({length: 9}, (_, i) => [-5 - i * 4.4, -1 + sin(t * 2 + i * .3) * i * .14 + i * .3]), 2.6, 1.6, p.base, hit)
    else {
      const [x, y] = [-15, -13]
      for (const z of [1, 0]) { bone(c, -1 + z * 2, 2, 2.6, x + z * 3, y, 1.3, z ? dn(p.base, .5) : p.base, hit); bone(c, x + z * 3, y, 1.1, -19 + z * 3, 9, .6, z ? dn(p.base, .5) : p.base, hit) }
      part(c, p.id + "labd", [[2, -5], [-10, -4.4], [-24, 1, 1], [-10, 5], [2, 5]], {pal: p}, hit)
      if (!hit) for (let i = 0; i < 6; i++) wire(c, [[-3 - i * 3, -4 + i * .4], [-4 - i * 3, 4.4 - i * .4]], .7, "rgba(20,8,6,.5)")
    }
    for (const x of [2, 6, 9]) wire(c, [[x, 4], [x + 3, 9], [x + 1, 13]], 1, hit ? "#fff" : p.low)
    part(c, p.id + "lthor", [[-3, -6], [5, -8.4], [11, -5], [11, 4], [3, 6], [-3, 4]], {pal: p, tex: "grit", n: 1}, hit)
    part(c, p.id + "lhead", [[9, -6], [14, -7.4], [18, -3], [17, 4], [13, 7], [9, 4]], {pal: p}, hit)
    for (const z of [0, 1]) wire(c, [[15, -6], [21, -13 + z * 3], [28, -15 + z * 5 + sin(t * 5 + z)]], .7, hit ? "#fff" : p.base)
    if (!hit) { wire(c, [[15, 5], [17, 8], [14, 8.6]], 1, "#1c0d08") }
    disc(c, 14.4, -3, o.thin ? 4 : 2.7, hit ? "#fff" : o.ball || "#3a1410")
    disc(c, 13.8, -4, 1, "rgba(255,255,255,.8)")
    k.glow(c, 14.4, -3, 10, `rgba(${o.eye},A)`, .5)
    wing(1.15, 34)
    wing(.75, 27)
  }

  const jelly = (c, e, k, o) => {
    const hit = e.flash > 0, t = e.t, pu = sin(t * 3), rgb = o.rgb, wind = e.cd < .5 ? 1 - max(0, e.cd) / .5 : 0, drag = max(-9, min(9, -e.vx * .09))
    c.translate(0, -19)
    k.glow(c, 0, -4, 50, `rgba(${rgb},A)`, .22 + wind * .4)
    c.lineCap = "round"
    for (let i = -4; i <= 4; i++) {
      c.strokeStyle = hit ? "#fff" : `rgba(${rgb},${.5 - abs(i) * .05})`
      c.lineWidth = 1.1
      c.beginPath()
      c.moveTo(i * 3.8, 4)
      for (let j = 1; j < 8; j++) c.lineTo(i * (3.8 + pu * .3) + sin(t * 3.4 - j * .8 + i) * j * .8 + drag * j * .34, 4 + j * 5.6)
      c.stroke()
    }
    for (let i = -1; i <= 1; i++) {
      const g = c.createLinearGradient(0, 2, 0, 34)
      g.addColorStop(0, hit ? "#fff" : o.frill)
      g.addColorStop(1, `rgba(${rgb},0)`)
      c.fillStyle = g
      c.beginPath()
      const w = j => 3.4 - j * .3 + sin(t * 6 + j * 2.3 + i) * 1.3, x = j => i * 5 + sin(t * 2.6 - j * .7 + i * 2) * j * .7 + drag * j * .3
      for (let j = 0; j <= 8; j++) c.lineTo(x(j) - w(j), 2 + j * 4)
      for (let j = 8; j >= 0; j--) c.lineTo(x(j) + w(j), 2 + j * 4)
      c.fill()
    }
    const w = 18 - pu * 2, h = 19 + pu * 1.8, g = c.createRadialGradient(-5, -10, 2, 0, -3, 24)
    g.addColorStop(0, hit ? "#fff" : `rgba(${o.hi},.95)`)
    g.addColorStop(.5, hit ? "#fff" : `rgba(${rgb},.62)`)
    g.addColorStop(1, hit ? "#fff" : `rgba(${o.lo},.9)`)
    c.fillStyle = g
    c.beginPath()
    c.moveTo(-w, 3)
    c.bezierCurveTo(-w - 3, -h * .8, -w * .5, -h, 0, -h)
    c.bezierCurveTo(w * .5, -h, w + 3, -h * .8, w, 3)
    for (let i = 0; i < 6; i++) c.quadraticCurveTo(w - (i + .5) * w / 3, 8 + pu, w - (i + 1) * w / 3, 3)
    c.fill()
    if (hit) return
    for (const x of [-7, -2.4, 2.4, 7]) {
      c.fillStyle = `rgba(${o.core},.75)`
      c.beginPath()
      c.ellipse(x, -5, 2.6, 4.6, x * .05, 0, PI * 2)
      c.fill()
    }
    c.strokeStyle = `rgba(${o.hi},.35)`
    c.lineWidth = .7
    for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 5.2, 2); c.quadraticCurveTo(i * 5.4, -12, i * 1.4, -h + 1); c.stroke() }
    c.fillStyle = "rgba(255,255,255,.5)"
    c.beginPath()
    c.ellipse(-7, -13, 4.4, 2.2, -.6, 0, PI * 2)
    c.fill()
    for (let i = 0; i < 7; i++) disc(c, w - (i + .2) * w / 3.2, 3.4, 1, `rgba(${o.hi},.95)`)
    k.glow(c, 0, -5, 15, `rgba(${o.core},A)`, .16 + wind * .6)
  }

  const guard = (c, e, k, o) => {
    const hit = e.flash > 0, p = o.pal, t = e.t, wind = e.st === "wind", rush = e.st === "rush", s = e.st === "walk" ? e.face || Math.sign(e.vx) || 1 : e.dir, st = rush ? 34 : 17, ph = pace(e, s, st), breath = sin(t * 2) * .5, lean = wind ? -.16 : rush ? .34 : .03
    c.scale(s, 1)
    shade(c, 22)
    const hipY = -29 + (rush ? 3 : 0) + abs(sin(ph * PI * 2)) * 1.2, leg = (f, far) => {
      const [dx, dy] = gait(ph + f, st, rush ? 11 : 6), fx = dx + (wind ? (far ? 8 : -9) : 0), col = far ? dn(p.base, .5) : p.base
      const [kx, ky] = limb(c, far ? 3 : -2, hipY, fx - 1, dy - 4, 14.5, 14.5, -1, [4.6, 3.6, 2.5], o.under || col, hit)
      c.save()
      c.translate(kx, ky)
      c.rotate(atan2(dy - 4 - ky, fx - 1 - kx) - PI / 2)
      part(c, p.id + o.name + "shin" + far, [[-3.6, -2], [3.8, -3], [3.6, 5], [2.6, 12], [-2.4, 12]], {pal: p, top: far ? p.base : p.top, base: far ? dn(p.base, .5) : p.base, tex: o.tex, k: 3}, hit)
      c.restore()
      c.save()
      c.translate(fx, dy)
      part(c, p.id + o.name + "boot" + far, [[-4, -5], [2, -5], [8, -2], [8.4, 0, 1], [-4, 0, 1]], {pal: p, top: far ? p.base : p.top, base: far ? dn(p.base, .5) : p.base}, hit)
      c.restore()
    }
    leg(.5, 1)
    c.save()
    c.translate(0, hipY)
    c.rotate(lean)
    const hand = wind ? [3, -22] : rush ? [17, -18] : [13, -15 + breath], far = wind ? [-7, -20] : rush ? [6, -14] : [4, -12]
    limb(c, 5, -25, hand[0] + 8, hand[1], 10, 10, 1, [3.4, 2.8, 2.2], dn(p.base, .5), hit)
    if (o.cloth) for (let i = 0; i < 5; i++) {
      const x = -8 + i * 3.4, l = 20 + i % 2 * 5, w = sin(t * 2.4 + i) * 1.6 - (rush ? 10 : e.vx * s * .03)
      c.fillStyle = hit ? "#fff" : i % 2 ? o.cloth[0] : o.cloth[1]
      c.beginPath()
      c.moveTo(x - 2.4, -3)
      c.quadraticCurveTo(x - 3 + w * .4, l * .5, x - 2 + w, l)
      c.lineTo(x + w + .6, l - 4)
      c.lineTo(x + 2.4 + w, l + 1)
      c.quadraticCurveTo(x + 3 + w * .4, l * .5, x + 2.6, -3)
      c.fill()
    }
    part(c, p.id + o.name + "hips", [[-8, -4], [0, -6], [8, -4], [9, 3], [0, 6], [-9, 3]], {pal: p, tex: o.tex, k: 3}, hit)
    part(c, p.id + o.name + "chest", [[-11, -8], [-12, -22], [-6, -29], [4, -30], [12, -24], [13, -12], [8, -3], [-7, -3]], {pal: p, tex: o.tex, k: 9, rw: 1.2}, hit)
    if (!hit) {
      for (const y of [-9, -14, -19]) wire(c, [[-10, y], [1, y + 2.6], [11, y - 1]], .9, "rgba(8,4,14,.5)")
      if (o.core) { k.glow(c, 3, -19, 15, `rgba(${o.core},A)`, .4); disc(c, 3, -19, 2.4, `rgb(${o.core})`) }
    }
    c.save()
    c.translate(...hand)
    c.rotate(wind ? -.12 : rush ? -.3 : -.06)
    bone(c, -26, 0, 1.2, 30, 0, 1.2, o.wood || "#5a4232", hit)
    if (!hit) for (const x of [-10, 4, 26]) { c.fillStyle = "#caa050"; c.fillRect(x, -1.7, 2.4, 3.4) }
    part(c, p.id + o.name + "spear", [[28, -1.2], [33, -3.2], [50, 0, 1], [33, 3.2], [28, 1.2]], {pal: p, top: "#ffffff", base: o.blade || "#b8c0d8", low: "#4a5070"}, hit)
    if (wind) k.glow(c, 50, 0, 20, "rgba(255,140,100,A)", .9)
    c.restore()
    limb(c, -6, -25, ...far, 10.5, 10.5, 1, [4, 3.2, 2.4], p.base, hit)
    for (const q of [far, [hand[0] + 8, hand[1]]]) disc(c, ...q, 2.6, hit ? "#fff" : dn(p.base, .2))
    part(c, p.id + o.name + "pauld", [[-14, -20], [-13, -28], [-6, -32], [0, -28], [0, -21], [-7, -18]], {pal: p, tex: o.tex, k: 3, rw: 1.3}, hit)
    c.translate(3, -31)
    c.rotate(-lean * .6 + sin(t * 1.1) * .05)
    o.head(c, e, k, o, hit)
    c.restore()
    leg(0, "")
  }
  const helm = (c, e, k, o, hit) => {
    const p = o.pal
    if (o.plume) for (let i = 0; i < 6; i++) wire(c, [[-1, -15], [-7 - i, -20 + i * 1.5], [-14 - i + sin(e.t * 3 + i) * 2, -12 + i * 2.6]], 1.7, hit ? "#fff" : mix(o.plume, "#120810", i * .09))
    part(c, p.id + o.name + "helm", [[-7, 1], [-8, -8], [-4, -15], [3, -16], [9, -11], [10, -4], [8, 2], [0, 4]], {pal: p, tex: o.tex, k: 4, rw: 1.2}, hit)
    if (hit) return
    poly(c, "#0a0610", 1, -9.4, 10, -8, 10, -5, 2, -5.6)
    for (const x of [4, 6, 8]) wire(c, [[x, -3.6], [x + .2, 1.4]], .8, "rgba(8,4,14,.75)")
    for (const x of [4, 7.6]) { k.glow(c, x, -7, 9, `rgba(${o.eye},A)`, e.st === "walk" ? .6 : 1); disc(c, x, -7, 1, `rgb(${o.eye})`) }
    if (o.spikes) for (const [x, y, l] of [[-5, -13, 8], [0, -16, 11], [5, -14, 7]]) poly(c, up(p.top, .2), x - 1.7, y + 1, x - 1, y - l, x + 1.9, y + 1)
  }
  const skullface = (c, e, k, o, hit) => {
    const p = o.pal
    part(c, p.id + "cowl", [[-9, 4], [-11, -7], [-5, -17], [4, -17], [9, -10], [6, -4], [6, 3], [0, 7]], {pal: p, top: o.cloth[0], base: o.cloth[1], low: "#0c080c", tex: "grit", n: .6}, hit)
    part(c, p.id + "bony", [[-2, -2], [-1, -11], [5, -13], [9.6, -9], [10, -4], [8, -1.6], [7.4, 2.6], [2, 3]], {pal: p, top: "#f2e6cc", base: "#b29c7c", low: "#453628"}, hit)
    if (hit) return
    for (const x of [3.6, 8]) { c.fillStyle = "#0c0606"; c.beginPath(); c.ellipse(x, -7, 2, 2.4, 0, 0, PI * 2); c.fill(); k.glow(c, x, -7, 6, `rgba(${o.eye},A)`, .5); disc(c, x, -7, .9, `rgb(${o.eye})`) }
    poly(c, "#0c0606", 5.8, -4.6, 7.4, -4.4, 6.8, -2.6)
    for (let i = 0; i < 4; i++) wire(c, [[3 + i * 1.5, -.6], [3 + i * 1.4, 1.8]], .5, "rgba(20,8,6,.8)")
  }

  const centipede = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t
    if (e.st === "under") {
      for (let i = 0; i < 4; i++) {
        c.fillStyle = [o.dust[0], o.dust[1]][i % 2]
        c.beginPath()
        c.ellipse(-s * i * 9, 2, 17 - i * 3, 8 - i * 1.6 + sin(t * 16 + i) * 1.2, 0, PI, 0)
        c.fill()
      }
      return
    }
    c.scale(s, 1)
    const N = 13, path = Array.from({length: N}, (_, i) => {
      const u = i * 5.2
      if (e.st === "rise") {
        const y = -24 + min(i, 6) * -1.2 + max(0, i - 2) ** 1.5 * 1.9
        return [15 - u * .62, y]
      }
      return [22 - u, -8 - (i < 3 ? (3 - i) * 2.6 : 0) + sin(e.x * .12 * s + i * .9) * 1.3]
    })
    const legs = far => path.forEach(([x, y], i) => {
      if (!i) return
      const a = sin(e.x * .3 * s + i * 1.1 + (far ? PI : 0)) * 4, fy = e.st === "rise" ? y + 9 : 0, col = far ? dn(o.legc, .5) : o.legc
      wire(c, [[x, y + 1], [x + a * .4 + (far ? 1 : -1), y + (fy - y) * .35 + 1], [x + a - 2, fy]], 1.5, hit ? "#fff" : col)
    })
    legs(1)
    for (let i = N - 1; i >= 0; i--) {
      const [x, y] = path[i], q = path[max(0, i - 1)]
      c.save()
      c.translate(x, y)
      c.rotate(i ? atan2(q[1] - y, q[0] - x) : 0)
      c.scale(1 - i * .035, 1 - i * .04)
      part(c, p.id + "cseg", [[-4.6, 0], [-3, -5.4], [2, -6], [4.6, -2], [4, 3.4], [-3, 4]], {pal: p, rw: 1.1}, hit)
      c.restore()
    }
    for (const z of [0, 1]) wire(c, [path[N - 1], [path[N - 1][0] - 7, path[N - 1][1] - 3 + z * 4], [path[N - 1][0] - 13, path[N - 1][1] - 1 + z * 4]], 1.2, hit ? "#fff" : o.legc)
    legs(0)
    const [hx, hy] = path[0]
    for (const z of [0, 1]) wire(c, [[hx + 4, hy - 4], [hx + 12, hy - 11 + z * 5 + sin(t * 6 + z)], [hx + 20, hy - 10 + z * 8 + sin(t * 6 + z) * 2]], 1, hit ? "#fff" : o.legc)
    c.translate(hx, hy)
    part(c, p.id + "cface" + o.name, [[-4, 0], [-2, -6.6], [4, -6.2], [8.4, -1.4], [6, 3.8], [-2, 4.6]], {pal: p, top: up(o.legc, .2), base: o.legc, low: "#2c0d0a", rw: 1.1}, hit)
    const m = .2 + max(0, sin(t * 9)) * .5
    for (const z of [-1, 1]) { c.save(); c.translate(6, 2); c.rotate(z * m * .6 + .3); fang(c, 0, 0, 7, 1.5, 3, "#1a0808"); c.restore() }
    eye(c, k, 4, -2.8, 1.2, o.eye, 0, hit)
  }

  const mantis = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, ph = pace(e, s, 13), wind = e.st === "wind", cut = e.st === "rush" ? min(1, e.n * 5) : 0
    c.scale(s * (o.k || 1), o.k || 1)
    shade(c, 26)
    const legs = far => [[-3, -18, .5], [-9, 18 - 30, 0]].forEach(([x, f, q], i) => {
      const [dx, dy] = gait(ph + q + (far ? .5 : 0), 13, 6), fx = [12, -22][i] + dx
      limb(c, x, -27, fx, dy, 20, 22, i ? 1 : -1, [1.9, 1.4, .5], far ? dn(p.base, .5) : p.base, hit)
    })
    legs(1)
    c.save()
    c.translate(-4, -28)
    c.rotate(.28 + sin(t * 2) * .02)
    part(c, p.id + "mabd", [[4, -4], [-8, -7], [-26, -4], [-34, 2, 1], [-22, 6], [-6, 7], [4, 4]], {pal: p, rw: 1.1}, hit)
    if (!hit) for (let i = 0; i < 6; i++) wire(c, [[-3 - i * 5, -5.6], [-5 - i * 5, 5.4]], .7, "rgba(20,8,50,.5)")
    c.save()
    c.rotate(-.1 - (wind || cut ? .5 : 0) + (cut ? sin(t * 50) * .12 : 0))
    part(c, p.id + "mwing", [[3, -5], [-14, -11], [-38, -6, 1], [-20, -1], [0, 0]], {pal: p, top: "rgba(255,240,255,.75)", base: "rgba(190,150,255,.5)", low: "rgba(120,80,220,.35)"}, hit)
    c.restore()
    c.restore()
    bone(c, -3, -29, 4, 9, -47, 2.9, p.base, hit, .5)
    const arm = far => {
      const a = wind ? -1.9 - sin(t * 40) * .04 : cut ? -1.9 + cut * 2.7 : -.9 + sin(t * 1.6 + far) * .08, x = 8, y = -43 + far, ex = x + cos(a) * 12, ey = y + sin(a) * 12
      bone(c, x, y, 2.3, ex, ey, 2, far ? dn(p.base, .5) : p.base, hit)
      c.save()
      c.translate(ex, ey)
      c.rotate(a + (wind ? 1 : cut ? .5 : 2.2))
      part(c, p.id + "scythe" + far, [[-2, -2], [8, -4.6], [20, -2], [30, 6, 1], [18, 3], [6, 3], [-2, 2]], {pal: p, top: far ? p.base : "#ffffff", base: far ? dn(p.base, .4) : p.top, low: p.base, rw: 1.2}, hit)
      for (let i = 0; i < 5; i++) fang(c, 4 + i * 3.6, 2.6, 3, .8, .6, far ? p.base : "#fff")
      c.restore()
    }
    arm(1)
    legs(0)
    c.save()
    c.translate(11, -51)
    c.rotate(.12 + sin(t * 1.3) * .12)
    for (const z of [0, 1]) wire(c, [[1, -4], [5, -14 + z * 3], [14, -19 + z * 6 + sin(t * 4 + z)]], .8, hit ? "#fff" : p.top)
    part(c, p.id + "mhead", [[-6, -5], [0, -6.4], [7, -5.4], [6, 0], [3, 7, 1], [-2, 3]], {pal: p}, hit)
    for (const [x, r] of [[-4.6, 3], [6, 3.4]]) { disc(c, x, -3.6, r, hit ? "#fff" : "#2a0f48"); k.glow(c, x, -3.6, 12, `rgba(${o.eye},A)`, .7); disc(c, x + .8, -4.2, 1, `rgb(${o.eye})`) }
    c.restore()
    arm(0)
    if (cut) {
      const u = e.n * 5
      c.save()
      c.globalCompositeOperation = "lighter"
      c.strokeStyle = `rgba(236,200,255,${max(0, .9 - u * .35)})`
      c.lineWidth = 5
      c.beginPath()
      c.arc(8, -32, 38, -1.5, -1.5 + min(2.3, u * 1.4))
      c.stroke()
      c.restore()
    }
  }
  const golem = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, wind = e.st === "wind" ? min(1, e.n * 1.8) : 0, slam = e.st === "slam" ? 1 : 0, ph = pace(e, s, 18), bob = abs(sin(ph * PI * 2)) * 2
    c.scale(s, 1)
    shade(c, 36)
    const leg = (f, far) => {
      const [dx, dy] = gait(ph + f, 18, 6), x = (far ? 9 : -9) + dx * .8
      bone(c, far ? 8 : -8, -32 + bob, 8, x, dy - 10, 7, far ? dn(p.base, .4) : p.base, hit)
      c.save()
      c.translate(x, dy)
      part(c, p.id + "gfoot", [[-10, 0, 1], [-9, -10], [0, -14], [10, -9], [13, 0, 1]], {pal: p, tex: "crack", k: 4}, hit)
      c.restore()
    }
    const arm = far => {
      const a = wind ? PI * .5 - wind * 3 : slam ? .9 : 1.45 + sin(ph * PI * 2 + far * PI) * .3, x = far ? 17 : -17, y = -62 + bob, ex = x + cos(a) * 19, ey = y + sin(a) * 19, b = a + (wind ? .5 : slam ? .2 : -.5), hx = ex + cos(b) * 18, hy = ey + sin(b) * 18
      bone(c, x, y, 9, ex, ey, 7.5, far ? dn(p.base, .4) : p.base, hit)
      bone(c, ex, ey, 7, hx, hy, 8, far ? dn(p.base, .4) : p.base, hit)
      c.save()
      c.translate(hx, hy)
      part(c, p.id + "gfist", [[-10, -8], [2, -11], [11, -5], [11, 6], [1, 11], [-9, 7]], {pal: p, tex: "crack", k: 5}, hit)
      if (!hit) veins(c, k, [[[-6, -3], [0, 2], [6, -2]]], o.rgb)
      c.restore()
      disc(c, ex, ey, 3.4, `rgba(${o.rgb},.8)`)
      k.glow(c, ex, ey, 12, `rgba(${o.rgb},A)`, .4)
    }
    arm(1)
    leg(.5, 1)
    leg(0, 0)
    c.save()
    c.translate(0, bob)
    c.rotate(wind * -.12 + slam * .2)
    part(c, p.id + "gbody", [[-18, -30], [-27, -50], [-24, -68], [-8, -78], [10, -78], [26, -66], [27, -48], [17, -30], [0, -25]], {pal: p, tex: "crack", k: 16, rw: 1.6}, hit)
    if (!hit) {
      k.glow(c, 4, -54, 30, `rgba(${o.rgb},A)`, .4 + wind * .5)
      veins(c, k, [[[-20, -48], [-11, -53], [-3, -47], [4, -55], [13, -50], [22, -56]], [[4, -55], [1, -65], [8, -73]], [[-3, -47], [-6, -38], [1, -31]], [[-11, -53], [-15, -64]]], o.rgb, 1.2)
      disc(c, 4, -55, 4.6, "#fff0c8")
    }
    for (const [x, y, l, a] of [[-20, -66, 15, -.7], [-11, -75, 17, -.4], [14, -76, 13, .3]]) { c.save(); c.translate(x, y); c.rotate(a); part(c, p.id + "gspike", [[-5, 4], [-3, -8], [0, -17, 1], [4, -6], [5, 4]], {pal: p}, hit); c.restore() }
    c.translate(13, -76)
    part(c, p.id + "ghead", [[-10, 4], [-10, -8], [-2, -14], [8, -11], [13, -3], [10, 5], [0, 8]], {pal: p, tex: "crack", k: 5, rw: 1.3}, hit)
    for (const x of [2, 8.4]) eye(c, k, x, -3.4, 2, o.rgb, 0, hit)
    if (!hit) { c.fillStyle = `rgba(${o.rgb},.95)`; c.beginPath(); c.moveTo(-1, 2.6); for (let i = 0; i < 7; i++) c.lineTo(i * 1.7, i % 2 ? 1.6 : 4.2); c.lineTo(11, 1.6); c.fill() }
    c.restore()
    arm(0)
  }
  const angler = (c, e, k, o) => {
    const hit = e.flash > 0, s = e.face || 1, p = o.pal, t = e.t, lunge = e.st === "rush" ? 1 : 0, wind = e.st === "wind" ? 1 : 0, open = lunge ? .72 : wind ? .5 : .24 + sin(t * 1.8) * .05, wag = sin(t * (lunge ? 24 : 6))
    c.translate(0, -24 + sin(t * 2) * 2)
    c.scale(s * (o.k || 1), o.k || 1)
    if (lunge || wind) c.rotate((e.tilt || 0) * s)
    for (let i = -3; i <= 3; i++) wire(c, [[-22, i], [-34 + wag, i * 3.4 + wag], [-43 + wag * 3, i * 5 + wag * 2]], 1.2, hit ? "#fff" : dn(p.base, .2))
    c.fillStyle = hit ? "#fff" : "rgba(40,110,124,.55)"
    c.beginPath()
    c.moveTo(-20, 0)
    c.lineTo(-44 + wag * 3, -15 + wag * 2)
    c.quadraticCurveTo(-36 + wag, 0, -44 + wag * 3, 15 + wag * 2)
    c.fill()
    for (let i = 0; i < 6; i++) wire(c, [[-14 + i * 4, -13 - i * .8], [-19 + i * 4, -24 - i * .9 + sin(t * 3 + i)]], .9, hit ? "#fff" : p.base)
    c.save()
    c.translate(7, 5)
    c.rotate(open)
    part(c, p.id + "ajaw", [[-9, -2], [4, 0], [19, -4], [21, 0], [14, 9], [0, 12], [-11, 7]], {pal: p, tex: "grit", n: .8, top: p.base, rw: .9}, hit)
    if (!hit) for (let i = 0; i < 7; i++) fang(c, 2 + i * 2.8, -1.2 - i * .4, -6 - (i * 7 % 4) * 1.5, 1, -1, "#dff6ee")
    c.restore()
    if (!hit) { c.fillStyle = "#2a0714"; c.beginPath(); c.moveTo(0, 3); c.lineTo(24, -2); c.lineTo(7 + 18 * cos(open), 5 + 18 * sin(open)); c.fill() }
    part(c, p.id + "abody", [[25, -3], [20, -11], [9, -18], [-6, -17], [-18, -8], [-26, 0], [-18, 8], [-6, 14], [4, 10], [9, 3], [16, 1]], {pal: p, tex: "grit", n: 1, rw: 1.2, seed: 31}, hit)
    if (!hit) {
      for (let i = 0; i < 7; i++) fang(c, 10 + i * 2.2, 1 - i * .5, 6 + (i * 5 % 4) * 1.6, 1, -1, "#dff6ee")
      for (let i = 0; i < 8; i++) { const x = -20 + i * 4, y = 2 + sin(i * 1.4) * 4; disc(c, x, y, .9, `rgba(${o.rgb},.95)`); k.glow(c, x, y, 7, `rgba(${o.rgb},A)`, .5) }
    }
    c.save()
    c.translate(-4, 5)
    c.rotate(.5 + wag * .2)
    part(c, p.id + "afin", [[0, -4], [-10, -6], [-18, 0, 1], [-10, 5], [0, 4]], {pal: p}, hit)
    c.restore()
    eye(c, k, 13, -8.4, 3, "236,255,250", 0, hit)
    const lx = 34 + sin(t * 1.6) * 3, ly = -20 + cos(t * 2.1) * 3
    wire(c, [[6, -17], [14, -33], [26, -34], [lx, ly]], 1.1, hit ? "#fff" : p.base)
    k.glow(c, lx, ly, 44, `rgba(${o.rgb},A)`, .4 + wind * .5)
    disc(c, lx, ly, 3.4 + wind, "#f2fffa")
  }

  const body = {L: 30, H: 27}
  const coat = [[21, -4], [17, -13], [6, -11], [-7, -9], [-18, -9], [-22, -3], [-19, 5], [-7, 6], [5, 9], [16, 8]]
  const kinds = {
    caravan: {f: hound, L: 33, H: 25, name: "hy", pal: pal.sand, body: [[23, -5], [17, -15], [5, -14], [-8, -10], [-19, -8], [-23, -2], [-19, 6], [-7, 7], [6, 10], [17, 9]], marks: [[-16, -7, -15, 5, 2], [-10, -9, -9, 6, 2.1], [-4, -10, -3, 6, 2.2], [2, -12, 3, 8, 2.1], [9, -13, 9, 8, 2]], mane: [[21, -7], [17, -19], [4, -18], [-11, -12], [-20, -9], [-8, -9], [6, -11]], tail: 4, tuft: 1, neck: [9, -7], head: dogface, eye: "255,196,90", nw: 9},
    wolf: {f: hound, L: 32, H: 27, name: "wf", pal: pal.ash, body: coat, mane: [[21, -2], [19, -13], [9, -14], [1, -11], [6, -5], [12, 4]], tail: 4.4, tuft: 1, neck: [9, -8], head: dogface, eye: "255,214,110", fur: 5},
    snowwolf: {f: hound, L: 32, H: 27, name: "sw", pal: pal.snow, body: coat, mane: [[21, -2], [19, -14], [9, -15], [0, -11], [6, -5], [12, 5]], tail: 4.4, tuft: 1, neck: [9, -8], head: dogface, eye: "130,220,255", fur: 6},
    cinder: {f: hound, L: 34, H: 28, k: 1.08, name: "cw", pal: pal.ember, body: coat, mane: [[21, -2], [19, -15], [8, -17], [-8, -12], [-18, -9], [0, -8], [12, 4]], tail: 4.6, tuft: 1, neck: [9, -8], head: dogface, eye: "255,130,40", lava: 1, fur: 5},
    caracal: {f: hound, L: 27, H: 23, name: "cc", leg: 3, pal: pal.tawny, body: [[18, -4], [14, -10], [3, -9], [-9, -10], [-17, -8], [-19, -1], [-14, 5], [-3, 5], [8, 7], [15, 5]], tail: 3, neck: [7, -8], nw: 6.4, head: catface, eye: "190,235,110", fur: 2.6},
    lynx: {f: hound, L: 27, H: 23, name: "ly", leg: 3.6, pal: pal.snow, body: [[18, -4], [14, -11], [3, -10], [-9, -11], [-17, -9], [-19, -1], [-14, 6], [-3, 6], [8, 8], [15, 6]], marks: [[-8, -6, -7, -5, 1.8], [-2, -7, -1, -6, 1.8], [5, -6, 6, -5, 1.8], [-12, 0, -11, 1, 1.8], [0, 0, 1, 1, 1.6], [9, 0, 10, 1, 1.6]], ink: "rgba(60,64,100,.5)", tail: 1.6, neck: [7, -8], nw: 7, head: catface, eye: "140,225,255", fur: 4},
    scorpion: {f: bug, torso: scorpion, pal: pal.gold, span: 8, reach: 23, y: -8, a: 9, b: 11, eye: "255,170,70"},
    glassscorp: {f: bug, torso: scorpion, pal: pal.glass, span: 8, reach: 23, y: -8, a: 9, b: 11, eye: "255,150,240", k: 1.1},
    spider: {f: bug, torso: spider, pal: pal.crypt, span: 6, hip: 4, reach: 34, y: -12, a: 15, b: 20, hairy: 1, eye: "150,235,255", spot: "#8fe2ff"},
    whitespider: {f: bug, torso: spider, pal: pal.salt, span: 6, hip: 4, reach: 34, y: -12, a: 15, b: 20, hairy: 1, eye: "255,120,110", spot: "#d06a78"},
    dunespider: {f: bug, torso: spider, pal: pal.ash, span: 6, hip: 4, reach: 34, y: -12, a: 15, b: 20, hairy: 1, eye: "255,190,90", spot: "#d8a860"},
    crab: {f: bug, torso: crab, pal: pal.salt, legs: 4, span: 11, reach: 24, y: -8, a: 9, b: 11, thick: 1.8, eye: "255,210,140"},
    deepcrab: {f: bug, torso: crab, pal: pal.deep, legs: 4, span: 11, reach: 24, y: -8, a: 9, b: 11, thick: 1.8, eye: "130,255,235", k: 1.1},
    beetle: {f: bug, torso: beetle, pal: pal.night, legs: 3, span: 9, reach: 18, y: -7, a: 8, b: 10, thick: 1.7, eye: "255,190,90"},
    burster: {f: bug, torso: beetle, pal: pal.ember, legs: 3, span: 9, reach: 18, y: -7, a: 8, b: 10, thick: 2, eye: "255,150,50", lava: 1, k: 1.15},
    frostbeetle: {f: bug, torso: beetle, pal: pal.snow, legs: 3, span: 9, reach: 18, y: -7, a: 8, b: 10, thick: 1.7, eye: "120,215,255"},
    monitor: {f: lizard, pal: pal.moss, eye: "255,214,90"},
    salamander: {f: lizard, pal: pal.ember, eye: "255,150,40", lava: 1, k: 1.1},
    toad: {f: toad, pal: pal.moss, eye: "255,206,80"},
    cobra: {f: cobra, pal: pal.sand, eye: "255,190,70"},
    crystalcobra: {f: cobra, pal: pal.crypt, eye: "150,235,255"},
    saltcobra: {f: cobra, pal: pal.salt, eye: "255,110,100"},
    frostcobra: {f: cobra, pal: pal.snow, eye: "110,205,255"},
    glasscobra: {f: cobra, pal: pal.glass, eye: "255,150,240", k: 1.1},
    lavacobra: {f: cobra, pal: pal.ember, eye: "255,150,40", k: 1.1},
    flytrap: {f: trap, pal: pal.moss},
    anemone: {f: trap, pal: pal.deep},
    bat: {f: bat, pal: pal.night, eye: "255,206,120"},
    cavebat: {f: bat, pal: pal.crypt, eye: "150,235,255", skin: "#4a7aa8"},
    glassbat: {f: bat, pal: pal.glass, eye: "255,170,240", skin: "#e070e0", k: 1.15},
    owl: {f: bird, name: "ow", pal: pal.snow, head: owl, eye: "255,206,70", k: .66, beat: 9, quill: "#8793bd"},
    dragonfly: {f: locust, thin: 1, pal: pal.moss, eye: "140,255,220", film: "rgba(190,255,240,.6)", ball: "#1c6a6a", k: 1.05},
    locust: {f: locust, pal: pal.gold, eye: "255,170,90"},
    vulture: {f: bird, name: "vu", pal: pal.ash, head: vulture, eye: "255,206,110", k: .84, quill: "#2c2523"},
    eagle: {f: bird, name: "ea", pal: pal.sand, head: eagle, crown: "#fff6e6", eye: "255,206,70", k: .84, quill: "#3c2a24"},
    phoenix: {f: bird, name: "ph", pal: {id: "flame", top: "#ffc45a", base: "#c8421e", low: "#3c0c10", rim: "rgba(255,220,140,.8)"}, head: eagle, eye: "255,240,180", k: .95, quill: "#7c1a16", foot: "#3a2020"},
    jelly: {f: jelly, rgb: "120,200,240", hi: "226,248,255", lo: "30,70,120", core: "255,226,170", frill: "rgba(200,240,255,.7)"},
    pinkjelly: {f: jelly, rgb: "196,140,255", hi: "255,232,255", lo: "70,30,130", core: "255,200,140", frill: "rgba(255,200,240,.75)"},
    deepjelly: {f: jelly, rgb: "70,240,220", hi: "220,255,250", lo: "8,60,84", core: "255,120,170", frill: "rgba(150,255,235,.7)"},
    saltguard: {f: guard, name: "sg", pal: pal.salt, tex: "crack", head: helm, eye: "255,110,80", spikes: 1, cloth: ["#8c7f9c", "#5a4e6c"], under: "#4a4160"},
    mossguard: {f: guard, name: "mg", pal: pal.moss, tex: "grit", head: helm, eye: "255,206,90", plume: "#d8b050", cloth: ["#6c5c3a", "#453a26"], under: "#2c3a2c"},
    bandit: {f: guard, name: "bn", pal: pal.ash, tex: "grit", head: skullface, eye: "255,170,70", cloth: ["#8a3a2c", "#571f1e"], under: "#4a3a30"},
    frostguard: {f: guard, name: "fg", pal: pal.snow, tex: "crack", head: helm, eye: "110,215,255", spikes: 1, cloth: ["#4a5c9c", "#2c3868"], core: "130,220,255", under: "#4a5688"},
    glassguard: {f: guard, name: "gg", pal: pal.glass, tex: "crack", head: helm, eye: "255,150,240", spikes: 1, cloth: ["#5a2a8c", "#341658"], core: "255,170,245", under: "#4a2c80"},
    emberguard: {f: guard, name: "eg", pal: pal.ember, tex: "crack", head: helm, eye: "255,150,50", plume: "#ff8a3a", cloth: ["#7c2418", "#431010"], core: "255,140,50", under: "#2c1a18", blade: "#ff9a4a"},
    drowned: {f: guard, name: "dr", pal: pal.deep, tex: "grit", head: skullface, eye: "120,255,235", cloth: ["#2c6470", "#123642"], core: "120,255,230", under: "#173642"},
    centipede: {f: centipede, name: "ce", pal: {id: "mahog", top: "#b86a4a", base: "#54221f", low: "#180809"}, legc: "#d8923c", eye: "255,206,90", dust: ["#8a6a4c", "#6b4f3a"]},
    stormpede: {f: centipede, name: "st", pal: pal.ash, legc: "#b8803c", eye: "255,206,90", dust: ["#6b5d4c", "#4c4238"]},
    icepede: {f: centipede, name: "ip", pal: pal.snow, legc: "#7c9cd8", eye: "130,220,255", dust: ["#e8eeff", "#aab8e0"]},
    glasspede: {f: centipede, name: "gp", pal: pal.glass, legc: "#e08ae8", eye: "255,170,245", dust: ["#c8a0f0", "#8058b8"]},
    lavapede: {f: centipede, name: "lp", pal: pal.ember, legc: "#ff8a3a", eye: "255,206,90", dust: ["#ff8a3a", "#5a2418"]},
    mantis: {f: mantis, pal: pal.glass, eye: "255,160,245"},
    golem: {f: golem, pal: pal.ember, rgb: "255,140,50"},
    reefgolem: {f: golem, pal: pal.deep, rgb: "110,255,230"},
    deepmantis: {f: mantis, pal: pal.deep, eye: "120,255,230"},
    angler: {f: angler, pal: pal.deep, rgb: "130,255,225", k: 1.06}
  }
  const homes = {
    desert: {c: "scorpion", f: "bat", j: "caracal", s: "cobra", g: "bandit", w: "jelly", v: "vulture", h: "caravan", z: "centipede"},
    cave: {c: "beetle", f: "cavebat", j: "spider", s: "crystalcobra", g: "saltguard", w: "jelly", v: "vulture", h: "caravan", z: "centipede"},
    salt: {c: "crab", f: "bat", j: "whitespider", s: "saltcobra", g: "saltguard", w: "jelly", v: "vulture", h: "caravan", z: "centipede"},
    oasis: {c: "monitor", f: "dragonfly", j: "toad", s: "flytrap", g: "mossguard", w: "jelly", v: "vulture", h: "wolf", z: "centipede"},
    storm: {c: "scorpion", f: "locust", j: "dunespider", s: "cobra", g: "bandit", w: "pinkjelly", v: "vulture", h: "caravan", z: "stormpede"},
    sky: {c: "frostbeetle", f: "owl", j: "lynx", s: "frostcobra", g: "frostguard", w: "jelly", v: "eagle", h: "snowwolf", z: "icepede"},
    glass: {c: "glassscorp", f: "glassbat", j: "whitespider", s: "glasscobra", g: "glassguard", w: "pinkjelly", v: "eagle", h: "wolf", z: "glasspede", m: "mantis"},
    fire: {c: "salamander", f: "locust", j: "caracal", s: "lavacobra", g: "emberguard", w: "pinkjelly", v: "phoenix", h: "cinder", z: "lavapede", x: "burster", k: "golem"},
    abyss: {c: "deepcrab", f: "deepjelly", j: "toad", s: "anemone", g: "drowned", w: "deepjelly", v: "angler", h: "wolf", z: "centipede", a: "angler", m: "deepmantis", k: "reefgolem"}
  }
  const draw = (c, e, k, theme) => {
    const o = kinds[e.sp ||= homes[theme || "desert"][e.k] || homes.desert[e.k]]
    o.f(c, e, k, o)
  }
  return {draw, kinds, homes, part, bone, limb, knee, eye, fang, wire, rope, veins, gait, mix, up, dn, pal, claw, seg, shade, skin: k => kinds[k].pal?.base || "#3a6f92"}
})()
