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
