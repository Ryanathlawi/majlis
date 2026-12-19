const QUIZ = {
  name: ["سؤال وجواب", "Quick Quiz"],
  how: ["عشر أسئلة، والشات يجاوب برقم من 1 لـ 4، والأسرع ياخذ نقاط أكثر", "Ten questions, chat answers 1 to 4, faster answers score more"],
  bank: [
    ["عاصمة السعودية؟", "Capital of Saudi Arabia?", ["الرياض", "جدة", "الدمام", "مكة"], ["Riyadh", "Jeddah", "Dammam", "Makkah"]],
    ["كم يوم في السنة الكبيسة؟", "How many days in a leap year?", ["366", "365", "364", "360"]],
    ["كم لاعب في فريق كرة القدم داخل الملعب؟", "Players per football team on the pitch?", ["11", "10", "9", "12"]],
    ["أكبر كوكب في المجموعة الشمسية؟", "Largest planet in the solar system?", ["المشتري", "زحل", "الأرض", "نبتون"], ["Jupiter", "Saturn", "Earth", "Neptune"]],
    ["عملة الإمارات؟", "Currency of the UAE?", ["الدرهم", "الدينار", "الريال", "الليرة"], ["Dirham", "Dinar", "Riyal", "Lira"]],
    ["كم ضلع للمسدس؟", "How many sides does a hexagon have?", ["6", "5", "8", "7"]],
    ["وش الغاز اللي تاخذه النباتات عشان تسوي غذاها؟", "Which gas do plants take in to make food?", ["ثاني أكسيد الكربون", "الأكسجين", "النيتروجين", "الهيليوم"], ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"]],
    ["أسرع حيوان بري؟", "Fastest land animal?", ["الفهد", "الأسد", "الحصان", "الغزال"], ["Cheetah", "Lion", "Horse", "Gazelle"]],
    ["وش اسم ولد الناقة؟", "What is a baby camel called in Arabic?", ["حوار", "مهر", "جرو", "شبل"], ["Huwar", "Muhr", "Jaru", "Shibl"]],
    ["كم قارة في العالم؟", "How many continents are there?", ["7", "5", "6", "8"]],
    ["في أي قارة مصر؟", "Which continent is Egypt in?", ["أفريقيا", "آسيا", "أوروبا", "أستراليا"], ["Africa", "Asia", "Europe", "Australia"]],
    ["أكبر محيط في العالم؟", "Largest ocean in the world?", ["الهادئ", "الأطلسي", "الهندي", "المتجمد الشمالي"], ["Pacific", "Atlantic", "Indian", "Arctic"]],
    ["عاصمة اليابان؟", "Capital of Japan?", ["طوكيو", "أوساكا", "كيوتو", "سيول"], ["Tokyo", "Osaka", "Kyoto", "Seoul"]],
    ["الماي يغلي عند كم درجة مئوية على سطح البحر؟", "Water boils at how many degrees Celsius at sea level?", ["100", "90", "80", "120"]],
    ["عاصمة عُمان؟", "Capital of Oman?", ["مسقط", "صلالة", "نزوى", "صحار"], ["Muscat", "Salalah", "Nizwa", "Sohar"]],
    ["عاصمة قطر؟", "Capital of Qatar?", ["الدوحة", "الوكرة", "الخور", "الريان"], ["Doha", "Al Wakrah", "Al Khor", "Al Rayyan"]],
    ["عاصمة البحرين؟", "Capital of Bahrain?", ["المنامة", "المحرق", "الرفاع", "سترة"], ["Manama", "Muharraq", "Riffa", "Sitra"]],
    ["كم لون في قوس قزح؟", "How many colours in a rainbow?", ["7", "5", "6", "9"]],
    ["أي عضو يضخ الدم في الجسم؟", "Which organ pumps blood?", ["القلب", "الرئة", "الكبد", "الكلية"], ["Heart", "Lung", "Liver", "Kidney"]],
    ["أعلى جبل في العالم؟", "Highest mountain in the world?", ["إيفرست", "كليمنجارو", "مون بلان", "طويق"], ["Everest", "Kilimanjaro", "Mont Blanc", "Tuwaiq"]],
    ["كم رجل للعنكبوت؟", "How many legs does a spider have?", ["8", "6", "10", "4"]],
    ["أي كوكب يسمونه الكوكب الأحمر؟", "Which planet is called the red planet?", ["المريخ", "الزهرة", "عطارد", "زحل"], ["Mars", "Venus", "Mercury", "Saturn"]],
    ["أكبر صحراء رملية متصلة في العالم؟", "Largest continuous sand desert?", ["الربع الخالي", "الصحراء الكبرى", "النفود", "الدهناء"], ["Rub al Khali", "Sahara", "Nafud", "Dahna"]],
    ["اللؤلؤ يطلع من وش؟", "Pearls come from what?", ["المحار", "السمك", "المرجان", "الإسفنج"], ["Oysters", "Fish", "Coral", "Sponges"]],
    ["كم حرف في الأبجدية العربية؟", "How many letters in the Arabic alphabet?", ["28", "26", "29", "30"]],
    ["الدلة نصب فيها وش؟", "What do we pour from a dallah?", ["القهوة", "العصير", "الماي", "الحليب"], ["Coffee", "Juice", "Water", "Milk"]],
    ["وش الحيوان اللي يسمونه سفينة الصحراء؟", "Which animal is the ship of the desert?", ["الجمل", "الحصان", "الوعل", "الحمار"], ["Camel", "Horse", "Ibex", "Donkey"]],
    ["أكبر دولة في العالم مساحة؟", "Largest country by area?", ["روسيا", "كندا", "الصين", "أمريكا"], ["Russia", "Canada", "China", "USA"]],
    ["عاصمة فرنسا؟", "Capital of France?", ["باريس", "ليون", "مرسيليا", "نيس"], ["Paris", "Lyon", "Marseille", "Nice"]],
    ["أصغر عدد أولي؟", "Smallest prime number?", ["2", "1", "3", "0"]],
    ["أي طير يصيدون فيه العرب؟", "Which bird do Arabs hunt with?", ["الصقر", "الحمام", "البلبل", "الهدهد"], ["Falcon", "Pigeon", "Bulbul", "Hoopoe"]],
    ["كم سنة في القرن؟", "How many years in a century?", ["100", "50", "1000", "10"]],
    ["الألماس يتكون من وش؟", "Diamonds are made of what?", ["الكربون", "الحديد", "السيليكون", "الذهب"], ["Carbon", "Iron", "Silicon", "Gold"]],
    ["كم لاعب في فريق كرة السلة داخل الملعب؟", "Players per basketball team on court?", ["5", "6", "7", "4"]],
    ["عاصمة الكويت؟", "Capital of Kuwait?", ["مدينة الكويت", "الجهراء", "الأحمدي", "حولي"], ["Kuwait City", "Jahra", "Ahmadi", "Hawalli"]],
    ["كم ساعة في اليوم؟", "How many hours in a day?", ["24", "12", "20", "36"]],
    ["وش لون الزمرد؟", "What colour is an emerald?", ["أخضر", "أحمر", "أزرق", "أصفر"], ["Green", "Red", "Blue", "Yellow"]],
    ["أقرب كوكب للشمس؟", "Closest planet to the sun?", ["عطارد", "الزهرة", "الأرض", "المريخ"], ["Mercury", "Venus", "Earth", "Mars"]],
    ["كم شهر في السنة الهجرية؟", "How many months in the Hijri year?", ["12", "10", "13", "11"]],
    ["أي بحر يفصل السعودية عن مصر؟", "Which sea lies between Saudi Arabia and Egypt?", ["البحر الأحمر", "البحر الميت", "بحر العرب", "البحر الأسود"], ["Red Sea", "Dead Sea", "Arabian Sea", "Black Sea"]]
  ],
  start(S) {
    Object.assign(S, {ph: "ready", qs: LIVE.mix(QUIZ.bank).slice(0, 10), qi: -1, all: new Set})
  },
  next(S) {
    if (++S.qi >= S.qs.length) {
      S.ph = "end"
      S.chime()
      S.pop(S.A.mx, S.A.my, 140)
      S.award(0)
      if (S.all.size >= 20) S.award(2)
      return
    }
    const q = S.qs[S.qi], o = LIVE.mix([0, 1, 2, 3])
    Object.assign(S, {ph: "ask", left: 20, got: {}, o, q, right: o.indexOf(0)})
    S.beep(700, .08)
  },
  key(S) {
    if (S.ph === "ready" || S.ph === "show") QUIZ.next(S)
    else if (S.ph === "ask") S.left = 0
    else if (S.ph === "end") QUIZ.start(S)
  },
  hear(S, who, raw, t) {
    const m = t.match(/^!?([1-4])$/)
    if (S.ph !== "ask" || !m || who in S.got) return
    S.got[who] = [+m[1] - 1, S.left]
    S.all.add(who)
  },
  step(S, dt) {
    if (S.ph === "show" && (S.wait -= dt) < 0) QUIZ.next(S)
    if (S.ph !== "ask" || (S.left -= dt) > 0) return
    S.ph = "show"
    S.wait = 7
    const hit = Object.entries(S.got).filter(([, [a]]) => a === S.right)
    hit.forEach(([who, [, l]]) => S.add(who, 100 + Math.round(l * 5)))
    S.first = hit.sort((a, b) => b[1][1] - a[1][1])[0]?.[0]
    const n = Object.keys(S.got).length
    if (n >= 5 && hit.length / n >= .7) S.award(1)
    S.beep(hit.length ? 880 : 200, .2)
  },
  bot(S, who) {
    if (S.ph !== "ask" || who in S.got || Math.random() > .5) return ""
    return String(Math.random() < .55 ? S.right + 1 : 1 + Math.floor(Math.random() * 4))
  },
  pills(S) {
    const L = S.L
    return {ready: [{t: L("ابدأ الأسئلة", "Start the quiz"), on: true, fn: () => QUIZ.key(S)}], ask: [{t: L("اكشف الجواب", "Reveal answer"), fn: () => QUIZ.key(S)}], show: [{t: L("السؤال الجاي", "Next question"), on: true, fn: () => QUIZ.key(S)}], end: [{t: L("جولة جديدة", "New round"), on: true, fn: () => QUIZ.key(S)}]}[S.ph]
  },
  draw(c, S, A) {
    const L = S.L
    if (S.ph === "ready") {
      words(c, L("عشر أسئلة", "Ten questions"), A.mx, A.my - 30, 40, "#fff4e0", 700)
      words(c, L("جاوبوا في الشات برقم من 1 لـ 4", "Answer in chat with 1 to 4"), A.mx, A.my + 22, 20, "#b9aed6", 500)
      return
    }
    if (S.ph === "end") return podium(c, S, A)
    const q = S.q, n = Object.keys(S.got).length, ar = L(0, 1) === 0, opts = (ar ? q[2] : q[3] || q[2])
    words(c, L(`سؤال ${S.qi + 1} من 10`, `Question ${S.qi + 1} of 10`), A.x + A.w, A.y + 6, 16, "#8f86ab", 600, "right")
    c.font = "700 30px Plex,sans-serif"
    words(c, LIVE.cut(c, ar ? q[0] : q[1], A.w - 20), A.mx, A.y + 66, 30, "#fff", 700)
    const bw = (A.w - 16) / 2, bh = Math.min(84, (A.h - 190) / 2)
    S.o.forEach((k, i) => {
      const x = A.x + (i % 2 ? 0 : bw + 16), y = A.y + 116 + Math.floor(i / 2) * (bh + 14), show = S.ph === "show", ok = k === 0, cnt = Object.values(S.got).filter(([a]) => a === i).length
      box(c, x, y, bw, bh, 18, show ? ok ? "#1f6b52" : "rgba(255,255,255,.04)" : "rgba(255,255,255,.08)")
      if (show && n) box(c, x, y + bh - 6, bw * cnt / n, 6, 3, ok ? "#4fd1a5" : "#6d6390")
      disc(c, x + bw - 34, y + bh / 2, 20, LIVE.hues[i])
      words(c, String(i + 1), x + bw - 34, y + bh / 2 + 1, 20, "#1a1226", 700)
      words(c, opts[k], x + bw - 66, y + bh / 2, 22, show && !ok ? "#7d7398" : "#fff", 600, "right")
      if (show) words(c, String(cnt), x + 20, y + bh / 2, 18, "#b9aed6", 600, "left")
    })
    const by = A.y + 116 + 2 * (bh + 14) + 16
    if (S.ph === "ask") {
      box(c, A.x, by, A.w, 10, 5, "rgba(255,255,255,.08)")
      box(c, A.x + A.w * (1 - S.left / 20), by, A.w * S.left / 20, 10, 5, S.left < 5 ? "#ff5d6c" : "#f2b544")
      words(c, L(`جاوب ${n}`, `${n} answered`), A.mx, by + 34, 18, "#b9aed6", 600)
    } else words(c, S.first ? L(`أسرع جواب صح: ${S.first}`, `Fastest right answer: ${S.first}`) : L("محد جابها", "Nobody got it"), A.mx, by + 30, 20, S.first ? "#f2b544" : "#ff7a59", 700)
  }
}

GAMES.quiz = api => live(api, QUIZ)
