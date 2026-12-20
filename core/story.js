const CAST = {
  noura: {n: ["نورة", "Noura"], skin: "#e3ab80", robe: "#8c4066", dark: "#5a2549", head: "hijab", cloth: "#f2cfa8", fold: "#d3a578", color: "#ffb9a3", v: 430},
  guard: {n: ["الكمساري", "The Conductor"], skin: "#c98e62", robe: "#2b3d75", dark: "#18234b", head: "cap", cloth: "#1a2550", beard: "#e6e4e0", gold: 1, color: "#9fb8ff", v: 165},
  nasser: {n: ["أم ناصر", "Um Nasser"], skin: "#d6a17a", robe: "#3d3557", dark: "#241f38", head: "hijab", cloth: "#4b4169", fold: "#2f2845", old: 1, glasses: 1, color: "#c9b6ff", v: 300, h: .92},
  khaled: {n: ["العم خالد", "Uncle Khaled"], skin: "#bd8258", robe: "#efe6d6", dark: "#bba98d", head: "shemagh", cloth: "#f6efe6", check: "#c8283a", beard: "#b9b4ad", old: 1, color: "#ffd48a", v: 180},
  fahad: {n: ["أم فهد", "Um Fahad"], skin: "#d99f74", robe: "#2f6f5e", dark: "#1a473c", head: "hijab", cloth: "#e8b64c", fold: "#bd8a2a", apron: "#f4ead6", color: "#8fe0bd", v: 340},
  saad: {n: ["سعد", "Saad"], skin: "#e3ab80", robe: "#f1ebdf", dark: "#bfb39b", head: "hair", cloth: "#2a1a14", color: "#9fe3ff", v: 560, h: .68},
  father: {n: ["أبوي", "Father"], skin: "#c98e62", robe: "#f3ebdc", dark: "#bfae92", head: "shemagh", cloth: "#fbf7ef", check: "#c8283a", beard: "#e6e4e0", old: 1, color: "#ffd9a0", v: 165},
  majed: {n: ["ماجد", "Majed"], skin: "#dca277", robe: "#f7f4ee", dark: "#c3bdb0", head: "chef", cloth: "#fff", trousers: "#2d3550", apron: "#e0523f", color: "#ff9d8a", v: 230},
  hessa: {n: ["الجدة حصة", "Grandma Hessa"], skin: "#d6a17a", robe: "#7d2f52", dark: "#4d1b35", head: "hijab", cloth: "#2c2440", fold: "#1b1629", old: 1, color: "#ffa9c6", v: 310, h: .9},
  rakan: {n: ["أبو راكان", "Abu Rakan"], skin: "#d09468", robe: "#31343f", dark: "#1b1d25", head: "slick", cloth: "#15100e", trousers: "#1b1d25", tie: "#c9a14a", lip: "#15100e", color: "#d9c27c", v: 150},
  layla: {n: ["ليلى", "Layla"], skin: "#e0a87c", robe: "#28616b", dark: "#173c44", head: "hijab", cloth: "#dfe8ea", fold: "#aebcc0", glasses: 1, color: "#8be0ea", v: 400},
  jori: {n: ["جوري", "Jouri"], skin: "#ecba90", robe: "#f0a93c", dark: "#b9741b", head: "buns", cloth: "#3a2016", color: "#ffd166", v: 620, h: .7},
  salem: {n: ["سالم", "Salem"], skin: "#b87b50", robe: "#e8dfcd", dark: "#ab9c80", head: "hair", cloth: "#1d1310", trousers: "#5a4a3a", color: "#9fe0d2", v: 260},
  hamad: {n: ["النوخذة بوحمد", "Captain Bu Hamad"], skin: "#a96d45", robe: "#d8c6a2", dark: "#957f58", head: "shemagh", cloth: "#f3ead8", check: "#f3ead8", beard: "#57504a", color: "#ffcf87", v: 140, h: 1.06},
  yaqoub: {n: ["يعقوب", "Yaqoub"], skin: "#8e5a38", robe: "#5f8f8a", dark: "#36605c", head: "wrap", cloth: "#e2b04a", trousers: "#5c4a34", lip: "#221510", color: "#f6cf6d", v: 210},
  mother: {n: ["أمي", "Mother"], skin: "#d6a17a", robe: "#274b63", dark: "#152c3d", head: "hijab", cloth: "#1d2a3a", fold: "#111a26", color: "#a8d4ff", v: 320, h: .94}
}
const oval = (c, x, y, a, b, fill, r = 0) => {
  c.fillStyle = fill
  c.beginPath()
  c.ellipse(x, y, a, b, r, 0, TAU)
  c.fill()
}
const limb = (c, color, w, ...p) => {
  c.strokeStyle = color
  c.lineWidth = w
  c.lineCap = c.lineJoin = "round"
  c.beginPath()
  c.moveTo(p[0], p[1])
  p.length > 4 ? c.quadraticCurveTo(p[2], p[3], p[4], p[5]) : c.lineTo(p[2], p[3])
  c.stroke()
}
const blob = (c, fill, d) => {
  c.fillStyle = fill
  c.fill(SHAPES[d] ??= new Path2D(d))
}
const SHAPES = {}
function person(c, x, y, s, who, {face = 1, walk = 0, t = 0, talk = 0, hold = 0, smile = 1, floor = 1, swim = 0} = {}) {
  const p = CAST[who], k = s / 100 * (p.h || 1), st = Math.sin(walk), bob = walk ? Math.abs(Math.cos(walk)) * 1.6 : Math.sin(t * 2 + x) * .4, slim = !!p.trousers
  c.save()
  c.translate(x, y)
  if (floor) oval(c, 0, 0, 21 * k, 4 * k, "rgba(0,0,0,.3)")
  c.scale(k * face, k)
  c.translate(0, -bob)
  for (const d of [-1, 1]) {
    const f = d * 5.5 + st * 8 * d
    if (slim) limb(c, p.trousers, 9, d * 5, -30, f, -5)
    oval(c, f + 2, -2.5 - Math.max(0, st * d) * 2, 6, 3.2, "#2a1a16")
  }
  if (!hold) limb(c, p.dark, 8.5, -9, -54, -13 - st * 3, -42, -11 - st * 9, -32)
  c.fillStyle = p.robe
  c.beginPath()
  const hem = slim ? -24 : -5, wide = slim ? 13.5 : 18
  c.moveTo(-7, -65)
  c.bezierCurveTo(-17, -62, -13, -44, -wide, hem)
  c.quadraticCurveTo(0, hem + 4, wide, hem)
  c.bezierCurveTo(13, -44, 17, -62, 7, -65)
  c.fill()
  c.fillStyle = p.dark
  c.beginPath()
  c.moveTo(-7, -65)
  c.bezierCurveTo(-17, -62, -13, -44, -wide, hem)
  c.quadraticCurveTo(-wide * .6, hem + 2, -wide * .42, hem + 2)
  c.bezierCurveTo(-6, -34, -10, -50, -7, -65)
  c.fill()
  if (!slim) limb(c, p.dark, 1.1, 4, -42, 7 + st * 2, hem - 2)
  if (p.apron) {
    c.fillStyle = p.apron
    c.beginPath()
    c.moveTo(-4, -55)
    c.lineTo(11, -55)
    c.quadraticCurveTo(13, -35, 14, slim ? -20 : -14)
    c.quadraticCurveTo(4, slim ? -16 : -10, -9, slim ? -20 : -14)
    c.quadraticCurveTo(-7, -35, -4, -55)
    c.fill()
  }
  if (p.gold) for (let i = 0; i < 4; i++) oval(c, 5, -54 + i * 9, 1.4, 1.4, "#f0c65a")
  if (p.tie) {
    blob(c, "#f2efe9", "M-2-65 10-65 5-48Z")
    blob(c, p.tie, "M3-63 6-63 7-48 4.500-43 2-48Z")
  }
  if (hold) for (const d of [-1, 1]) {
    limb(c, d < 0 ? p.dark : p.robe, 8, d * 11, -55, d * 15, -44, d * 8 + 5, -43)
    oval(c, d * 8 + 5, -43, 4, 4, p.skin)
  }
  else {
    limb(c, p.dark, 10, 10, -54, 14 + st * 3, -42, 12 + st * 9, -33)
    limb(c, p.robe, 8, 10, -54, 14 + st * 3, -42, 12 + st * 9, -33)
    oval(c, 12 + st * 9, -30, 4.2, 4.2, p.skin)
  }
  c.fillStyle = p.skin
  c.fillRect(-3, -69, 8, 8)
  headOf(c, p, t, x, talk, smile)
  c.restore()
}
function headOf(c, p, t, seed, talk, smile) {
  const skin = p.skin
  if (p.head === "hijab") {
    blob(c, p.cloth, "M2-100C-17-100-18-80-15-68-18-58-10-53 1-53 13-53 19-59 16-68 20-82 18-100 2-100Z")
    blob(c, p.fold, "M-15-68C-10-61 8-59 16-68 18-59 12-54 1-53-9-53-18-58-15-68Z")
  }
  if (p.head === "shemagh") {
    blob(c, p.cloth, "M0-98C-18-98-19-80-17-58-14-50-6-50-4-56L-3-70 8-96Z")
    if (p.check !== p.cloth) {
      c.save()
      c.clip(SHAPES["M0-98C-18-98-19-80-17-58-14-50-6-50-4-56L-3-70 8-96Z"])
      c.globalAlpha = .62
      c.strokeStyle = p.check
      c.lineWidth = 1
      for (let i = -60; i < 30; i += 3.4) {
        c.beginPath()
        c.moveTo(i, -100)
        c.lineTo(i + 40, -48)
        c.moveTo(i + 40, -100)
        c.lineTo(i, -48)
        c.stroke()
      }
      c.restore()
    }
  }
  if (p.head === "buns") for (const d of [-10, 13]) oval(c, d, -94, 6, 6, p.cloth)
  if (["hair", "slick", "buns", "chef", "cap", "wrap"].includes(p.head)) oval(c, -1.5, -80, 14.5, 14.5, p.head === "cap" ? p.beard : p.cloth === "#fff" || p.head === "wrap" ? "#1d1310" : p.cloth)
  oval(c, 2.5, -78, 12.6, 14, skin)
  if (!["hijab", "shemagh"].includes(p.head)) oval(c, -9, -77, 2.8, 3.8, skin)
  if (p.beard) blob(c, p.beard, "M-10-78C-9-72-6-70-2-72 2-74 10-74 14.500-73 14-64 8-60 3-60-6-60-10-68-10-78Z")
  const shut = (t * .31 + seed * .013) % 1 > .965
  for (const e of [1.5, 10]) {
    if (shut) limb(c, "#2a1712", 1.1, e - 1.8, -78, e + 1.8, -78)
    else {
      oval(c, e + .4, -78.2, 1.45, 2.1, p.eye || "#1d100d", .12)
    }
    limb(c, p.old || p.beard ? p.beard || "#77706c" : "#1d100d", 1.9, e - 2.6, -83.500 + (smile < 0 ? (e > 5 ? -1 : 1) * -1 : 0), e, -84.800, e + 2.6, -83.800 + (smile < 0 ? (e > 5 ? -1 : 1) : 0))
  }
  limb(c, "rgba(60,22,16,.7)", 1.3, 7, -79, 10.2, -73.6, 6.2, -73)
  if (p.lip) limb(c, p.lip, 2, 1.5, -71.3, 6, -73, 10.5, -71.3)
  const open = talk ? Math.abs(Math.sin(t * 13)) * 2.2 : 0
  if (open > .5) oval(c, 6, -69, 2.6, open, "#6e2222")
  else limb(c, "#8a3a33", 1.2, 3.2, -69.3, 6, -69.3 + smile * 1.5, 8.8, -69.5)
  if (p.old) {
    limb(c, "rgba(110,60,35,.35)", .7, -1.5, -74.5, .5, -73.6)
    limb(c, "rgba(110,60,35,.35)", .7, 2, -88, 9, -88)
  }
  if (p.glasses) {
    c.strokeStyle = "#2b2030"
    c.lineWidth = 1
    for (const e of [1.5, 10]) {
      c.beginPath()
      c.arc(e, -78.3, 4, 0, TAU)
      c.stroke()
    }
  }
  if (p.head === "hijab") blob(c, p.cloth, "M2-95C-12-95-12-80-10-72-19-82-15-101 2-101 20-101 21-82 15.500-72 16-82 15-95 2-95Z")
  if (p.head === "shemagh") {
    blob(c, p.cloth, "M-12-74C-18-100 18-104 15.500-83 12-90 2-91-4-87-9-83-9-78-12-74Z")
    limb(c, "#17120f", 2.3, -13, -90, 2, -97, 14.5, -91)
    limb(c, "#17120f", 2.3, -13.5, -86.500, 2, -93.800, 15.2, -88)
  }
  if (p.head === "cap") {
    blob(c, p.cloth, "M-13-86C-17-104 20-106 17-87Z")
    blob(c, "#0d1430", "M-12.500-86C0-90 10-90 17-87L22-83C14-85 4-85-12-82Z")
    limb(c, "#f0c65a", 1.6, -12, -87.500, 2, -91, 16, -88.500)
    oval(c, 8, -94, 2.6, 2.6, "#f0c65a")
  }
  if (p.head === "chef") {
    blob(c, "#fff", "M-12-86C-25-96-16-112-5-108 0-117 13-114 13-107 25-107 24-92 16-87Z")
    blob(c, "#d9dbe2", "M-12-90C-2-93 8-93 16-90L16-85C6-88-4-88-12-84Z")
  }
  if (p.head === "wrap") {
    blob(c, p.cloth, "M-13-82C-19-101 19-106 16-86 6-92-4-91-13-82Z")
    limb(c, "rgba(90,50,10,.35)", 1.2, -12, -88, 2, -97, 15, -91)
  }
  if (["hair", "buns"].includes(p.head)) blob(c, p.cloth, "M-12-74C-19-98 2-101 11-94 18-91 16-84 15-82 11-88 5-89 0-88-6-87-8-82-9-77Z")
  if (p.head === "slick") blob(c, p.cloth, "M-12-74C-19-98 4-102 13-93 16-90 15-86 14.500-84 8-91 0-92-5-88-8-85-9-79-10-75Z")
}

function rows(c, text, px, max) {
  c.font = `600 ${px}px Plex, sans-serif`
  const out = [""]
  for (const w of text.split(" ")) {
    const next = (out.at(-1) + " " + w).trim()
    if (c.measureText(next).width > max && out.at(-1)) out.push(w)
    else out[out.length - 1] = next
  }
  return out
}
function talker({view, L, beep, deep}) {
  let q = [], cur = null, shown = 0, at = 0, done, hits = [], open = 0, said = 0, now = 0, line = null
  const full = () => L(cur[1], cur[2]).length
  const next = () => {
    for (;;) {
      cur = q.shift() || null
      shown = said = at = 0
      if (typeof cur !== "function") break
      cur()
    }
    if (cur) {
      line = voice.say(cur[1])
      return
    }
    voice.hush()
    const d = done
    done = null
    d?.()
  }
  const choose = i => {
    const r = cur[3][i][2], more = typeof r === "function" ? r() : r
    beep(720, .08)
    if (Array.isArray(more)) q.unshift(...more)
    next()
  }
  const me = {
    say(lines, then) {
      q = [...lines]
      done = then
      next()
    },
    get busy() { return !!cur },
    get who() { return cur && shown < full() ? cur[0] : "" },
    get asks() { return cur?.[3] },
    stop() {
      voice.hush()
      q = []
      cur = done = null
    },
    act() {
      if (!cur) return false
      if (shown < full()) shown = 1e4
      else if (cur[3]) choose(at)
      else {
        beep(440, .04)
        next()
      }
      return true
    },
    dir(x, y) {
      if (!cur) return false
      if (cur[3] && y && shown >= full()) {
        at = (at + y + cur[3].length) % cur[3].length
        beep(520, .04)
      }
      return true
    },
    tap(x, y) {
      if (!cur) return false
      if (cur[3] && shown >= full()) {
        const i = hits.findIndex(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3])
        if (i >= 0) choose(i)
      } else me.act()
      return true
    },
    step(dt) {
      now += dt
      open += ((cur ? 1 : 0) - open) * Math.min(1, dt * 10)
      if (!cur || shown >= full()) return
      shown += dt * (line ? Math.max(24, full() / Math.max(.5, line.dur - .3)) : 38)
      if (!line && conf.sfx && cur[0] && shown - said > 2.6) {
        said = shown
        note(CAST[cur[0]].v * (.92 + Math.random() * .18), .06, .022, "triangle")
      }
    },
    draw(c, fade = 0) {
      const {W, H} = view
      if (open > .02 || fade) {
        const b = 34 * Math.max(open, fade)
        c.fillStyle = "#000"
        c.fillRect(0, 0, W, b)
        c.fillRect(0, H - b, W, b)
      }
      if (!cur) return
      const rtl = L(1, 0), who = CAST[cur[0]], small = W < 620, pw = Math.min(W - 24, 800), pic = who ? small ? 84 : 128 : 0, px = small ? 18 : 21, lines = rows(c, L(cur[1], cur[2]), px, pw - pic - 52), ph = Math.max(who ? small ? 104 : 118 : 64, lines.length * px * 1.6 + (who ? 62 : 30)), x = (W - pw) / 2, y = H - ph - (small ? 40 : 46), edge = rtl ? x + pw - pic - 24 : x + pic + 24
      c.save()
      c.direction = rtl ? "rtl" : "ltr"
      c.textBaseline = "middle"
      box(c, x, y, pw, ph, 20, "rgba(10,11,24,.9)")
      if (who) {
        c.strokeStyle = who.color + "66"
        c.lineWidth = 1.5
        c.beginPath()
        c.roundRect(x, y, pw, ph, 20)
        c.stroke()
        const a = rtl ? x + pw - pic / 2 - 14 : x + pic / 2 + 14, r = pic / 2, v = y + ph - r - 12
        c.save()
        c.beginPath()
        c.roundRect(a - r, v - r - 26, pic, pic + 26, 18)
        const bg = c.createLinearGradient(0, v - r, 0, v + r)
        bg.addColorStop(0, who.color)
        bg.addColorStop(1, who.dark)
        c.fillStyle = bg
        c.fill()
        c.clip()
        if (deep) c.drawImage(mug(cur[0], shown < full() ? Math.sin(now * 19) > -.2 ? 1 : 0 : cur[4] < 0 ? 2 : 0), a - r - 13, v - r - 26, pic + 26, pic + 26)
        else person(c, a - (rtl ? -4 : 4), v + r + pic * 1.02 * (who.h || 1), pic * 2.25 / (who.h || 1) * (who.h ? (who.h + 1) / 2 : 1), cur[0], {face: rtl ? -1 : 1, t: now, talk: shown < full(), floor: 0, smile: cur[4] ?? 1})
        c.restore()
        c.textAlign = rtl ? "right" : "left"
        c.font = `700 ${px - 2}px Plex, sans-serif`
        c.fillStyle = who.color
        c.fillText(L(...who.n), edge, y + 26)
      }
      c.textAlign = who ? rtl ? "right" : "left" : "center"
      let left = Math.floor(shown)
      lines.forEach((l, i) => {
        c.font = `600 ${px}px Plex, sans-serif`
        c.fillStyle = who ? "#fff" : "#e8dfc8"
        c.fillText(l.slice(0, Math.max(0, left)), who ? edge : W / 2, y + (who ? 60 : 32) + i * px * 1.6)
        left -= l.length + 1
      })
      hits = []
      if (shown >= full()) {
        if (cur[3]) {
          const hh = small ? 48 : 46, top = y - cur[3].length * (hh + 8) - (who ? 32 : 6)
          c.font = "600 18px Plex, sans-serif"
          const need = Math.max(...cur[3].map(q => c.measureText(L(q[0], q[1])).width)), w = Math.min(pw, Math.max(460, need + 56)), fs = Math.min(small ? 16 : 18, 18 * (w - 36) / need)
          cur[3].forEach(([ar, en], i) => {
            const a = deep && W > H ? L(W - w - 40, 40) : W / 2 - w / 2, b = top + i * (hh + 8), on = i === at
            hits.push([a, b, w, hh])
            box(c, a, b, w, hh, hh / 2, on ? "#fff" : "rgba(16,18,38,.92)")
            c.textAlign = "center"
            c.fillStyle = on ? "#10122a" : "#fff"
            c.font = `600 ${fs}px Plex, sans-serif`
            c.fillText(L(ar, en), a + w / 2, b + hh / 2 + 1)
          })
        } else {
          const a = rtl ? x + 24 : x + pw - 24, b = y + ph - 20 + Math.sin(now * 5) * 2.5
          poly(c, "#fff", a - 6, b - 4, a + 6, b - 4, a, b + 4)
        }
      }
      c.restore()
    }
  }
  return me
}
function bubble(c, x, y, t, color = "#fff") {
  y += Math.sin(t * 4) * 3
  glow(c, x, y, 26, "#ffd27a", .5)
  disc(c, x, y, 11, color)
  poly(c, color, x - 5, y + 8, x + 5, y + 8, x, y + 17)
  disc(c, x, y, 3.6, "#1a1b30")
}
function title(c, view, L, age, top, name, sub) {
  if (age > 4.2) return
  const {W, H} = view, a = clamp(Math.min(age * 1.6, (4.2 - age) * 1.6), 0, 1)
  c.save()
  c.globalAlpha = a
  c.fillStyle = "rgba(4,5,14,.55)"
  c.fillRect(0, H * .3, W, H * .26)
  words(c, top, W / 2, H * .355, 17, "#ffd9a0")
  words(c, name, W / 2, H * .425, Math.min(46, W / 11), "#fff", 700)
  words(c, sub, W / 2, H * .5, Math.min(19, W / 26), "#e6e2f2")
  c.restore()
}
