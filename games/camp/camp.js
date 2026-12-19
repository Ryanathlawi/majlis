const SKIES = [
  [["بنات نعش", "The Big Dipper"], ["نجمتين من طرفها يدلونك على جهة الشمال", "Two stars at its edge point the way north"], [[0, .3], [.2, .18], [.36, .3], [.54, .42], [.6, .74], [.92, .8], [.97, .46]], "01 12 23 34 45 56 36"],
  [["الجوزا", "Orion"], ["نجمها Rigel اسمه من العربي، رجل الجوزا", "Its star Rigel takes its name from Arabic, the leg of Orion"], [[.28, .05], [.7, .1], [.42, .5], [.5, .47], [.58, .44], [.3, .95], [.76, .9]], "01 02 14 23 34 25 46 56"],
  [["ذات الكرسي", "Cassiopeia"], ["خمس نجوم على شكل حرف W", "Five stars in the shape of a W"], [[0, .2], [.26, .74], [.5, .36], [.74, .84], [1, .26]], "01 12 23 34"],
  [["الدجاجة", "Cygnus"], ["نجمها Deneb اسمه من ذنب الدجاجة", "Its star Deneb comes from the Arabic for the tail"], [[.1, .1], [.36, .36], [.62, .6], [.94, .96], [.12, .74], [.66, .02]], "01 12 23 14 15"],
  [["العقرب", "Scorpius"], ["النجمة الحمرا في وسطها اسمها قلب العقرب", "The red star in the middle is the heart of the scorpion"], [[.86, .02], [.94, .2], [.9, .38], [.7, .28], [.58, .4], [.5, .62], [.42, .84], [.2, .96], [.04, .82], [.1, .62]], "03 13 23 34 45 56 67 78 89"],
  [["الثريا", "The Pleiades"], ["كانوا يعرفون بطلوعها مواسم البحر والزرع", "Her rising marked the seasons for sailing and planting"], [[.3, .3], [.46, .16], [.66, .24], [.6, .5], [.78, .62], [.4, .62], [.2, .74]], "01 12 23 34 35 05 56"],
  [["العقاب", "Aquila"], ["نجمها Altair اسمه من النسر الطائر", "Its star Altair comes from the Arabic for the flying eagle"], [[.5, .1], [.42, .02], [.62, .2], [.5, .5], [.06, .3], [.96, .5], [.56, .94]], "01 02 03 34 35 36"],
  [["القيثارة", "Lyra"], ["نجمها Vega اسمه من النسر الواقع", "Its star Vega comes from the Arabic for the landing eagle"], [[.5, .02], [.36, .24], [.6, .26], [.42, .92], [.68, .9]], "01 12 02 13 24 34"]
]
const DALLAH = new Path2D("M-18 0C-34-14-30-40-14-50L-9-66C-14-72-10-82 0-84V-94H4V-84C14-82 16-72 11-66L15-52 48-62 44-50 20-32C28-18 26-6 18 0Z")
GAMES.camp = ({view, beep, L, load, save, award, chime}) => {
  const g = {score: ""}, S = air({fire: ["lowpass", 260, .6], hiss: ["highpass", 3800, .5], rain: ["highpass", 1500, .4], wind: ["bandpass", 320, 1.2]}), r = seeded(5), stars = Array.from({length: 240}, () => [r(), r() ** 1.3, .4 + r() ** 5 * 1.6, r() * TAU]), drops = Array.from({length: 150}, () => [Math.random(), Math.random(), .7 + Math.random() * .6])
  let now = 0, bits = [], fire = .62, logs = 3, pot = 0, heat = 0, full = 0, drunk = 0, stick = null, air_ = "clear", rain = 0, wind = 0, n = (load("sky") || 0) % SKIES.length, links = {}, done = 0, from = null, hand = null, hits = {}, btn = [], warm = 0, tip = [L("اسحب من نجمة لنجمة ووصّلها ببعض", "Drag from star to star to join them"), 0], shoot = null, next = 9
  const pair = (a, b) => a < b ? `${a}${b}` : `${b}${a}`, say = t => tip = [t, now]
  const spots = () => {
    const b = Math.min(view.W * .62, 470), x = (view.W - b) / 2
    return SKIES[n][2].map(([u, v]) => [x + u * b, 82 + v * 172])
  }
  const fresh = () => {
    n = (n + 1) % SKIES.length
    links = {}
    done = 0
    from = null
  }
  const spark = (x, y, k) => {
    for (let i = 0; i < k; i++) bits.push({x: x + (Math.random() - .5) * 50, y, vx: (Math.random() - .5) * 50, vy: -50 - Math.random() * 130, t: 0, d: 1 + Math.random() * 1.8})
  }
  const join = (x, y) => {
    const to = spots().findIndex((q, i) => i !== from && Math.hypot(q[0] - x, q[1] - y) < 34), key = to >= 0 && pair(from, to), all = SKIES[n][3].split(" ")
    if (!key || links[key]) return
    if (!all.includes(key)) return note(196, .35, .03)
    links[key] = now || .001
    bell(523 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19][(Object.keys(links).length - 1) % 9] / 12), .05)
    if (!all.every(q => links[q])) return
    done = now
    chime()
    const got = {...load("seen"), [n]: 1}
    save("seen", got)
    save("sky", n + 1)
    if (Object.keys(got).length === SKIES.length) award(2)
  }
  g.drag = (type, x, y) => {
    if (type === "pointermove") return hand = [x, y]
    if (type === "pointerup") {
      if (from !== null) join(x, y)
      if (stick?.t > .08) {
        const t = stick.t
        S.pop(900, .18, .3, 1)
        say(t > 1 ? L("احترقت، بس عادي تنوكل", "Burnt, still edible though") : t > .55 ? L("ذهبية وتذوب، على كيفك", "Golden and melting, perfect") : L("يبي لها شوي زيادة", "It needed a little longer"))
        if (t > .55 && t <= 1) award(1)
      }
      return from = stick = hand = null
    }
    hand = [x, y]
    const b = btn.find(q => inBox(q, x, y))
    if (b) return b[4]()
    const on = k => Math.hypot(x - hits[k][0], y - hits[k][1]) < hits[k][2]
    if (shoot && Math.hypot(x - shoot.x, y - shoot.y) < 60) {
      shoot = null
      chime()
      return say(L("تمنّى أمنية", "Make a wish"))
    }
    if (on("bag")) {
      stick = {t: 0}
      return say(L("قرّبها من النار وهي معك", "Hold it close to the fire"))
    }
    if (on("pot")) {
      if (pot === 1) return say(L("باقي ما غلت", "Not boiling yet"))
      if (!pot) {
        pot = 1
        heat = 0
        S.pop(500, .15, .5, 4)
        return say(L("القهوة على النار، اصبر عليها", "The coffee is on, give it a minute"))
      }
      pot = 0
      full = 1
      S.set("hiss", 0, .1)
      S.pop(700, .9, .25, 1)
      return say(L("تفضل فنجانك", "Here is your cup"))
    }
    if (on("cup") && full) {
      full = 0
      drunk++
      S.pop(1200, .35, .16, .8)
      award(0)
      return say(L(["عليك بالعافية", "قهوة تعدّل الراس", "الله يعزك"][drunk % 3], ["Enjoy", "That hits the spot", "One more for the road"][drunk % 3]))
    }
    if (on("wood")) {
      fire = Math.min(1, fire + .3)
      logs = logs % 5 + 1
      spark(view.W / 2, view.H - 150, 26)
      S.pop(180, .25, .9, 1.5)
      return S.pop(2400, .1, .4, 2)
    }
    const i = spots().findIndex(q => Math.hypot(q[0] - x, q[1] - y) < 34)
    if (i < 0 || done) return
    from = i
    beep(392, .12)
  }
  g.step = dt => {
    const {W, H} = view, soft = Math.min(1, dt * .7)
    now += dt
    S.hush(1)
    rain += ((air_ === "rain" ? 1 : 0) - rain) * soft
    wind += ({wind: 1, rain: .35, clear: .12}[air_] - wind) * soft
    fire = Math.max(.1, fire - dt * (.0075 + rain * .006))
    if (fire > .2 && (warm += dt) > 480) award(3)
    S.set("fire", .25 + fire * .8)
    S.set("rain", rain * .16)
    S.set("wind", wind * (.5 + .35 * Math.sin(now * .6)))
    if (Math.random() < dt * (2 + fire * 11)) S.pop(900 + Math.random() * 3600, .015 + Math.random() * .05, .12 + Math.random() ** 3 * .7, 2)
    if (rain < .2 && Math.random() < dt * .55) for (let i = 0; i < 3; i++) setTimeout(() => S.pop(4600, .05, .05, 30), i * 70)
    if (Math.random() < dt * fire * 14) spark(W / 2, H - 160, 1)
    bits = bits.filter(b => {
      b.t += dt
      b.x += (b.vx + wind * 60 + Math.sin(now * 6 + b.d * 9) * 16) * dt
      b.y += b.vy * dt
      return b.t < b.d
    })
    if (pot === 1 && (heat += dt * (.4 + fire)) > 12) {
      pot = 2
      S.set("hiss", .05, .5)
      say(L("فارت القهوة، شيلها", "The coffee is boiling, take it off"))
    }
    if (stick && hand) {
      const d = Math.hypot(hand[0] - W / 2, hand[1] - H + 190)
      if (d < 120) stick.t = Math.min(1.3, stick.t + dt * (1 - d / 150) * .34 * (.4 + fire))
    }
    if (done && now - done > 8) fresh()
    if ((next -= dt) < 0 && rain < .3) {
      next = 16 + Math.random() * 26
      shoot = {x: W * (.2 + Math.random() * .6), y: 50 + Math.random() * 60, t: 0}
    }
    if (!shoot) return
    shoot.t += dt
    shoot.x -= dt * 190
    shoot.y += dt * 74
    if (shoot.t > 1.7) shoot = null
  }
  const flame = (c, x, y, w, t, color) => {
    const lean = wind * 26 + Math.sin(now * 3.1 + x) * 6
    c.fillStyle = color
    c.beginPath()
    c.moveTo(x - w * .5, y)
    c.bezierCurveTo(x - w * .75, y - t * .35, x - w * .2 + lean * .3, y - t * .55, x + lean + Math.sin(now * 9 + w) * 7, y - t)
    c.bezierCurveTo(x + w * .3 + lean * .3, y - t * .6, x + w * .75, y - t * .3, x + w * .5, y)
    c.fill()
  }
  const heaven = (c, W, gy) => {
    sky(c, W, gy + 20, rain > .5 ? "#0a0f18" : "#060a1c", "#141c3c", "#3d2b46", "#7a4440")
    for (const [u, v, s, p] of stars) {
      c.globalAlpha = (.45 + .35 * Math.sin(now * 1.3 + p)) * (1 - rain * .92) * (1 - v * .7)
      disc(c, u * W, v * gy, s, "#fff4dc")
    }
    c.globalAlpha = 1
    if (shoot) {
      const q = c.createLinearGradient(shoot.x, shoot.y, shoot.x + 110, shoot.y - 43)
      q.addColorStop(0, `rgba(255,248,224,${1 - shoot.t / 1.7})`)
      q.addColorStop(1, "rgba(255,248,224,0)")
      limb(c, q, 3, shoot.x, shoot.y, shoot.x + 110, shoot.y - 43)
    }
    const p = spots()
    for (const [k, t] of Object.entries(links)) {
      const [a, b] = [p[k[0]], p[k[1]]], u = clamp((now - t) * 3, 0, 1)
      limb(c, `rgba(255,216,140,${.8 - rain * .4})`, 2.2, ...a, mix(a[0], b[0], u), mix(a[1], b[1], u))
    }
    if (from !== null && hand) {
      c.setLineDash([3, 8])
      limb(c, "rgba(255,240,200,.5)", 2.2, ...p[from], ...hand)
      c.setLineDash([])
    }
    p.forEach(([x, y], i) => {
      const q = c.createRadialGradient(x, y, 0, x, y, 20)
      q.addColorStop(0, `rgba(255,232,176,${.6 + .25 * Math.sin(now * 2 + i)})`)
      q.addColorStop(1, "rgba(255,232,176,0)")
      disc(c, x, y, 20, q)
      disc(c, x, y, from === i ? 5 : 3.4, "#fffaf0")
    })
  }
  g.draw = c => {
    const {W, H} = view, gy = H - 190, X = W / 2, Y = H - 130, e = fire * (.9 + .1 * Math.sin(now * 13) * Math.sin(now * 7.3)), small = Math.min(1, W / 700)
    heaven(c, W, gy)
    ridge(c, W, H, (gy - 26) / H, .035, 4, 1.2, "#2a1a2c")
    ridge(c, W, H, (gy + 6) / H, .02, 6, 3, "#1f1420")
    const tx = X - Math.min(W * .36, 330), tw = 200 * small + 40, peak = gy - 110 * small - 20, tent = [tx - tw * .62, gy + 34, tx - tw * .1, peak, tx + tw * .2, peak + 6, tx + tw * .62, gy + 34], lit = c.createLinearGradient(tx + tw * .6, 0, tx - tw * .4, 0)
    lit.addColorStop(0, `rgba(220,120,58,${.5 * e})`)
    lit.addColorStop(1, "rgba(220,120,58,0)")
    poly(c, "#171017", ...tent)
    poly(c, lit, ...tent)
    poly(c, "#0d080c", tx + tw * .02, gy + 34, tx + tw * .16, gy - 60 * small, tx + tw * .34, gy + 34)
    for (let i = 0; i < 6; i++) poly(c, `rgba(179,38,44,${.35 + e * .4})`, tx - tw * .52 + i * tw * .19, gy + 22, tx - tw * .44 + i * tw * .19, gy + 8, tx - tw * .36 + i * tw * .19, gy + 22)
    c.fillStyle = "#2b1a14"
    c.fillRect(0, gy + 24, W, H - gy)
    const glow = c.createRadialGradient(X, Y - 10, 10, X, Y - 10, 420)
    glow.addColorStop(0, `rgba(255,150,60,${.75 * e})`)
    glow.addColorStop(.35, `rgba(200,90,34,${.34 * e})`)
    glow.addColorStop(1, "rgba(120,40,20,0)")
    c.fillStyle = glow
    c.fillRect(0, 0, W, H)
    const rug = Math.min(W * .3, 250)
    c.save()
    c.translate(X + Math.min(W * .34, 300), Y + 44)
    c.transform(1, 0, -.35, .42, 0, 0)
    box(c, -rug / 2, -70, rug, 140, 4, "#7e1f22")
    for (let i = 0; i < 7; i++) for (const y of [-44, 14]) poly(c, i % 2 ? "#e9c98e" : "#1d1210", -rug / 2 + 14 + i * rug / 7.4, y + 30, -rug / 2 + 14 + (i + .5) * rug / 7.4, y, -rug / 2 + 14 + (i + 1) * rug / 7.4, y + 30)
    c.restore()
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * TAU
      disc(c, X + Math.cos(a) * 76, Y + 12 + Math.sin(a) * 24, 13, Math.sin(a) > 0 ? "#57443a" : "#2c211d")
    }
    for (let i = 0; i < Math.max(2, logs); i++) {
      const a = (i - 2) * .42
      limb(c, i % 2 ? "#3c2317" : "#54301c", 15, X - Math.cos(a) * 50, Y + 14 - i * 3, X + Math.cos(a) * 46, Y - 6 - Math.sin(a) * 26)
    }
    c.globalCompositeOperation = "lighter"
    for (const [dx, w, t, col] of [[-22, 50, 92, "rgba(190,50,12,.75)"], [20, 54, 106, "rgba(200,62,14,.7)"], [0, 60, 146, "rgba(226,92,20,.7)"], [-6, 40, 104, "rgba(250,150,40,.65)"], [6, 24, 64, "rgba(255,220,130,.7)"]]) flame(c, X + dx, Y + 8, w * (.5 + e * .6), t * (.25 + e) * (1 + Math.sin(now * 8 + dx) * .1), col)
    for (const b of bits) disc(c, b.x, b.y, 1.8 * (1 - b.t / b.d) + .4, `rgba(255,170,70,${1 - b.t / b.d})`)
    c.globalCompositeOperation = "source-over"
    const px = pot ? X + 4 : X + 122 * Math.max(.75, small), py = pot ? Y - 22 : Y + 34
    c.save()
    c.translate(px, py)
    c.scale(.9, .9)
    const brass = c.createLinearGradient(-30, 0, 30, 0)
    brass.addColorStop(0, "#f0c873")
    brass.addColorStop(.5, "#b27a2c")
    brass.addColorStop(1, "#5b3716")
    c.fillStyle = brass
    c.fill(DALLAH)
    c.strokeStyle = "#8a5a20"
    c.lineWidth = 6
    c.beginPath()
    c.arc(-24, -36, 18, 1.2, 4.6)
    c.stroke()
    c.restore()
    hits = {pot: [px, py - 42, 52], cup: [X + 180 * Math.max(.72, small), Y + 48, 30], wood: [X - 150 * Math.max(.82, small), Y + 34, 56], bag: [X - 58 * Math.max(.8, small), Y + 60, 34]}
    if (pot === 2) for (let i = 0; i < 5; i++) {
      const u = (now * .6 + i / 5) % 1
      disc(c, px + 44 + Math.sin(now * 2 + i) * 8 + wind * u * 50, py - 58 - u * 70, 5 + u * 13, `rgba(240,232,220,${.24 * (1 - u)})`)
    }
    c.save()
    c.translate(...hits.cup)
    c.fillStyle = "#f2e6cf"
    c.beginPath()
    c.moveTo(-15, -14)
    c.bezierCurveTo(-13, 6, -8, 12, 0, 12)
    c.bezierCurveTo(8, 12, 13, 6, 15, -14)
    c.fill()
    c.fillStyle = full ? "#9a6a2c" : "#c9b795"
    c.beginPath()
    c.ellipse(0, -14, 15, 4.6, 0, 0, TAU)
    c.fill()
    c.restore()
    const [wx, wy] = hits.wood
    for (const [a, b] of [[-28, 14], [0, 14], [28, 14], [-14, 0], [14, 0], [0, -14]]) {
      limb(c, "#4a2c1b", 17, wx + a - 12, wy + b - 6, wx + a + 8, wy + b)
      disc(c, wx + a + 9, wy + b, 8, "#a8784c")
      disc(c, wx + a + 9, wy + b, 4, "#8a5c36")
    }
    const [bx, by] = hits.bag
    box(c, bx - 24, by - 14, 48, 28, 8, "#d9cdb6")
    for (let i = 0; i < 4; i++) box(c, bx - 20 + i * 10.5, by - 22 + i % 2 * 4, 11, 14, 4, "#fffaf0")
    if (stick && hand) {
      const t = stick.t
      limb(c, "#6b4426", 4, hand[0] + 120, hand[1] + 130, ...hand)
      c.save()
      c.translate(...hand)
      c.rotate(-.8)
      box(c, -14, -18, 28, 34, 9, t > 1 ? "#2a1a14" : `rgb(${mix(255, 196, t)},${mix(250, 128, t)},${mix(240, 52, t)})`)
      c.restore()
      if (t > 1) flame(c, hand[0], hand[1] - 6, 18, 34, "rgba(255,150,40,.8)")
    }
    if (rain > .02) {
      c.strokeStyle = `rgba(190,205,225,${.3 * rain})`
      c.lineWidth = 1.2
      c.beginPath()
      for (const d of drops) {
        const y = (d[1] + now * 1.5 * d[2]) % 1 * H, x = d[0] * W
        c.moveTo(x, y)
        c.lineTo(x - 3, y + 20 * d[2])
      }
      c.stroke()
    }
    c.save()
    c.shadowColor = "#000"
    c.shadowBlur = 8
    if (done) {
      c.globalAlpha = clamp(Math.min(now - done, 8 - now + done) * .8, 0, 1)
      words(c, L(...SKIES[n][0]), X, 284, 34 * Math.max(.8, small), "#ffe3a6", 700)
      rows(c, L(...SKIES[n][1]), 17, W - 40).forEach((q, i) => words(c, q, X, 318 + i * 25, 17, "#f3e6c8", 600))
    } else if (now - tip[1] < 6) {
      c.globalAlpha = clamp(Math.min((now - tip[1]) * 3, 6 - now + tip[1]), 0, 1)
      words(c, tip[0], X, 330, 19, "#fbeccb", 600)
    }
    c.restore()
    const t = (k, a, b) => ({t: L(a, b), on: air_ === k, fn: () => { air_ = k; beep(420, .05) }})
    btn = pills(c, [t("clear", "ليلة صافية", "Clear night"), t("rain", "مطر", "Rain"), t("wind", "هوا", "Wind"), {t: L("نجوم ثانية", "Other stars"), fn: () => { fresh(); beep(520, .08) }}], view, H + 2)
  }
  g.hush = S.hush
  g.close = S.close
  g.peek = () => ({spots, SKIES, get hits() { return hits }, get n() { return n }, get fire() { return fire }, get pot() { return pot }, get full() { return full }, get btn() { return btn }, get done() { return done }})
  return g
}
MENU.camp = (_, {load}) => {
  const k = Object.keys(load("seen") || {}).length
  return {text: [`شب نارك وسوّ قهوتك ووصّل النجوم، وما فيه خسارة هنا. عرفت ${k} من 8 تشكيلات`, `Light the fire, make coffee and join the stars, nothing to lose here. ${k} of 8 constellations found`], picks: [{label: ["اقعد عند النار", "Sit by the fire"], opt: {}}]}
}
