const FAKKHA = {
  name: ["فكّها", "Unscramble"],
  how: ["حروف مخربطة، وأول واحد في الشات يكتب الكلمة صح ياخذ النقطة", "Scrambled letters, the first in chat to type the word wins the point"],
  words: ["قهوة", "مفتاح", "طيارة", "سيارة", "مدرسة", "برتقال", "شمسية", "ثلاجة", "تلفون", "مكتبة", "حديقة", "بحيرة", "صحراء", "نخلة", "خيمة", "فنجان", "سفينة", "دفتر", "ساعة", "مروحة", "بطيخ", "عصفور", "فراشة", "كرسي", "نافذة", "شاحنة", "غيمة", "نجمة", "وادي", "غزال", "زرافة", "تمساح", "دولاب", "ملعب", "مطبخ", "كنافة", "سمبوسة", "مندي", "كبسة", "لقيمات", "شماغ", "عقال", "مسبحة", "مبخرة", "فانوس", "شاطئ", "قارب", "لؤلؤة", "مرجان", "بوصلة", "خريطة", "مخدة", "بطانية", "مكنسة", "صندوق", "دراجة", "قطار", "مظلة", "حلزون", "بركان"],
  start(S) {
    Object.assign(S, {ph: "ready", list: LIVE.mix(FAKKHA.words).slice(0, 10), wi: -1, solved: 0})
  },
  next(S) {
    if (++S.wi >= 10) {
      S.ph = "end"
      S.chime()
      S.pop(S.A.mx, S.A.my, 140)
      if (S.solved === 10) S.award(2)
      return
    }
    const w = S.list[S.wi], a = [...w]
    let m = a
    while (m.join("") === w) m = LIVE.mix(a)
    Object.assign(S, {ph: "ask", w, m, left: 40, shown: 1, by: null})
    S.beep(700, .08)
  },
  key(S) {
    if (S.ph === "ready" || S.ph === "show") FAKKHA.next(S)
    else if (S.ph === "ask") S.left = 0
    else if (S.ph === "end") FAKKHA.start(S)
  },
  hear(S, who, raw, t) {
    if (S.ph !== "ask" || t.replace(/\s/g, "") !== LIVE.norm(S.w)) return
    S.by = who
    S.add(who, 100 + Math.round(S.left * 2))
    S.solved++
    S.award(0)
    if (S.left > 35) S.award(1)
    S.ph = "show"
    S.wait = 5
    S.pop(S.A.mx, S.A.my, 40)
    S.beep(880, .2)
  },
  step(S, dt) {
    if (S.ph === "show" && (S.wait -= dt) < 0) FAKKHA.next(S)
    if (S.ph !== "ask") return
    S.left -= dt
    S.shown = Math.min(S.w.length - 1, 1 + Math.floor((40 - S.left) / 12))
    if (S.left > 0) return
    S.ph = "show"
    S.wait = 5
    S.beep(200, .2)
  },
  bot(S) {
    if (S.ph !== "ask" || Math.random() > .3) return ""
    return 40 - S.left > 5 && Math.random() < .12 ? S.w : LIVE.mix(S.m).join("")
  },
  pills: S => QUIZ.pills(S),
  draw(c, S, A) {
    const L = S.L
    if (S.ph === "ready") {
      words(c, L("عشر كلمات", "Ten words"), A.mx, A.my - 30, 40, "#fff4e0", 700)
      words(c, L("اكتبوا الكلمة الصح في الشات", "Type the right word in chat"), A.mx, A.my + 22, 20, "#b9aed6", 500)
      return
    }
    if (S.ph === "end") return podium(c, S, A)
    words(c, L(`كلمة ${S.wi + 1} من 10`, `Word ${S.wi + 1} of 10`), A.x + A.w, A.y + 6, 16, "#8f86ab", 600, "right")
    const n = S.m.length, s = Math.min(86, (A.w - 20) / n - 10), x0 = A.mx + (n * (s + 10) - 10) / 2, show = S.ph === "show"
    S.m.forEach((ch, i) => {
      const x = x0 - (i + 1) * (s + 10) + 10, y = A.y + 70 + Math.sin(S.t * 2 + i) * 4
      box(c, x, y, s, s, 16, LIVE.hues[i % 8])
      words(c, ch, x + s / 2, y + s / 2 + 2, s * .52, "#1a1226", 700)
    })
    const k = [...S.w], hs = Math.min(56, (A.w - 20) / k.length - 8), h0 = A.mx + (k.length * (hs + 8) - 8) / 2
    k.forEach((ch, i) => {
      const x = h0 - (i + 1) * (hs + 8) + 8, y = A.y + 110 + s
      box(c, x, y, hs, hs, 12, "rgba(255,255,255,.07)")
      if (show || i < S.shown) words(c, ch, x + hs / 2, y + hs / 2 + 2, hs * .5, show ? "#4fd1a5" : "#fff4e0", 700)
    })
    const by = A.y + 140 + s + hs
    if (!show) {
      box(c, A.x, by, A.w, 10, 5, "rgba(255,255,255,.08)")
      box(c, A.x + A.w * (1 - S.left / 40), by, A.w * S.left / 40, 10, 5, S.left < 10 ? "#ff5d6c" : "#f2b544")
    } else words(c, S.by ? L(`فكّها ${S.by}`, `${S.by} got it`) : L(`الكلمة كانت ${S.w}`, `The word was ${S.w}`), A.mx, by + 20, 26, S.by ? "#f2b544" : "#ff7a59", 700)
  }
}

GAMES.fakkha = api => live(api, FAKKHA)
