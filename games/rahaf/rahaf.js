const RAHAF = {
  ink: {cloak: ["#141236", "#252158", "#39347c"], hood: "#0c0a22", skin: ["#e2ad80", "#b87a52"], hair: "#21130e", scarf: ["#f4b544", "#c9781f"], sadu: ["#7d1d24", "#efe3c8", "#1a0e10"], brass: ["#ffe09a", "#c8892e", "#6b3f12"], blade: ["#f4f1e6", "#a9a79c"]},
  draw(c, o = {}) {
    const k = RAHAF.ink, t = o.t || 0, run = o.run || 0, air = o.air || 0, slash = o.slash ?? -1, heal = o.heal || 0
    const sway = Math.sin(t * (run ? 11 : 2.2)) * (run ? 3.2 : .9), bob = run ? Math.abs(Math.sin(t * 11)) * -2.2 : Math.sin(t * 2.2) * .5
    const sx = air ? .93 : 1 + (o.squash || 0), sy = air ? 1.07 : 1 - (o.squash || 0)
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
    const sit = o.sit || 0, D = sit * 26, Di = D / 1.22, yaw = o.yaw ?? .44, side = Math.sin(yaw) / .426, trim = Math.min(1, side), back = Math.cos(yaw) < .05, turn = 26 * (Math.sin(yaw) - .426), thin = Math.max(.1, Math.cos(yaw) / .905), joy = o.joy > .5
    c.save()
    c.scale(o.face || 1, 1)
    if (o.lean) c.transform(1, 0, -o.lean, 1, 0, 0)
    c.rotate((run ? .07 : air < 0 ? -.03 : 0) + (slash >= 0 ? RAHAF.lean(slash, o.combo || 0, o.aim) : 0))
    c.scale(sx, sy)
    c.translate(0, bob + D)
    const limbs = () => {
      const w = 12 * Math.max(.45, Math.abs(Math.cos(yaw)))
      if (o.part !== "arm") RAHAF.limb(c, [-w, -61], [o.hands[1][0], o.hands[1][1] - D], -1)
      RAHAF.limb(c, [w, -61], [o.hands[0][0], o.hands[0][1] - D], 1, o.part)
    }
    if (o.part === "arm" && o.hands) {
      limbs()
      c.restore()
      return
    }
    if (o.hands && back) limbs()
    c.save()
    c.scale(1, 1.22)
    if (o.part === "arm") {
      const g = c.createLinearGradient(10, 0, 40, 0)
      g.addColorStop(0, k.cloak[1])
      g.addColorStop(1, k.cloak[2])
      c.lineCap = "round"
      for (const [w, col] of [[10.5, k.arm ? k.hood : "#0f0d2a"], [9, g]]) {
        c.strokeStyle = col
        c.lineWidth = w
        c.beginPath()
        c.moveTo(13, -51)
        c.quadraticCurveTo(22, -44, 33, -45)
        c.stroke()
      }
      c.strokeStyle = k.scarf[0]
      c.lineWidth = 1.4
      c.beginPath()
      c.moveTo(35.6, -49.4)
      c.lineTo(36.4, -40.8)
      c.stroke()
      for (const [w, col] of [[2.5, "#8a5636"], [1.8, k.skin[0]]]) {
        c.strokeStyle = c.fillStyle = col
        c.lineWidth = w
        for (let i = 0; i < 4; i++) {
          c.beginPath()
          c.moveTo(39, -47 + i * 1.5)
          c.lineTo(44.6 - Math.abs(i - 1.4) * .7, -48.2 + i * 2.1)
          c.stroke()
        }
        c.beginPath()
        c.moveTo(38, -46)
        c.lineTo(40.6, -50)
        c.stroke()
        c.beginPath()
        c.ellipse(38.6, -45, 2.4 + w * .3, 2.8 + w * .2, 0, 0, Math.PI * 2)
        c.fill()
      }
      c.restore()
      c.restore()
      return
    }

    const tail = []
    for (let i = 0; i <= 10; i++) {
      const w = t * (run ? 9 : air ? 7 : 2.6) - i * .62, q = Math.sin(w) * i
      tail.push(run ? [-9 - i * 6.2, -55 - i * .3 + q * .7] : air ? [-9 - i * 4.4, -55 - i * 2.6 + q * .6] : [-10 - i * 2.2 + q * .38, -55 + i * 3.3 + Math.abs(q) * .1])
    }
    for (const q of tail) q[0] *= trim
    const band = (list, w0, w1) => {
      const L = [], R = []
      list.forEach(([x, y], i) => {
        const a = list[Math.min(i + 1, list.length - 1)], b = list[Math.max(i - 1, 0)], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, w = w0 + (w1 - w0) * i / (list.length - 1)
        L.push([x - dy / l * w, y + dx / l * w])
        R.push([x + dy / l * w, y - dx / l * w])
      })
      c.beginPath()
      ;[...L, ...R.reverse()].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y))
      c.closePath()
    }
    let g
    const shawl = () => {
      g = c.createLinearGradient(-60, -60, -10, -50)
      g.addColorStop(0, k.scarf[1])
      g.addColorStop(1, k.scarf[0])
      c.fillStyle = g
      band(tail, 3.2, 2.6)
      c.fill()
      c.strokeStyle = "rgba(120,50,10,.55)"
      c.lineWidth = .5
      for (const f of [-.45, .45]) {
        c.beginPath()
        tail.forEach(([x, y], i) => i ? c.lineTo(x, y + f * (3.2 - i * .1)) : c.moveTo(x, y + f * 3.2))
        c.stroke()
      }
      const [ex, ey] = tail[10], [px, py] = tail[9]
      c.strokeStyle = k.scarf[1]
      c.lineWidth = .7
      for (let i = -2; i <= 2; i++) {
        c.beginPath()
        c.moveTo(ex + i * .9, ey + i * .9)
        c.lineTo(ex + (ex - px) * .5 + i * 1.1, ey + (ey - py) * .5 + i * 1.3 + 1)
        c.stroke()
      }
    }
    if (!back) shawl()

    const hem = [], n = 9
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = (-23 + u * 46) * (1 + sit * .3) + sit * 4 + (run ? Math.sin(t * 11 + u * 3) * 2 : 0)
      hem.push([x, -5 - Di + sit * 2 + Math.sin(u * Math.PI * 3 + t * (run ? 9 : 1.6)) * 1.4 + (u - .5) * sway * -.3])
    }
    const brace = slash >= 0 && !run && !air ? Math.sin(Math.min(1, slash * 1.6) * Math.PI * .5) * (1 - Math.max(0, slash - .7) * 3) : 0
    const foot = s => run ? Math.sin(t * 11 + s * Math.PI) * 6 : (s ? 8 : -6) * brace
    c.save()
    c.translate(sit * 27, -Di)
    for (const [s, x] of [[0, -7], [1, 6]]) {
      c.fillStyle = "#2c1a12"
      c.beginPath()
      c.ellipse(x + foot(s), -2.6 - (run ? Math.max(0, Math.cos(t * 11 + s * Math.PI)) * 3 : 0), 6.2, 3.1, 0, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = k.skin[1]
      c.beginPath()
      c.ellipse(x + foot(s) + 3.4, -3.6 - (run ? Math.max(0, Math.cos(t * 11 + s * Math.PI)) * 3 : 0), 2.6, 1.6, 0, 0, Math.PI * 2)
      c.fill()
    }
    c.restore()

    const low = u => -44 + (39 - Di) * u
    const body = () => {
      c.beginPath()
      c.moveTo(-11, -58)
      c.bezierCurveTo(-15, -56, -17, -51, -17.5, -44)
      c.bezierCurveTo(-20 + sway * .3, low(.36), -22.5 + sway * .6, low(.72), hem[0][0], hem[0][1])
      for (let i = 1; i <= n; i++) {
        const [a, b] = hem[i - 1], [x, y] = hem[i]
        c.quadraticCurveTo((a + x) / 2, (b + y) / 2 + 2.2, x, y)
      }
      c.bezierCurveTo(22.5 + sway * .6 + sit * 9, low(.72), 20 + sway * .3 + sit * 4, low(.36), 17.5, -44)
      c.bezierCurveTo(17, -51, 15, -56, 11, -58)
      c.closePath()
    }
    g = c.createLinearGradient(-26, 0, 26, 0)
    g.addColorStop(0, k.cloak[0])
    g.addColorStop(.55, k.cloak[1])
    g.addColorStop(1, k.cloak[2])
    body()
    c.fillStyle = g
    c.fill()
    c.save()
    body()
    c.clip()
    g = c.createLinearGradient(0, -60, 0, 0)
    g.addColorStop(0, "rgba(0,0,0,0)")
    g.addColorStop(1, "rgba(5,3,20,.45)")
    c.fillStyle = g
    c.fillRect(-30, -60, 60, 60)
    c.strokeStyle = "rgba(8,6,28,.55)"
    c.lineWidth = 1.3
    for (const [e, b, i] of [[-8, -50, -15], [3, -48, 2], [12, -50, 17]]) {
      const a = e + turn * .3, d = i + turn * .6
      c.beginPath()
      c.moveTo(a, b)
      c.quadraticCurveTo(a + d * .2 + sway * .4, low(.41), d + sway * .7, low(.95))
      c.stroke()
    }
    const top = -18 - Di, bot = -10 - Di, pan = (yaw - .44) * 20 % 6
    c.fillStyle = k.sadu[0]
    c.fillRect(-32, top, 64, bot - top)
    c.fillStyle = k.sadu[1]
    c.fillRect(-32, top, 64, .9)
    c.fillRect(-32, bot - .9, 64, .9)
    for (let x = -38 + pan; x < 40; x += 6) {
      c.fillStyle = k.sadu[1]
      c.beginPath()
      c.moveTo(x, top + 1.5)
      c.lineTo(x + 3, top + 4)
      c.lineTo(x + 6, top + 1.5)
      c.lineTo(x + 3, bot - 1.5)
      c.closePath()
      c.fill()
      c.fillStyle = k.sadu[2]
      c.beginPath()
      c.moveTo(x + 3, top + 3)
      c.lineTo(x + 4.4, (top + bot) / 2)
      c.lineTo(x + 3, bot - 2.4)
      c.lineTo(x + 1.6, (top + bot) / 2)
      c.closePath()
      c.fill()
    }
    c.fillStyle = "rgba(10,6,24,.35)"
    c.fillRect(-32, top, 64, bot - top)
    k.deco?.(c, t, [-26, -58, 54, 40 - Di], "body")
    c.restore()
    k.fur?.(c, hem.flatMap(([x, y], i) => i < n ? [[x, y], [(x + hem[i + 1][0]) / 2, (y + hem[i + 1][1]) / 2 + 1]] : [[x, y]]), 3)
    c.strokeStyle = "rgba(255,190,110,.55)"
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(20, -44)
    c.bezierCurveTo(23 + sway * .3 + sit * 4, low(.36), 26 + sway * .6 + sit * 9, low(.72), hem[n][0], hem[n][1])
    c.stroke()
    c.strokeStyle = "rgba(150,170,255,.35)"
    c.beginPath()
    c.moveTo(-20, -44)
    c.bezierCurveTo(-23 + sway * .3, low(.36), -26 + sway * .6, low(.72), hem[0][0], hem[0][1])
    c.stroke()

    c.fillStyle = "#2a1712"
    c.beginPath()
    const buckle = o.yaw === undefined ? -6 : -17.6
    c.moveTo(buckle, -43.5)
    c.quadraticCurveTo(8, -41, o.yaw === undefined ? 20 : 17.8, -43)
    c.lineTo(o.yaw === undefined ? 20 : 18, -40.6)
    c.quadraticCurveTo(8, -38.6, buckle, -41)
    c.fill()
    if (back) shawl()
    if (slash < 0 && !back) {
      c.save()
      c.translate(turn * .65 - sit * 15, 0)
      const J = () => {
        c.beginPath()
        c.moveTo(2.4, -42.6)
        c.bezierCurveTo(3, -36, 3.4, -31, 6, -28.4)
        c.bezierCurveTo(8.4, -26.2, 11.6, -27.4, 12.2, -31)
      }
      c.lineCap = "round"
      c.strokeStyle = "#2a1a12"
      c.lineWidth = 4.6
      J()
      c.stroke()
      g = c.createLinearGradient(0, -44, 12, -28)
      g.addColorStop(0, "#f6f3ea")
      g.addColorStop(.5, "#c9c6ba")
      g.addColorStop(1, "#8d8a80")
      c.strokeStyle = g
      c.lineWidth = 3.2
      J()
      c.stroke()
      c.strokeStyle = "#6e6a60"
      c.lineWidth = .5
      for (const [x, y, a] of [[2.6, -39.5, 0], [3.3, -34, .2], [6.4, -28.6, .9]]) {
        c.save()
        c.translate(x, y)
        c.rotate(a)
        c.beginPath()
        c.moveTo(-1.7, 0)
        c.lineTo(1.7, 0)
        c.stroke()
        c.restore()
      }
      c.fillStyle = "#e8e4d8"
      c.beginPath()
      c.arc(12.3, -31.6, 1.2, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = "#3b2418"
      c.fillRect(1.3, -47.6, 2.4, 5)
      c.fillStyle = "#d9d4c4"
      c.beginPath()
      c.ellipse(2.5, -48.2, 3, 1.3, 0, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = "#c9a44a"
      c.fillRect(.9, -43.4, 3.2, 1)
      c.restore()
    }

    if (!o.hug && !o.hands) {
    const hx = 17 + sway * .2, hy = -37 - heal * 4
    if (slash < 0) {
      c.fillStyle = k.cloak[2]
      c.beginPath()
      c.moveTo(13, -54)
      c.quadraticCurveTo(hx + 3, (hy - 54) / 2 - 3, hx + 2, hy - 1)
      c.lineTo(hx - 4, hy + 1)
      c.quadraticCurveTo(hx - 4, -46, 10, -48)
      c.fill()
      c.fillStyle = k.skin[0]
      c.beginPath()
      c.arc(hx, hy + .4, 1.6, 0, Math.PI * 2)
      c.fill()
    }
    if (slash >= 0) {
      RAHAF.arm(c, slash, o.combo || 0, o.aim || "f", o.long || 0)
    } else {
      RAHAF.lamp(c, hx + 4 + sway * .5, hy + 11, t, heal, run, hx)
    }
    }

    c.restore()
    c.save()
    c.translate(0, -58 * 1.22)
    c.scale(.84, .84)
    if (o.look) c.rotate(-.16)
    if (o.nod) c.rotate(o.nod)
    if (o.hug) c.rotate(.06)
    c.translate(0, 58)
    g = c.createLinearGradient(-20, -60, 20, -50)
    g.addColorStop(0, k.scarf[1])
    g.addColorStop(.6, k.scarf[0])
    g.addColorStop(1, k.scarf[1])
    c.fillStyle = g
    P([-13, -58.5, -4, -61, 8, -61, 16, -58, 17, -54.5, 8, -52.4, -4, -52.6, -13, -54.6, -14, -55, -14, -57, -13, -58.5])
    c.fill()
    c.strokeStyle = "rgba(130,60,10,.6)"
    c.lineWidth = .5
    for (const y of [-57.5, -55.5]) {
      c.beginPath()
      c.moveTo(-12, y)
      c.quadraticCurveTo(2, y - 1.8, 16, y + .4)
      c.stroke()
    }

    const tip = Math.sin(t * (run ? 9 : 2.2)) * (run ? 2.4 : .8)
    const hood = () => P([-8, -55, -17, -57, -24, -63, -25.5, -72, -27, -80, -27 + (tip - 4) * trim, -88, -27 + (tip - 9) * trim, -93 - (1 - trim) * 2, -25 + (tip - 5) * trim, -96, -18, -101, 0, -101.5, 12, -101, 22, -96, 26, -85, 29, -74, 27, -63, 19, -56.5, 12, -53, 0, -53, -8, -55])
    g = c.createLinearGradient(-30, -100, 26, -56)
    g.addColorStop(0, k.cloak[0])
    g.addColorStop(.6, k.cloak[1])
    g.addColorStop(1, k.cloak[2])
    hood()
    c.fillStyle = g
    c.fill()
    c.save()
    hood()
    c.clip()
    c.strokeStyle = "rgba(8,6,28,.5)"
    c.lineWidth = 1.1
    for (const [a, b, d, e] of [[-6, -99, -20, -76], [-18, -96, -24, -70], [4, -100, -8, -84]]) {
      c.beginPath()
      c.moveTo(a, b)
      c.quadraticCurveTo(d - 4, (b + e) / 2, d, e)
      c.stroke()
    }
    k.deco?.(c, t, [-27, -100, 56, 46], "hood")
    c.restore()
    c.strokeStyle = "rgba(150,170,255,.38)"
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(-25, -66)
    c.bezierCurveTo(-26, -80, -22, -96, -4, -101)
    c.stroke()
    c.strokeStyle = "rgba(255,190,120,.4)"
    c.beginPath()
    c.moveTo(27.5, -66)
    c.bezierCurveTo(29, -78, 25, -92, 16, -98.8)
    c.stroke()

    if (!back) {
      c.save()
      if (o.yaw !== undefined) {
        hood()
        c.clip()
        c.translate(11 + turn, 0)
        c.scale(thin, 1)
        c.translate(-11, 0)
      }
      c.fillStyle = k.hood
      c.beginPath()
      c.moveTo(-3, -60)
      c.bezierCurveTo(-7, -72, -4, -88, 9, -91)
      c.bezierCurveTo(22, -93, 27, -80, 26, -70)
      c.bezierCurveTo(25.5, -62, 20, -56.5, 12, -56.5)
      c.bezierCurveTo(5, -56.5, -1, -57, -3, -60)
      c.fill()
      g = c.createRadialGradient(12, -73, 2, 10, -71, 15)
      g.addColorStop(0, k.skin[0])
      g.addColorStop(.72, "#cf9367")
      g.addColorStop(1, k.skin[1])
      const face = () => {
        c.beginPath()
        c.moveTo(-.6, -72)
        c.bezierCurveTo(-1, -82, 6, -86, 11, -86)
        c.bezierCurveTo(18, -86, 23, -81, 23, -72)
        c.bezierCurveTo(23, -63, 18, -58.4, 11.4, -58.4)
        c.bezierCurveTo(4.6, -58.4, -.2, -63, -.6, -72)
        c.closePath()
      }
      face()
      c.fillStyle = g
      c.fill()
      c.save()
      face()
      c.clip()
      g = c.createLinearGradient(0, -86, 0, -72)
      g.addColorStop(0, "rgba(14,8,30,.7)")
      g.addColorStop(1, "rgba(14,8,30,0)")
      c.fillStyle = g
      c.fillRect(-2, -88, 28, 18)
      g = c.createLinearGradient(-2, 0, 8, 0)
      g.addColorStop(0, "rgba(14,8,30,.45)")
      g.addColorStop(1, "rgba(14,8,30,0)")
      c.fillStyle = g
      c.fillRect(-2, -88, 12, 32)
      c.restore()

      g = c.createLinearGradient(0, -90, 0, -66)
      g.addColorStop(0, "#120a08")
      g.addColorStop(1, k.hair)
      c.fillStyle = g
      c.beginPath()
      c.moveTo(-1.6, -62)
      c.bezierCurveTo(-3.6, -74, -1, -86.4, 11, -88)
      c.bezierCurveTo(21, -89, 25.6, -80, 24.4, -64)
      c.bezierCurveTo(23.4, -70, 22, -74, 20.4, -76.4)
      c.quadraticCurveTo(18, -74.8, 15.6, -77.6)
      c.quadraticCurveTo(12.6, -73.6, 9, -78)
      c.quadraticCurveTo(5.6, -74.4, 3.2, -77)
      c.bezierCurveTo(1.4, -73, .4, -68, -1.6, -62)
      c.fill()
      c.strokeStyle = "rgba(255,200,160,.22)"
      c.lineWidth = .8
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(4, -84)
      c.quadraticCurveTo(11, -87.6, 18, -84.4)
      c.stroke()
      c.strokeStyle = "rgba(0,0,0,.35)"
      c.lineWidth = .45
      for (const [a, b] of [[9, -86], [15, -86], [5, -84]]) {
        c.beginPath()
        c.moveTo(a, b)
        c.quadraticCurveTo(a + 1.2, b + 4, a + .2, b + 8.6)
        c.stroke()
      }

      const blink = o.shut || (t * .37 % 1) > .965 ? .12 : 1
      for (const [x, s] of [[5.8, .92], [15.4, 1]]) {
        const y = -69, rx = 2.35 * s, ry = 2.85 * blink
        if (joy) {
          c.strokeStyle = "#160c08"
          c.lineWidth = 1.25
          c.lineCap = "round"
          c.beginPath()
          c.arc(x, y + 1.6, 2.7 * s, Math.PI * 1.12, Math.PI * 1.88)
          c.stroke()
          continue
        }
        c.fillStyle = "#fbf3ea"
        c.beginPath()
        c.ellipse(x, y, rx + .5, ry + .3, 0, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = "#2a160e"
        c.beginPath()
        c.ellipse(x + .35, y + .25, rx * .86, ry * .95, 0, 0, Math.PI * 2)
        c.fill()
        if (blink > .5) {
          g = c.createLinearGradient(0, y - 3, 0, y + 3)
          g.addColorStop(0, "#3d2214")
          g.addColorStop(1, "#8a5330")
          c.fillStyle = g
          c.beginPath()
          c.ellipse(x + .35, y + .6, rx * .62, ry * .62, 0, 0, Math.PI * 2)
          c.fill()
          c.fillStyle = "#fff"
          c.beginPath()
          c.ellipse(x + 1.1 * s, y - 1.3, 1.05 * s, 1.25, -.4, 0, Math.PI * 2)
          c.fill()
          c.fillStyle = "rgba(255,255,255,.8)"
          c.beginPath()
          c.arc(x - .7 * s, y + 1.6, .42, 0, Math.PI * 2)
          c.fill()
        }
        c.strokeStyle = "#160c08"
        c.lineWidth = .95
        c.lineCap = "round"
        c.beginPath()
        c.ellipse(x, y, rx + .55, ry + .35, 0, Math.PI * 1.08, Math.PI * 1.98)
        c.stroke()
      }
      c.save()
      c.globalCompositeOperation = "multiply"
      c.fillStyle = "rgba(200,110,100,.45)"
      for (const [x, r] of [[3.2, 2.6], [17.4, 2.2]]) {
        c.beginPath()
        c.ellipse(x, -65, r, r * .7, 0, 0, Math.PI * 2)
        c.fill()
      }
      c.restore()
      c.strokeStyle = "#7a3a26"
      c.lineWidth = .7
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(9.4, -63.2)
      c.quadraticCurveTo(11, -62.2, 12.6, -63.4)
      c.stroke()
      c.fillStyle = "rgba(178,80,70,.75)"
      c.beginPath()
      c.ellipse(11, -62.6, 1.7, .75, 0, 0, Math.PI * 2)
      c.fill()
      if (o.mouth > .05) RAHAF.lips(c, 11, -62.9, o.mouth)
      c.strokeStyle = "#2a160e"
      c.lineWidth = .7
      for (const [x, s] of [[5.8, .92], [15.4, 1]]) {
        c.beginPath()
        c.moveTo(x - 2.6 * s, -73.4)
        c.quadraticCurveTo(x - .2, -75.6, x + 2.8 * s, -74.4)
        c.stroke()
      }
      c.strokeStyle = "rgba(120,70,45,.5)"
      c.beginPath()
      c.moveTo(11.6, -67.4)
      c.lineTo(12.2, -66.2)
      c.stroke()
      k.face?.(c, t)
      c.restore()
    }
    k.top?.(c, t)
    c.save()
    c.globalCompositeOperation = "lighter"
    if (!back) glow(20, -66, 16, "rgba(255,150,70,A)", .14 + heal * .2)
    c.restore()
    c.restore()
    if (o.hands && !back) limbs()
    c.restore()
  }
}

RAHAF.lamp = (c, bx, by, t, heal = 0, run = 0, hx = bx - 4) => {
  const k = RAHAF.ink
  let g
  const glow = (x, y, r, col, a) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col.replace("A", a))
    g.addColorStop(1, col.replace("A", 0))
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }
  c.strokeStyle = "#8a5a22"
  c.lineWidth = .55
  for (const d of [-2.2, 2.2]) {
    c.beginPath()
    c.moveTo(hx, by - 9.4)
    c.lineTo(bx + d, by - 4.5)
    c.stroke()
  }
  c.save()
  c.globalCompositeOperation = "lighter"
  glow(bx, by - 1, 30 + heal * 30, `rgba(${k.flame?.[0] || "255,140,50"},A)`, .32 + heal * .35)
  glow(bx, by - 1, 9, `rgba(${k.flame?.[1] || "255,200,120"},A)`, .55)
  c.restore()
  g = c.createLinearGradient(bx - 5, 0, bx + 5, 0)
  g.addColorStop(0, k.brass[2])
  g.addColorStop(.45, k.brass[0])
  g.addColorStop(1, k.brass[1])
  c.fillStyle = g
  c.beginPath()
  c.moveTo(bx - 5.5, by - 3)
  c.quadraticCurveTo(bx, by - 11, bx + 5.5, by - 3)
  c.closePath()
  c.fill()
  c.beginPath()
  c.moveTo(bx - 6, by - 3)
  c.lineTo(bx + 6, by - 3)
  c.lineTo(bx + 3.6, by + 3)
  c.lineTo(bx + 5, by + 5.4)
  c.lineTo(bx - 5, by + 5.4)
  c.lineTo(bx - 3.6, by + 3)
  c.closePath()
  c.fill()
  c.fillStyle = "#ffd27a"
  c.beginPath()
  c.arc(bx, by - 10.6, 1.1, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = k.flame?.[2] || `rgba(255,${150 + Math.sin(t * 9) * 30},60,.95)`
  for (const d of [-2.6, 0, 2.6]) {
    c.beginPath()
    c.arc(bx + d, by - 5, .75, 0, Math.PI * 2)
    c.fill()
  }
  c.strokeStyle = `rgba(230,220,210,${.22 + heal * .3})`
  c.lineCap = "round"
  for (let j = 0; j < 2; j++) {
    c.lineWidth = 1.3 - j * .5
    c.beginPath()
    for (let i = 0; i <= 14; i++) {
      const y = by - 12 - i * 2.6, x = bx + Math.sin(t * 2.4 + i * .5 + j * 2) * (1 + i * .35) - i * (run ? 1.6 : .2)
      i ? c.lineTo(x, y) : c.moveTo(x, y)
    }
    c.stroke()
  }
}
RAHAF.lips = (c, x, y, n) => {
  c.fillStyle = "#4a1418"
  c.beginPath()
  c.moveTo(x - 2.3, y - .3)
  c.quadraticCurveTo(x, y - .1, x + 2.3, y - .3)
  c.quadraticCurveTo(x + 1.7, y + 3.4 * n, x, y + 3.4 * n)
  c.quadraticCurveTo(x - 1.7, y + 3.4 * n, x - 2.3, y - .3)
  c.fill()
  c.fillStyle = "#d8787c"
  c.beginPath()
  c.ellipse(x, y + 2.3 * n, 1.1, .7 * n, 0, 0, Math.PI * 2)
  c.fill()
}
RAHAF.ik = ([x, y], [tx, ty], l, side) => {
  const a = Math.atan2(ty - y, tx - x), d = Math.min(Math.hypot(tx - x, ty - y), l * 1.98), h = Math.sqrt(Math.max(0, l * l - d * d / 4)), s = side * Math.max(-1, Math.min(1, 3 * Math.cos(side > 0 ? a + .48 : Math.PI - a + .48)))
  return [[x + Math.cos(a) * d / 2 - Math.sin(a) * h * s, y + Math.sin(a) * d / 2 + Math.cos(a) * h * s], [x + Math.cos(a) * d, y + Math.sin(a) * d]]
}
RAHAF.limb = (c, at, to, side, lit) => {
  const k = RAHAF.ink, [e, w] = RAHAF.ik(at, to, 16, side), a = Math.atan2(w[1] - e[1], w[0] - e[0])
  c.save()
  c.lineCap = c.lineJoin = "round"
  const g = c.createLinearGradient(...at, ...w)
  g.addColorStop(0, lit ? k.arm?.[0] || "#4a479a" : k.cloak[1])
  g.addColorStop(1, lit ? k.arm?.[1] || "#5b57ae" : k.cloak[2])
  for (const [n, col] of [[11.4, k.arm ? k.hood : "#0f0d2a"], [9.6, g]]) {
    c.strokeStyle = col
    c.lineWidth = n
    c.beginPath()
    c.moveTo(...at)
    c.quadraticCurveTo((at[0] + e[0] * 3) / 4, (at[1] + e[1] * 3) / 4, (e[0] + w[0]) / 2, (e[1] + w[1]) / 2)
    c.lineTo(w[0] - Math.cos(a) * 6, w[1] - Math.sin(a) * 6)
    c.stroke()
  }
  c.translate(...w)
  c.rotate(a)
  c.scale(1, side)
  for (const [n, col] of [[2.5, "#8a5636"], [1.8, k.skin[0]]]) {
    c.strokeStyle = c.fillStyle = col
    c.lineWidth = n
    for (let i = 0; i < 4; i++) {
      c.beginPath()
      c.moveTo(.5, -2.2 + i * 1.6)
      c.lineTo(6 - Math.abs(i - 1.4) * .8, -2.9 + i * 2)
      c.stroke()
    }
    c.beginPath()
    c.moveTo(-1, -1.6)
    c.lineTo(2, -5)
    c.stroke()
    c.beginPath()
    c.ellipse(-.4, 0, 2.8 + n * .3, 3 + n * .2, 0, 0, Math.PI * 2)
    c.fill()
  }
  c.strokeStyle = k.scarf[0]
  c.lineWidth = 1.7
  c.beginPath()
  c.moveTo(-3.4, -5.2)
  c.lineTo(-3.4, 5.2)
  c.stroke()
  c.restore()
}
RAHAF.sweep = (u, n, aim) => {
  const [a, b] = {u: [.3, -1.95], d: [-.4, 2.5]}[aim] || [[-2.5, .55], [.8, -1.5], [-3, .46]][n]
  if (u < .2) return a * Math.sin(u / .2 * Math.PI / 2)
  if (u < .55) return a + (b - a) * (1 - (1 - (u - .2) / .35) ** 3)
  return b * (1 - Math.max(0, u - .75) * 1.2)
}
RAHAF.lean = (u, n, aim) => {
  if (aim && aim !== "f") return 0
  const k = [.15, .1, .26][n]
  return u < .2 ? -k * .7 * u / .2 : k * Math.sin(Math.min(1, (u - .2) / .3) * Math.PI / 2) * (1 - Math.max(0, u - .6) * 2.2)
}
RAHAF.arm = (c, u, n, aim, long) => {
  const k = RAHAF.ink, a = RAHAF.sweep(u, n, aim), ext = u < .2 ? .72 : u < .55 ? .72 + .28 * Math.sin((u - .2) / .35 * Math.PI) ** .5 : .8, lag = u < .2 ? -.55 * Math.sign(a) * -1 : u < .5 ? .2 * Math.sign(a || 1) : .1
  c.save()
  c.translate(11, -50)
  c.scale(1, 1 / 1.22)
  const R = 30 * ext, hx = Math.cos(a) * R, hy = Math.sin(a) * R, bend = Math.sqrt(Math.max(0, 16 * 16 - R * R / 4)), ex = Math.cos(a) * R / 2 - Math.sin(a) * bend, ey = Math.sin(a) * R / 2 + Math.cos(a) * bend
  if (u > .2 && u < .9) {
    const far = (n === 2 ? 112 : 100) + long * 34, now = Math.min(u, .62), p = RAHAF.sweep(Math.max(.2, u - .24), n, aim), q = RAHAF.sweep(now, n, aim) + .12 * Math.sign(a), out = Math.min(1, (.9 - u) / .35), d = Math.sign(q - p), lo = Math.min(p, q), span = Math.abs(q - p)
    if (span > .25) {
      c.save()
      c.globalCompositeOperation = "lighter"
      for (let j = 1; j < 10; j++) {
        const z = (j / 9) ** 1.6, al = j < 3 ? .2 : .1, col = j < 4 ? "255,246,228" : "206,220,255"
        const g = c.createConicGradient(lo, 0, 0), k = Math.min(1, span / Math.PI / 2)
        for (const s of [0, .4, .8, 1]) g.addColorStop((d > 0 ? s : 1 - s) * k, `rgba(${col},${al * s * s * out})`)
        c.fillStyle = g
        c.beginPath()
        c.arc(0, 0, far, p, q, d < 0)
        for (let i = 24; i >= 0; i--) {
          const e = p + (q - p) * i / 24, r = far - 54 * z * (i / 24) ** 1.3
          c.lineTo(Math.cos(e) * r, Math.sin(e) * r)
        }
        c.fill()
      }
      c.restore()
    }
  }
  c.save()
  c.translate(hx, hy)
  c.rotate(a + lag)
  let g = c.createLinearGradient(0, -4, 0, 4)
  g.addColorStop(0, "#ffffff")
  g.addColorStop(.5, k.blade[0])
  g.addColorStop(.52, k.blade[1])
  g.addColorStop(1, "#77756c")
  c.fillStyle = g
  c.beginPath()
  c.moveTo(6, -3.2)
  c.bezierCurveTo(18, -4.6, 30, -4, 42, -13)
  c.bezierCurveTo(38, -1, 24, 4.6, 6, 3.2)
  c.fill()
  c.strokeStyle = "rgba(60,58,52,.5)"
  c.lineWidth = .7
  c.beginPath()
  c.moveTo(8, 0)
  c.quadraticCurveTo(26, .6, 37, -7)
  c.stroke()
  c.fillStyle = k.brass[1]
  c.fillRect(4.4, -4.6, 2.6, 9.2)
  c.fillStyle = "#3a2216"
  c.beginPath()
  c.roundRect(-7, -2.4, 12, 4.8, 2)
  c.fill()
  c.fillStyle = k.brass[0]
  c.beginPath()
  c.ellipse(-7.4, 0, 2, 3.4, 0, 0, Math.PI * 2)
  c.fill()
  c.restore()
  c.lineCap = c.lineJoin = "round"
  for (const [w, col] of [[11.5, k.arm ? k.hood : "#0f0d2a"], [9.6, k.cloak[2]]]) {
    c.strokeStyle = col
    c.lineWidth = w
    c.beginPath()
    c.moveTo(0, 0)
    c.quadraticCurveTo(ex * .9, ey * .9, hx * .84, hy * .84)
    c.stroke()
  }
  c.save()
  c.translate(hx, hy)
  c.rotate(Math.atan2(hy - ey, hx - ex))
  c.strokeStyle = k.scarf[0]
  c.lineWidth = 1.8
  c.beginPath()
  c.moveTo(-5, -5.4)
  c.lineTo(-5, 5.4)
  c.stroke()
  c.fillStyle = k.skin[1]
  c.beginPath()
  c.roundRect(-5, -3.2, 5, 6.4, 2)
  c.fill()
  c.restore()
  c.save()
  c.translate(hx, hy)
  c.rotate(a + lag)
  c.fillStyle = k.skin[1]
  c.beginPath()
  c.roundRect(-4.6, -4, 8.6, 8, 3)
  c.fill()
  for (let i = 0; i < 4; i++) {
    c.fillStyle = k.skin[0]
    c.strokeStyle = "#8a5636"
    c.lineWidth = .5
    c.beginPath()
    c.roundRect(-4.4 + i * 2.1, -2.6, 2, 6.2 - Math.abs(i - 1.4) * .5, 1)
    c.fill()
    c.stroke()
  }
  c.strokeStyle = "#8a5636"
  c.lineWidth = 3
  c.beginPath()
  c.moveTo(-2.6, -3.4)
  c.lineTo(3.6, -3.1)
  c.stroke()
  c.strokeStyle = k.skin[0]
  c.lineWidth = 2.2
  c.stroke()
  c.restore()
  c.restore()
}
