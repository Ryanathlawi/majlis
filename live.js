const LIVE = {
  hues: ["#ff7a59", "#f2b544", "#4fd1a5", "#5ab8ff", "#c38bff", "#ff5d8f", "#9be15d", "#ffd166"],
  bots: ["abu_fahad", "noura_k", "salem99", "hessa_plays", "mshari", "reem_x", "turki_gg", "lulwa", "bandar7", "sara_q", "faisal_rx", "dalal", "ziyad", "ohoud", "nawaf_ksa", "jouri", "hamad_22", "shahad"],
  talk: ["هههههه", "يا حظي", "الله الله", "ركز ياخي", "السلام عليكم", "يعطيك العافية", "🔥🔥🔥", "يلا يلا", "مستحيل", "لا لا لا", "كفو", "وش صار؟"],
  norm: s => s.trim().toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)),
  any: a => a[Math.floor(Math.random() * a.length)],
  mix(a) {
    a = [...a]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]]
    }
    return a
  },
  cut(c, s, w) {
    if (c.measureText(s).width <= w) return s
    while (s.length > 1 && c.measureText(s + "..").width > w) s = s.slice(0, -1)
    return s + ".."
  }
}
function liveChat(ch, hear, state) {
  const s = new WebSocket("wss://irc-ws.chat.twitch.tv:443")
  s.onopen = () => ["CAP REQ :twitch.tv/tags", `NICK justinfan${1e4 + Math.random() * 8e4 | 0}`, `JOIN #${ch}`].forEach(m => s.send(m))
  s.onmessage = e => e.data.split("\r\n").forEach(l => {
    if (l.startsWith("PING")) return s.send("PONG :tmi.twitch.tv")
    if (/ 366 /.test(l)) return state("on")
    const m = l.match(/^(?:@(\S+) )?:(\w+)!\S+ PRIVMSG #\S+ :(.*)$/)
    if (!m) return
    const t = Object.fromEntries((m[1] || "").split(";").map(p => p.split("=")))
    hear(t["display-name"] || m[2], m[3], t.color)
  })
  s.onerror = s.onclose = () => state("off")
  return s
}
function live({view, beep, L, award, chime, load, save}, R) {
  const g = {score: ""}, S = {feed: [], board: {}, hue: {}, fx: [], t: 0, A: {mx: view.W / 2, my: view.H / 2}, L, beep, chime, award, load, save}
  let ch = load("ch") || "", mode = "door", net = "", sock = null, btn = [], field = null, botAt = 0, caret = 0
  S.add = (who, n) => S.board[who] = (S.board[who] || 0) + n
  S.top = n => Object.entries(S.board).sort((a, b) => b[1] - a[1]).slice(0, n)
  S.pop = (x, y, n = 60) => {
    for (let i = 0; i < n; i++) S.fx.push({x, y, u: (Math.random() - .5) * 520, v: -Math.random() * 420 - 80, a: Math.random() * 6, life: 1.6 + Math.random(), hue: LIVE.any(LIVE.hues)})
  }
  const hear = (who, text, color) => {
    S.hue[who] ||= color || LIVE.hues[[...who].reduce((a, k) => a + k.charCodeAt(0), 0) % 8]
    S.feed.push({who, text: text.slice(0, 90)})
    if (S.feed.length > 30) S.feed.shift()
    if (mode === "play") R.hear(S, who, text.trim(), LIVE.norm(text))
  }
  const go = sim => {
    sock?.close()
    sock = null
    S.feed = []
    if (sim) net = "sim"
    else {
      ch = ch.replace(/^.*twitch\.tv\//, "").replace(/[^\w]/g, "").toLowerCase()
      if (!ch) return beep(220, .12)
      save("ch", ch)
      net = "wait"
      sock = liveChat(ch, hear, s => net = s === "off" && net === "wait" ? "fail" : s === "off" ? "lost" : "on")
    }
    mode = "play"
    S.board = {}
    R.start(S)
    beep(640, .1)
  }
  const door = () => {
    sock?.close()
    sock = null
    net = ""
    mode = "door"
  }
  g.type = e => {
    if (mode === "play") {
      if (e.key !== " " && e.key !== "Enter") return false
      R.key?.(S)
      return true
    }
    if (e.key === "Enter") go(false)
    else if (e.key === "Backspace") ch = ch.slice(0, -1)
    else if (/^[\w./:]$/.test(e.key) && ch.length < 60) ch += e.key
    else return false
    caret = 0
    return true
  }
  g.tap = (x, y) => {
    const b = btn.find(r => inBox(r, x, y))
    if (b) return b[4](), true
    if (mode === "door" && field && inBox(field, x, y) && matchMedia("(hover:none)").matches) {
      const v = prompt(L("اسم قناتك في تويتش", "Your Twitch channel name"), ch)
      if (v != null) ch = v
      return true
    }
    return false
  }
  g.step = dt => {
    S.t += dt
    caret += dt
    S.fx = S.fx.filter(p => (p.life -= dt) > 0)
    S.fx.forEach(p => {
      p.x += p.u * dt
      p.y += p.v * dt
      p.v += 620 * dt
      p.a += dt * 6
    })
    if (mode !== "play") return
    if (net === "sim" && S.t > botAt) {
      botAt = S.t + .25 + Math.random() * .9
      const who = LIVE.any(LIVE.bots), m = R.bot?.(S, who) || (Math.random() < .35 ? LIVE.any(LIVE.talk) : "")
      if (m) hear(who, m, "")
    }
    R.step?.(S, dt)
  }
  g.draw = c => {
    const W = view.W, H = view.H, tall = H > W, bg = c.createLinearGradient(0, 0, 0, H)
    bg.addColorStop(0, "#1b1530")
    bg.addColorStop(1, "#0c0a16")
    c.fillStyle = bg
    c.fillRect(0, 0, W, H)
    c.fillStyle = "rgba(255,255,255,.035)"
    for (let x = 12; x < W; x += 28) for (let y = 12; y < H; y += 28) c.fillRect(x, y, 2, 2)
    if (mode === "door") return lobby(c, W, H)
    const P = tall ? [16, H - 250, W - 32, 176] : [16, 70, 270, H - 150], A = tall ? {x: 16, y: 64, w: W - 32, h: H - 330} : {x: 302, y: 64, w: W - 318, h: H - 144}
    A.mx = A.x + A.w / 2
    A.my = A.y + A.h / 2
    words(c, pick(R.name), W - 20, 34, 24, "#fff4e0", 700, "right")
    const st = {on: [L("مباشر  #", "Live  #") + ch, "#ff5d6c"], wait: [L("يتصل بـ ", "Joining ") + ch, "#f2b544"], fail: [L("ما قدرنا نتصل", "Could not connect"), "#ff5d6c"], lost: [L("انقطع الاتصال", "Disconnected"), "#ff5d6c"], sim: [L("تجربة بشات وهمي", "Practice chat"), "#4fd1a5"]}[net]
    c.font = "600 15px Plex,sans-serif"
    const sw = c.measureText(st[0]).width + 40
    box(c, 16, 16, sw, 34, 17, "rgba(255,255,255,.07)")
    disc(c, 34, 33, 5, st[1])
    words(c, st[0], 46, 34, 15, "#f4e8d0", 600, "left")
    box(c, ...P, 18, "rgba(255,255,255,.045)")
    words(c, L("الشات", "Chat"), P[0] + P[2] - 16, P[1] + 22, 15, "#a99fc4", 600, "right")
    let y = P[1] + P[3] - 18
    for (let i = S.feed.length - 1; i >= 0 && y > P[1] + 46; i--, y -= 26) {
      const m = S.feed[i], r = P[0] + P[2] - 14
      c.font = "700 15px Plex,sans-serif"
      const nm = LIVE.cut(c, m.who, 110), nw = c.measureText(nm).width
      words(c, nm, r, y, 15, S.hue[m.who], 700, "right")
      c.font = "500 15px Plex,sans-serif"
      words(c, LIVE.cut(c, m.text, P[2] - nw - 40), r - nw - 8, y, 15, "#ece6f6", 500, "right")
    }
    if (!S.feed.length) words(c, net === "on" ? L("بانتظار أول رسالة", "Waiting for the first message") : "", P[0] + P[2] / 2, P[1] + P[3] / 2, 15, "#7d7398", 500)
    R.draw(c, S, S.A = A)
    S.fx.forEach(p => {
      c.save()
      c.translate(p.x, p.y)
      c.rotate(p.a)
      c.globalAlpha = Math.min(1, p.life)
      c.fillStyle = p.hue
      c.fillRect(-6, -3, 12, 6)
      c.restore()
    })
    btn = pills(c, [...R.pills(S), {t: L("غيّر القناة", "Change channel"), fn: door}], view, H - 6)
  }
  const lobby = (c, W, H) => {
    const mx = W / 2
    words(c, pick(R.name), mx, H * .2, 46, "#fff4e0", 700)
    c.font = "500 19px Plex,sans-serif"
    words(c, LIVE.cut(c, pick(R.how), W - 80), mx, H * .2 + 54, 19, "#b9aed6", 500)
    field = [mx - 230, H * .44, 460, 58]
    box(c, ...field, 16, "rgba(255,255,255,.08)")
    c.strokeStyle = ch ? "#f2b544" : "rgba(255,255,255,.2)"
    c.lineWidth = 2
    c.beginPath()
    c.roundRect(...field, 16)
    c.stroke()
    const shown = ch || L("اكتب اسم قناتك في تويتش", "Type your Twitch channel name")
    words(c, shown + (ch && caret % 1 < .55 ? "|" : ""), mx, field[1] + 30, 22, ch ? "#fff" : "#7d7398", 600)
    words(c, L("نقرأ الشات بس، ما نحتاج تسجيل دخول ولا نكتب شي في قناتك", "We only read your chat, no sign in and nothing is posted to your channel"), mx, field[1] + 88, 15, "#8f86ab", 500)
    btn = pills(c, [{t: L("اتصل بالشات", "Connect to chat"), on: true, fn: () => go(false)}, {t: L("جرّب بشات وهمي", "Try a practice chat"), fn: () => go(true)}], view, H - 40)
  }
  g.close = () => sock?.close()
  g.peek = () => ({S, R, go, hear, get mode() { return mode }, get net() { return net }})
  return g
}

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
function podium(c, S, A) {
  const L = S.L, top = S.top(5)
  words(c, L("الترتيب", "Standings"), A.mx, A.y + 20, 30, "#fff4e0", 700)
  if (!top.length) return words(c, L("محد سجّل نقاط", "Nobody scored"), A.mx, A.my, 22, "#8f86ab", 600)
  top.forEach(([who, p], i) => {
    const y = A.y + 74 + i * 62
    box(c, A.mx - 260, y, 520, 52, 16, i ? "rgba(255,255,255,.06)" : "rgba(242,181,68,.22)")
    words(c, String(i + 1), A.mx + 232, y + 27, 22, i ? "#8f86ab" : "#f2b544", 700)
    words(c, who, A.mx + 200, y + 27, 22, S.hue[who] || "#fff", 700, "right")
    words(c, String(p), A.mx - 236, y + 27, 22, "#fff4e0", 700, "left")
  })
}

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

GAMES.wheel = api => live(api, WHEEL)
GAMES.quiz = api => live(api, QUIZ)
GAMES.fakkha = api => live(api, FAKKHA)
GAMES.count = api => live(api, COUNT)
