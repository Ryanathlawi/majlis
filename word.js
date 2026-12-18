const WORDS = {
  ar: "بحار جبال نجوم شجرة وردة تفاح بصلة خيمة قهوة سفرة ملعب مدرس طالب كتاب دفتر مطار قطار طيار شارع مكتب ستار سرير غرفة مطبخ سكين صحون عصير حليب خبزة لحمة سمكة سلطة حلوى تمرة نخلة رمال واحة سحاب رعود ثلوج ظلام نهار ليلة صباح مساء ربيع خريف شتاء شهور سنين ساعة دقيق والد صديق ضيوف هدية رقصة صورة لوحة رسام فنان لاعب حصان صقور ذئاب ثعلب ارنب غزال نمور اسود فيلة قردة طيور حمام نحلة نملة عقرب افعى لؤلؤ قارب شراع موجة شاطئ خليج حديد نحاس زجاج جدار قلعة مسجد منبر هلال سراج شمعة دخان رماد فارس جيوش ملكة قميص حذاء خاتم سوار عطور بخور منزل رمان عنبر بطيخ خيار جزرة ثومة فلفل عجين فطور غداء عشاء سحور رياض دمام طائف حائل تبوك دمشق تونس مغرب كويت قطري مذيع طبيب نجار حداد خباز تاجر شرطي جندي عالم كاتب شاعر ممثل مخرج عازف طبول",
  en: "apple beach bread brick brush cabin camel candy chair chess chief cloud coast coral crown dance dream eagle earth feast field flame flute forge fruit ghost giant glass globe grape green guard guest heart honey horse hotel house jewel judge juice knife laugh lemon light lunar magic maple march medal melon metal money moral motor mount mouse music night noble ocean olive onion orbit paint panda party peach pearl photo piano pilot pizza plane plant plate poker pouch power pride prize queen quiet radio river robot round royal sauce scale scarf score shark sheep shelf shell shine shirt shore skate smile smoke snack snake solar sound space spice spoon sport stage steam steel stone storm story sugar sunny sword table tiger toast torch tower track train truck uncle video voice wagon watch water whale wheat wheel white witch world yacht young zebra"
}
const KEYS = {ar: ["ضصثقفغعهخحجد", "شسيبلاتنمكط", "ذئءؤرىةوزظ"], en: ["qwertyuiop", "asdfghjkl", "zxcvbnm"]}
const TYPED = {q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه", o: "خ", p: "ح", "[": "ج", "]": "د", a: "ش", s: "س", d: "ي", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن", l: "م", ";": "ك", "'": "ط", "`": "ذ", z: "ئ", x: "ء", c: "ؤ", v: "ر", n: "ى", m: "ة", ",": "و", ".": "ز", "/": "ظ"}
function judge(word, guess) {
  const out = guess.map((q, i) => q === word[i] ? 2 : 0), left = [...word].filter((q, i) => !out[i])
  guess.forEach((q, i) => {
    const k = left.indexOf(q)
    if (out[i] || k < 0) return
    out[i] = 1
    left.splice(k, 1)
  })
  return out
}
GAMES.word = ({W, H, beep, L, chime}) => {
  const lang = L("ar", "en"), rtl = lang === "ar", bank = WORDS[lang].split(" "), n = bank[0].length, g = {score: 0}, tall = H > W, rows_ = KEYS[lang].map(r => [...r])
  let word, tries, line, marks, cur = [1, 5], flip = 0, wait = 0, hits = [], typed = 0, streak = [], shake = 0, now = 0
  rows_[2].unshift("ok")
  rows_[2].push("del")
  const deal = () => {
    do word = bank[rnd(bank.length)]
    while (streak.includes(word))
    streak = [...streak, word].slice(-60)
    tries = []
    line = []
    marks = {}
    flip = wait = 0
  }
  const put = k => {
    if (wait) return
    if (k === "del") {
      line.pop()
      return beep(260, .04)
    }
    if (k === "ok") {
      if (line.length < n) {
        shake = .35
        return beep(180, .12)
      }
      const r = judge(word, line)
      r.forEach((m, i) => marks[line[i]] = Math.max(marks[line[i]] ?? 0, m))
      tries.push([line, r])
      line = []
      flip = .6
      if (r.every(m => m === 2)) {
        g.score++
        chime()
        wait = 1.7
      } else if (tries.length === 6) {
        wait = 2.8
        beep(160, .4)
      } else beep(420, .1)
      return
    }
    if (line.length < n) {
      line.push(k)
      beep(520 + line.length * 40, .04)
    }
  }
  g.type = e => {
    const k = e.key.toLowerCase()
    if (k === "backspace") put("del")
    else if (k === "enter" && typed) put("ok")
    else {
      const q = {"أ": "ا", "إ": "ا", "آ": "ا"}[k] || (KEYS[lang].join("").includes(k) ? k : rtl ? TYPED[k] : "")
      if (!q) return false
      typed = 1
      put(q)
    }
    return true
  }
  g.dir = (x, y) => {
    typed = 0
    const r = (cur[0] + y + 3) % 3, m = rows_[r].length, at = y ? Math.round(cur[1] / (rows_[cur[0]].length - 1) * (m - 1)) : (cur[1] + (rtl ? -x : x) + m) % m
    cur = [r, at]
    beep(300, .03)
  }
  g.act = () => put(rows_[cur[0]][cur[1]])
  g.tap = (x, y) => {
    const q = hits.find(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3])
    if (q) put(q[4])
  }
  g.step = dt => {
    now += dt
    flip = Math.max(0, flip - dt)
    shake = Math.max(0, shake - dt)
    if (!wait) return
    wait -= dt
    if (wait > 0) return
    if (tries.at(-1)[1].every(m => m === 2)) deal()
    else g.over = true
  }
  const C = ["#8a8272", "#dd8f2b", "#2b7f6d"]
  g.draw = c => {
    box(c, 0, 0, W, H, 18, "#f1e4c8")
    const r = seeded(3)
    for (let i = 0; i < 90; i++) {
      const x = r() * W, y = r() * H
      limb(c, "rgba(196,166,110,.28)", 3, x, y, x + 40 + r() * 60, y + 8)
    }
    const key = tall ? 62 : 50, kh = 3 * (key + 7), s = Math.min((H - kh - 60) / 6 - 7, (W - 60) / n - 8, 84), top = 18 + (H - kh - 36 - 6 * (s + 7)) / 2, x0 = W / 2 + (rtl ? 1 : -1) * (n / 2 * (s + 7) - (s + 7) / 2)
    for (let j = 0; j < 6; j++) for (let i = 0; i < n; i++) {
      const done = tries[j], live = j === tries.length && !wait, q = done ? done[0][i] : live ? line[i] : "", last = done && j === tries.length - 1 && flip > 0, u = last ? clamp((.6 - flip) / .6 * (n + 1) - i, 0, 1) : 1, x = x0 + (rtl ? -i : i) * (s + 7) + (live && shake ? Math.sin(shake * 60) * 6 : 0), y = top + j * (s + 7) + s / 2, tone = done && u > .5 ? C[done[1][i]] : "#fbf4e2"
      c.save()
      c.translate(x, y)
      c.rotate(((i * 7 + j * 5) % 5 - 2) * .012)
      c.scale(1, last ? Math.max(.06, Math.abs(1 - u * 2)) : 1)
      box(c, -s / 2 + 3, -s / 2 + 4, s, s, 7, "rgba(58,34,20,.3)")
      box(c, -s / 2, -s / 2, s, s, 7, tone)
      c.strokeStyle = q && !done ? "#3a2214" : "rgba(58,34,20,.28)"
      c.lineWidth = 2
      c.strokeRect(-s / 2 + 5, -s / 2 + 5, s - 10, s - 10)
      if (q) words(c, q.toUpperCase(), 0, 2, s * .5, done && u > .5 ? "#fbf4e2" : "#3a2214", 700)
      c.restore()
    }
    hits = []
    rows_.forEach((row, j) => {
      const w = Math.min(key * 1.5, (W - 24) / (row.length + (j === 2 ? 1.6 : 0)) - 5), total = row.reduce((a, k) => a + (k.length > 1 ? w * 1.8 : w) + 5, -5)
      let x = rtl ? W / 2 + total / 2 : W / 2 - total / 2
      const y = H - kh - 12 + j * (key + 7)
      row.forEach((k, i) => {
        const q = k.length > 1 ? w * 1.8 : w, a = rtl ? x - q : x, m = marks[k], on = !typed && cur[0] === j && cur[1] === i
        x += (rtl ? -1 : 1) * (q + 5)
        hits.push([a, y, q, key, k])
        box(c, a + 2, y + 3, q, key, 6, "rgba(58,34,20,.3)")
        box(c, a, y, q, key, 6, k === "ok" ? "#b3262c" : k === "del" ? "#26364f" : m === undefined ? "#fbf4e2" : C[m])
        if (on) {
          c.strokeStyle = "#3a2214"
          c.lineWidth = 3.5
          c.beginPath()
          c.roundRect(a, y, q, key, 6)
          c.stroke()
        }
        words(c, k === "ok" ? L("تمام", "Enter") : k === "del" ? L("امسح", "Del") : k.toUpperCase(), a + q / 2, y + key / 2 + 1, k.length > 1 ? Math.min(19, q * .3) : Math.min(26, w * .52), k.length > 1 || m !== undefined ? "#fbf4e2" : "#3a2214", 700)
      })
    })
    if (wait && tries.length === 6 && !tries[5][1].every(m => m === 2)) {
      box(c, W / 2 - 150, H * .3, 300, 84, 12, "#3a2214")
      words(c, L("الكلمة كانت", "The word was"), W / 2, H * .3 + 24, 17, "#e9c98e")
      words(c, word.toUpperCase(), W / 2, H * .3 + 55, 32, "#fbf4e2", 700)
    }
  }
  deal()
  g.peek = () => ({word, put, tries, line, wait})
  return g
}
