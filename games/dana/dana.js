const GEAR = {
  breath: {name: ["النَفَس", "Breath"], v: [46, 62, 80, 100, 124]},
  speed: {name: ["السباحة", "Swimming"], v: [200, 232, 264, 300, 336]},
  sack: {name: ["الديين", "Pearl bag"], v: [4, 6, 9, 13, 18]},
  light: {name: ["السراج", "Lantern"], v: [190, 270, 360, 470, 600]}
}
const COST = [40, 110, 240, 420], DEEP = 6200, MID = 1300
const PLACES = [[0, "الهيرات القريبة", "The near banks"], [1300, "الشعاب الملونة", "The coloured reefs"], [2700, "غابة العشب", "The kelp forest"], [3800, "مقبرة السفن", "The ship graveyard"], [5000, "الغبة", "The deep"]]
const place = y => PLACES.findLastIndex(p => y >= p[0])
const KINDS = [
  {k: "turtle", n: ["سلحفاة بحرية", "Sea turtle"], y: [400, 1500], c: "#5e9c6a"},
  {k: "dolphin", n: ["دلفين", "Dolphin"], y: [250, 1200], c: "#7f9fbc"},
  {k: "seahorse", n: ["فرس البحر", "Seahorse"], y: [1400, 2600], c: "#ffb04a"},
  {k: "clown", n: ["سمكة المهرج", "Clownfish"], y: [1300, 2400], c: "#ff7a2e"},
  {k: "ray", n: ["لخمة", "Ray"], y: [2200, 3400], c: "#c7b08a"},
  {k: "dugong", n: ["أطوم", "Dugong"], y: [2700, 3700], c: "#a9a3a0"},
  {k: "octopus", n: ["أخطبوط", "Octopus"], y: [3700, 4700], c: "#d0607a"},
  {k: "hamour", n: ["هامور", "Grouper"], y: [3800, 4900], c: "#8a6a4a"},
  {k: "whaleshark", n: ["قرش الحوت", "Whale shark"], y: [4300, 5400], c: "#4a6a8a"},
  {k: "glow", n: ["سمكة الفانوس", "Lanternfish"], y: [5000, 6000], c: "#7ff0ff"}
]
const halfway = y => mix(1150, 470, clamp(y / DEEP, 0, 1)) + Math.sin(y / 300) * 70 + Math.sin(y / 117) * 34
const FINDS = [
  {k: "ring", x: 1560, y: 720, text: [["", "خاتم فضة مربوط بخيط أحمر في صخرة", "A silver ring tied to a rock with a red thread"], ["salem", "خاتم أمي. عطته أبوي يوم سافر، وقالت له رجعه لي بيدك", "My mother's ring. She gave it to him when he sailed, and said bring it back to me yourself", undefined, 0]]},
  {k: "letter", x: 520, y: 1130, text: [["", "قنينة مسدودة بالشمع، وداخلها ورقة", "A bottle sealed with wax, a paper inside"], ["salem", "خط أبوي: «إذا تأخرت، قولوا لسالم إن البحر ما ياخذ أحد، البحر يحفظ»", "My father's writing: \"If I am late, tell Salem the sea takes no one, the sea keeps\"", undefined, 0]]},
  {k: "slate", x: 1060, y: 1650, text: [["", "لوح حجر صغير، عليه رسمة فحم شبه ممسوحة", "A small slate, a charcoal drawing almost washed away"], ["salem", "سفينة، وولد يأشر عليها... هذي رسمتي أنا. كان ياخذها معه كل موسم", "A ship, and a boy pointing at it... that is my drawing. He took it with him every season", undefined, 0]]},
  {k: "knife", x: 1900, y: 2080, text: [["salem", "مفلقة المحار حقته... حرف السين محفور على المقبض", "His oyster knife... an S carved into the handle", undefined, 0], ["salem", "سين. مو اسمه، هذا اسمي أنا", "S. That is not his name, it is mine"]]},
  {k: "compass", x: 1500, y: 2520, text: [["", "بوصلة نحاس، والإبرة ما تأشر للشمال", "A brass compass, and the needle does not point north"], ["salem", "تأشر للديرة. لبيتنا. كان يقول البوصلة الصادقة تدلك على أهلك", "It points to the village. To our home. He used to say an honest compass leads you to your people", undefined, 0]]},
  {k: "chest", x: 830, y: 2930, text: [["", "صندوق خشب بين ضلوع سفينة غرقانة", "A wooden chest between the ribs of a sunken ship"], ["salem", "دفتر الديون. ديون كل البحارة... وكلها مشطوبة بيده", "The ledger. Every sailor's debt... all crossed out by his hand", undefined, 0]]},
  {k: "bottle", x: 1120, y: 3560, text: [["", "قنينة ثانية، الورقة فيها نصها مبلول", "A second bottle, the paper inside half soaked"], ["salem", "«يا سالم، إذا قريت هذي فإنت صرت رجّال. سامحني إني ما علمتك السباحة بيدي»", "\"Salem, if you are reading this you are a man now. Forgive me for not teaching you to swim myself\"", undefined, 0], ["salem", "علمتني يا أبوي. كل نزلة كنت تعلمني", "You did teach me, Father. Every dive you taught me", undefined, -1]]},
  {k: "rope", x: 1620, y: 4380, text: [["", "حبل غوص قديم، مربوط بصخرة، وآخره مقطوع بسكين", "An old diving rope tied to a rock, its end cut with a knife"], ["salem", "ما انقطع... أبوي قطعه بنفسه", "It did not snap... my father cut it himself", undefined, -1], ["salem", "عشان ما يسحب يعقوب معه للقاع", "So he would not drag Yaqoub down with him", undefined, -1]]},
  {k: "lantern", x: 1350, y: 5240, text: [["", "سراج غوص في الرمل، وزجاجه للحين سليم", "A diving lantern in the sand, its glass still whole"], ["salem", "سراج أبوي. كأنه تركه هنا عشان أشوف الطريق", "My father's lantern. As if he left it here so I could see the way", undefined, 0]]}
]
const REEF = (() => {
  const r = seeded(77), out = []
  for (let y = 420; y < DEEP - 320; y += 165) for (let i = 0; i < (y < 2600 ? 2 : 1); i++) {
    const w = halfway(y) - 130, a = 70 + r() * 75
    out.push({x: MID + (r() * 2 - 1) * w, y: y + r() * 90, a, b: a * (.38 + r() * .2), seed: rnd(900), hue: y > 5000 ? 1 : Math.floor(r() * 4), kelp: y > 2700 && y < 3800 ? 1.4 : y > 5000 ? 0 : r()})
  }
  for (const f of FINDS) out.push({x: f.x, y: f.y + 56, a: 120, b: 46, seed: 3, hue: 1, kelp: .9})
  return out.filter((o, i) => !out.some((p, j) => j > i && Math.hypot(o.x - p.x, (o.y - p.y) * 1.6) < o.a + p.a * .75))
})()

function dhow(c, x, y, s, t) {
  c.save()
  c.translate(x, y + Math.sin(t * 1.3) * 4)
  c.rotate(Math.sin(t * .9) * .012)
  c.scale(s, s)
  limb(c, "#5a3520", 9, 10, -20, 22, -330)
  limb(c, "#7a4a2c", 7, -150, -130, 130, -350)
  blob(c, "#f3e3c3", "M-146-132C-60-120 60-90 118-110 100-190 110-270 128-346Z")
  blob(c, "#dfc79c", "M-146-132C-60-120 60-90 118-110 116-128 112-146 110-160 50-130-60-126-146-132Z")
  blob(c, "#6b3d23", "M-250-60C-200-10-190 34-120 44H120C200 40 232-20 270-92L236-78C210-44 150-34 100-32H-120C-180-32-220-46-250-60Z")
  blob(c, "#8a5532", "M-250-60C-220-46-180-32-120-32H100C150-34 210-44 236-78L270-92 262-72C230-30 170-18 100-16H-120C-180-18-224-38-250-60Z")
  for (let i = 0; i < 15; i++) stitch(c, -130 + i * 16, -12, 16, "#f2c14e", "#7a1f2e")
  c.restore()
}
function oyster(c, x, y, s, open, t, pearl) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  oval(c, 0, 0, 17, 7, "#6d5a7c")
  if (open) {
    oval(c, 0, -2, 14, 5, "#ffd9e4")
    if (pearl) {
      glow(c, 0, -6, 24, "#fff0d0", .8)
      disc(c, 0, -6, 4.5, "#fffaf0")
    }
  }
  c.rotate(open ? -.7 : Math.sin(t * 1.4 + x) * .03)
  blob(c, "#8d78a0", "M-17-1C-16-16 14-18 17-1 8 3-8 3-17-1Z")
  for (const a of [-9, -3, 3, 9]) limb(c, "#b3a0c4", 1.2, a * .5, -1, a, -10)
  c.restore()
}
function shark(c, x, y, s, face, t) {
  c.save()
  c.translate(x, y)
  c.scale(s * face, s)
  const w = Math.sin(t * 7) * 6
  blob(c, "#3d5268", "M70 0C50-22 10-28-30-14L-70-4-30 14C10 22 50 16 70 0Z")
  poly(c, "#3d5268", -62, -4, -96, -26 + w, -84, 0, -94, 22 + w)
  poly(c, "#32455a", 8, -22, -12, -46, -20, -18)
  poly(c, "#32455a", 18, 12, -4, 38, -10, 12)
  blob(c, "#c3d2dd", "M66 4C44 16 10 18-26 10 6 12 40 8 66 4Z")
  disc(c, 48, -5, 2.6, "#10151c")
  for (const a of [22, 27, 32]) limb(c, "#24364a", 1.4, a, -8, a - 2, 5)
  c.restore()
}
function jelly(c, x, y, s, t) {
  const p = 1 + Math.sin(t * 3 + x) * .12
  glow(c, x, y, s * 2.6, "#ff8ad8", .45)
  for (let i = -2; i < 3; i++) {
    c.strokeStyle = "rgba(255,180,235,.6)"
    c.lineWidth = 1.8
    c.beginPath()
    for (let j = 0; j < 7; j++) c.lineTo(x + i * s * .28 + Math.sin(t * 3 + j * .8 + i) * 4, y + j * s * .3)
    c.stroke()
  }
  c.fillStyle = "rgba(255,170,230,.8)"
  c.beginPath()
  c.ellipse(x, y, s * p * .8, s / p * .75, 0, Math.PI, TAU)
  c.quadraticCurveTo(x, y + s * .25, x - s * p * .8, y)
  c.fill()
  oval(c, x - s * .2, y - s * .35, s * .22, s * .12, "rgba(255,255,255,.6)", -.4)
}
function rock(c, o, t) {
  const tint = [["#37586b", "#5f8a94"], ["#46496d", "#7478a3"], ["#5a4a5e", "#8f7690"], ["#2f5a5c", "#57908a"]][o.hue], r = seeded(o.seed)
  if (o.kelp > .45) for (let i = 0; i < 5; i++) {
    const x = o.x + (i - 2) * o.a * .26, h = (50 + r() * 60) * (o.kelp > 1 ? 3 : 1), w = Math.sin(t * 1.2 + i + o.x) * 12
    limb(c, i % 2 ? "#2f7a5a" : "#3f9468", 6, x, o.y - o.b * .7, x - w * .6, o.y - o.b - h * .5, x + w, o.y - o.b - h)
  }
  c.beginPath()
  for (let i = 0; i <= 14; i++) {
    const a = i / 14 * TAU, k = i === 14 ? 1 : .92 + .13 * Math.sin(i * 2.7 + o.seed)
    c.lineTo(o.x + Math.cos(a) * o.a * k, o.y + Math.sin(a) * o.b * k)
  }
  c.fillStyle = tint[0]
  c.fill()
  oval(c, o.x - o.a * .08, o.y - o.b * .42, o.a * .74, o.b * .42, tint[1] + "88")
  for (let i = 0; i < 3; i++) {
    const x = o.x + (r() - .5) * o.a * 1.4, col = ["#ff7a8a", "#ffb85c", "#c58aff", "#ff9ad0"][Math.floor(r() * 4)]
    for (const d of [-.6, 0, .6]) limb(c, col, 5, x, o.y - o.b * .5, x + d * 18, o.y - o.b * .7 - 20)
  }
}
function critter(c, f, t) {
  const {x, y, d} = f, w = Math.sin(t * 3 + x) * 4
  c.save()
  c.translate(x, y)
  c.scale(d, 1)
  if (f.k === "turtle") {
    for (const [a, b] of [[14, -12], [14, 12], [-14, -10], [-14, 10]]) oval(c, a + Math.sin(t * 2 + a) * 3, b, 11, 5, "#7fb07a", Math.sign(b) * .6)
    oval(c, 0, 0, 24, 15, "#5e7a4a")
    oval(c, 0, -2, 19, 11, "#8a9a5a")
    disc(c, 28, -2, 7, "#7fb07a")
  } else if (f.k === "dolphin") {
    blob(c, "#7f9fbc", "M46 0C30-18-10-20-38-6L-58-16-52 0-58 14-38 6C-10 18 30 14 46 0Z")
    poly(c, "#6a8aa8", -2, -14, -14, -30, -16, -10)
    blob(c, "#dfe8f0", "M44 3C26 12-6 12-30 6 0 6 26 4 44 3Z")
    disc(c, 32, -4, 1.8, "#14202c")
  } else if (f.k === "seahorse") {
    c.strokeStyle = f.c
    c.lineWidth = 6
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(4, -18)
    c.quadraticCurveTo(-8, 0, 4, 12)
    c.quadraticCurveTo(10, 22, 0, 20)
    c.stroke()
    oval(c, 9, -20, 8, 4, f.c, -.3)
    disc(c, 5, -20, 1.4, "#3a1a0a")
  } else if (f.k === "ray") {
    blob(c, f.c, `M30 0C10-34-20-${34 + w}-34 0-20 ${34 - w} 10 34 30 0Z`)
    limb(c, f.c, 2.4, -30, 0, -64, 4 + w)
  } else if (f.k === "dugong") {
    blob(c, f.c, "M52 0C46-16 0-22-36-12L-60-22-56 0-60 22-36 12C0 22 46 16 52 0Z")
    oval(c, 50, 4, 9, 7, "#bdb6b2")
    disc(c, 42, -6, 1.8, "#1a1a1a")
  } else if (f.k === "octopus") {
    for (let i = 0; i < 6; i++) limb(c, f.c, 5, (i - 2.5) * 6, 8, (i - 2.5) * 12 + Math.sin(t * 3 + i) * 8, 30, (i - 2.5) * 16, 44 + Math.sin(t * 2 + i) * 6)
    oval(c, 0, -6, 18, 20, f.c)
    disc(c, -6, -4, 3, "#fff")
    disc(c, 6, -4, 3, "#fff")
  } else if (f.k === "whaleshark") {
    blob(c, f.c, "M120 0C96-34 0-44-100-14L-160-40-146 0-160 40-100 14C0 44 96 30 120 0Z")
    for (let i = 0; i < 18; i++) disc(c, -80 + (i % 6) * 32, -16 + Math.floor(i / 6) * 14, 3, "#cfe0ef")
    poly(c, "#3a5a7a", 10, -30, -20, -60, -30, -26)
  } else {
    if (f.k === "glow") glow(c, 6, -6, 30, f.c, .9)
    blob(c, f.c, "M20 0C12-12-6-12-14-4L-24-12-22 0-24 12-14 4C-6 12 12 12 20 0Z")
    if (f.k === "clown") for (const a of [8, -6]) limb(c, "#fff", 3, a, -8, a, 8)
    if (f.k === "hamour") for (let i = 0; i < 5; i++) disc(c, -8 + i * 5, (i % 2) * 4 - 2, 1.6, "#5a3a2a")
    disc(c, 12, -2, 1.8, "#101010")
  }
  c.restore()
}
function swimmer(c, x, y, s, a, kick, t, face) {
  c.save()
  c.translate(x, y)
  c.rotate(a)
  person(c, 0, s * .5, s, "salem", {face, walk: kick, t, floor: 0})
  c.restore()
}
function waterline(c, cam, W, t) {
  c.fillStyle = "rgba(220,250,255,.75)"
  c.beginPath()
  for (let x = 0; x <= W + 10; x += 10) c.lineTo(x, -cam.y + Math.sin((x + cam.x) / 60 + t * 1.4) * 5)
  for (let x = W + 10; x >= 0; x -= 10) c.lineTo(x, -cam.y + 4 + Math.sin((x + cam.x) / 60 + t * 1.4) * 5)
  c.fill()
}

GAMES.dana = ({view, ctl, beep, award, opt, load, save, L, chime}) => {
  const g = {score: ""}, say = talker({view, L, beep}), fx = sparks(), S = (opt.fresh ? null : load("run")) || {day: 0, money: 0, gear: {breath: 0, speed: 0, sack: 0, light: 0}, got: {}}, val = k => GEAR[k].v[S.gear[k]], book = load("book") || {}, A = air({deep: ["lowpass", 170, .7], hiss: ["bandpass", 700, .35], wave: ["lowpass", 520, .6]})
  let zone = -1, banner = 0, swim = []
  A.hush(1)
  g.close = () => A.close()
  let stage = "deck", now = 0, age = 0, x = MID + 60, y = 30, vx = 0, vy = 0, a = 0, face = 1, kick = 0, breath = val("breath"), sack = [], shells = [], foes = [], hurt = 0, work = 0, held = 1, cam = {x: 0, y: 0}, hits = [], cur = 4, fin = 0, dark = 0, flash = 0, low = 0, thump = 0, whale = 0
  const fish = Array.from({length: 16}, (_, i) => ({x: rnd(2400), y: 260 + i * 150 + rnd(80), v: (30 + rnd(40)) * (i % 2 ? 1 : -1), n: 4 + rnd(5), c: ["#ffd45a", "#ff8f6b", "#8fe3ff", "#f7f2ff"][i % 4]}))
  const motes = Array.from({length: 60}, () => [Math.random(), Math.random(), .3 + Math.random()])
  const clam = {x: MID + 40, y: DEEP - 190}
  const N = (ar, en, m) => ["salem", ar, en, undefined, m], B = (ar, en, m) => ["hamad", ar, en, undefined, m], Y = (ar, en, m) => ["yaqoub", ar, en, undefined, m]
  const seedDive = () => {
    const r = seeded(S.day * 31 + 5)
    shells = REEF.flatMap(o => Array.from({length: 1 + (r() > .45)}, (_, i) => ({x: o.x + (i ? 1 : -1) * o.a * (.2 + r() * .25), y: o.y - o.b * .82, v: r() < .2 ? 0 : Math.round((o.y < 1500 ? 13 : o.y < 2900 ? 34 : o.y < 4800 ? 70 : 110) * (.8 + r() * .5))})))
    foes = []
    for (let i = 0; i < 9; i++) foes.push({k: "jelly", x: MID + (r() * 2 - 1) * 600, y0: 900 + i * 560, y: 0, p: r() * 6})
    swim = KINDS.map(q => {
      const y0 = mix(q.y[0], q.y[1], r())
      return {...q, y0, x: MID + (r() * 2 - 1) * (halfway(y0) - 170), y: y0, d: r() < .5 ? 1 : -1, p: r() * 6}
    })
    for (const d of [2350, 4200]) foes.push({k: "shark", x: MID + (r() * 2 - 1) * 500, y: d, y0: d, dir: 1, rage: 0, rest: 0})
  }
  const keep = () => save("run", S)
  const dive = () => {
    S.day++
    seedDive()
    zone = -1
    A.set("wave", 0, 1)
    stage = "dive"
    breath = val("breath")
    sack = []
    x = MID + 60
    y = 30
    vx = vy = age = hurt = work = low = 0
    held = 1
    beep(300, .2)
    fx.add(x, y, 26, "#e9fbff", 190, .9, 5)
    if (S.day === 1) say.say([Y("الحبل في يدي، وعيني عليك. إذا ضاق نفسك اطلع، المحار ما يطير", "The rope is in my hand and my eye is on you. When your breath runs short come up, oysters do not fly"), N("المحارة أوقف عندها وأضغط لين تنفتح", "Stop by an oyster and hold until it opens")])
  }
  const CHAT = [
    [Y("أبوك كان ينزل أعمق من الكل، ويطلع يضحك", "Your father dived deeper than anyone, and came up laughing")],
    [B("زمان كان اللولو يطيح علينا مثل المطر. الحين حتى البحر صار يحسب", "Pearls used to rain on us. Now even the sea keeps count")],
    [Y("القروش ما تكرهك. بس لا تسابقها، غيّر طريقك", "The sharks do not hate you. Just do not race them, change your way")],
    [N("كل ما نزلت أحس إن فيه أحد ينتظرني تحت", "Every time I dive it feels like someone is waiting below", 0)],
    [B("نشتري من التاجر سراج أقوى؟ الغبة ما يوصلها نور", "Shall we buy a stronger lantern? No light reaches the deep")],
    [Y("الليلة البحر هادي. أبوك كان يقول البحر إذا هدا يسمعك", "The sea is calm tonight. Your father said when the sea is calm, it listens"), N("وش كان يقول له؟", "What did he tell it?"), Y("يقول: رجعني لهم", "He said: take me back to them")],
    [B("أمك كل يوم الصبح تطلع للساحل، تعد السفن الراجعة", "Every morning your mother goes to the shore and counts the ships coming home"), N("وإذا ما لقت سفينته؟", "And when she does not find his ship?"), B("تعد مرة ثانية", "She counts again", undefined, 0)],
    [N("شفت تحت سلحفاة تسبح جنبي، كأنها تمشي معي", "Down there a turtle swam right beside me, as if walking with me"), Y("السلاحف تعرف الغواص الطيب", "Turtles know a good diver")],
    [Y("لا تستعجل يا سالم. القاع ما يروح مكان", "Do not rush, Salem. The bottom is not going anywhere")],
    [N("يا يعقوب، تتذكر صوت أبوي؟", "Yaqoub, do you remember my father's voice?", 0), Y("كان يغني على الصاري، وكل السفن حولنا تسكت تسمع", "He sang from the mast, and every ship around us went quiet to listen")],
    [B("عشر مواسم وأنا أشوف وجهه كل ما نزل غواص", "Ten seasons and I see his face every time a diver goes down", -1)],
    [N("كل ما نزلت أعمق، صار البحر أهدى", "The deeper I go, the calmer the sea becomes")]
  ]
  const dock = safe => {
    const sum = safe ? sack.reduce((n, v) => n + v, 0) : 0, lines = [], fresh = k => S.got[k] === 1 && (S.got[k] = 2)
    stage = "deck"
    S.money += sum
    if (safe && sum) {
      award(0)
      beep(900, .12)
    }
    if (safe && breath < 4) award(2)
    if (!safe) lines.push(["", "سحب يعقوب الحبل بكل قوته", "Yaqoub pulled the rope with all his strength"], Y("تنفس! تنفس يا سالم!", "Breathe! Breathe, Salem!", -1), N("راح كل اللي جمعته...", "Everything I gathered is gone...", -1), Y("اللولو يتعوض", "Pearls can be replaced"))
    else if (S.day === 1) lines.push(B(sum ? "رزق زين من أول نزلة. ولد أبوك" : "أول نزلة وطلعت فاضي؟ كلنا بدينا كذا", sum ? "A fine haul on your first dive. Your father's son" : "Empty on your first dive? We all started that way"), B("اشتر اللي يعينك، وانزل متى ما بغيت", "Buy what helps you, and dive when you are ready"))
    if (fresh("letter")) lines.push(N("لقيت رسالة من أبوي", "I found a letter from my father"), Y("كان يكتب وحدة كل موسم، ويقول البحر أحسن بريد", "He wrote one every season. He said the sea is the best post"))
    if (fresh("knife")) lines.push(N("هذي مفلقة أبوي. حافر عليها حرفي", "This is my father's knife. He carved my letter on it"), B("...أعطيته إياها يوم ولدت إنت", "...I gave it to him the day you were born", 0), N("ليش نزل لحاله يا نوخذة؟", "Why did he dive alone, captain?", -1), B("لأني قلت له إن الدانة تسدد ديون الكل. وصدّقني", "Because I told him the great pearl would clear everyone's debt. And he believed me", -1), N("أجل الدانة حقيقية", "So the great pearl is real"))
    if (fresh("chest")) lines.push(N("شطب ديونكم كلكم. كان ناوي يدفعها بنفسه", "He crossed out all your debts. He meant to pay them himself", 0), Y("عشر سنين وحنا نحسبه راح عشان الفلوس", "Ten years we thought he went for the money", -1), B("الدانة تحت، في آخر الغبة. بس ما تنفتح إلا بمفلقته", "The great pearl is down at the very bottom. But only his knife can open it"))
    if (fresh("ring")) lines.push(N("لقيت خاتم أمي يا يعقوب", "I found my mother's ring, Yaqoub"), Y("كان يلبسه في خنصره، ويقول هذا حبلي الثاني", "He wore it on his little finger and called it his second rope"))
    if (fresh("slate")) lines.push(N("رسمتي اللي رسمتها له وأنا صغير", "The drawing I made for him when I was little", 0), B("كان يطلعها كل ليلة، ويقول هذا قبطاني", "He took it out every night and said, this is my captain"))
    if (fresh("compass")) lines.push(N("بوصلته تأشر للديرة، مو للشمال", "His compass points to the village, not north"), Y("هو اللي عدلها بيده. قال ما يحتاج شمال، يحتاج بيت", "He bent it himself. He said he did not need north, he needed home"))
    if (fresh("bottle")) lines.push(N("كتب لي إنه آسف لأنه ما علمني السباحة", "He wrote that he was sorry he never taught me to swim", -1), Y("وهو اللي علمك. كل ما شفتك تسبح، شفته هو", "But he did. Every time I watch you swim, I see him"))
    if (fresh("rope")) lines.push(N("يعقوب... حبل أبوي مقطوع بسكين", "Yaqoub... my father's rope was cut with a knife", -1), Y("ذيك الليلة حسيت الحبل يرتخي في يدي، وحسبته طلع", "That night I felt the rope go slack in my hand, and I thought he had come up", -1), Y("كان يقدر يسحبني معه. واختار يتركني", "He could have pulled me down with him. He chose to let me go", -1), N("عشان تمسك حبلي أنا", "So you could hold mine"))
    if (fresh("lantern")) lines.push(N("لقيت سراجه في الغبة. والدانة قريبة", "I found his lantern in the deep. The great pearl is close"), B("انزل يا ولدي. وارجع لنا", "Go down, my boy. And come back to us"))
    if (!lines.length && safe) lines.push(...CHAT[S.day % CHAT.length])
    sack = []
    breath = val("breath")
    keep()
    cur = 4
    if (S.got.dana) return homecoming()
    if (lines.length) say.say(lines)
  }
  const homecoming = () => {
    chime()
    say.say([["", "طلع سالم ويده مسكرة على ضوء", "Salem surfaced with his hand closed around a light"], Y("يا رب... الدانة", "Good Lord... the great pearl"), B("هذي تشتري السفينة، والميناء، واللي في الميناء", "This could buy the ship, the harbour, and all in it"), N("أبوي نزل لها عشانكم. وأنا نزلت عشانه", "My father dived for her for your sake. I dived for his"), B("القرار لك يا ولد سيف", "The choice is yours, son of Saif", 0), ["salem", "الدانة...", "The great pearl...", [["تسدد ديون كل البحارة", "Will clear every sailor's debt", () => finish_(0)], ["ترجع للبحر اللي حفظ أبوي", "Goes back to the sea that kept my father", () => finish_(1)]]]])
  }
  const finish_ = k => {
    fin = k + 1
    age = 0
    chime()
    const ends = {...load("ends"), [k]: 1}
    save("ends", ends)
    say.say([
      [["", "ذيك السنة، ما رجع أحد من البحر وهو مديون", "That year, no one came home from the sea in debt"], B("مزّقت الدفتر. كان لازم أمزقه من عشر سنين", "I tore up the ledger. I should have done it ten years ago"), Y("والسفينة؟ وش نسميها يا نوخذة سالم؟", "And the ship? What do we name her, Captain Salem?"), N("سيف. اسمها سيف", "Saif. Her name is Saif")],
      [["", "فتح سالم يده، ونزل النور لين اختفى", "Salem opened his hand, and the light sank until it was gone"], Y("ضيّعت ثروة يا مجنون!", "You threw away a fortune, you madman!"), N("ما ضاعت. البحر يحفظ", "It is not lost. The sea keeps"), ["", "ومن ذيك الليلة، صار البحر ينوّر تحت السفينة وين ما راحت", "And from that night on, the sea glowed beneath the ship wherever she sailed"]]
    ][k], () => {
      save("run", null)
      award(3)
      if (ends[0] && ends[1]) award(4)
      g.over = true
      opt = {fresh: 1}
      g.result = {title: [L("بحر بلا ديون", "A Sea Without Debts"), L("البحر يحفظ", "The Sea Keeps")][k], text: L(`النهاية ${k + 1} من 2، بعد ${S.day} نزلات`, `Ending ${k + 1} of 2, after ${S.day} dives`), win: true}
    })
  }
  const buy = i => {
    if (i === 4) return dive()
    const k = Object.keys(GEAR)[i], lv = S.gear[k], p = COST[lv]
    if (!p || S.money < p) return note(196, .35, .03)
    S.money -= p
    S.gear[k]++
    breath = val("breath")
    keep()
    bell(659, .05)
    setTimeout(() => bell(988, .04), 120)
  }
  g.act = () => {
    if (say.act() || fin) return
    if (stage === "deck" && age > .3) buy(cur)
  }
  g.dir = (dx, dy) => {
    if (say.dir(dx, dy) || stage !== "deck") return
    const cols = view.W < 700 ? 2 : 5, rtl = L(1, 0) ? -1 : 1
    cur = clamp(cur + dx * rtl + dy * cols, 0, 4)
    bell(523, .02)
  }
  g.tap = (tx, ty) => {
    if (say.tap(tx, ty) || stage !== "deck" || fin) return
    const i = hits.findIndex(r => tx > r[0] && tx < r[0] + r[2] && ty > r[1] && ty < r[1] + r[3])
    if (i >= 0) buy(cur = i)
  }
  const pain = n => {
    if (hurt > 0) return
    hurt = 1.4
    breath -= n
    flash = 1
    beep(120, .3)
    fx.add(x, y, 14, "#e9fbff", 150, .8, 4)
  }
  g.step = dt => {
    now += dt
    age += dt
    say.step(dt)
    fx.step(dt)
    flash = Math.max(0, flash - dt * 2)
    for (const f of fish) f.x = (f.x + f.v * dt + 3000) % 3000
    whale += dt
    const k = stage === "dive" && !say.busy ? ctl(0, 1) : {x: 0, y: 0, a: 0}, m = Math.max(1, Math.hypot(k.x, k.y)), sp = val("speed")
    if (stage === "dive") {
      vx += (k.x / m * sp - vx) * Math.min(1, dt * 4.5)
      vy += (k.y / m * sp - vy) * Math.min(1, dt * 4.5)
      x += vx * dt
      y += vy * dt
      const speed = Math.hypot(vx, vy), w = halfway(y) - 26
      kick += dt * (2 + speed / 24)
      if (Math.abs(vx) > 24) face = Math.sign(vx)
      a += angle((speed > 40 ? Math.atan2(vx, -vy) : 0) - a) * Math.min(1, dt * 6)
      x = clamp(x, MID - w, MID + w)
      y = clamp(y, 14, DEEP - 60)
      for (const o of REEF) {
        const dx = (x - o.x) / (o.a + 18), dy = (y - o.y) / (o.b + 18), d = Math.hypot(dx, dy)
        if (d < 1 && d) {
          x = o.x + dx / d * (o.a + 18)
          y = o.y + dy / d * (o.b + 18)
        }
      }
      if (!say.busy) live(dt, k)
      held = k.a
      const z = place(y)
      if (z !== zone && y > 60) {
        zone = z
        banner = 4
        bell([392, 440, 523, 587, 659][z], .04)
      }
      A.set("deep", .2 + clamp(y / DEEP, 0, 1) * .35, .8)
      A.set("hiss", .02 + Math.min(.05, speed / 5000), .3)
      if (speed > 80 && Math.random() < dt * 1.2) A.pop(500 + Math.random() * 900, .05, .06, 6)
      for (const f of swim) {
        f.x += f.d * (f.k === "whaleshark" ? 30 : 46) * dt
        f.y = f.y0 + Math.sin(now * .5 + f.p) * 40
        if (Math.abs(f.x - MID) > halfway(f.y) - 120) f.d = -Math.sign(f.x - MID)
        if (!book[f.k] && Math.hypot(f.x - x, f.y - y) < (f.k === "whaleshark" ? 190 : 120)) {
          book[f.k] = 1
          save("book", book)
          bell(784, .05)
          setTimeout(() => bell(1175, .035), 160)
          fx.add(f.x, f.y, 14, "#fff7d0", 120, .9, 3)
          g.logged = [now, f]
          if (KINDS.every(q => book[q.k])) award(5)
        }
      }
    } else {
      A.set("deep", 0, .6)
      A.set("hiss", 0, .4)
      A.set("wave", .12 + .06 * Math.sin(now * .5), .5)
    }
    const ty = stage === "deck" ? -view.H * .62 : clamp(y - view.H * .48, -view.H * .42, DEEP - view.H + 40), tx = stage === "deck" ? MID - view.W / 2 : clamp(x - view.W / 2, Math.min(MID - view.W / 2, 60), Math.max(MID - view.W / 2, 2540 - view.W)), e = age < .05 && now < .2 ? 1 : Math.min(1, dt * 4)
    cam.x += (tx - cam.x) * e
    cam.y += (ty - cam.y) * e
    dark += (clamp((y - 900) / 1900, 0, .94) * (stage === "dive") - dark) * Math.min(1, dt * 3)
  }
  const live = (dt, k) => {
    hurt = Math.max(0, hurt - dt)
    if (y < 40) {
      breath = Math.min(val("breath"), breath + dt * 30)
      if (Math.abs(x - MID) < 250 && k.a && !held && age > 1) return dock(true)
    } else breath -= dt * (1 + y / 6200)
    if (breath < 10 && (thump -= dt) <= 0) {
      thump = .35 + breath * .06
      if (conf.sfx) note(58, .22, .22, "sine")
    }
    if (breath <= 0) return dock(false)
    if (Math.random() < dt * 2) fx.add(x, y - 20, 1, "#d8f6ff", 26, 1.4, 4)
    for (const f of FINDS) if (!S.got[f.k] && Math.hypot(f.x - x, f.y - y) < 62) {
      S.got[f.k] = 1
      chime()
      say.say(f.text)
      if (FINDS.every(q => S.got[q.k])) award(1)
      return
    }
    if (!S.got.dana && Math.hypot(clam.x - x, clam.y - y) < 92) {
      if (!S.got.knife) {
        if (k.a && !held) say.say([N("ما تنفتح. تحتاج مفلقة قوية", "It will not open. It needs a strong knife", 0)])
      } else if ((work += dt * (k.a ? 1 : -2)) > 2.2) {
        S.got.dana = 1
        work = 0
        chime()
        fx.add(clam.x, clam.y - 30, 60, "#fff0c0", 260, 1.6, 5)
        breath = val("breath")
        return say.say([["", "انفتحت الصدفة، وصار الليل في القاع نهار", "The shell opened, and night at the bottom became day"], N("أبوي... لقيتها", "Father... I found her", 0), ["", "حس سالم إن أحد دفعه بلطف للأعلى", "Salem felt someone gently push him upward"]])
      }
      work = Math.max(0, work)
      return
    }
    const s = shells.find(q => !q.open && Math.hypot(q.x - x, q.y - y) < 46)
    if (s && k.a && sack.length < val("sack")) {
      work += dt
      if (work > .75) {
        work = 0
        s.open = 1
        if (s.v) {
          sack.push(s.v)
          bell(s.v > 60 ? 880 : s.v > 30 ? 784 : 659, .04)
          fx.add(s.x, s.y, 12, "#fff3d0", 110, .8, 3)
        } else note(220, .3, .025)
      }
    } else work = 0
    for (const f of foes) {
      if (f.k === "jelly") {
        f.y = f.y0 + Math.sin(now * .6 + f.p) * 90
        if (Math.hypot(f.x - x, f.y - y) < 44) pain(6)
        continue
      }
      const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy)
      f.rest = Math.max(0, f.rest - dt)
      if (d < 190 && !f.rest && f.rage <= 0) {
        f.rage = 2.4
        note(98, .5, .05)
      }
      if (f.rage > 0) {
        f.rage -= dt
        f.x += dx / d * 170 * dt
        f.y += dy / d * 170 * dt
        f.dir = Math.sign(dx) || 1
        if (f.rage <= 0) f.rest = 4
      } else {
        f.x += f.dir * 85 * dt
        f.y += (f.y0 - f.y) * dt * .6
        if (Math.abs(f.x - MID) > halfway(f.y) - 130) f.dir = -Math.sign(f.x - MID)
      }
      if (d > 52 || hurt) continue
      pain(10)
      sack.pop()
      f.rage = 0
      f.rest = 5
    }
  }
  const pathway = (c, dir, off, fill, H) => {
    c.fillStyle = fill
    c.beginPath()
    c.moveTo(dir < 0 ? -50 : view.W + 50, Math.max(-20, -cam.y))
    for (let sy = Math.max(-20, -cam.y); sy <= H + 30; sy += 22) c.lineTo(MID + dir * (halfway(sy + cam.y) + off) + Math.sin((sy + cam.y) / 31) * 9 - cam.x, sy)
    c.lineTo(dir < 0 ? -50 : view.W + 50, H + 30)
    c.fill()
  }
  const sea = (c, W, H) => {
    const d = clamp((cam.y + H / 2) / DEEP, 0, 1), tone = (p, ...s) => {
      const i = Math.min(s.length - 2, Math.floor(p * (s.length - 1))), f = p * (s.length - 1) - i, u = hex(s[i]), v = hex(s[i + 1])
      return `rgb(${u.map((q, j) => Math.round(mix(q, v[j], f)))})`
    }
    const top = Math.max(0, -cam.y), q = c.createLinearGradient(0, top, 0, H)
    q.addColorStop(0, tone(d, "#46c7cf", "#1a6f96", "#123c68", "#0a1c40"))
    q.addColorStop(1, tone(d, "#17799c", "#114a78", "#0a2148", "#050b22"))
    c.fillStyle = q
    c.fillRect(0, top, W, H - top)
    if (cam.y < 900) for (let i = 0; i < 7; i++) {
      const a = MID + (i - 3) * 260 - cam.x * .8 - 260, v = .1 * (1 - clamp(cam.y / 900, 0, 1)) * (.7 + .3 * Math.sin(now * .7 + i * 2))
      const r = c.createLinearGradient(0, top, 0, top + H * .9)
      r.addColorStop(0, `rgba(230,255,250,${v * 2})`)
      r.addColorStop(1, "rgba(230,255,250,0)")
      poly(c, r, a, top, a + 70, top, a - 60 + i * 12, top + H * .9, a - 230 + i * 12, top + H * .9)
    }
  }
  const sunset = (c, W, H) => {
    const end = fin === 2, s = -cam.y
    if (s < 0) return
    c.save()
    c.beginPath()
    c.rect(0, 0, W, s + 6)
    c.clip()
    sky(c, W, Math.max(1, s), ...end ? ["#060a24", "#1a2660", "#4a4a8a"] : S.got.dana || fin ? ["#2a3a7c", "#e07a6a", "#ffd08a"] : ["#3f8fc4", "#a8d8e0", "#ffe2b0"])
    if (end) for (let i = 0, r = seeded(5); i < 90; i++) disc(c, r() * W, r() * s, r() * 1.5, "#fffb")
    glow(c, W * .24, s - 70, 260, end ? "#9fb0ff" : "#ffd27a", .8)
    disc(c, W * .24, s - 70, end ? 26 : 44, end ? "#eef0ff" : "#fff3cf")
    ridge(c, W, s, .97, .02, W / 300, 1 + cam.x / 900, end ? "#1b2350" : "#c98f74")
    c.restore()
  }
  g.draw = (c, t) => {
    const {W, H} = view, X = v => v - cam.x, Z = v => v - cam.y
    sea(c, W, H)
    sunset(c, W, H)
    if (cam.y > 2300) {
      const q = (whale * 46) % (W + 1500) - 700
      c.save()
      c.translate(W - q, H * .36 + Math.sin(now * .4) * 24)
      c.globalAlpha = .4
      blob(c, "#0a1838", "M-330 0C-250-110 60-130 240-40 300-20 330-70 390-76 366-34 366 0 396 44 336 40 300 14 240 10 60 90-260 90-330 0Z")
      c.restore()
    }
    {
      pathway(c, -1, -70, "rgba(8,34,62,.5)", H)
      pathway(c, 1, -70, "rgba(8,34,62,.5)", H)
    }
    for (const f of fish) {
      const b = Z(f.y)
      if (b < -60 || b > H + 60) continue
      for (let i = 0; i < f.n; i++) {
        const p = X(f.x - 200 - Math.sign(f.v) * (i % 3) * 26), q = b + (i - f.n / 2) * 15 + Math.sin(now * 2 + i) * 5, d = Math.sign(f.v)
        oval(c, p, q, 9, 4.5, f.c)
        poly(c, f.c, p - d * 7, q, p - d * 15, q - 5, p - d * 15, q + 5)
      }
    }
    c.save()
    c.translate(-cam.x, -cam.y)
    const seen = (v, r = 160) => v > cam.y - r && v < cam.y + H + r
    for (const o of REEF) if (seen(o.y, 220)) rock(c, o, now)
    for (const [wx, wy, n] of [[640, 2988, 6], [1300, 3990, 8], [880, 4300, 5], [1500, 4720, 7]]) if (seen(wy, 300)) {
      for (let i = 0; i < n; i++) limb(c, "#3a2c34", 13, wx + 40 + i * 62, wy - 3, wx + 10 + i * 62, wy - 108, wx + 60 + i * 62, wy - 188)
      limb(c, "#3a2c34", 20, wx, wy, wx + n * 70, wy + 2)
    }
    for (const f of swim) if (stage === "dive" && seen(f.y)) {
      if (!book[f.k]) glow(c, f.x, f.y, 50, "#fff3c0", .25 + .1 * Math.sin(now * 3))
      critter(c, f, now)
    }
    for (const s of shells) if (seen(s.y)) oyster(c, s.x, s.y, 1.15, s.open, now, s.v)
    for (const f of FINDS) if (!S.got[f.k] && seen(f.y)) {
      glow(c, f.x, f.y, 70 + Math.sin(now * 3) * 8, "#ffd27a", .9)
      if (f.k === "letter" || f.k === "bottle") {
        box(c, f.x - 8, f.y - 12, 16, 28, 7, f.k === "bottle" ? "#b0d8ff" : "#9fe0c8")
        box(c, f.x - 4, f.y - 22, 8, 12, 2, "#c98a5a")
      } else if (f.k === "ring") {
        c.strokeStyle = "#e8ecf5"
        c.lineWidth = 4
        c.beginPath()
        c.arc(f.x, f.y, 9, 0, TAU)
        c.stroke()
        limb(c, "#d8313f", 2, f.x, f.y + 9, f.x + 8, f.y + 30)
      } else if (f.k === "slate") box(c, f.x - 16, f.y - 12, 32, 24, 3, "#4a4a52")
      else if (f.k === "compass") {
        disc(c, f.x, f.y, 13, "#c9944a")
        disc(c, f.x, f.y, 10, "#f3ead8")
        limb(c, "#b0303a", 2.4, f.x, f.y, f.x - 6, f.y - 5)
      } else if (f.k === "rope") limb(c, "#d9c49a", 4, f.x - 30, f.y + 16, f.x, f.y - 10, f.x + 22, f.y - 40)
      else if (f.k === "lantern") lantern(c, f.x, f.y + 10, 3, now, 1)
      else if (f.k === "knife") {
        poly(c, "#e6ecf5", f.x - 4, f.y + 4, f.x + 24, f.y - 12, f.x + 4, f.y + 10)
        limb(c, "#8a5230", 8, f.x - 18, f.y + 14, f.x - 2, f.y + 6)
      } else thing(c, "trunk", f.x, f.y + 20, now)
    }
    if (seen(clam.y, 260)) {
      const o = S.got.dana ? 1 : clamp(work / 2.2, 0, 1)
      if (!S.got.dana) glow(c, clam.x, clam.y - 10, 170 + Math.sin(now * 2) * 14, "#ffe9b0", .6 + o * .4)
      oyster(c, clam.x, clam.y, 5, o > .3, now, !S.got.dana)
    }
    for (const f of foes) if (stage === "dive" && seen(f.y)) f.k === "jelly" ? jelly(c, f.x, f.y, 28, now) : shark(c, f.x, f.y + Math.sin(now * 2) * 3, 1, f.dir, now * (f.rage > 0 ? 2 : 1))
    if (seen(0, 420)) {
      dhow(c, MID, 6, 1, now)
      const b = Math.sin(now * 1.3) * 4 - 20
      person(c, MID - 120, b, 112, "hamad", {face: 1, t: now, floor: 0, talk: say.who === "hamad"})
      person(c, MID + 62, b, 112, "yaqoub", {face: stage === "deck" ? -1 : 1, t: now, floor: 0, talk: say.who === "yaqoub", hold: stage === "dive"})
      if (stage === "deck") person(c, MID - 40, b, 112, "salem", {face: 1, t: now, floor: 0, talk: say.who === "salem", hold: S.got.dana && fin !== 2})
      if (stage === "deck" && S.got.dana && fin !== 2) {
        glow(c, MID - 32, b - 50, 60, "#fff0c0", 1)
        disc(c, MID - 32, b - 50, 7, "#fffdf4")
      }
      if (fin === 2) glow(c, MID, 190, 380 + Math.sin(now) * 20, "#8fe3ff", Math.min(1, age / 4))
    }
    if (stage === "dive") {
      limb(c, "rgba(240,225,190,.5)", 2, MID + 80, -50, (MID + 80 + x) / 2 + 40, y * .6, x, y)
      if (hurt <= 0 || Math.sin(now * 40) > 0) swimmer(c, x, y, 84, a, kick, now, face)
      glow(c, x, y, val("light") * .8, "#ffe0a0", .22 + dark * .3)
      if (work > 0) {
        c.strokeStyle = "#fff"
        c.lineWidth = 5
        c.beginPath()
        c.arc(x, y - 64, 15, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(work / (Math.hypot(clam.x - x, clam.y - y) < 92 ? 2.2 : .75), 0, 1))
        c.stroke()
      }
    }
    fx.draw(c)
    c.restore()
    pathway(c, -1, 0, "#0a2440", H)
    pathway(c, 1, 0, "#0a2440", H)
    pathway(c, -1, 34, "#061729", H)
    pathway(c, 1, 34, "#061729", H)
    if (Z(DEEP) < H + 60) ridge(c, W, H, (Z(DEEP) - 30) / H, .012, 9, 2, "#061729")
    for (const [p, q, v] of motes) disc(c, ((p * W * 1.4 - cam.x * v * .4) % W + W) % W, ((q * H - cam.y * v * .5 + now * 6 * v) % H + H) % H, v * 1.5, cam.y + q * H > 0 && stage === "dive" ? "rgba(220,245,255,.3)" : "rgba(0,0,0,0)")
    if (cam.y < 20) waterline(c, cam, W, now)
    if (dark > .02) {
      const r = val("light"), q = c.createRadialGradient(X(x), Z(y), r * .35, X(x), Z(y), r * 1.5)
      q.addColorStop(0, "rgba(2,5,18,0)")
      q.addColorStop(1, `rgba(2,5,18,${dark})`)
      c.fillStyle = q
      c.fillRect(0, 0, W, H)
      for (const f of FINDS) if (!S.got[f.k] && seen(f.y)) glow(c, X(f.x), Z(f.y), 44, "#ffd27a", .8)
      if (!S.got.dana && seen(clam.y)) glow(c, X(clam.x), Z(clam.y), 90, "#ffe9b0", .8)
    }
    if (flash || stage === "dive" && breath < 8) {
      const v = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, Math.max(W, H) * .65)
      v.addColorStop(0, "rgba(200,20,30,0)")
      v.addColorStop(1, `rgba(200,20,30,${Math.max(flash * .6, (1 - breath / 8) * .55)})`)
      c.fillStyle = v
      c.fillRect(0, 0, W, H)
    }
    if (stage === "dive") hud(c, W, H)
    else if (!say.busy && !fin) shop(c, W, H)
    banner = Math.max(0, banner - 1 / 60)
    if (banner && stage === "dive" && zone >= 0) {
      c.globalAlpha = Math.min(1, banner, (4 - banner) * 2)
      words(c, L(PLACES[zone][1], PLACES[zone][2]), W / 2, H * .2, Math.min(34, W / 16), "#fff", 700)
      c.globalAlpha = 1
    }
    if (g.logged && now - g.logged[0] < 3.5 && stage === "dive") {
      c.globalAlpha = Math.min(1, (3.5 - (now - g.logged[0])) * 2)
      box(c, W / 2 - 150, H - 120, 300, 46, 23, "rgba(4,14,32,.75)")
      words(c, L(`دفتر البحر: ${g.logged[1].n[0]}`, `Sea journal: ${g.logged[1].n[1]}`), W / 2, H - 97, 18, "#fff3c0", 700)
      c.globalAlpha = 1
    }
    if (now < 4.2 && !S.day) title(c, view, L, now, L("موسم 1934", "The season of 1934"), L("دانة", "Dana"), "")
    say.draw(c, fin ? 1 : 0)
  }
  const hud = (c, W, H) => {
    const full = breath / val("breath"), w = Math.min(300, W * .5), y0 = W < 620 ? 84 : 30, t = next()
    box(c, W / 2 - w / 2 - 4, y0 - 12, w + 8, 24, 12, "rgba(4,14,32,.65)")
    box(c, W / 2 - w / 2, y0 - 8, Math.max(14, w * clamp(full, 0, 1)), 16, 8, full < .25 ? "#ff5a4d" : full < .5 ? "#ffc53d" : "#7fe3ff")
    words(c, L("النَفَس", "Breath"), W / 2, y0 + 1, 13, "#04142c", 700)
    words(c, L(`${Math.round(y / 50)} متر`, `${Math.round(y / 50)} m`), W / 2, y0 + 30, 17, "#fff", 700)
    const m = val("sack"), r = 7
    for (let i = 0; i < m; i++) {
      const a = 30 + i % 7 * 20, b = y0 + (W < 620 ? 62 : 0) + Math.floor(i / 7) * 20
      disc(c, a, b, r, "rgba(4,14,32,.65)")
      if (i < sack.length) disc(c, a, b, r - 1.5, sack[i] > 45 ? "#ffd1f0" : sack[i] > 20 ? "#ffe9b0" : "#fff")
    }
    if (t) {
      const dx = t.x - x, dy = t.y - y, d = Math.hypot(dx, dy), b = Math.atan2(dy, dx)
      if (d > 260) {
        c.save()
        c.translate(x - cam.x + Math.cos(b) * 92, y - cam.y + Math.sin(b) * 92)
        c.rotate(b)
        c.globalAlpha = .55 + Math.sin(now * 4) * .25
        poly(c, "#ffd27a", 12, 0, -7, -8, -3, 0, -7, 8)
        c.restore()
      }
    }
    const tip = y < 60 && Math.abs(x - MID) < 250 && age > 2 ? L("اضغط عشان تركب السفينة", "Press to climb aboard") : sack.length >= m ? L("امتلأ الديين، ارجع للسفينة", "Your bag is full, return to the ship") : full < .3 ? L("اطلع تنفّس", "Go up for air") : ""
    if (tip && !say.busy) words(c, tip, W / 2, H - 30, 19, "#fff", 700)
  }
  const next = () => S.got.dana ? {x: MID, y: 0} : FINDS.find(f => !S.got[f.k]) || clam
  const shop = (c, W, H) => {
    const small = W < 700, cols = small ? 2 : 5, gap = 12, w = small ? (W - 40 - gap) / 2 : Math.min(176, (W - 60) / 5 - gap), hh = small ? 92 : 112, rtl = L(1, 0), total = cols * w + (cols - 1) * gap, top = H - (small ? 3 * (hh + gap) : hh) - 34
    words(c, L(`${S.money} روبية`, `${S.money} rupees`), W / 2, top - 30, 24, "#ffe07a", 700)
    const n = KINDS.filter(q => book[q.k]).length, f = FINDS.filter(f => S.got[f.k]).length, y0 = small ? 92 : 74
    box(c, W / 2 - 190, y0 - 18, 380, 36, 18, "rgba(4,14,32,.55)")
    words(c, L(`دفتر البحر ${n} من ${KINDS.length}، وأغراض أبوك ${f} من ${FINDS.length}`, `Sea journal ${n} of ${KINDS.length}, father's things ${f} of ${FINDS.length}`), W / 2, y0 + 1, 16, "#eaf6ff", 600)
    hits = []
    for (let i = 0; i < 5; i++) {
      const last = i === 4, k = Object.keys(GEAR)[i], lv = last ? 0 : S.gear[k], p = COST[lv], col = i % cols, ww = last && small ? total : w, a = last && small ? W / 2 - total / 2 : W / 2 - total / 2 + (rtl ? cols - 1 - col : col) * (w + gap), b = top + Math.floor(i / cols) * (hh + gap), on = i === cur, ink = on ? "#0b1c34" : "#fff", mid = a + ww / 2
      hits.push([a, b, ww, hh])
      box(c, a, b, ww, hh, 18, on ? "#fff" : last ? "rgba(20,120,150,.95)" : "rgba(8,22,44,.88)")
      if (last) {
        words(c, L("انزل", "Dive"), mid, b + hh * .42, 28, ink, 700)
        words(c, L(`النزلة ${S.day + 1}`, `Dive ${S.day + 1}`), mid, b + hh * .72, 15, on ? "#0b1c34bb" : "#fffc")
        continue
      }
      words(c, L(...GEAR[k].name), mid, b + hh * .25, 19, ink, 700)
      for (let j = 0; j < 4; j++) box(c, mid + (j - 1.5) * 22 - 9, b + hh * .45, 18, 7, 4, j < lv ? "#2fb6d0" : on ? "#0b1c3433" : "#fff3")
      words(c, p ? String(p) : L("كامل", "Max"), mid, b + hh * .76, 18, !p ? ink : S.money >= p ? on ? "#0a7a4a" : "#8dff9d" : on ? "#b0303a" : "#ff9a8a", 700)
    }
  }
  g.peek = () => ({S, book, swim, zone, say, stage, x, y, breath, sack, shells, foes, clam, cam, fin, warp: (a, b) => { x = a; y = b }, air: v => breath = v, dock, dive, buy})
  if (!S.day) say.say([["", "الخليج، موسم الغوص، 1934", "The Gulf, pearling season, 1934"], B("عشر سنين من يوم غاب أبوك، وإنت واقف مكانه على السفينة", "Ten years since your father was lost, and you stand in his place on this ship"), N("ورثت مكانه، وورثت دَينه", "I inherited his place, and I inherited his debt", 0), Y("وأنا سيبك، مثل ما كنت سيب أبوك. حبلك في يدي", "And I will hold your rope, as I held his. You are safe with me"), B("قولوا يا الله", "Say a prayer, and off we go")])
  return g
}
MENU.dana = (_, {load}) => {
  const run = load("run"), ends = Object.keys(load("ends") || {}).length
  return {text: [`غوّاص شاب يدوّر أثر أبوه في قاع الخليج. لقيت ${ends} من نهايتين`, `A young diver looks for his father at the bottom of the Gulf. ${ends} of 2 endings found`], picks: [run && {label: ["كمّل", "Continue"], sub: [`بعد النزلة ${run.day}`, `After dive ${run.day}`], opt: {}}, {label: run ? ["من جديد", "Start over"] : ["ابدأ", "Start"], opt: {fresh: 1}}].filter(Boolean)}
}
