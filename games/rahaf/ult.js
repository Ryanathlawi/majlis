STAR.keys.ult = ["KeyF", "KeyV"]
STAR.acts.push(["ult", ["نور نجم", "Najm's Light"], "لنور نجم"])
STAR.tname.ult = ["زر النور", "Light"]
STAR.skills.push({n: ["نور نجم", "Star Beam"], rgb: "198,168,255", l: [
  ["beam", ["شعاع أقوى", "Stronger Beam"], ["نور نجم يضرب أقوى بالنص", "Najm's light hits half again as hard"]],
  ["charge", ["نجم متحمس", "Eager Star"], ["نور نجم يتعبى أسرع بالنص مع كل ضربة", "Najm's light charges half again as fast with every strike"]],
  ["wide", ["شعاع أعرض", "Wider Beam"], ["الشعاع يصير أعرض ويمسك وحوش أكثر", "The beam grows wider and catches more beasts"]],
  ["mercy", ["نور حنون", "Kind Light"], ["إذا أطلق نجم نوره يرجع لرهف قلبين", "When Najm releases his light, Rahaf gets two hearts back"]],
  ["lasting", ["نور أطول", "Lasting Light"], ["الشعاع يطوّل أكثر بالنص", "The beam lasts half again as long"]],
  ["nova", ["انفجار النجوم", "Nova"], ["الشعاع يختم بانفجار يضرب كل اللي حولكم ويمسح رمياتهم", "The beam ends in a burst that hits everything around you and clears their shots"]]
]})
STAR.ult = {
  wind: 1.05,
  len: sk => sk.lasting ? 1.95 : 1.3,
  wide: sk => sk.wide ? 46 : 27,
  hit: sk => sk.beam ? 1.15 : .75,
  aim(u, p, o) {
    const x = u.face * (o.x - p.x), y = o.y - (p.y - 49)
    return Math.max(-1.4, Math.min(.5, Math.atan2(y, Math.max(40, x))))
  },
  from: (u, p) => [p.x + u.face * (Math.cos(u.a) * 17 - 14), p.y - 49 + Math.sin(u.a) * 16],
  inside(u, p, box, half) {
    const [ox, oy] = STAR.ult.from(u, p), dx = Math.cos(u.a) * u.face, dy = Math.sin(u.a), x = (box.x0 + box.x1) / 2 - ox, y = (box.y0 + box.y1) / 2 - oy, along = x * dx + y * dy
    return along > -20 && along < 1100 && Math.abs(x * dy - y * dx) < half + Math.min(box.x1 - box.x0, box.y1 - box.y0) / 2
  },
  pose(u) {
    const W = STAR.ult.wind, S = STAR.smooth, up = S(u.t, .1, .5), fire = S(u.t, W - .14, W), end = S(u.t, W + u.len, W + u.len + .4), mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], jit = fire * (1 - end) * Math.sin(u.t * 70)
    const aim = r => [Math.cos(u.a) * r + 4, -56 + Math.sin(u.a) * r], back = k => mix(mix([-9, -24], k, up), [-9, -24], end)
    return {
      r: {yaw: .44, lean: -.04 * up + .1 * fire * (1 - end), sit: .45 * up * (1 - end), nod: -.06, joy: 0, mouth: 0, shut: u.t < W * .8 ? 1 : 0, R: mix(mix([12, -24], [17, -40], up), [24, -36 + jit * .5], fire), L: back([-13, -34])},
      n: {yaw: .44, lean: -.08 * up + .16 * fire * (1 - end) + jit * .012, sit: 0, nod: u.a * .18, joy: end > .4 ? 1 : 0, mouth: fire * (1 - end) * .6, shut: u.t > .3 && u.t < W * .8 ? 1 : 0,
        R: mix(mix(mix([10, -26], [17, -106], up), aim(27), fire), [10, -26], end), L: mix(mix(mix([-10, -26], [-15, -106], up), [aim(27)[0] - 3, aim(27)[1] + 6], fire), [-10, -26], end)}
    }
  },
  veil(c, u, x, y, w, h) {
    const a = STAR.smooth(u.t, 0, .5) * (1 - STAR.smooth(u.t, STAR.ult.wind + u.len, STAR.ult.wind + u.len + .4))
    c.fillStyle = `rgba(5,4,24,${.62 * a})`
    c.fillRect(x, y, w, h)
  },
  halo(c, u, x, y, k) {
    const W = STAR.ult.wind, S = STAR.smooth, a = S(u.t, .2, .9) * (1 - S(u.t, W + u.len, W + u.len + .35)), n = u.rank
    if (a <= 0) return
    k.glow(c, x, y, 96 + n * 6, "rgba(150,124,235,A)", .4 * a)
    c.save()
    c.translate(x, y)
    c.globalCompositeOperation = "lighter"
    for (let i = 0; i < 8; i++) {
      const r = (i % 2 ? 34 : 56) * (1 + n * .06) * a * (1 + Math.sin(u.t * 9 + i) * .05), b = i * Math.PI / 4 + u.t * .5
      const g = c.createLinearGradient(0, 0, Math.cos(b) * r, Math.sin(b) * r)
      g.addColorStop(0, `rgba(230,220,255,${.5 * a})`)
      g.addColorStop(1, "rgba(150,170,255,0)")
      poly(c, g, Math.cos(b + 1.57) * 5, Math.sin(b + 1.57) * 5, Math.cos(b) * r, Math.sin(b) * r, Math.cos(b - 1.57) * 5, Math.sin(b - 1.57) * 5)
    }
    c.strokeStyle = `rgba(214,200,255,${.6 * a})`
    c.lineWidth = 1.1
    for (const r of [26, 31]) { c.beginPath(); c.arc(0, 0, r * a, u.t * 2, u.t * 2 + 5.2); c.stroke() }
    c.restore()
  },
  draw(c, u, p, k) {
    const W = STAR.ult.wind, S = STAR.smooth, tau = Math.PI * 2, rank = u.rank
    if (u.t < W) {
      const a = S(u.t, .25, .95), x = p.x - u.face * 18, y = p.y - 86
      c.save()
      c.globalCompositeOperation = "lighter"
      for (let i = 0; i < 26 + rank * 4; i++) {
        const v = (u.t * 1.5 + i * .618) % 1, b = i * 2.4 + u.t * 1.4, r = (1 - v) * (90 + i % 5 * 16)
        c.strokeStyle = `rgba(${i % 3 ? "190,205,255" : "255,236,190"},${v * .8 * a})`
        c.lineWidth = 1.3
        c.beginPath()
        c.moveTo(x + Math.cos(b) * r, y + Math.sin(b) * r)
        c.lineTo(x + Math.cos(b + .12) * r * .84, y + Math.sin(b + .12) * r * .84)
        c.stroke()
      }
      c.restore()
      k.glow(c, x, y, 30 * a + 4, "rgba(205,196,255,A)", .9 * a)
      disc(c, x, y, (5 + rank * .6) * a * (1 + Math.sin(u.t * 34) * .08), "#ffffff")
      STAR.spark(c, x, y, (15 + rank * 1.4) * a, "rgba(240,236,255,.9)")
      return
    }
    const v = u.t - W, on = S(v, 0, .09) * (1 - S(v, u.len - .12, u.len + .12)), [ox, oy] = STAR.ult.from(u, p)
    if (on > .01) {
      const half = STAR.ult.wide(u.sk) * on * (1 + Math.sin(u.t * 46) * .06), far = 1100 * S(v, 0, .16)
      c.save()
      c.translate(ox, oy)
      c.scale(u.face, 1)
      c.rotate(u.a)
      c.globalCompositeOperation = "lighter"
      const edge = (x, h, i) => h * Math.min(1, .14 + x / 120) * (1 + Math.sin(x * .05 - u.t * 40 + i) * .07)
      const band = (h, col, i) => {
        c.fillStyle = col
        c.beginPath()
        c.moveTo(0, 0)
        for (let x = 0; x <= far; x += 22) c.lineTo(x, -edge(x, h, i))
        c.quadraticCurveTo(far + h, 0, far, edge(far, h, i + 2))
        for (let x = far; x >= 0; x -= 22) c.lineTo(x, edge(x, h, i + 2))
        c.fill()
      }
      band(half * 1.7, "rgba(96,84,220,.22)", 0)
      band(half * 1.25, "rgba(126,120,255,.35)", 1)
      band(half * .86, "rgba(176,196,255,.6)", 2)
      band(half * .5, "rgba(255,255,255,.96)", 3)
      for (let i = 0; i < 2 + Math.floor(rank / 2); i++) {
        c.strokeStyle = i % 2 ? "rgba(255,222,160,.75)" : "rgba(214,196,255,.85)"
        c.lineWidth = 2
        c.beginPath()
        for (let x = 0; x <= far; x += 12) c.lineTo(x, Math.sin(x * .022 - u.t * 24 + i * tau / 3) * Math.min(1, x / 90) * half * 1.25)
        c.stroke()
      }
      for (let i = 0; i < 22; i++) { const x = (u.t * 1400 + i * 137) % Math.max(60, far); STAR.spark(c, x, Math.sin(i * 7.3) * half * 1.3, 4 + i % 4 * 2, i % 3 ? "#eef1ff" : "#ffe7b4") }
      for (let i = 0; i < 2; i++) {
        const r = (v * 3 + i * .5) % 1
        c.strokeStyle = `rgba(220,214,255,${(1 - r) * .8})`
        c.lineWidth = 2.5
        c.beginPath()
        c.ellipse(34 + r * 60, 0, 5 + r * 9, half * (.4 + r * 1.1), 0, 0, tau)
        c.stroke()
      }
      c.restore()
      k.glow(c, ox, oy, 26 + half * .4, "rgba(224,216,255,A)", .85 * on)
    }
    const z = v - u.len
    if (u.sk.nova && z > 0 && z < .6) {
      const r = S(z, 0, .5) * 420
      c.save()
      c.globalCompositeOperation = "lighter"
      for (const [m, w, col] of [[1, 16, "168,150,255"], [.86, 7, "255,236,190"]]) {
        c.strokeStyle = `rgba(${col},${(1 - z / .6) * .8})`
        c.lineWidth = w * (1 - z)
        c.beginPath()
        c.arc(p.x, p.y - 40, r * m, 0, tau)
        c.stroke()
      }
      for (let i = 0; i < 16; i++) STAR.spark(c, p.x + Math.cos(i * tau / 16) * r, p.y - 40 + Math.sin(i * tau / 16) * r, 16 * (1 - z / .6), i % 2 ? "#ffe7b4" : "#e6e0ff")
      c.restore()
    }
  },
  meter(c, x, y, v, t, glow, name) {
    const full = v >= 100
    if (full) glow(c, x, y, 40, "rgba(198,168,255,A)", .55 + Math.sin(t * 5) * .2)
    c.lineWidth = 3
    c.strokeStyle = "rgba(255,255,255,.2)"
    c.beginPath()
    c.arc(x, y, 16, 0, Math.PI * 2)
    c.stroke()
    c.strokeStyle = full ? "#f1e8ff" : "#c6a8ff"
    c.beginPath()
    c.arc(x, y, 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v / 100)
    c.stroke()
    STAR.spark(c, x, y, full ? 11 + Math.sin(t * 5) : 7, full ? "#ffffff" : "rgba(198,168,255,.6)")
    if (full) words(c, name, x, y + 30, 13, "#e6dcff", 700)
  }
}
