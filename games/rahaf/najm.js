const NAJM = {
  ink: {bisht: ["#0f1433", "#1c2350", "#2e3a7c"], thobe: ["#f6f3ea", "#cfd3e6"], trim: ["#f3d58a", "#c9973e"], skin: ["#ecc39c", "#c08a62"], hair: ["#f4f6ff", "#b9c3ec", "#7f8cc4"], light: "rgba(190,215,255,A)"},
  draw(c, o = {}) {
    const k = NAJM.ink, t = o.t || 0, walk = o.walk || 0, float = o.float || 0, reach = o.reach || 0, f = o.fade || 0, PI = Math.PI
    const lit = 1 - f * .85
    const sway = Math.sin(t * (walk ? 7 : 2)) * (walk ? 1.8 : .7), bob = float ? -10 + Math.sin(t * 2) * 2.4 : walk ? Math.abs(Math.sin(t * 7)) * -1.6 : Math.sin(t * 2) * .5
    const P = (pts, close = true) => {
      c.beginPath()
      c.moveTo(pts[0], pts[1])
      for (let i = 2; i < pts.length; i += 6) c.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5])
      if (close) c.closePath()
    }
    const glow = (x, y, r, col, a) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, col.replace("A", a))
      g.addColorStop(1, col.replace("A", 0))
      c.fillStyle = g
      c.fillRect(x - r, y - r, r * 2, r * 2)
    }
    const lin = (x0, y0, x1, y1, stops) => {
      const g = c.createLinearGradient(x0, y0, x1, y1)
      stops.forEach(([p, col]) => g.addColorStop(p, col))
      return g
    }
    const star = (x, y, r, a, rot = 0, rgb = "255,255,255") => {
      c.fillStyle = `rgba(${rgb},${a})`
      c.beginPath()
      for (let i = 0; i < 8; i++) {
        const q = i * PI / 4 + rot, rr = i % 2 ? r * .28 : r
        c.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr)
      }
      c.closePath()
      c.fill()
    }

    const sit = o.sit || 0, D = sit * 21, Di = D / 1.16, yaw = o.yaw ?? .44, back = Math.cos(yaw) < .05, gone = Math.sin(yaw), shift = gone < .426 ? (gone / .426 - 1) * 1.8 : (gone - .426) * 15, joy = o.joy > .5
    c.save()
    c.scale(o.face || 1, 1)
    if (o.lean) c.transform(1, 0, -o.lean, 1, 0, 0)
    if (o.yaw !== undefined) c.translate(-6, 0)
    if (float) {
      c.save()
      c.globalCompositeOperation = "lighter"
      glow(2, -2, 26, k.light, .35 * lit)
      c.restore()
      c.fillStyle = `rgba(190,215,255,${.12 * lit})`
      c.beginPath()
      c.ellipse(2, 0, 18, 3, 0, 0, PI * 2)
      c.fill()
    }
    c.translate(0, bob + D)
    c.save()
    c.globalCompositeOperation = "lighter"
    glow(8, -78, 70, k.light, .22 * lit)
    c.restore()
    const ga = c.globalAlpha
    c.globalAlpha = ga * (1 - f * .4)
    c.save()
    c.scale(1, 1.16)

    const Y = 1.16, wind = walk ? 1 : float ? .7 : .2
    const coat = k.coat || ["#121838", "#1f2a5c", "#34459a"], pants = k.pants || ["#343c6e", "#1a1f3c"], sash = k.sash || ["#f1e4bd", "#b9a676"]
    const ribbon = (pts, w0, w1, fill) => {
      const L = [], R = []
      pts.forEach(([x, y], i) => {
        const a = pts[Math.min(i + 1, pts.length - 1)], b = pts[Math.max(i - 1, 0)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, w = w0 + (w1 - w0) * i / (pts.length - 1)
        L.push([x - dy / l * w, y + dx / l * w])
        R.push([x + dy / l * w, y - dx / l * w])
      })
      c.beginPath()
      ;[...L, ...R.reverse()].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y))
      c.closePath()
      c.fillStyle = fill
      c.fill()
    }
    const flow = (x, y, len, m, a0, a1, ph) => {
      const out = [[x, y]]
      for (let i = 1; i <= m; i++) {
        const u = i / m, a = a0 + (a1 - a0) * u + Math.sin(t * (walk ? 8 : 2.4) - u * 4 + ph) * (.15 + wind * .25) * u
        x += Math.cos(a) * len / m
        y += Math.sin(a) * len / m
        out.push([x, y])
      }
      return out
    }
    const swing = walk ? Math.sin(t * 7) * .5 : float ? .12 + Math.sin(t * 2) * .05 : Math.sin(t * 2) * .03
    const arm = (sx, sy, a, back) => {
      if (o.hands) {
        const q = o.hands[back ? 1 : 0], to = [q[0] + 6, (q[1] - D) / 1.16], d = Math.hypot(to[0] - sx, to[1] - sy) || 1, u = Math.max(0, d - 5) / d, [e, w] = RAHAF.ik([sx, sy], [sx + (to[0] - sx) * u, sy + (to[1] - sy) * u], 11.4, back ? -1 : 1)
        return [[sx, sy], e, w]
      }
      if (o.hug && !back) return [[sx, sy], [sx + 14, sy + 7], [sx + 27, sy + 6]]
      if (reach && !back) return [[sx, sy], [sx + 7, sy + 3], [sx + 15, sy + 1.4]]
      const e = [sx + Math.sin(a) * 10.4, sy + Math.cos(a) * 10.4], b = a + (walk ? .25 + Math.abs(a) * .3 : .12)
      return [[sx, sy], e, [e[0] + Math.sin(b) * 9.4, e[1] + Math.cos(b) * 9.4]]
    }
    const hand = (pts, back) => {
      const [, e, w] = pts, dx = w[0] - e[0], dy = (w[1] - e[1]) * Y, open = o.hands || reach && !back
      c.save()
      c.translate(w[0], w[1])
      c.scale(1, 1 / Y)
      c.rotate(Math.atan2(dy, dx) - PI / 2)
      const fingers = [[-1.45, 2.5], [-.5, 3.1], [.45, 3.3], [1.4, 2.9]]
      const skin = back ? "#c99a76" : k.skin[0], edge = back ? "#7c5038" : "#9a6446"
      for (const [col, wd] of [[edge, 1.45], [skin, .95]]) {
        c.strokeStyle = col
        c.lineCap = "round"
        c.lineWidth = wd
        for (const [fx, len] of fingers) {
          c.beginPath()
          c.moveTo(fx * .9, 3.4)
          open ? c.lineTo(fx * 1.1, 3.4 + len * 1.1) : c.quadraticCurveTo(fx, 3.4 + len * .75, fx + .9, 3.4 + len)
          c.stroke()
        }
        c.lineWidth = wd + .15
        c.beginPath()
        c.moveTo(1.5, 1.2)
        c.quadraticCurveTo(open ? 3.6 : 2.9, 1.8, open ? 3.9 : 2.7, open ? 3.4 : 3.9)
        c.stroke()
        c.fillStyle = col
        c.beginPath()
        c.ellipse(0, 2.2, 2 + (wd - .95), 2.3 + (wd - .95), 0, 0, PI * 2)
        c.fill()
      }
      c.strokeStyle = "rgba(150,90,65,.5)"
      c.lineWidth = .3
      c.beginPath()
      c.moveTo(-1.3, 3.4)
      c.quadraticCurveTo(0, 3.9, 1.3, 3.4)
      c.stroke()
      if (open && !o.hands) {
        c.save()
        c.globalCompositeOperation = "lighter"
        glow(.3, 5.4, 16, k.light, .75 * lit)
        c.restore()
        star(.3, 5.4, 3, .95 * lit, t)
      }
      c.restore()
    }
    const sleeve = (pts, back) => {
      const [s, e, w] = pts
      for (const [col, wd] of [[k.coat ? coat[0] : back ? "#0c1130" : "#0e1434", 6.2], [back ? k.coat ? coat[1] : "#182152" : coat[2], 5]]) {
        c.strokeStyle = col
        c.lineWidth = wd
        c.lineCap = "round"
        c.lineJoin = "round"
        c.beginPath()
        c.moveTo(...s)
        c.quadraticCurveTo(...e, (e[0] + w[0]) / 2, (e[1] + w[1]) / 2)
        c.lineTo(w[0] + (e[0] - w[0]) * .12, w[1] + (e[1] - w[1]) * .12)
        c.stroke()
      }
      if (!back) {
        c.strokeStyle = "rgba(170,195,255,.45)"
        c.lineWidth = .8
        c.beginPath()
        c.moveTo(s[0] + 2.4, s[1])
        c.quadraticCurveTo(e[0] + 2.4, e[1], (e[0] + w[0]) / 2 + 2.2, (e[1] + w[1]) / 2)
        c.stroke()
      }
      const cx = w[0] + (e[0] - w[0]) * .2, cy = w[1] + (e[1] - w[1]) * .2, nx = -(e[1] - w[1]), ny = e[0] - w[0], l = Math.hypot(nx, ny)
      c.strokeStyle = back ? "#8a6a30" : k.trim[0]
      c.lineWidth = 1.5
      c.beginPath()
      c.moveTo(cx + nx / l * 2.7, cy + ny / l * 2.7)
      c.lineTo(cx - nx / l * 2.7, cy - ny / l * 2.7)
      c.stroke()
    }

    const legs = []
    for (const [s, hx] of [[0, 2], [1, 8]]) {
      const ph = t * 7 + s * PI, a = walk ? Math.sin(ph) * .46 : float ? .1 + s * .14 : .04, f = walk ? .12 + Math.max(0, Math.cos(ph)) * .85 : float ? .25 : .08
      let knee = [hx + Math.sin(a) * 13, -26 + Math.cos(a) * 13], heel = [knee[0] + Math.sin(a - f) * 10.5, knee[1] + Math.cos(a - f) * 10.5], tilt = (f - a) * .6
      if (sit) {
        const x = hx + sit * (s ? 20 : 15), y = -2.5 - Di, d = Math.min(25, Math.hypot(x - hx, y + 26)), h = Math.sqrt(Math.max(0, 169 - d * d / 4)), q = Math.atan2(y + 26, x - hx)
        knee = [hx + Math.cos(q) * d / 2 + Math.sin(q) * h, -26 + Math.sin(q) * d / 2 - Math.cos(q) * h]
        heel = [hx + Math.cos(q) * d, -26 + Math.sin(q) * d]
        tilt = 0
      }
      legs.push(() => {
        c.save()
        c.lineCap = c.lineJoin = "round"
        c.strokeStyle = s ? pants[0] : pants[1]
        c.lineWidth = 5.6
        c.beginPath()
        c.moveTo(hx, -26)
        c.lineTo(...knee)
        c.lineTo(...heel)
        c.stroke()
        const m = [knee[0] + (heel[0] - knee[0]) * .55, knee[1] + (heel[1] - knee[1]) * .55]
        c.strokeStyle = s ? "#6a4026" : "#3e2414"
        c.lineWidth = 5.4
        c.beginPath()
        c.moveTo(...m)
        c.lineTo(...heel)
        c.stroke()
        c.save()
        c.translate(...m)
        c.rotate(Math.atan2(heel[1] - m[1], heel[0] - m[0]) - PI / 2)
        c.fillStyle = s ? "#c9a356" : "#7a6030"
        c.fillRect(-2.8, -2.6, 5.6, 1)
        c.restore()
        c.translate(...heel)
        c.rotate(tilt)
        c.fillStyle = s ? lin(0, -3, 0, 2.5, [[0, "#6a4026"], [1, "#4e2e18"]]) : "#3e2414"
        c.beginPath()
        c.moveTo(-2.7, -2)
        c.lineTo(2.6, -1.6)
        c.bezierCurveTo(5.2, -1.2, 6.4, 0, 6.2, 2.5)
        c.lineTo(-2.7, 2.5)
        c.quadraticCurveTo(-3.2, 0, -2.7, -2)
        c.closePath()
        c.fill()
        c.fillStyle = "#24140a"
        c.fillRect(-2.9, 1.7, 9.2, 1)
        c.restore()
      })
    }
    legs[0]()
    const backArm = arm(0, -55, -swing, 1), frontArm = arm(11.8, -55, swing + (walk ? 0 : .16), 0), limbs = () => {
      sleeve(backArm, 1)
      hand(backArm, 1)
      sleeve(frontArm, 0)
      hand(frontArm, 0)
    }
    if (o.hands && back) limbs()
    if (!o.hug && !o.hands) {
      sleeve(backArm, 1)
      hand(backArm, 1)
    }
    legs[1]()

    const tail = flow(-3.6, -34, walk ? 20 : 9, 8, walk ? PI * .97 : PI * .6, walk ? PI * 1.02 : PI * .52, 0)
    const tail2 = flow(-3.2, -33.4, walk ? 16 : 7, 8, walk ? PI * .92 : PI * .56, walk ? PI * .98 : PI * .5, 1.3)
    ribbon(tail2, 1, .8, sash[1])
    ribbon(tail, 1.2, 1, k.sash ? sash[0] : "#e6d6a8")

    const wb = walk ? 2.6 + Math.sin(t * 7) * 1.4 : float ? 1.8 + Math.sin(t * 3) : .5 + Math.sin(t * 1.6) * .3
    const hem = []
    for (let i = 0; i <= 8; i++) {
      const u = i / 8
      hem.push([-8 - wb - sit * 4 + u * (25 + wb + sit * 6), -11 - sit * 6.5 + Math.sin(u * PI * 2.5 + t * (walk ? 7 : 1.6)) * .8 - (1 - u) * wb * .6])
    }
    const body = () => {
      c.beginPath()
      c.moveTo(1, -60)
      c.bezierCurveTo(-3, -60, -5, -58, -5.2, -54)
      c.bezierCurveTo(-5.6, -48, -4.4, -40, -3.2, -34)
      c.bezierCurveTo(-5, -26, hem[0][0] + 1, hem[0][1] - 6, hem[0][0], hem[0][1])
      for (let i = 1; i < hem.length; i++) c.quadraticCurveTo((hem[i - 1][0] + hem[i][0]) / 2, (hem[i - 1][1] + hem[i][1]) / 2 + 1.2, hem[i][0], hem[i][1])
      c.bezierCurveTo(15.4 + sit * 2, -20 - sit * 4, 13.4, -28, 12.2, -34)
      c.bezierCurveTo(13.4, -40, 14.6, -48, 14, -54)
      c.bezierCurveTo(13.6, -58, 12, -60, 10, -60)
      c.closePath()
    }
    body()
    c.fillStyle = lin(-8, 0, 16, 0, [[0, coat[0]], [.6, coat[1]], [1, coat[2]]])
    c.fill()
    c.save()
    body()
    c.clip()
    c.fillStyle = lin(0, -60, 0, -10, [[0, "rgba(0,0,0,0)"], [1, "rgba(4,6,24,.4)"]])
    c.fillRect(-20, -62, 40, 54)
    c.strokeStyle = "rgba(6,8,30,.5)"
    c.lineWidth = 1
    for (const [a, d] of [[-2.6, -6 - wb], [2.6, 1.6 - wb * .4]]) {
      c.beginPath()
      c.moveTo(a, -32)
      c.quadraticCurveTo(a - .6, -22, d, -11)
      c.stroke()
    }
    k.deco?.(c, t, [-14 - wb, -60, 36 + wb, 46], "body")
    const front = draw => {
      if (back) return
      c.save()
      body()
      c.clip()
      c.translate(shift * .8, 0)
      draw()
      c.restore()
    }
    front(() => {
    c.fillStyle = lin(0, -60, 0, -48, [[0, "#ffffff"], [1, "#d7dbec"]])
    c.beginPath()
    c.moveTo(3.4, -60.4)
    c.lineTo(9.6, -60.4)
    c.lineTo(6.6, -47.6)
    c.closePath()
    c.fill()
    })
    c.translate(0, sit * -6.5)
    c.fillStyle = k.trim[1]
    c.fillRect(-20, -13.2, 40, 2.4)
    c.fillStyle = k.trim[0]
    c.fillRect(-20, -13.2, 40, .7)
    c.fillStyle = "rgba(255,255,255,.9)"
    for (let x = -10; x < 18; x += 3.2) star(x, -11.8, .7, .8)
    c.restore()
    k.fur?.(c, hem.flatMap(([x, y], i) => i < 8 ? [[x, y - .5], [(x + hem[i + 1][0]) / 2, (y + hem[i + 1][1]) / 2]] : [[x, y - .5]]), 2)

    front(() => {
    c.lineCap = "round"
    for (const [w, col] of [[1.5, k.trim[1]], [.7, k.trim[0]]]) {
      c.strokeStyle = col
      c.lineWidth = w
      c.beginPath()
      c.moveTo(3.4, -60.2)
      c.lineTo(6.6, -47.6)
      c.lineTo(9.6, -60.2)
      c.moveTo(6.6, -47.6)
      c.quadraticCurveTo(7.2, -41, 7.8, -36.4)
      c.stroke()
    }
    c.fillStyle = k.trim[0]
    for (const y of [-45.6, -41.6, -37.8]) {
      c.beginPath()
      c.ellipse(7 + (y + 48) * .05, y, 1.2, .55, 0, 0, PI * 2)
      c.fill()
    }
    })
    c.fillStyle = lin(0, -37, 0, -31, [[0, sash[0]], [1, sash[1]]])
    c.beginPath()
    c.moveTo(-3.6, -37)
    c.quadraticCurveTo(4.6, -36, 12.6, -37.2)
    c.lineTo(12.4, -32.4)
    c.quadraticCurveTo(4.6, -31.4, -3.4, -32.4)
    c.closePath()
    c.fill()
    c.strokeStyle = "rgba(120,95,50,.5)"
    c.lineWidth = .4
    c.beginPath()
    c.moveTo(-3.4, -34.6)
    c.quadraticCurveTo(4.6, -33.6, 12.4, -34.8)
    c.stroke()
    c.strokeStyle = "rgba(170,195,255,.4)"
    c.lineWidth = .9
    c.beginPath()
    c.moveTo(-5, -56)
    c.bezierCurveTo(-5.6, -48, -4.4, -40, -3.2, -34)
    c.stroke()

    front(() => {
    c.save()
    c.globalCompositeOperation = "lighter"
    const pulse = .8 + Math.sin(t * 3) * .2
    glow(6.4, -53.4, 9, k.light, .55 * lit * pulse)
    c.restore()
    star(6.4, -53.4, 2.6 * (.6 + lit * .4), .95, t * .3, "70,110,220")
    star(6.4, -53.4, 1.4 * (.6 + lit * .4), .95 * (.35 + lit * .65), t * .3, "235,245,255")
    })

    if (!o.hands) {
      sleeve(frontArm, 0)
      hand(frontArm, 0)
    }
    c.restore()

    c.save()
    c.translate(0, -58 * 1.16)
    c.scale(.84, .84)
    if (o.hug) c.rotate(.09)
    if (o.nod) c.rotate(o.nod)
    c.translate(0, 58)

    c.fillStyle = lin(0, -62, 0, -54, [[0, "#ffffff"], [1, "#cfd4e8"]])
    P([2, -60.6, 6, -62, 13, -62, 16, -60, 16, -57.4, 12, -56.6, 6, -56.6, 2.4, -57.6, 1.6, -58.4, 1.6, -59.8, 2, -60.6])
    c.fill()
    c.fillStyle = lin(0, -64, 0, -58, [[0, k.skin[1]], [1, "#a87452"]])
    c.fillRect(6, -65, 8, 5)

    const hairCol = lin(0, -92, 0, -64, [[0, k.hair[0]], [.45, k.hair[1]], [1, k.hair[2]]])
    const lift = float ? 1.6 : .6
    c.fillStyle = hairCol
    c.beginPath()
    c.moveTo(0, -61)
    c.bezierCurveTo(-4.4, -64, -6, -70, -5.4, -75)
    c.quadraticCurveTo(-9, -76 - lift, -8, -80)
    c.quadraticCurveTo(-6, -79, -4.6, -81)
    c.quadraticCurveTo(-6, -87 - lift, -1, -89.6)
    c.bezierCurveTo(4, -93 - lift, 13, -93, 18.4, -90.4)
    c.bezierCurveTo(24, -87, 25.6, -81, 24.8, -75)
    c.lineTo(22, -78)
    c.bezierCurveTo(14, -82, 4, -78, -1, -60)
    c.fill()

    const face = () => {
      c.beginPath()
      c.moveTo(.4, -72)
      c.bezierCurveTo(0, -82, 6, -86, 11.4, -86)
      c.bezierCurveTo(18.6, -86, 23.4, -81, 23.2, -72)
      c.bezierCurveTo(23, -64, 18.4, -58.6, 11.6, -58.6)
      c.bezierCurveTo(5, -58.6, .8, -64, .4, -72)
      c.closePath()
    }
    face()
    c.fillStyle = (() => {
      const g = c.createRadialGradient(13, -73, 2, 11, -71, 15)
      g.addColorStop(0, "#f6d3b0")
      g.addColorStop(.72, k.skin[0])
      g.addColorStop(1, k.skin[1])
      return g
    })()
    c.fill()
    c.save()
    face()
    c.clip()
    c.fillStyle = lin(0, -88, 0, -76, [[0, "rgba(60,70,140,.45)"], [1, "rgba(60,70,140,0)"]])
    c.fillRect(-2, -90, 28, 16)
    c.fillStyle = lin(0, 0, 7, 0, [[0, "rgba(90,60,90,.35)"], [1, "rgba(90,60,90,0)"]])
    c.fillRect(-1, -88, 10, 32)
    c.restore()

    if (!back) {
    c.fillStyle = k.skin[1]
    c.beginPath()
    c.ellipse(1.4, -70.6, 1.6, 2.3, .2, 0, PI * 2)
    c.fill()
    c.fillStyle = k.skin[0]
    c.beginPath()
    c.ellipse(1.7, -70.6, .9, 1.5, .2, 0, PI * 2)
    c.fill()
    }
    if (back) {
      c.fillStyle = hairCol
      c.beginPath()
      c.moveTo(-3, -74)
      c.bezierCurveTo(-2, -92, 26, -92, 24.8, -74)
      c.bezierCurveTo(25, -67, 22, -63, 19, -60)
      c.quadraticCurveTo(17, -62.6, 15, -59.4)
      c.quadraticCurveTo(12, -62, 9.6, -58.8)
      c.quadraticCurveTo(7, -62, 4, -59.6)
      c.bezierCurveTo(0, -63, -3, -67, -3, -74)
      c.fill()
    }

    c.fillStyle = hairCol
    c.beginPath()
    c.moveTo(-.6, -74)
    c.bezierCurveTo(-1.2, -84, 5, -88.4, 12.6, -88.4)
    c.bezierCurveTo(20.4, -88.4, 25, -83.6, 24.6, -74)
    c.quadraticCurveTo(23.6, -77, 22.6, -78)
    c.quadraticCurveTo(22.6, -75.4, 23.4, -73.4)
    c.quadraticCurveTo(20.4, -75.6, 19.8, -79.2)
    c.quadraticCurveTo(17.8, -77, 15.6, -76.6)
    c.quadraticCurveTo(16.2, -78.4, 15.8, -80.2)
    c.quadraticCurveTo(12.6, -77.6, 9.2, -78)
    c.quadraticCurveTo(10.6, -79.4, 10.8, -81.2)
    c.quadraticCurveTo(7, -79.4, 3.6, -80)
    c.quadraticCurveTo(1.6, -77, -.6, -74)
    c.fill()
    c.strokeStyle = "rgba(120,135,200,.55)"
    c.lineWidth = .45
    c.lineCap = "round"
    for (const [a, b, d, e] of [[8, -87, 10.2, -81.4], [15, -87.6, 15.6, -80.6], [20.4, -86, 22, -79], [3.4, -84.6, 3.8, -80.4]]) {
      c.beginPath()
      c.moveTo(a, b)
      c.quadraticCurveTo((a + d) / 2 + 1, (b + e) / 2, d, e)
      c.stroke()
    }
    c.strokeStyle = "rgba(255,255,255,.85)"
    c.lineWidth = .9
    c.beginPath()
    c.moveTo(5.6, -85.6)
    c.quadraticCurveTo(12, -88.4, 19.4, -85.8)
    c.stroke()
    if (!k.gear) {
      c.strokeStyle = hairCol
      c.lineWidth = 1.5
      c.beginPath()
      c.moveTo(11, -88)
      c.bezierCurveTo(10, -92.6, 12.6 + sway * .4, -95 - lift * 2, 16 + sway * .6, -95.6 - lift * 2)
      c.stroke()
    }

    if (!back) {
    c.save()
    face()
    c.clip()
    c.translate(shift, 0)
    const blink = o.shut || (t * .29 % 1) > .965 ? .12 : 1
    for (const [x, s] of [[6.4, .9], [16, 1]]) {
      const y = -69.4, rx = 2.3 * s, ry = 2.75 * blink
      if (joy) {
        c.strokeStyle = "#141838"
        c.lineWidth = 1.2
        c.lineCap = "round"
        c.beginPath()
        c.arc(x, y + 1.6, 2.6 * s, PI * 1.12, PI * 1.88)
        c.stroke()
        continue
      }
      c.fillStyle = "#fbfaf6"
      c.beginPath()
      c.ellipse(x, y, rx + .5, ry + .3, 0, 0, PI * 2)
      c.fill()
      c.fillStyle = "#1e2550"
      c.beginPath()
      c.ellipse(x + .35, y + .25, rx * .86, ry * .95, 0, 0, PI * 2)
      c.fill()
      if (blink > .5) {
        c.fillStyle = lin(0, y - 3, 0, y + 3, [[0, "#33408a"], [.6, "#6f9ae0"], [1, "#d9ecff"]])
        c.beginPath()
        c.ellipse(x + .35, y + .6, rx * .64, ry * .64, 0, 0, PI * 2)
        c.fill()
        star(x + 1 * s, y - 1.2, 1.25 * s, 1)
        c.fillStyle = "rgba(255,255,255,.85)"
        c.beginPath()
        c.arc(x - .7 * s, y + 1.5, .4, 0, PI * 2)
        c.fill()
      }
      c.strokeStyle = "#141838"
      c.lineWidth = .9
      c.lineCap = "round"
      c.beginPath()
      c.ellipse(x, y, rx + .55, ry + .35, 0, PI * 1.1, PI * 1.96)
      c.stroke()
      c.strokeStyle = "rgba(150,160,210,.95)"
      c.lineWidth = .75
      c.beginPath()
      c.moveTo(x - 2.4 * s, -73.6)
      c.quadraticCurveTo(x, -74.8, x + 2.7 * s, -74.2)
      c.stroke()
    }
    c.save()
    c.globalCompositeOperation = "multiply"
    c.fillStyle = "rgba(210,120,110,.32)"
    for (const [x, r] of [[3.8, 2.2], [17.6, 2]]) {
      c.beginPath()
      c.ellipse(x, -65.4, r, r * .65, 0, 0, PI * 2)
      c.fill()
    }
    c.restore()
    c.strokeStyle = "rgba(130,80,55,.55)"
    c.lineWidth = .6
    c.beginPath()
    c.moveTo(12.2, -67.4)
    c.lineTo(12.8, -66.2)
    c.stroke()
    c.strokeStyle = "#7a3e2a"
    c.lineWidth = .7
    c.beginPath()
    c.moveTo(9.6, -63.6)
    c.quadraticCurveTo(11.4, -62.2, 13.4, -63.8)
    c.stroke()
    if (o.mouth > .05) RAHAF.lips(c, 11.5, -63.4, o.mouth)
    c.restore()
    }
    k.gear?.(c, t, back)
    c.restore()
    if (o.hands && !back) {
      c.save()
      c.scale(1, 1.16)
      limbs()
      c.restore()
    }

    c.globalAlpha = ga
    c.save()
    c.globalCompositeOperation = "lighter"
    for (let i = 0; i < 9; i++) {
      const a = t * .5 + i * .7, r = 20 + (i * 9) % 16, y = -70 + Math.sin(a * 1.3 + i) * 34 - ((t * 5 + i * 11) % 30)
      star(4 + Math.cos(a) * r, y, .7 + (i % 3) * .35, (.25 + .3 * Math.sin(t * 3 + i * 2)) * lit, t + i)
    }
    c.restore()
    c.restore()
  }
}
