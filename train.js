const SONG = [293.7, 311.1, 370, 392, 440], TUNE = [0, 2, 1, 3, 4], CODE = "307", LAMPS = [0, 2, 3], COACH = {}
const press = (on, i) => on.map((v, j) => Math.abs(i - j) < 2 ? !v : v)
const CARS = [
  {name: ["التذكرة الفاضية", "The Blank Ticket"], len: 1500, kind: "seats", wall: ["#5b2c3d", "#3c1b2b"], sky: ["#040714", "#0e1a44", "#2b2a5e"]},
  {name: ["عربة المقهى", "The Café Car"], len: 1640, kind: "cafe", wall: ["#2f5650", "#1c3835"], sky: ["#050816", "#12204e", "#37305f"]},
  {name: ["الأمانات", "Lost Luggage"], len: 1560, kind: "bags", wall: ["#4a3d5f", "#2c2440"], sky: ["#04060f", "#0c1436", "#1f1c48"]},
  {name: ["فوق السطح", "On the Roof"], len: 2300, kind: "roof", wall: ["#5b2c3d", "#3c1b2b"], sky: ["#1a1020", "#4a2c34", "#8a5a3c"]},
  {name: ["آخر محطة", "The Last Stop"], len: 1240, kind: "engine", wall: ["#4a3a34", "#2a201e"], sky: ["#1c2452", "#8a4a6c", "#ffb27a"]}
]
const VENTS = [60, 420, 790, 1140, 1520, 1900]

function coach(n) {
  if (COACH[n]) return COACH[n]
  const ch = CARS[n], w = ch.len, k = COACH[n] = document.createElement("canvas"), c = k.getContext("2d"), r = seeded(n + 5), gold = "#d8ab5c"
  k.width = w * 1.6
  k.height = 440 * 1.6
  c.scale(1.6, 1.6)
  c.translate(0, -80)
  const fade = (a, b, y0, y1) => {
    const g = c.createLinearGradient(0, y0, 0, y1)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  const pane = (x, y, ww, hh) => {
    c.save()
    c.globalCompositeOperation = "destination-out"
    box(c, x, y, ww, hh, 20, "#000")
    c.restore()
    c.fillStyle = "rgba(150,180,255,.07)"
    c.fill()
    c.strokeStyle = gold
    c.lineWidth = 5
    c.stroke()
    c.strokeStyle = "#0005"
    c.lineWidth = 1.5
    c.stroke()
  }
  if (ch.kind === "roof") {
    box(c, 0, 300, w, 210, 12, fade("#7a3448", "#35152a", 300, 500))
    box(c, -10, 286, w + 20, 24, 12, fade("#c9917a", "#6a3a42", 286, 310))
    for (let x = 60; x < w; x += 190) {
      box(c, x, 352, 120, 92, 16, "#ffcf86")
      box(c, x + 4, 356, 112, 84, 13, fade("#ffdf9f", "#e08b4a", 356, 440))
      c.fillStyle = "#35152a"
      c.fillRect(x + 57, 352, 6, 92)
    }
    for (let x = 0; x < w; x += 14) stitch(c, x, 470, 14, "#ffcf86", "#7a1f2e")
    for (const x of VENTS) {
      box(c, x - 4, 222, 52, 68, 8, fade("#8f97a8", "#3d4354", 222, 290))
      box(c, x - 12, 208, 68, 20, 10, "#b4bccb")
      for (let y = 238; y < 280; y += 10) c.fillRect(x + 4, y, 36, 4)
    }
    return k
  }
  box(c, 0, 92, w, 392, 30, fade("#8c3a4e", "#3a1628", 92, 480))
  box(c, 12, 108, w - 24, 352, 18, fade(ch.wall[0], ch.wall[1], 108, 460))
  for (let x = 40; x < w; x += 26) {
    c.fillStyle = "rgba(255,255,255,.025)"
    c.fillRect(x, 130, 12, 214)
  }
  c.fillStyle = fade("#6d4430", "#3a2118", 350, 458)
  c.fillRect(12, 356, w - 24, 104)
  for (let x = 24; x < w - 60; x += 74) {
    c.strokeStyle = "rgba(0,0,0,.3)"
    c.lineWidth = 2
    c.strokeRect(x, 378, 62, 66)
    c.strokeStyle = "rgba(255,210,150,.12)"
    c.strokeRect(x + 2, 380, 62, 66)
  }
  for (let x = 12; x < w - 14; x += 14) stitch(c, x, 346, 14, gold, "#7a1f2e")
  c.fillStyle = gold
  c.fillRect(12, 124, w - 24, 4)
  const holes = {seats: [190, 420, 650, 880, 1110], cafe: [170, 400, 630, 1330], bags: [300, 980, 1210], engine: [190, 760]}[ch.kind]
  for (const x of holes) {
    pane(x, 178, 140, 146)
    for (const d of [0, 1]) {
      c.fillStyle = d ? "#8c2f3c" : "#a23a48"
      c.beginPath()
      const a = d ? x + 152 : x - 12, e = d ? -1 : 1
      c.moveTo(a, 166)
      c.lineTo(a + e * 42, 166)
      c.quadraticCurveTo(a + e * 38, 240, a + e * 6, 270)
      c.lineTo(a + e * 12, 338)
      c.lineTo(a - e * 8, 338)
      c.fill()
    }
    box(c, x - 18, 160, 176, 9, 4, gold)
  }
  for (const x of [26, w - 108]) {
    box(c, x, 226, 82, 232, 10, fade("#8a5638", "#4e2c1e", 226, 458))
    pane(x + 18, 246, 46, 70)
    disc(c, x + (x < 99 ? 68 : 14), 356, 5, gold)
  }
  if (ch.kind === "seats") for (const x of holes) for (const d of [-1, 1]) {
    const a = x + 70 + d * 58
    box(c, a - 15, 340, 30, 106, 12, fade("#b6475a", "#6f2238", 340, 446))
    box(c, d < 0 ? a - 8 : a - 44, 396, 52, 24, 10, "#c9586a")
    c.fillStyle = "#2a1712"
    c.fillRect(d < 0 ? a + 32 : a - 40, 418, 5, 38)
  }
  if (ch.kind === "seats") for (const [x, q, col] of [[250, 60, "#9c6a3c"], [470, 78, "#3f6a72"], [700, 54, "#8c4a4a"], [930, 70, "#c08a4a"]]) box(c, x, 137, q, 24, 6, col)
  if (ch.kind === "cafe") {
    for (const x of holes) {
      box(c, x + 26, 398, 88, 9, 4, "#c98e5a")
      c.fillStyle = "#4a2c1c"
      c.fillRect(x + 66, 406, 8, 50)
      box(c, x + 56, 384, 14, 14, 4, "#fff4df")
      box(c, x + 76, 386, 12, 12, 4, "#e8b64c")
    }
    box(c, 850, 150, 420, 12, 4, "#8a5638")
    box(c, 850, 214, 420, 12, 4, "#8a5638")
    for (let i = 0; i < 12; i++) box(c, 866 + i * 33, 226 - 44 - r() * 6, 22, 34, 6, ["#c9586a", "#e8b64c", "#5f9c8a", "#d9cdb8"][i % 4])
    for (let i = 0; i < 9; i++) box(c, 870 + i * 44, 128, 28, 22, 5, ["#d8ab5c", "#8fb3c4", "#b6475a"][i % 3])
    for (const [x, hh] of [[900, 62], [948, 50]]) {
      blob(c, "#d8ab5c", `M${x} ${380 - hh}q26 6 20 40l8 ${hh - 40}h-44l6-${hh - 34}q-2-30 10-46z`)
      limb(c, "#d8ab5c", 5, x + 18, 380 - hh + 20, x + 38, 380 - hh + 10)
    }
    box(c, 850, 380, 420, 78, 8, fade("#9c6642", "#57321f", 380, 458))
    box(c, 842, 374, 436, 14, 6, "#e3b077")
    for (let x = 864; x < 1260; x += 14) stitch(c, x, 400, 14, "#e8b64c", "#7a1f2e")
  }
  if (ch.kind === "bags") {
    for (const [x, y, a, b, col] of [[150, 396, 110, 62, "#8c5a34"], [164, 344, 84, 52, "#3f6a72"], [182, 306, 56, 38, "#b6475a"], [520, 386, 130, 72, "#6b4a7a"], [540, 340, 90, 46, "#c08a4a"], [664, 408, 70, 50, "#44704f"], [1120, 400, 90, 58, "#a2503c"], [1136, 352, 60, 48, "#d2b48c"]]) {
      box(c, x, y, a, b, 8, col)
      box(c, x + a * .16, y, 7, b, 0, "rgba(0,0,0,.28)")
      box(c, x + a * .78, y, 7, b, 0, "rgba(0,0,0,.28)")
      box(c, x + a / 2 - 11, y - 5, 22, 7, 3, "#2a1712")
    }
    disc(c, 800, 236, 46, gold)
    disc(c, 800, 236, 39, "#fbf3e0")
    for (let i = 0; i < 12; i++) disc(c, 800 + Math.sin(i * TAU / 12) * 32, 236 - Math.cos(i * TAU / 12) * 32, i % 3 ? 1.6 : 3, "#2a1712")
    const hand = (a, l, b) => limb(c, "#2a1712", b, 800, 236, 800 + Math.sin(a) * l, 236 - Math.cos(a) * l)
    hand((3 + 7 / 60) / 12 * TAU, 19, 5)
    hand(7 / 60 * TAU, 30, 3)
  }
  if (ch.kind === "engine") {
    box(c, 420, 190, 270, 268, 30, fade("#6b6f7c", "#2b2d38", 190, 458))
    disc(c, 555, 350, 66, "#1b1c24")
    disc(c, 555, 350, 54, "#ff8a3d")
    disc(c, 555, 362, 36, "#ffc95a")
    for (let i = -2; i < 3; i++) box(c, 552 + i * 19, 300, 6, 100, 3, "#1b1c24")
    for (const [x, a] of [[470, .6], [555, -.4], [640, 1.2]]) {
      disc(c, x, 238, 27, gold)
      disc(c, x, 238, 22, "#fbf3e0")
      limb(c, "#b3202c", 3, x, 238, x + Math.sin(a) * 17, 238 - Math.cos(a) * 17)
    }
    for (const y of [150, 168]) limb(c, "#a9754a", 9, 120, y, 1120, y)
    box(c, 980, 330, 120, 128, 12, fade("#5a3b2c", "#2e1c16", 330, 458))
  }
  c.fillStyle = fade("#7a2436", "#4c1426", 456, 472)
  c.fillRect(12, 456, w - 24, 14)
  box(c, 20, 478, w - 40, 24, 8, "#1a1420")
  return k
}
function wilds(c, W, H, t, ch, oy, speed = 1) {
  sky(c, W, H, ...ch.sky)
  const r = seeded(9), dawn = ch.kind === "engine"
  if (ch.kind !== "roof") for (let i = 0; i < 70; i++) disc(c, r() * W, r() * H * .6, r() * 1.5, `rgba(255,255,255,${(dawn ? .25 : .7) * r()})`)
  if (dawn) glow(c, W * .7, H * .62, 330, "#ffcf7a", .9)
  else {
    glow(c, W * .72, oy + 210, 130, "#9fb0ff", .45)
    disc(c, W * .72, oy + 210, 34, "#eef0ff")
  }
  ridge(c, W, H, (oy + 330) / H, 24 / H, W / 260, t * .05 * speed, dawn ? "#9a5070" : ch.kind === "roof" ? "#6a4038" : "#1a2152")
  ridge(c, W, H, (oy + 400) / H, 20 / H, W / 190, t * .22 * speed + 2, dawn ? "#6a3558" : ch.kind === "roof" ? "#4c2c2c" : "#10163c")
  c.fillStyle = dawn ? "#3c2038" : "#0a0d26"
  c.fillRect(0, oy + 470, W, H)
  for (let i = 0; i < W / 460 + 1; i++) {
    const x = W + 60 - (t * 640 * speed + i * 460) % (Math.ceil(W / 460 + 1) * 460)
    c.fillStyle = "#070819"
    c.fillRect(x, oy + 150, 7, 330)
    c.fillRect(x - 20, oy + 166, 47, 5)
  }
}
function rails(c, W, oy, cam, len, t) {
  c.fillStyle = "#15121f"
  c.fillRect(0, oy + 520, W, 14)
  for (let i = 0; i < W / 44 + 2; i++) box(c, W - (t * 700 + i * 44) % (W + 90) + 40, oy + 526, 24, 9, 2, "#3a2c2c")
  c.fillStyle = "#8d93a8"
  c.fillRect(0, oy + 518, W, 4)
  for (let x = 90; x < len; x += x % 400 < 120 ? 64 : 300) {
    const a = x - cam
    if (a < -40 || a > W + 40) continue
    disc(c, a, oy + 500, 19, "#0d0b16")
    disc(c, a, oy + 500, 13, "#5d6277")
    limb(c, "#0d0b16", 3, a - Math.cos(t * 30) * 12, oy + 500 - Math.sin(t * 30) * 12, a + Math.cos(t * 30) * 12, oy + 500 + Math.sin(t * 30) * 12)
  }
}
function thing(c, kind, x, y, t) {
  const b = Math.sin(t * 2 + x) * 3
  if (kind === "photo") {
    glow(c, x, y - 30 + b, 46, "#ffd27a", .6)
    c.save()
    c.translate(x, y - 30 + b)
    c.rotate(Math.sin(t) * .12)
    box(c, -13, -16, 26, 32, 3, "#fff8ea")
    box(c, -10, -13, 20, 20, 1, "#c98a5a")
    disc(c, -3, -2, 4, "#5a3326")
    disc(c, 4, 0, 3, "#5a3326")
    c.restore()
  } else if (kind === "ticket") {
    glow(c, x, y - 8, 34, "#ffd27a", .5)
    box(c, x - 14, y - 14, 28, 13, 3, "#f3dca4")
    c.fillStyle = "#a2503c"
    c.fillRect(x - 9, y - 10, 12, 2)
  } else if (kind === "yarn") {
    disc(c, x, y - 9, 9, "#d8556a")
    limb(c, "#ff9aa8", 1.4, x - 7, y - 12, x, y - 17, x + 7, y - 8)
    limb(c, "#d8556a", 1.6, x + 8, y - 4, x + 24, y, x + 40, y - 2)
  } else if (kind === "jar") box(c, x - 10, y - 30, 20, 30, 6, "#6fae7c")
  else if (kind === "oud") {
    c.save()
    c.translate(x, y)
    c.rotate(-.5)
    oval(c, 0, 0, 17, 23, "#9a5a2c")
    oval(c, 0, 0, 13, 19, "#d6995c")
    disc(c, 0, -2, 5, "#3a1c10")
    box(c, -3, -56, 6, 40, 2, "#4a2814")
    c.restore()
  } else if (kind === "trunk") {
    box(c, x - 46, y - 56, 92, 56, 8, "#7a4526")
    box(c, x - 46, y - 56, 92, 18, 8, "#94582f")
    for (const d of [-32, 24]) box(c, x + d, y - 56, 8, 56, 0, "#d8ab5c")
    box(c, x - 12, y - 46, 24, 18, 3, "#d8ab5c")
  } else if (kind === "levers") {
    for (let i = 0; i < 3; i++) {
      limb(c, "#b9bfce", 5, x - 30 + i * 30, y - 128, x - 36 + i * 30 + i * 6, y - 160)
      disc(c, x - 36 + i * 36, y - 162, 7, "#d8434e")
    }
  }
}

GAMES.train = ({view, ctl, beep, award, opt, load, save, L, chime}) => {
  const g = {score: ""}, say = talker({view, L, beep}), N = (ar, en, m) => ["noura", ar, en, undefined, m], dust = Array.from({length: 46}, () => [Math.random(), Math.random(), Math.random()])
  let n, ch, s, px, face, walk, age, mode, fade, to, aim, ents, goal, now = 0, gust, end = 0, shake = 0, steps = 0, black = 0
  const photos = () => load("photos") || []
  const open = (ar, en) => {
    s.open = 1
    goal = [ar || "روحي للباب", en || "Go to the door"]
    chime()
  }
  const photo = (x, ar, en) => ({x, prop: "photo", when: () => !photos().includes(n), run() {
    const p = [...photos(), n]
    save("photos", p)
    chime()
    say.say([["", ar, en], ["", `ذكرى ${p.length} من 5`, `Memory ${p.length} of 5`]], () => p.length > 4 && award(3))
  }})
  const door = () => ({x: ch.len - 68, door: 1, run() {
    if (!s.open) return say.say([N("مقفل", "Locked", 0)])
    fade = .01
    beep(220, .2)
  }})
  const SCENES = [() => {
    goal = ["تكلمي مع الكمساري عند الباب", "Talk to the conductor by the door"]
    ents = [
      {x: 330, look: 1, when: () => !s.win, run: () => {
        s.win = 1
        say.say([N("صحراء، وما فيه ولا نور. كم لنا نمشي؟", "Desert, and not a single light. How long have we been moving?", 0)])
      }},
      {x: 560, prop: "ticket", when: () => s.asked && !s.ticket, run: () => {
        s.ticket = 1
        goal = ["رجّعي التذكرة للكمساري", "Take the ticket to the conductor"]
        beep(900, .15)
        say.say([N("لقيتها. مكتوب فيها اسمي", "Found it. It has my name on it"), N("بس خانة الوصول فاضية", "But the destination is blank", 0)])
      }},
      {x: 850, who: "nasser", face: -1, run: () => {
        if (s.yarn === 1) {
          s.yarn = 2
          save("kind", {...load("kind"), 0: 1})
          return say.say([["nasser", "الله يرضى عليك، هذي اللي كنت أدور", "Bless you, that is the one I was looking for"], ["nasser", "أغزل شال لولدي. كل ليلة أخلصه، وكل ليلة أنسى وين ساكن", "I am knitting a scarf for my son. Every night I finish it, and every night I forget where he lives", undefined, -1], N("يمكن هو اللي بيلقاك", "Maybe he will be the one to find you"), ["nasser", "يمكن. لا تخلّين أحد ينتظرك زيّي يا بنتي", "Maybe. Do not leave anyone waiting like me, my dear"]], () => helped())
        }
        if (s.yarn) return say.say([["nasser", "روحي يا بنتي، الفجر قريب", "Go on dear, dawn is close"]])
        say.say([["nasser", "ما شفتي كرة الصوف حقتي؟ تدحرجت مع هزة القطار", "Have you seen my ball of yarn? It rolled off when the train shook"]])
      }},
      {x: 1120, prop: "yarn", when: () => !s.yarn, run: () => {
        s.yarn = 1
        beep(800, .12)
        say.say([N("كرة صوف. لازم لها صاحب", "A ball of yarn. Someone must be missing it")])
      }},
      photo(225, "صورة قديمة: بنت صغيرة على كتف أبوها، وقدامهم قطار", "An old photo: a little girl on her father's shoulders, a train in front of them"),
      {x: 1330, who: "guard", face: -1, run: () => {
        if (s.open) return say.say([["guard", "القطار يوصل مع الفجر، لا تتأخرين", "The train arrives at dawn, do not be late"]])
        if (!s.ticket) {
          const first = !s.asked
          s.asked = 1
          goal = ["دوري تذكرتك بين المقاعد", "Look for your ticket among the seats"]
          return say.say(first ? [["guard", "مساء الخير يا بنتي، التذكرة لو سمحتي", "Good evening my dear, your ticket please"], N("ما أتذكر إني ركبت أصلًا", "I do not even remember getting on", 0), ["guard", "كل اللي هنا يقولون كذا أول مرة. دوريها عند مكانك", "Everyone says that the first time. Look around your seat"]] : [["guard", "دوريها بين المقاعد، ما تروح بعيد", "Look among the seats, it never goes far"]])
        }
        say.say([["guard", "نورة. والوجهة... فاضية", "Noura. And the destination... blank"], ["guard", "هذا مو غلط مطبعي. القطار ما يعرف وين ينزّلك لأنك إنتِ ما قررتي", "That is not a misprint. The train does not know where to leave you because you have not decided", [["وإذا ما عرفت؟", "And if I never know?", [["guard", "تكملين معنا. فيه ناس هنا من سنين", "Then you stay with us. Some have been here for years", undefined, -1]]], ["أبي أنزل الحين", "I want to get off now", [["guard", "الباب يفتح على المكان اللي تختارينه. وإنتِ للحين ما اخترتي", "The door opens on the place you choose. And you have not chosen yet"]]]]], ["guard", "روحي لآخر القطار. كل عربة ترجّع لك شي نسيتيه", "Walk to the front of the train. Every car gives back something you forgot"]], () => open())
      }}, door()]
    say.say([["", "الساعة ثلاث وسبع دقايق الفجر", "Seven minutes past three in the morning"], ["", "صوت سكة حديد، وريحة قهوة من بعيد", "The sound of rails, and the smell of coffee from far away"], N("وين أنا؟", "Where am I?", 0), N("آخر شي أتذكره إني كنت أسكّر شنطتي", "The last thing I remember is closing my suitcase", 0)])
  }, () => {
    goal = ["شوفي وش قصة صاحب العود", "See what is wrong with the oud player"]
    ents = [
      {x: 470, who: "khaled", face: 1, oud: 1, run: () => {
        if (s.song) return say.say([["khaled", "اللحن اللي نحفظه ما يضيع، حتى لو ضعنا", "A tune we know by heart is never lost, even when we are"]])
        if (!s.string) {
          s.need = 1
          goal = ["اسألي أم فهد عن وتر", "Ask Um Fahad for a string"]
          return say.say([["khaled", "كنت أعزف لحن واحد طول عمري، وانقطع الوتر عند آخره", "I have played one tune all my life, and the string broke right at the end", undefined, -1], N("وما فيه وتر ثاني؟", "And there is no other string?"), ["khaled", "أم فهد تحتفظ بكل شي. اسأليها", "Um Fahad keeps everything. Ask her"]])
        }
        say.say([["khaled", "هذا هو! اسمعي زين وردّي علي نفس اللحن", "That is the one! Listen closely and play it back to me"]], () => song(3))
      }},
      {x: 1010, who: "fahad", face: -1, high: 1, run: () => {
        if (s.string) return say.say([["fahad", "سلّمي على خالد، وقولي له القهوة على حسابي", "Say hello to Khaled, and tell him the coffee is on me"]])
        if (s.jar) {
          s.string = 1
          goal = ["عطي الوتر للعم خالد", "Give the string to Uncle Khaled"]
          beep(900, .15)
          return say.say([["fahad", "هيل! الحين صارت قهوة", "Cardamom! Now this is coffee"], ["fahad", "خذي الوتر، وخذي لك فنجال. أبوك كان يحبها شقرا", "Take the string, and take a cup. Your father liked it light"], N("أبوي؟ تعرفين أبوي؟", "My father? You know my father?", 0), ["fahad", "كلنا نعرف اللي ينتظر", "We all know the one who waits"]])
        }
        if (!s.need) return say.say([["fahad", "حيّاك، القهوة على النار بس ناقصها شي", "Welcome, the coffee is on but something is missing"]])
        s.trade = 1
        goal = ["دوري الهيل في المقهى", "Find the cardamom in the café"]
        say.say([["fahad", "وتر عود؟ عندي واحد من أيام أول", "An oud string? I have one from the old days"], ["fahad", "بس القهوة بدون هيل ما تنشرب، وعلبتي طارت مع الهزة. جيبيها وأعطيك الوتر", "But coffee without cardamom is no coffee, and my jar flew off when the train shook. Bring it and the string is yours"]])
      }},
      {x: 1490, prop: "jar", when: () => s.trade && !s.jar, run: () => {
        s.jar = 1
        goal = ["رجّعي الهيل لأم فهد", "Take the cardamom to Um Fahad"]
        beep(900, .15)
        say.say([N("هيل. الريحة هذي... بيتنا صبح العيد", "Cardamom. This smell... our house on Eid morning")])
      }},
      photo(1390, "صورة: فنجالين قهوة على سطح بيت طين، وواحد منهم ما انشرب", "A photo: two cups of coffee on the roof of a mud house, one of them untouched"), door()]
    say.say([N("مقهى في نص قطار. وفيه أحد يدندن", "A café in the middle of a train. And someone is humming")])
  }, () => {
    goal = ["دوري مصدر الصوت", "Find where the sound comes from"]
    ents = [
      {x: 800, look: 1, high: 1, run: () => {
        s.clock = 1
        say.say([N("واقفة على ثلاث وسبع دقايق. نفس الوقت اللي صحيت فيه", "Stopped at seven minutes past three. The same time I woke up", 0)])
      }},
      {x: 905, prop: "trunk", when: () => !s.box, run: () => say.say(s.met ? [N("ثلاث أرقام. وش الرقم؟", "Three digits. What is the number?")] : [N("شنطة مقفلة برقم", "A suitcase with a number lock")], () => {
        mode = {kind: "lock", d: [0, 0, 0], at: 0}
      })},
      {x: 1180, who: "saad", face: -1, run: () => {
        if (s.box) return say.say([["saad", "بتنادينها إذا وصلتي؟ بتقولين لها إني كبرت؟", "Will you call her when you arrive? Will you tell her I grew up?"]])
        s.met = 1
        goal = ["افتحي الشنطة المقفلة", "Open the locked suitcase"]
        say.say([["saad", "لا تعلمين أحد إني هنا", "Do not tell anyone I am here"], N("وش تسوي هنا لحالك؟", "What are you doing here alone?", 0), ["saad", "أنتظر أختي. راحت المدينة، وقالت بترجع قبل العيد", "Waiting for my sister. She went to the city and said she would be back before Eid", undefined, -1], ["saad", "طيري في الشنطة، بس ما أعرف الرقم", "My bird is in that suitcase, but I do not know the number", undefined, -1], ["saad", "أبوي يقول الرقم هو الساعة اللي راحت فيها. من يومها وقّفها", "Dad says the number is the time she left. He stopped it that day"]])
      }},
      photo(700, "صورة: ولد صغير على الرصيف يلوّح لقطار ما يبان منه إلا آخره", "A photo: a small boy on a platform, waving at a train that is almost gone"), door()]
    say.say([N("أحد يبكي هنا؟", "Is someone crying in here?", 0)])
  }, () => {
    goal = ["إذا هبّت الريح اوقفي ورا المداخن", "When the wind blows, stand behind the vents"]
    gust = {t: 0}
    ents = [photo(1335, "صورة: الكل يضحك حول سفرة، وفيه كرسي فاضي", "A photo: everyone laughing around a meal, and one empty chair"), {x: ch.len - 70, door: 1, run: () => {
      fade = .01
      beep(220, .2)
    }}]
    say.say([["guard", "الباب اللي بيننا علّق، والقاطرة انطفت", "The door between us is jammed, and the engine went dark"], ["guard", "الطريق الوحيد من فوق. الريح تجي وتروح، فلا تعاندينها", "The only way is over the top. The wind comes and goes, so do not fight it"], N("أنا ما وصلت لهنا عشان أوقف", "I did not come this far to stop")])
  }, () => {
    goal = ["شغّلي لوحة القاطرة", "Start the engine panel"]
    ents = [
      {x: 760, prop: "photo", when: () => !photos().includes(4), run: photo(0, "صورة: أب يقلّب في رسالة ما انرسلت", "A photo: a father turning over a letter that was never sent").run},
      {x: 1040, prop: "levers", high: 1, when: () => !s.lit, run: () => {
        mode = {kind: "panel", on: LAMPS.reduce(press, [true, true, true, true, true]), at: 2}
      }},
      {x: 330, who: "guard", face: 1, when: () => s.lit, run: last}]
    say.say([["guard", "الفجر قرّب يا نورة، والقاطرة مطفية", "Dawn is near, Noura, and the engine is dark"], N("علّمني وش أسوي", "Tell me what to do")])
  }]
  const helped = () => {
    const k = load("kind") || {}
    if (k[0] && k[1] && k[2]) award(1)
  }
  const last = () => say.say([
    N("أعرف هالصوت", "I know that voice", 0),
    ["father", "كنت أبي أسمعك تقولينها", "I was hoping you would say that"],
    N("أبوي... من البداية وأنت معي", "Father... you were with me from the start"),
    ["father", "أنا الصوت اللي ما رديتي عليه. كل مرة يدق الجوال وتقولين بعدين", "I am the call you did not answer. Every time the phone rang and you said later", undefined, -1],
    N("كنت خايفة تكون زعلان", "I was afraid you were angry", -1),
    ["father", "زعلت يوم واحد. وانتظرت سبع سنين", "I was angry for one day. And I waited for seven years"],
    ["father", "الحين تذكرتك في يدك. اكتبي الوجهة", "Now the ticket is in your hand. Write the destination", [["الديرة، أبي أرجع البيت", "The village, I want to go home", () => finale(0)], ["المدينة، بس بكلمك أول ما أوصل", "The city, but I will call you as soon as I arrive", () => finale(1)], ["أبقى في القطار وأساعد اللي ضاعوا", "I will stay on the train and help the lost", () => finale(2)]]]])
  const finale = k => {
    end = k + 1
    age = 0
    goal = null
    chime()
    const ends = {...load("ends"), [k]: 1}
    save("ends", ends)
    say.say([
      [["", "وقف القطار في محطة صغيرة، ما فيها إلا نور واحد", "The train stopped at a small station with a single light"], ["father", "تأخرتي", "You are late"], N("أدري. القهوة باقي منها؟", "I know. Is there any coffee left?"), ["father", "ما بردت ولا يوم", "It never went cold, not for a day"], ["", "وهذي المرة، ما بقى فنجال ما انشرب", "And this time, no cup was left untouched"]],
      [["", "المدينة صحت قبلها، وهي واقفة عند الشباك والجوال بيدها", "The city woke before her, and she stood by the window with the phone in her hand"], ["father", "ألو؟", "Hello?"], N("أبوي، أنا نورة", "Father, it is Noura"), ["father", "كنت أدري إنك بتدقين اليوم", "I knew you would call today"], ["", "المكالمة طالت سبع سنين، في ساعة وحدة", "The call made up for seven years in a single hour"]],
      [["", "القطار ما وقف. بس صار فيه كمساري جديد", "The train did not stop. But it had a new conductor"], ["nasser", "مساء الخير يا بنتي", "Good evening, my dear"], N("مساء النور. التذكرة لو سمحتي", "Good evening. Your ticket, please"), ["", "وكل ليلة، الساعة ثلاث وسبع دقايق، ينقص القطار واحد", "And every night, at seven past three, the train has one passenger fewer"]]
    ][k], () => {
      save("done", 5)
      award(0)
      if (ends[0] && ends[1] && ends[2]) award(4)
      g.over = true
      g.result = {title: [L("رجعت للبيت", "Home"), L("مكالمة الفجر", "The Dawn Call"), L("الكمساري الجديد", "The New Conductor")][k], text: L(`النهاية ${k + 1} من 3، والذكريات ${photos().length} من 5`, `Ending ${k + 1} of 3, memories ${photos().length} of 5`), win: true}
    })
  }
  const song = len => {
    mode = {kind: "song", len, at: 2, play: 0, got: [], t: -.6, hot: [0, 0, 0, 0, 0], miss: mode?.miss || 0}
  }
  const pluck = i => {
    mode.hot[i] = 1
    if (conf.sfx) {
      note(SONG[i], .9, .11, "triangle")
      note(SONG[i] * 2, .4, .03, "sawtooth")
    }
  }
  const strike = i => {
    if (mode.play < mode.len || mode.wait) return
    pluck(i)
    mode.got.push(i)
    if (TUNE[mode.got.length - 1] !== i) {
      mode.miss++
      mode.wait = .7
      mode.again = 1
      beep(130, .3)
    } else if (mode.got.length === mode.len) {
      mode.wait = .9
      mode.again = 0
    }
  }
  const flick = i => {
    mode.at = i
    mode.on = press(mode.on, i)
    beep(300 + i * 60, .1)
    if (!mode.on.every(Boolean)) return
    mode = null
    s.lit = 1
    shake = 1
    goal = ["الكمساري يناديك", "The conductor is calling you"]
    chime()
    say.say([["", "رجع النور، وصفّرت القاطرة", "The light came back, and the engine whistled"], ["guard", "نورة. تعالي", "Noura. Come here"]])
  }
  const dial = (i, d) => {
    mode.at = i
    mode.d[i] = (mode.d[i] + d + 10) % 10
    beep(400 + mode.d[i] * 30, .04)
    if (mode.d.join("") !== CODE) return
    mode = null
    s.box = 1
    chime()
    save("kind", {...load("kind"), 2: 1})
    say.say([["", "انفتحت الشنطة. فيها طير خشب، ورسالة ما انفتحت", "The suitcase opened. A wooden bird, and a letter never opened"], N("مكتوب عليها اسمي، بخط أبوي", "My name is on it, in my father's handwriting", -1), ["saad", "إنتِ هي، صح؟", "You are her, aren't you?"], ["noura", "", "", undefined], ["saad", "وعدتيني ترجعين قبل العيد", "You promised to be back before Eid", [["آسفة يا سعد، تأخرت", "I am sorry Saad, I am late", [["saad", "عادي. المهم إنك في الطريق", "It is okay. What matters is you are on the way"]]], ["كنت أحسب الوقت كثير", "I thought there was plenty of time", [["saad", "أبوي يقول الوقت ما يخلص، إحنا اللي نخلص", "Dad says time does not run out, we do"]]]]]].filter(l => l[1])), helpedLater()
    open()
  }
  const helpedLater = () => helped()
  const enter = k => {
    n = k
    ch = CARS[n]
    s = {}
    px = n === 3 ? 90 : 130
    face = 1
    walk = age = 0
    mode = to = aim = gust = null
    SCENES[n]()
  }
  const near = () => ents.filter(e => (!e.when || e.when()) && Math.abs(e.x - px) < 64).sort((a, b) => Math.abs(a.x - px) - Math.abs(b.x - px))[0]
  const use = e => {
    to = aim = null
    if (!e) return
    if (Math.abs(e.x - px) > 6) face = Math.sign(e.x - px)
    if (e.who) e.face = Math.sign(px - e.x) || 1
    e.run()
  }
  g.act = () => {
    if (fade || say.act()) return
    if (mode) return mode.kind === "song" ? strike(mode.at) : mode.kind === "panel" ? flick(mode.at) : beep(200, .05)
    use(near())
  }
  g.dir = (x, y) => {
    if (say.dir(x, y) || !mode) return
    if (mode.kind === "lock" && y) return dial(mode.at, -y)
    const m = mode.kind === "lock" ? 3 : 5
    mode.at = clamp(mode.at + x, 0, m - 1)
    beep(300, .03)
  }
  const spot = i => {
    const m = mode.kind === "lock" ? 3 : 5, w = Math.min(view.W - 40, 460), q = w / m
    return [view.W / 2 - w / 2 + q * (i + .5), view.H * .46, q]
  }
  g.tap = (x, y) => {
    if (fade || say.tap(x, y)) return
    if (mode) {
      const m = mode.kind === "lock" ? 3 : 5
      for (let i = 0; i < m; i++) {
        const [a, b, q] = spot(i)
        if (Math.abs(x - a) > q / 2 || Math.abs(y - b) > 130) continue
        return mode.kind === "song" ? (mode.at = i, strike(i)) : mode.kind === "lock" ? dial(i, y < b ? 1 : -1) : flick(i)
      }
      if (mode.kind === "lock") mode = null
      return
    }
    const wx = x + g.cam
    aim = ents.filter(e => (!e.when || e.when()) && Math.abs(e.x - wx) < 60).sort((a, b) => Math.abs(a.x - wx) - Math.abs(b.x - wx))[0]
    to = aim ? aim.x - Math.sign(aim.x - px) * 46 : wx
    if (aim && Math.abs(aim.x - px) < 64) use(aim)
  }
  g.step = dt => {
    now += dt
    age += dt
    shake = Math.max(0, shake - dt)
    say.step(dt)
    if (fade) {
      fade += dt * 1.5
      if (fade >= 1 && !black) {
        black = 1
        save("done", Math.max(load("done") || 0, n + 1))
        enter(n + 1)
      }
      if (fade >= 2) fade = black = 0
      return
    }
    if (end) return
    let vx = 0
    if (!say.busy && !mode) {
      const k = ctl(0, 1)
      if (Math.abs(k.x) > .2) {
        to = aim = null
        vx = k.x
      } else if (to !== null && to !== undefined) {
        if (Math.abs(to - px) < 5) {
          const e = aim
          to = null
          use(e)
        } else vx = Math.sign(to - px)
      }
    }
    let drift = 0
    if (gust && !say.busy) {
      gust.t += dt
      const p = gust.t % 5.4
      gust.on = p > 3.6
      gust.soon = p > 2.8
      if (gust.on && !gust.was && conf.sfx) note(90, 1.8, .12, "sawtooth", .5)
      gust.was = gust.on
      gust.safe = VENTS.some(v => px > v - 46 && px < v + 4)
      if (gust.on && !gust.safe) {
        const back = Math.max(...VENTS.filter(v => v < px + 1), 60)
        drift = px > back - 20 ? -330 : 0
        vx *= .25
      }
    }
    if (vx) {
      face = Math.sign(vx)
      walk += dt * 9 * Math.abs(vx)
      steps += dt * Math.abs(vx)
      if (steps > .36) {
        steps = 0
        if (conf.sfx) note(75 + Math.random() * 20, .05, .05, "triangle")
      }
    } else walk = 0
    px = clamp(px + vx * 185 * dt + drift * dt, 70, ch.len - 70)
    if (!mode) return
    if (mode.kind === "song") {
      mode.t += dt
      mode.hot = mode.hot.map(v => Math.max(0, v - dt * 2.4))
      if (mode.play < mode.len && mode.t > .55) {
        mode.t = 0
        pluck(TUNE[mode.play++])
      }
      if (mode.wait && (mode.wait -= dt) <= 0) {
        if (mode.again) return song(mode.len)
        if (mode.len < 5) return song(mode.len + 1)
        const clean = !mode.miss
        mode = null
        s.song = 1
        if (clean) award(2)
        save("kind", {...load("kind"), 1: 1})
        say.say([["khaled", "سمعتي؟ كمل اللحن", "Did you hear that? The tune is whole"], N("أعرفه... أبوي كان يدندنه وهو يصلّح الراديو", "I know it... my father hummed it while fixing the radio"), ["khaled", "أجل ما ضاع منك كل شي", "Then you have not lost everything"]], () => {
          helped()
          open()
        })
      }
    }
  }
  const panel = (c, text) => {
    const {W, H} = view
    c.fillStyle = "rgba(4,5,14,.66)"
    c.fillRect(0, 0, W, H)
    words(c, L(...text), W / 2, H * .2, Math.min(21, W / 23), "#ffe2b0")
  }
  const puzzle = c => {
    if (mode.kind === "song") {
      panel(c, mode.play < mode.len ? ["اسمعي اللحن", "Listen to the tune"] : ["ردّي اللحن: اختاري الوتر واضغطي", "Play it back: pick a string and press"])
      for (let i = 0; i < 5; i++) {
        const [x, y, q] = spot(i), v = mode.hot[i]
        if (i === mode.at && mode.play >= mode.len) box(c, x - q * .42, y - 125, q * .84, 250, 20, "rgba(255,255,255,.12)")
        if (v) glow(c, x, y, 90, "#ffb52e", v)
        c.strokeStyle = v > .05 ? "#ffe2a0" : "#b98a50"
        c.lineWidth = 3
        c.beginPath()
        for (let j = -110; j <= 110; j += 8) c.lineTo(x + Math.sin(now * 60 + j) * v * 5 * Math.cos(j / 110 * Math.PI / 2), y + j)
        c.stroke()
        disc(c, x, y + 116, 8, "#d8ab5c")
      }
      for (let i = 0; i < mode.len; i++) disc(c, view.W / 2 + (i - (mode.len - 1) / 2) * 24, view.H * .74, 6, i < mode.got.length ? mode.again && i === mode.got.length - 1 ? "#ff5a4d" : "#ffd27a" : "#fff3")
    } else if (mode.kind === "lock") {
      panel(c, s.met ? ["الرقم هو الساعة اللي راحت فيها", "The number is the time she left"] : ["قفل بثلاث أرقام", "A three digit lock"])
      for (let i = 0; i < 3; i++) {
        const [x, y, q] = spot(i), w = Math.min(96, q * .8)
        box(c, x - w / 2, y - 62, w, 124, 16, i === mode.at ? "#fff3da" : "#c9b48c")
        words(c, String(mode.d[i]), x, y + 3, 68, "#2a1712", 700)
        for (const d of [-1, 1]) poly(c, i === mode.at ? "#fff" : "#fff7", x - 13, y + d * 78, x + 13, y + d * 78, x, y + d * 94)
      }
      words(c, L("فوق وتحت تغيّر الرقم", "Up and down change the digit"), view.W / 2, view.H * .72, 16, "#fffb")
    } else {
      panel(c, ["ولّعي كل اللمبات، وكل ذراع يغيّر جيرانه", "Light every lamp, each lever also flips its neighbours"])
      for (let i = 0; i < 5; i++) {
        const [x, y] = spot(i), on = mode.on[i]
        if (on) glow(c, x, y - 60, 70, "#ffb52e", .9)
        disc(c, x, y - 60, 24, on ? "#ffe9b0" : "#33364a")
        box(c, x - 16, y, 32, 92, 12, "#22253a")
        limb(c, "#b9bfce", 8, x, y + 46, x, y + (on ? 8 : 84))
        disc(c, x, y + (on ? 6 : 86), 14, i === mode.at ? "#fff" : "#d8434e")
      }
    }
  }
  g.draw = (c, t) => {
    const {W, H} = view, oy = (H - 600) * .42
    if (end) {
      ending(c, W, H, end - 1, now, age)
      say.draw(c, 1)
      return
    }
    const cam = g.cam = ch.len < W ? (ch.len - W) / 2 : clamp(px - W / 2, -24, ch.len + 24 - W), roof = ch.kind === "roof", floor = oy + (roof ? 288 : 462), j = Math.sin(now * 17) * .7 + (shake ? Math.sin(now * 60) * shake * 5 : 0)
    wilds(c, W, H, now, ch, oy)
    rails(c, W, oy, cam, ch.len, now)
    c.save()
    c.translate(-cam, j)
    c.drawImage(coach(n), 0, oy + 80, ch.len, 440)
    if (!roof) for (let x = 305; x < ch.len - 160; x += 230) {
      const a = Math.sin(now * 1.7 + x) * .05
      limb(c, "#d8ab5c", 2.5, x, oy + 126, x + a * 40, oy + 160)
      glow(c, x + a * 40, oy + 172, n === 2 ? 120 : 190, "#ffb55e", (n === 2 ? .35 : .55) + Math.sin(now * 9 + x) * .02)
      box(c, x - 12 + a * 40, oy + 158, 24, 20, 8, "#ffe6b4")
    }
    if (n === 4 && !s.lit) {
      c.fillStyle = "rgba(8,6,16,.42)"
      c.fillRect(12, oy + 108, ch.len - 24, 352)
    }
    const hot = !say.busy && !mode && !fade && near()
    for (const e of ents) {
      if (e.when && !e.when()) continue
      if (e.who) person(c, e.x, floor - (e.high ? 20 : 0), 172, e.who, {face: e.face, t: now, talk: say.who === e.who, hold: e.oud})
      if (e.oud) thing(c, "oud", e.x + 12 * e.face, floor - 72, now)
      if (e.prop) thing(c, e.prop, e.x, floor, now)
    }
    if (n === 1) c.drawImage(coach(1), 842 * 1.6, 292 * 1.6, 436 * 1.6, 168 * 1.6, 842, oy + 372, 436, 168)
    person(c, px, floor + 4, 172, "noura", {face, walk, t: now, talk: say.who === "noura"})
    if (s.string && !s.song) thing(c, "yarn", px, floor - 200, now)
    if (hot) bubble(c, hot.x, floor - (hot.who ? hot.who === "saad" ? 150 : 205 : hot.high ? 190 : hot.door ? 250 : hot.prop === "trunk" ? 84 : 78), now)
    c.restore()
    if (!roof) {
      const p = (now * 640) % 1380
      c.fillStyle = "rgba(190,210,255,.05)"
      c.fillRect(W - p, oy + 108, 90, 352)
    }
    if (gust) {
      const a = gust.on ? 1 : gust.soon ? .45 : .12
      c.strokeStyle = `rgba(255,214,170,${.5 * a})`
      c.lineWidth = 2
      c.beginPath()
      for (const [x, y, v] of dust) {
        const q = W - (now * (500 + v * 900) * (gust.on ? 1.5 : .7) + x * W * 3) % (W + 200)
        c.moveTo(q, y * H)
        c.lineTo(q + 50 + v * 120 * a, y * H + 3)
      }
      c.stroke()
      if (gust.soon && !gust.on && !say.busy) words(c, L("الريح جاية", "Here comes the wind"), W / 2, oy + 110, 24, "#ffd27a", 700)
    }
    const v = c.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, Math.max(W, H) * .75)
    v.addColorStop(0, "rgba(0,0,0,0)")
    v.addColorStop(1, "rgba(0,0,6,.6)")
    c.fillStyle = v
    c.fillRect(0, 0, W, H)
    if (mode) puzzle(c)
    if (goal && !say.busy && !mode && age > 4) words(c, L(...goal), W / 2, H - 28, Math.min(18, W / 26), "rgba(255,255,255,.85)")
    if (!mode && (!fade || fade > 1)) title(c, view, L, age, L(`الفصل ${n + 1}`, `Chapter ${n + 1}`), L(...ch.name), "")
    say.draw(c)
    if (fade) {
      c.fillStyle = `rgba(0,0,0,${fade < 1 ? fade : 2 - fade})`
      c.fillRect(0, 0, W, H)
    }
  }
  g.peek = () => ({s, n, px, mode, say, ents, end, near, warp: x => px = x, use})
  enter(opt.n)
  return g
}
function ending(c, W, H, k, t, age) {
  const y = H * .72, a = Math.min(1, age / 2)
  if (k === 0) {
    sky(c, W, H, "#2b3a78", "#d8748a", "#ffd59a")
    glow(c, W * .5, y - 40, 420, "#ffdf8a", .9)
    disc(c, W * .5, y - 40 - a * 30, 62, "#fff4c8")
    ridge(c, W, H, .68, .03, W / 240, 2, "#a5506e")
    c.save()
    c.translate(0, y - 440)
    ruins(c, W, 600, 40, 440, "#6a2f55", 0, 11)
    c.restore()
    c.fillStyle = "#3a1c38"
    c.fillRect(0, y, W, H)
    box(c, 0, y - 6, W, 14, 4, "#8a5a5a")
    limb(c, "#241022", 7, W * .5 + 150, y, W * .5 + 150, y - 190)
    glow(c, W * .5 + 150, y - 196, 130, "#ffcf7a", .9)
    disc(c, W * .5 + 150, y - 196, 11, "#fff3d0")
    person(c, W * .5 - 90 + a * 45, y, 190, "noura", {face: 1, t, walk: a < 1 ? t * 7 : 0})
    person(c, W * .5 + 62, y, 190, "father", {face: -1, t})
    person(c, W * .5 + 112, y + 4, 190, "saad", {face: -1, t})
  } else if (k === 1) {
    sky(c, W, H, "#16255c", "#6a5aa8", "#ffb79a")
    const r = seeded(4)
    for (const [f, base] of [["#4a3f86", .5], ["#2b2558", .62]]) for (let x = -20; x < W; x += 46) {
      const hh = H * (.1 + r() * .24)
      c.fillStyle = f
      c.fillRect(x, H * base - hh, 40, H)
      for (let q = H * base - hh + 12; q < H * .7; q += 18) for (let i = 0; i < 3; i++) if (r() > .55) {
        c.fillStyle = "#ffdf9f"
        c.fillRect(x + 6 + i * 11, q, 6, 8)
      }
    }
    c.fillStyle = "#1c1530"
    c.fillRect(0, y, W, H)
    for (const x of [0, W * .5 - 170, W * .5 + 160, W - 14]) c.fillRect(x, 0, 14, H)
    c.fillRect(0, y - 14, W, 22)
    glow(c, W * .5, y - 150, 200, "#ffb98a", .5)
    person(c, W * .5 - 10, y + 4, 200, "noura", {face: -1, t})
    box(c, W * .5 - 34, y - 160, 9, 20, 3, "#10131f")
  } else {
    wilds(c, W, H, t, CARS[1], (H - 600) * .42)
    c.save()
    c.translate(-Math.max(0, 560 - W / 2), (H - 600) * .42)
    c.drawImage(coach(0), 0, 80, 1500, 440)
    for (const x of [305, 535, 765, 995]) glow(c, x, 172, 190, "#ffb55e", .55)
    person(c, 520, 466, 172, "noura", {face: 1, t})
    c.save()
    c.translate(520, 466)
    c.scale(1.72, 1.72)
    blob(c, "#1a2550", "M-13-90C-17-110 20-112 17-93Z")
    blob(c, "#0d1430", "M-13-91C0-96 10-96 17-93L22-89C14-91 4-91-13-87Z")
    limb(c, "#f0c65a", 1.6, -12, -92.5, 2, -96, 16, -94)
    c.restore()
    person(c, 640, 466, 172, "nasser", {face: -1, t})
    c.restore()
    rails(c, W, (H - 600) * .42, 0, 1500, t)
  }
}
MENU.train = (_, {load}) => {
  const done = load("done") || 0, ends = Object.keys(load("ends") || {}).length, got = load("photos") || []
  return {text: [`تصحين في قطار ما تذكرين متى ركبتيه. لقيتي ${ends} من 3 نهايات`, `You wake up on a train you do not remember boarding. ${ends} of 3 endings found`], grid: 2, now: Math.min(done, 4), picks: CARS.map((x, i) => ({label: String(i + 1), sub: x.name, off: i > done, opt: {n: i}, note: got.includes(i) ? "★" : "☆"}))}
}
