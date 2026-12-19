const COUNT = {
  name: ["عدّوها", "Count Together"],
  how: ["الشات يعد مع بعض رقم رقم، ولا أحد يكتب مرتين ورا بعض", "Chat counts up together, one number each, nobody twice in a row"],
  goals: [25, 50, 100, 250, 500, 1000],
  start(S) {
    Object.assign(S, {n: 0, last: null, best: S.load("best") || 0, fail: null, bump: 0})
  },
  hear(S, who, raw, t) {
    if (!/^\d{1,5}$/.test(t)) return
    const v = +t
    if (v === S.n + 1 && who !== S.last) {
      S.n = v
      S.last = who
      S.bump = 1
      S.add(who, 1)
      S.beep(420 + (v % 12) * 40, .05)
      if (COUNT.goals.includes(v)) {
        S.chime()
        S.pop(S.A.mx, S.A.my, 90)
      }
      if (v >= 25) S.award(0)
      if (v >= 50) S.award(1)
      if (v >= 100) S.award(2)
      if (v > S.best) S.save("best", S.best = v)
      return
    }
    if (!S.n) return
    S.fail = {who, at: S.n, why: who === S.last ? 1 : 0, t: 3}
    S.n = 0
    S.last = null
    S.beep(150, .4)
  },
  step(S, dt) {
    S.bump = Math.max(0, S.bump - dt * 4)
    if (S.fail && (S.fail.t -= dt) < 0) S.fail = null
  },
  bot(S, who) {
    if (who === S.last || Math.random() > .6) return ""
    return String(Math.random() < .05 && S.n > 3 ? S.n + 2 : S.n + 1)
  },
  pills: S => [{t: S.L("صفّر", "Reset"), fn: () => COUNT.start(S)}],
  draw(c, S, A) {
    const L = S.L, g = COUNT.goals.find(x => x > S.n), prev = [0, ...COUNT.goals].filter(x => x <= S.n).at(-1)
    if (S.fail) {
      words(c, L(`خربها ${S.fail.who}`, `${S.fail.who} broke it`), A.mx, A.my - 40, 40, "#ff5d6c", 700)
      words(c, S.fail.why ? L("كتب مرتين ورا بعض", "Counted twice in a row") : L(`كان المفروض ${S.fail.at + 1}`, `It should have been ${S.fail.at + 1}`), A.mx, A.my + 10, 22, "#b9aed6", 600)
      words(c, L(`وصلتوا ${S.fail.at}`, `You reached ${S.fail.at}`), A.mx, A.my + 52, 20, "#8f86ab", 500)
      return
    }
    words(c, String(S.n), A.mx, A.my - 30, 120 + S.bump * 24, "#fff4e0", 700)
    words(c, S.last ? L(`آخر واحد: ${S.last}`, `Last: ${S.last}`) : L("ابدأوا من 1", "Start from 1"), A.mx, A.my + 56, 22, S.last ? S.hue[S.last] : "#b9aed6", 600)
    const y = A.y + A.h - 40
    box(c, A.x + 40, y, A.w - 80, 12, 6, "rgba(255,255,255,.08)")
    box(c, A.x + 40 + (A.w - 80) * (1 - (S.n - prev) / (g - prev)), y, (A.w - 80) * (S.n - prev) / (g - prev), 12, 6, "#4fd1a5")
    words(c, L(`الهدف ${g}`, `Goal ${g}`), A.x + A.w - 40, y - 18, 16, "#b9aed6", 600, "right")
    words(c, L(`أعلى رقم ${S.best}`, `Best ${S.best}`), A.x + 40, y - 18, 16, "#b9aed6", 600, "left")
  }
}

GAMES.count = api => live(api, COUNT)
