const WHEEL = {
  name: ["الدولاب", "The Wheel"],
  how: ["الشات يكتب !دخول، وكل لفة يطلع واحد لين يبقى الفايز", "Chat types !join, every spin knocks one out until one is left"],
  start(S) {
    Object.assign(S, {in: [], ph: "join", ang: 0, vel: 0, seg: -1, out: null, max: 0})
  },
  hear(S, who, raw, t) {
    if (S.ph !== "join" || !/^!?(دخول|join|ادخل|انا)$/.test(t) || S.in.includes(who) || S.in.length >= 60) return
    S.in.push(who)
    S.max = S.in.length
    S.beep(520 + S.in.length * 8, .05)
  },
  key(S) {
    if (S.ph === "win") return WHEEL.start(S)
    if (S.ph === "spin" || S.in.length < 2) return
    if (S.out) S.in = S.in.filter(n => n !== S.out)
    S.out = null
    if (S.in.length < 2) return WHEEL.done(S)
    S.ph = "spin"
    S.vel = 9 + Math.random() * 5
  },
  done(S) {
    S.ph = "win"
    S.add(S.in[0], 1)
    S.chime()
    S.pop(S.A.mx, S.A.my, 140)
    S.award(0)
    if (S.max >= 10) S.award(1)
    if (S.max >= 30) S.award(2)
  },
  step(S, dt) {
    if (S.ph !== "spin") return
    S.ang += S.vel * dt
    S.vel *= Math.exp(-.62 * dt)
    if (S.vel < .9) S.vel -= dt * .6
    const n = S.in.length, k = Math.floor((((-Math.PI / 2 - S.ang) % (2 * Math.PI)) + 4 * Math.PI) % (2 * Math.PI) / (2 * Math.PI / n))
    if (k !== S.seg) {
      S.seg = k
      S.beep(1100, .015)
    }
    if (S.vel > 0) return
    S.ph = "out"
    S.out = S.in[k]
    S.beep(180, .3)
    if (n === 2) {
      S.in = S.in.filter(x => x !== S.out)
      S.out = null
      WHEEL.done(S)
    }
  },
  bot(S, who) {
    return S.ph === "join" && !S.in.includes(who) && Math.random() < .7 ? LIVE.any(["!دخول", "!join", "دخول"]) : ""
  },
  pills(S) {
    const L = S.L
    return S.ph === "win" ? [{t: L("دولاب جديد", "New wheel"), on: true, fn: () => WHEEL.key(S)}] : S.ph === "spin" ? [] : [{t: S.ph === "out" ? L("اللفة الجاية", "Next spin") : L("دوّر", "Spin"), on: S.in.length > 1, fn: () => WHEEL.key(S)}, ...S.ph === "join" ? [{t: L("فضّي القائمة", "Clear the list"), fn: () => WHEEL.start(S)}] : []]
  },
  draw(c, S, A) {
    const L = S.L, n = S.in.length, r = Math.min(A.w, A.h) * .43, cx = A.mx, cy = A.my + 10
    if (S.ph === "win") {
      words(c, L("الفايز", "The winner"), cx, cy - 70, 26, "#f2b544", 600)
      words(c, S.in[0], cx, cy, 62, "#fff", 700)
      words(c, L(`من بين ${S.max}`, `Out of ${S.max}`), cx, cy + 60, 20, "#b9aed6", 500)
      return
    }
    if (!n) {
      words(c, L("اكتبوا !دخول في الشات", "Type !join in chat"), cx, cy - 10, 34, "#fff4e0", 700)
      words(c, L("لازم اثنين على الأقل", "At least two players"), cx, cy + 36, 18, "#8f86ab", 500)
      return
    }
    const seg = 2 * Math.PI / n
    for (let i = 0; i < n; i++) {
      const a = S.ang + i * seg, gone = S.out === S.in[i]
      c.fillStyle = gone ? "#3a3350" : LIVE.hues[i % 8]
      c.globalAlpha = S.out && !gone ? .55 : 1
      c.beginPath()
      c.moveTo(cx, cy)
      c.arc(cx, cy, r, a, a + seg)
      c.fill()
      c.globalAlpha = 1
      if (n <= 48) {
        c.save()
        c.translate(cx, cy)
        c.rotate(a + seg / 2)
        const px = Math.max(10, Math.min(20, seg * r * .5))
        c.font = `700 ${px}px Plex,sans-serif`
        words(c, LIVE.cut(c, S.in[i], r * .62), r - 14, 0, px, gone ? "#fff" : "#1a1226", 700, "right")
        c.restore()
      }
    }
    c.strokeStyle = "#1b1530"
    c.lineWidth = 3
    for (let i = 0; i < n && n > 1; i++) {
      c.beginPath()
      c.moveTo(cx, cy)
      c.lineTo(cx + Math.cos(S.ang + i * seg) * r, cy + Math.sin(S.ang + i * seg) * r)
      c.stroke()
    }
    disc(c, cx, cy, 42, "#1b1530")
    words(c, String(n), cx, cy + 2, 26, "#fff4e0", 700)
    poly(c, "#fff4e0", cx - 16, cy - r - 22, cx + 16, cy - r - 22, cx, cy - r + 8)
    if (S.ph === "join") words(c, L("اكتبوا !دخول", "Type !join"), cx, A.y + 8, 18, "#b9aed6", 600)
    if (S.ph === "out") {
      box(c, cx - 170, cy - 34, 340, 68, 20, "rgba(12,10,22,.88)")
      words(c, L(`طلع ${S.out}`, `${S.out} is out`), cx, cy + 1, 26, "#ff7a59", 700)
    }
  }
}

GAMES.wheel = api => live(api, WHEEL)
