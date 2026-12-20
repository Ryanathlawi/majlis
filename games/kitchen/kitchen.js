const DISHES = {
  salad: {name: ["سلطة", "Salad"], add: ["cucumber+", "tomato+"], pay: 22},
  soup: {name: ["شوربة عدس", "Lentil Soup"], pot: ["lentil", "onion+"], add: [], pay: 28, top: "#e39a2f"},
  kabsa: {name: ["كبسة", "Kabsa"], pot: ["rice", "chicken+", "tomato+"], add: [], pay: 42, top: "#e8a04a"},
  saleeg: {name: ["سليق", "Saleeg"], pot: ["rice", "milk", "chicken+"], add: [], pay: 42, top: "#fbf3df"},
  luqaimat: {name: ["لقيمات", "Luqaimat"], pot: ["dough"], add: ["syrup"], pay: 32, top: "#c9772c"},
  mutabbaq: {name: ["مطبق", "Mutabbaq"], pot: ["dough", "chicken+", "onion+"], add: [], pay: 46, top: "#dca24c"}
}
const CUTS = ["cucumber", "tomato", "onion", "chicken"]
const KITCHENS = [
  ["#?FF#P#WW?#", "?.........?", "?..#BB##..#", "?..#####..X", "?.........?", "#.........#", "###########"],
  ["#?#FF#P#WW#", "?....#....#", "?....#....B", "?....#....B", "?.........#", "X....#....?", "##?####?###"],
  ["##WW#P#FFF#", "?.........?", "?.###.###.?", "?.#B#.#B#.?", "?.........?", "#....X....#", "###########"]
]
const DAYS = [
  {name: ["مفتاح الجدة", "Grandma's Key"], dishes: ["salad", "soup"], map: 0, goal: 120, gap: 15,
    pre: [["", "مطعم صغير في آخر السوق، ما طفت ناره من أربعين سنة", "A small restaurant at the end of the market, its fire never out in forty years"], ["hessa", "هذا المفتاح يا ماجد. يدي ما عادت تشيل القدور", "Here is the key, Majed. My hands can no longer lift the pots"], ["majed", "بس أنا ما أعرف إلا أسلق بيض", "But I can barely boil an egg", undefined, 0], ["hessa", "وأنا أول يوم حرقت الرز ثلاث مرات. قطّع الخضار على اللوح، والعدس والبصل في القدر، وقدّم", "On my first day I burned the rice three times. Chop on the board, lentils and onion in the pot, then serve"], ["jori", "وأنا بساعدك! بس لا تخليني أقطّع البصل", "And I will help! Just do not make me cut the onions"]],
    post: [["hessa", "الناس خلّصت صحونها. هذا أحسن كلام ينقال لطبّاخ", "They finished their plates. A cook hears no better words"]]},
  {name: ["ريحة الكبسة", "The Smell of Kabsa"], dishes: ["soup", "kabsa"], map: 0, goal: 140, gap: 17,
    pre: [["hessa", "اليوم الكبسة. رز ودجاج وطماط، والباقي صبر", "Today, kabsa. Rice, chicken and tomato, the rest is patience"], ["rakan", "السلام عليكم. ريحة حلوة... على محل صغير", "Good day. Nice smell... for such a small place", undefined, 0], ["majed", "حيّاك، تفضّل اجلس", "Welcome, have a seat"], ["rakan", "ما جيت آكل. جيت أشتري المحل", "I did not come to eat. I came to buy the place", undefined, 0]],
    post: [["rakan", "فكّر زين يا ولد. عندي عشرين فرع، وإنت عندك قدرين", "Think about it, boy. I own twenty branches and you own two pots", undefined, 0], ["majed", "والقدرين ذولي بيردّون عليك", "And these two pots will answer you", [["المحل مو للبيع", "It is not for sale", [["rakan", "بنشوف آخر الشهر", "We will see at the end of the month", undefined, 0]]], ["كم بتدفع؟", "How much?", [["hessa", "ماجد!", "Majed!", undefined, -1], ["majed", "أمزح يا جدة", "I am joking, grandma"]]]]]]},
  {name: ["حلا العصر", "Afternoon Sweets"], dishes: ["kabsa", "luqaimat", "salad"], map: 1, goal: 135, gap: 17,
    pre: [["jori", "وسّعنا المطبخ! بس الجدار هذا في النص غلطتي", "We made the kitchen bigger! But the wall in the middle is my fault"], ["hessa", "اللقيمات عجين في القدر، وإذا استوت صب عليها الدبس في الصحن", "Luqaimat is dough in the pot, and once golden pour the date syrup on the plate"], ["layla", "مساء الخير، طاولة لشخص واحد لو سمحت", "Good evening, a table for one please"], ["majed", "هذي تكتب في دفتر... ليه تكتب في دفتر؟", "She is writing in a notebook... why is she writing?", undefined, 0]],
    post: [["layla", "أنا ليلى، أكتب عن المطاعم. جيت وأنا ناوية أكتب مقال عن محل يقفل", "I am Layla, I write about restaurants. I came to write about a place closing down"], ["layla", "رجعت أمسح العنوان", "I went back and erased the title"]]},
  {name: ["ليلة بلا كهربا", "The Night Without Power"], dishes: ["saleeg", "soup", "luqaimat"], map: 1, goal: 130, gap: 18, dark: 1,
    pre: [["jori", "ماجد! الكهربا راحت عن الشارع كله", "Majed! The power is out on the whole street", undefined, -1], ["majed", "كل المحلات قفلت. نقفل حنا بعد؟", "Every shop closed. Should we close too?", undefined, 0], ["hessa", "النار ما تحتاج كهربا. ولّعوا السُرج، وسووا سليق للناس", "Fire needs no power. Light the lamps and make the people saleeg"]],
    post: [["", "الشارع كله تعشّى على ضو السُرج تلك الليلة", "That night the whole street had dinner by lamplight"], ["rakan", "عشرين فرع عندي... وكلها مقفلة الليلة", "I own twenty branches... and all of them are closed tonight", undefined, -1]]},
  {name: ["سر المطبق", "The Mutabbaq Secret"], dishes: ["mutabbaq", "salad", "saleeg"], map: 2, goal: 150, gap: 18,
    pre: [["hessa", "لقيت دفتري القديم. وصفة المطبق كتبتها مع صبي كان يشتغل عندي", "I found my old notebook. I wrote the mutabbaq recipe with a boy who worked for me"], ["majed", "وين صار الصبي؟", "What became of the boy?"], ["hessa", "راح بدون ما يسلّم. كان اسمه راكان", "He left without goodbye. His name was Rakan", undefined, -1], ["jori", "راكان؟ أبو راكان نفسه؟", "Rakan? The very same Abu Rakan?"]],
    post: [["rakan", "ذقت المطبق. نفس الطعم اللي ما قدرت أسويه في عشرين فرع", "I tasted the mutabbaq. The one taste I could never make in twenty branches", undefined, -1], ["hessa", "لأنك نسيت تنتظر العجين يا ولد", "Because you forgot to wait for the dough, boy"], ["rakan", "بنتي عرسها بكرة يا خالة، وتبي أكل من هنا", "My daughter's wedding is tomorrow, aunt, and she wants food from here", undefined, 0]]},
  {name: ["سفرة العرس", "The Wedding Feast"], dishes: ["kabsa", "mutabbaq", "luqaimat", "salad"], map: 2, goal: 160, gap: 16,
    pre: [["majed", "مية ضيف. ومطبخ واحد", "A hundred guests. And one kitchen"], ["rakan", "وعندكم صبي قديم يعرف يغسل قدور", "And you have an old kitchen boy who can still wash pots"], ["hessa", "البس المريول، وتأخرت ثلاثين سنة", "Put on the apron, you are thirty years late"], ["jori", "يلا! الناس جوعانة", "Come on! The people are hungry"]],
    post: [["", "ما بقى على السفرة إلا الملاعق", "Nothing was left on the table but the spoons"], ["rakan", "مزّقت عقد البيع. بس عندي طلب: علّقوا لوحة جديدة", "I tore up the contract. One request: hang a new sign"], ["hessa", "وش نكتب عليها يا ماجد؟", "What shall we write on it, Majed?", [["سفرة حصة", "Hessa's Table", [["hessa", "يا ولدي... الدخان دخل في عيني", "My boy... the smoke got in my eyes", undefined, -1]]], ["سفرة الجميع", "Everyone's Table", [["hessa", "هذا الاسم اللي كنت أدوره من أربعين سنة", "That is the name I have been looking for these forty years"]]]]], ["", "والنار ما طفت", "And the fire never went out"]]}
]
const CREW = ["majed", "jori", "fahad", "saad"], GUESTS = ["khaled", "layla", "nasser", "yaqoub", "saad", "hamad", "rakan", "noura"]
const bag = a => [...a].sort().join()

function food(c, k, x, y, s) {
  const cut = k.endsWith("+"), n = k.replace("+", "")
  c.save()
  c.translate(x, y)
  c.scale(s / 40, s / 40)
  if (n === "tomato") {
    if (cut) for (const [a, b] of [[-8, 3], [8, 4], [0, -6]]) {
      disc(c, a, b, 9, "#d63a2e")
      disc(c, a, b, 7, "#ff8168")
      for (let i = 0; i < 4; i++) disc(c, a + Math.cos(i * 1.57) * 3.4, b + Math.sin(i * 1.57) * 3.4, 1.3, "#ffe2a0")
    } else {
      disc(c, 0, 1, 15, "#e0402f")
      oval(c, -5, -5, 5, 3.4, "#ff8a75", -.5)
      for (let i = 0; i < 5; i++) limb(c, "#3f8a3c", 3, 0, -11, Math.cos(i * 1.26) * 8, -11 + Math.sin(i * 1.26) * 4)
    }
  } else if (n === "cucumber") {
    if (cut) for (const [a, b] of [[-9, 4], [8, 5], [0, -6]]) {
      disc(c, a, b, 8.5, "#3f8a3c")
      disc(c, a, b, 6.8, "#d8f0b0")
      disc(c, a, b, 2.6, "#b6da85")
    } else {
      limb(c, "#2f7a35", 13, -13, 8, 0, 4, 13, -9)
      limb(c, "#67b35a", 3, -12, 4, 0, 0, 10, -11)
    }
  } else if (n === "onion") {
    if (cut) for (const [a, b] of [[-7, 2], [8, 4], [1, -7]]) for (const [q, f] of [[9, "#c77fae"], [7, "#fbeaf4"], [4.5, "#dba5c8"], [3, "#fbeaf4"]]) disc(c, a, b, q, f)
    else {
      blob(c, "#b0588c", "M0-18C3-8 16-6 15 5 14 15 5 16 0 16-5 16-14 15-15 5-16-6-3-8 0-18Z")
      limb(c, "#d791ba", 2, -5, -5, -10, 4, -5, 13)
      limb(c, "#d791ba", 2, 5, -5, 9, 4, 5, 13)
    }
  } else if (n === "chicken") {
    if (cut) for (const [a, b] of [[-8, 4], [7, 5], [0, -6]]) box(c, a - 8, b - 6, 16, 12, 5, a ? "#ffc3ad" : "#ffb098")
    else {
      oval(c, -3, -1, 15, 11, "#ffbda6", -.4)
      oval(c, -7, -5, 6, 3.4, "#ffddd0", -.4)
      limb(c, "#fff3e6", 5, 8, 7, 15, 13)
      disc(c, 16, 11, 3.4, "#fff3e6")
      disc(c, 13, 15, 3.4, "#fff3e6")
    }
  } else if (n === "rice" || n === "lentil") {
    blob(c, n === "rice" ? "#e8d5ac" : "#b98350", "M-13-8C-18 8-15 16 0 16 15 16 18 8 13-8Z")
    oval(c, 0, -8, 13, 5.5, n === "rice" ? "#fffdf2" : "#e58a32")
    box(c, -8, 0, 16, 9, 3, n === "rice" ? "#4c9a6a" : "#7a3f22")
  } else if (n === "milk") {
    box(c, -9, -9, 18, 25, 4, "#f8fbff")
    poly(c, "#d5e3f5", -9, -8, 9, -8, 5, -17, -5, -17)
    box(c, -9, 0, 18, 9, 0, "#4d8fe0")
  } else if (n === "dough") {
    oval(c, 0, 3, 16, 12, "#f3dfb5")
    oval(c, -5, -2, 6, 3.4, "#fff6de", -.3)
  } else if (n === "syrup") {
    blob(c, "#6a2d12", "M-5-10H5C5-4 12-2 12 6V13Q12 17 8 17H-8Q-12 17-12 13V6C-12-2-5-4-5-10Z")
    box(c, -5, -17, 10, 8, 2, "#e0b050")
    box(c, -9, 4, 18, 8, 2, "#ffe6b0")
  }
  c.restore()
}
function dish(c, k, x, y, s, adds) {
  const d = DISHES[k]
  c.save()
  c.translate(x, y)
  c.scale(s / 40, s / 40)
  oval(c, 0, 5, 20, 13, "#b9c4d6")
  oval(c, 0, 3, 20, 13, "#fff")
  oval(c, 0, 3, 15, 9, "#e6ecf5")
  if (k === "salad") for (const [f, a, b] of [["cucumber+", -5, 1], ["tomato+", 6, 1]]) food(c, f, a, b, 21)
  else if (k === "soup") {
    oval(c, 0, 2, 14, 8.5, d.top)
    limb(c, "#fff0c9", 1.6, -6, 2, 0, -3, 6, 2)
  } else if (k === "luqaimat") {
    for (const [a, b] of [[-8, 2], [0, 4], [8, 2], [-4, -3], [5, -3]]) {
      disc(c, a, b, 5, "#a85a1c")
      disc(c, a - 1, b - 1.4, 3.6, "#e59a45")
    }
    if (!adds || adds.length) for (const a of [-7, 1, 8]) limb(c, "#5a2410", 1.8, a - 3, -4, a, 0, a + 1, 5)
  } else if (k === "mutabbaq") {
    for (const a of [-8, 1]) {
      box(c, a - 3, -7, 12, 14, 2.5, "#b97a2c")
      box(c, a - 3, -8, 12, 13, 2.5, "#edbe6c")
      limb(c, "#c98a38", 1, a, -4, a + 6, 2)
    }
  } else if (d) {
    oval(c, 0, 1, 14.5, 8.5, d.top)
    for (let i = 0; i < 12; i++) {
      const a = Math.cos(i * 2.4) * (3 + i % 4 * 3), b = Math.sin(i * 2.4) * (2 + i % 4 * 1.6)
      limb(c, k === "kabsa" ? "#fff0c4" : "#fff", 1.4, a, 1 + b, a + 2, b)
    }
    oval(c, 0, -3, 8, 5, "#b8662c")
    oval(c, -2, -5, 4, 2, "#e39a55")
    limb(c, "#fff3e6", 2.4, 6, -5, 11, -9)
  } else adds?.forEach((a, i) => food(c, a, (i - (adds.length - 1) / 2) * 13, 1, 21))
  c.restore()
}
GAMES.kitchen = ({view, ctl, beep, award, opt, load, save, L, chime}) => {
  const g = {score: ""}, n = opt.n, day = DAYS[opt.day], say = talker({view, L, beep, deep: 1}), E = land(), R = MATBAKH.room(E, opt.day === undefined ? 0 : day.map), s = R.s, fx = [], today = day.dishes.map(k => ({k, ...DISHES[k]})), goods = [...new Set(today.flatMap(d => [...d.pot || [], ...d.add]).map(x => x.replace("+", "")))], few = [1, 1.45, 1.75, 2][n - 1], marks = [1, 1.5, 2.1].map(v => Math.round(day.goal * few * v / 5) * 5), goal = marks[0], stock = [...goods]
  let left = 150, coins = 0, served = 0, lost = 0, stage = "pre", ready = 3.4, wait = 1, orders = [], age = 0, now = 0, shown = 0, turn = 0, pops = [], people = [], cam = null
  const cells = KITCHENS[day.map].map((r, y) => [...r].map((q, x) => {
    if (q === "?") q = stock.shift() || "#"
    return {q, x, y, solid: q !== ".", item: null, pot: q === "F" ? [] : null, t: 0}
  }))
  const solid = (x, y) => cells[y]?.[x]?.solid ?? true
  const chefs = Array.from({length: n}, (_, i) => ({i, who: CREW[i], x: [2, 8, 3, 7][i] + .5, y: [4, 4, 5, 5][i] + .5, fx: 0, fy: 1, ry: 0, walk: 0, item: null, a: 1}))
  const recipe = pot => today.find(d => d.pot && bag(d.pot) === bag(pot))
  const fits = pot => new Set(pot).size === pot.length && today.some(d => d.pot && pot.every(x => d.pot.includes(x)))
  const garnish = (plate, f) => {
    const all = [...plate.add, f]
    if (new Set(all).size < all.length || !today.some(d => (plate.pot ? d.k === plate.pot : !d.pot) && all.every(x => d.add.includes(x)))) return false
    plate.add = all
    return true
  }
  const made = plate => today.find(d => (d.pot ? d.k === plate.pot : !plate.pot) && bag(d.add) === bag(plate.add))
  const pop = (x, y, text, color) => pops.push({x, y, text, color, t: 0})
  const aim = u => {
    let best = null, top = .25
    for (let y = Math.floor(u.y) - 1; y <= Math.floor(u.y) + 1; y++) for (let x = Math.floor(u.x) - 1; x <= Math.floor(u.x) + 1; x++) {
      const q = cells[y]?.[x]
      if (!q?.solid) continue
      const d = Math.hypot(clamp(u.x, x, x + 1) - u.x, clamp(u.y, y, y + 1) - u.y), ax = x + .5 - u.x, ay = y + .5 - u.y, s = (ax * u.fx + ay * u.fy) / Math.hypot(ax, ay) - d * .3
      if (d < .62 && s > top) [top, best] = [s, q]
    }
    return best
  }
  const spark = (x, y, n, c) => {
    const [a, b] = MATBAKH.at(x, y)
    for (let i = 0; i < n; i++) fx.push({p: [a, 1.2, b], v: [(Math.random() - .5) * 2.4, 1.6 + Math.random() * 2, (Math.random() - .5) * 2.4], t: 0, c})
  }
  const leave = (o, fed) => {
    const p = people.find(p => p.o === o)
    if (!p) return
    p.o = null
    p.fed = fed
    p.seat = fed ? MATBAKH.seats.findIndex((_, i) => !people.some(q => q.seat === i)) : -1
    p.dish = o.d.k
    p.t = 0
  }
  const crowd = dt => {
    for (const o of orders) if (!people.some(p => p.o === o)) {
      people = people.filter(p => p.who !== o.who)
      people.push({o, who: o.who, x: 9.5, z: -5.2, ry: -1.5, walk: 0, seat: -1, t: 0})
    }
    const line = people.filter(p => p.o)
    for (const p of people) {
      p.t += dt
      const i = line.indexOf(p), chair = p.seat >= 0 && p.t < 24 ? MATBAKH.seats[p.seat] : null, mid = (R.gap[0] + R.gap[1]) / 2, [tx, tz] = p.o ? [mid + (i - (line.length - 1) / 2) * .82, -3.95] : chair ? [chair[0], p.x > chair[0] - .2 && p.x < chair[0] + .2 ? chair[1] : -5] : [10.5, -5.2], dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz)
      p.sit = chair && d < .08
      if (d > .08) {
        const v = Math.min(d, dt * 2.6)
        p.x += dx / d * v
        p.z += dz / d * v
        p.walk += dt * 9
        p.ry += angle(Math.atan2(dx, dz) - p.ry) * Math.min(1, dt * 8)
      } else {
        p.walk = 0
        p.ry += angle((p.sit ? chair[2] > 0 ? Math.PI / 2 : -Math.PI / 2 : 0) - p.ry) * Math.min(1, dt * 7)
      }
    }
    people = people.filter(p => p.o || p.x < 10.2)
  }
  const serve = (u, q) => {
    const d = made(u.item), o = d && orders.filter(o => o.d.k === d.k).sort((a, b) => a.t - b.t)[0]
    if (!o) {
      pop(q.x + .5, q.y, L("ما أحد طلبه", "Nobody ordered that"), "#ff8a7a")
      return beep(160, .25)
    }
    const pay = o.d.pay + Math.round(o.t / o.max * 14)
    coins += pay
    served++
    orders = orders.filter(x => x !== o)
    u.item = null
    pop(q.x + .5, q.y, "+" + pay, "#ffe07a")
    spark(q.x + .5, q.y + .5, 18, [4, 2.6, .7])
    leave(o, 1)
    beep(780, .1)
    setTimeout(() => beep(1040, .16), 90)
    if (!orders.length) wait = Math.min(wait, 1.5)
  }
  const press = u => {
    const q = aim(u), h = u.item, ok = f => beep(f, .06)
    if (!q) return
    if (q.q === "X") {
      if (h) beep(170, .15)
      return u.item = null
    }
    if (q.q === "W") return h?.plate ? serve(u, q) : h && pop(q.x + .5, q.y, L("حطها في صحن", "Put it on a plate"), "#ffd9a0")
    if (q.q === "P") {
      const plate = {plate: 1, pot: null, add: []}
      if (h && (h.plate || !garnish(plate, h))) return
      u.item = plate
      return ok(620)
    }
    if (goods.includes(q.q)) {
      if (!h) u.item = q.q
      else if (!h.plate || !garnish(h, q.q)) return
      return ok(480)
    }
    if (q.q === "F") {
      if (q.burnt) {
        if (h) return
        Object.assign(q, {pot: [], t: 0, burnt: 0})
        return beep(170, .2)
      }
      if (h?.plate) {
        if (!q.done || h.pot || h.add.length) return
        h.pot = q.done.k
        Object.assign(q, {pot: [], t: 0, done: null})
        return ok(700)
      }
      if (!h || q.done) return
      if (!fits([...q.pot, h])) return pop(q.x + .5, q.y, CUTS.includes(h) ? L("قطّعها أول", "Chop it first") : L("ما تضبط هنا", "That does not go here"), "#ffd9a0")
      q.pot.push(h)
      q.t = 0
      u.item = null
      return ok(360)
    }
    if (h && !q.item) {
      q.item = h
      q.t = 0
      u.item = null
      return ok(420)
    }
    if (!h && q.item && !(q.q === "B" && CUTS.includes(q.item))) {
      u.item = q.item
      q.item = null
      return ok(520)
    }
    if (h?.plate && q.item && !q.item.plate && garnish(h, q.item)) q.item = null
    else if (h && !h.plate && q.item?.plate && garnish(q.item, h)) u.item = null
    else return
    ok(680)
  }
  const order = () => {
    const d = today[turn < today.length ? turn : rnd(today.length)], max = (d.pot ? 74 : 62) + (n === 1 ? 14 : 0)
    orders.push({d, t: max, max, who: GUESTS[turn++ % GUESTS.length], in: 0})
    beep(880, .08)
  }
  const close = () => {
    const won = coins >= goal, stars = marks.filter(m => coins >= m).length, all = load("stars") || {}
    stage = "post"
    const done = () => {
      g.over = true
      g.result = {title: won ? opt.day === 5 ? L("ختمت السفرة", "The feast is complete") : ["", L("مشى اليوم", "Good day"), L("يوم ممتاز", "Great day"), L("يوم أسطوري", "Legendary day")][stars] : L("ناقصكم شوي", "Not quite"), text: L(`جمعتوا ${coins} ريال، والمطلوب ${goal}، وقدمتوا ${served} صحن`, `${coins} riyals, the goal was ${goal}, ${served} dishes served`), win: won, next: won && opt.day < 5 ? {n, day: opt.day + 1} : null}
      if (!won) return
      award(0)
      if (n > 1) award(1)
      if (served >= 6 && !lost) award(2)
      if (opt.day === 5) award(3)
      if (Object.keys(all).length === 6 && Object.values(all).every(v => v === 3)) award(4)
    }
    if (!won) return done()
    all[opt.day] = Math.max(all[opt.day] || 0, stars)
    save("stars", all)
    chime()
    say.say(day.post, done)
  }
  g.act = () => stage !== "play" && say.act()
  g.dir = (x, y) => stage !== "play" && say.dir(x, y)
  g.tap = (x, y) => stage !== "play" && say.tap(x, y)
  const tick = dt => {
    left -= dt
    if (left <= 0) return close()
    if (left < 10 && Math.ceil(left) !== Math.ceil(left + dt)) beep(980, .05)
    wait -= dt
    if (wait <= 0 && orders.length < 3 + (n > 1) + (n > 2)) {
      order()
      wait = day.gap / few
    }
    for (const o of orders) {
      o.t -= dt
      o.in = Math.min(1, o.in + dt * 4)
      if (o.t > 0) continue
      lost++
      leave(o, 0)
      coins = Math.max(0, coins - 10)
      beep(150, .35)
      pop(5.5, 1, L("زبون راح زعلان", "A guest left upset"), "#ff8a7a")
    }
    orders = orders.filter(o => o.t > 0)
    for (const q of cells.flat()) {
      q.busy = 0
      const d = q.q === "F" && !q.burnt && recipe(q.pot), was = q.t
      if (!d) continue
      q.t += dt / 7
      if (q.t >= 1 && !q.done) {
        q.done = d
        beep(1180, .18)
      }
      if (q.t > 2 && Math.floor(q.t * 6) > Math.floor(was * 6)) beep(1400, .04)
      if (q.t < 2.9) continue
      q.burnt = 1
      q.done = null
      beep(120, .4)
    }
    chefs.forEach(u => cook(u, dt))
  }
  const clear = (x, y, r = .3) => [-r, r].every(a => [-r, r].every(b => !solid(Math.floor(x + a), Math.floor(y + b))))
  const cook = (u, dt) => {
    const k = ctl(u.i, n), m = Math.hypot(k.x, k.y)
    if (m > .2) {
      const vx = k.x / Math.max(1, m), vy = k.y / Math.max(1, m), a = u.x + vx * 4 * dt, b = u.y + vy * 4 * dt, slip = v => clamp(Math.floor(v) + .5 - v, -dt * 2, dt * 2)
      u.fx = k.x / m
      u.fy = k.y / m
      u.walk += dt * 13
      if (clear(a, u.y)) u.x = a
      else if (!vy) u.y += slip(u.y)
      if (clear(u.x, b)) u.y = b
      else if (!vx) u.x += slip(u.x)
    } else u.walk = 0
    if (k.a && !u.a) press(u)
    u.a = k.a
    const q = aim(u), was = q?.t
    u.cut = k.a && !u.item && q?.q === "B" && CUTS.includes(q.item)
    const want = u.cut ? Math.atan2(q.x + .5 - u.x, q.y + .5 - u.y) : Math.atan2(u.fx, u.fy)
    u.ry = angle(u.ry + angle(want - u.ry) * Math.min(1, dt * 14))
    if (!u.cut) return
    q.busy = 1
    q.t += dt / 1.1
    if (Math.floor(q.t * 6) > Math.floor(was * 6)) {
      beep(260 + Math.random() * 60, .03)
      spark(q.x + .5, q.y + .5, 2, {tomato: [.8, .12, .08], cucumber: [.3, .7, .2], onion: [.8, .5, .7], chicken: [.9, .55, .42]}[q.item])
    }
    if (q.t < 1) return
    q.item += "+"
    beep(760, .1)
  }
  g.step = dt => {
    now += dt
    age += dt
    say.step(dt)
    E.pace(dt)
    for (const f of fx) {
      f.t += dt
      f.v[1] -= 7 * dt
      for (let i = 0; i < 3; i++) f.p[i] += f.v[i] * dt
    }
    for (let i = fx.length; i--;) if (fx[i].t > .8) fx.splice(i, 1)
    crowd(dt)
    pops = pops.filter(p => (p.t += dt) < 1.3)
    if (stage !== "play") return
    if (ready <= 0) return tick(dt)
    const was = Math.ceil(ready)
    ready -= dt
    if (Math.ceil(ready) < was) beep(ready > .5 ? 440 : 880, .12)
  }
  const bar = (c, x, y, w, v, color) => {
    box(c, x - w / 2, y, w, 7, 4, "rgba(10,12,24,.75)")
    if (v > .02) box(c, x - w / 2 + 1, y + 1, (w - 2) * clamp(v, 0, 1), 5, 3, color)
  }
  const hud = (c, W, small) => {
    shown += (coins - shown) * .12
    const top = small ? 74 : 8, w = small ? Math.min(108, (W - 20) / 4 - 4) : 118, hh = small ? 112 : 106, secs = Math.ceil(Math.max(0, left)), total = orders.length * (w + 8) - 8
    orders.forEach((o, i) => {
      const x = W / 2 - total / 2 + i * (w + 8), y = top - (1 - o.in) * 130, low = o.t / o.max, need = [...o.d.pot || [], ...o.d.add], q = Math.min(26, (w - 12) / need.length)
      box(c, x, y, w, hh, 14, low < .25 ? "#ffd9d0" : "#fff6e6")
      c.save()
      c.beginPath()
      c.roundRect(x + 6, y + 6, 42, 46, 10)
      c.fillStyle = CAST[o.who].color
      c.fill()
      c.clip()
      c.drawImage(mug(o.who, low < .3 ? 2 : 0), x + 3, y + 3, 50, 50)
      c.restore()
      dish(c, o.d.k, x + w - 34, y + 28, 46)
      need.forEach((f, j) => food(c, f, x + w / 2 + (j - (need.length - 1) / 2) * q, y + 69, 25))
      if (o.d.pot) box(c, x + w / 2 - need.length * q / 2, y + 83, o.d.pot.length * q, 3, 2, "#ff8a2d")
      bar(c, x + w / 2, y + hh - 14, w - 16, low, low < .25 ? "#ff4d3d" : low < .5 ? "#ffb52e" : "#4fc46a")
    })
    const a = small ? W / 2 - 74 : L(78, W - 78), b = small ? W / 2 + 74 : L(78, W - 78), y = small ? 210 : 34, v = small ? y : 78
    box(c, a - 62, y - 18, 124, 36, 18, left < 15 ? "#d8434e" : "rgba(12,8,20,.72)")
    words(c, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`, a, y + 1, 21, "#fff", 700)
    box(c, b - 62, v - 18, 124, 36, 18, "rgba(12,8,20,.72)")
    words(c, `\u2066${Math.round(shown)} / ${marks.find(q => q > coins) || marks[2]}\u2069`, b + 8, v + 1, 18, coins >= goal ? "#8dff9d" : "#ffe07a", 700)
    disc(c, b - 46, v, 8, "#ffc53d")
    for (let i = 0; i < 3; i++) disc(c, b + (i - 1) * 16, v + 28, 5, coins >= marks[i] ? "#ffc53d" : "rgba(0,0,0,.4)")
  }
  const talk = new Set((day.pre || []).concat(day.post || []).map(l => l[0]).filter(w => w && !chefs.some(u => u.who === w)))
  const spots = [[3.9, 4.3], [5, 4.6], [6.1, 4.3], [7.2, 4.6], [8.2, 4.3], [4.5, 3.6]].filter(([x, y]) => !solid(Math.floor(x), Math.floor(y))).slice(0, talk.size)
  g.draw = (c, t) => {
    const {W, H} = view, small = W < 700, tall = H > W, scene = stage !== "play", dark = day.dark && stage !== "pre"
    s.clear()
    s.t = now
    s.fade = 1
    s.mood = dark ? MATBAKH.dark : MATBAKH.evening
    MATBAKH.glow(R, now, dark)
    for (const q of cells.flat()) if (q.solid) MATBAKH.station(s, q, now, goods)
    if (scene) [...talk].forEach((who, i) => {
      const p = spots[i]
      if (p) MATBAKH.chef(s, {i: i + 5, who, x: p[0], y: p[1], ry: say.who === who ? .1 : -.45}, now, {act: say.who === who ? "talk" : i % 2 ? "hip" : "stand", talk: say.who === who ? .9 : 0, look: say.who === who ? -.2 : -.35})
    })
    for (const u of chefs) {
      const on = say.who === u.who
      MATBAKH.chef(s, u, now, scene ? {act: on ? "talk" : "stand", talk: on ? .9 : 0, look: u.i ? 0 : .5} : {})
      const [x, z] = MATBAKH.at(u.x, u.y)
      if (n > 1) for (let i = 0; i < 18; i++) s.puff(x + Math.sin(i * .349) * .36, .04, z + Math.cos(i * .349) * .36, .07, rgb3(TEAM[u.i]).map(v => v * v * 2.4), .7, 1)
      if (!dark) continue
      const a = [x + Math.sin(u.ry + 1.3) * .34, .95, z + Math.cos(u.ry + 1.3) * .34]
      s.put(SCENERY.lantern(), pose(a[0], a[1] - .4, a[2], u.ry, 0, Math.sin(now * 3) * .08, .62), [1, 1, 1], .4)
      s.lamp([x, 1.9, z + .35], 5, [3.4, 2.1, 1])
    }
    for (const p of people) {
      const low = p.o ? p.o.t / p.o.max : 1, i = people.indexOf(p)
      folk(s, p.who, pose(p.x, 0, p.z, p.ry, 0, 0, .92), {t: now, seed: i, walk: p.walk, sit: p.sit ? 1 : 0, act: p.sit ? Math.sin(now * 1.4 + i) > .2 ? "hold" : "talk" : p.walk ? "stand" : low < .3 ? "hip" : ["stand", "fold", "talk"][GUESTS.indexOf(p.who) % 3], mood: p.o ? low < .3 ? -1 : 1 : p.fed ? 1 : -1, look: p.o ? Math.sin(now * .5 + i * 2) * .3 : 0})
      if (p.sit) MATBAKH.food(s, p.dish, pose(p.x + MATBAKH.seats[p.seat][2] * .95 / .5 * .5, .455, p.z + .1, i, 0, 0, 1.2))
    }
    if (!scene) for (const u of chefs) {
      const q = aim(u)
      if (!q) continue
      const [x, z] = MATBAKH.at(q.x + .5, q.y + .5)
      s.put(MATBAKH.bits().ring, pose(x, 0, z), n > 1 ? rgb3(TEAM[u.i]) : [1, .92, .7], .12)
    }
    for (const f of fx) s.puff(...f.p, .07 * (1 - f.t), f.c, 1 - f.t, f.c[0] > 1 ? 1 : 0)
    const fov = .62, k = Math.tan(fov / 2), far = Math.max(6.4 / (k * W / H), (tall ? 6 : 4.55) / k), mid = chefs.reduce((a, u) => a + u.x - 5.5, 0) / n, want = scene ? {eye: [.4 + Math.sin(now * .12) * .4, 2.5, tall ? 8.6 : 6.1], at: [-.1, tall ? .4 : .85, .9], fov: .72} : {eye: [.5 + mid * .12, far * .74 + .4, far * .67 + .2], at: [.5 + mid * .06, 0, tall ? -2.2 : -.75], fov}
    cam ||= {...want}
    for (const j of ["eye", "at"]) cam[j] = lerp3(cam[j], want[j], .05)
    cam.fov += (want.fov - cam.fov) * .05
    const VP = E.show(c, s, {...cam, focus: [.5, 0, 0]}, W, H), on = (x, y, h) => {
      const [a, b] = MATBAKH.at(x, y)
      return onScreen(VP, [a, h, b], W, H) || [-99, -99]
    }, S = clamp((W / 2 - on(5, 3, 0)[0]) * 2, 24, 90)
    if (!scene) for (const q of cells.flat()) {
      const [x, y] = on(q.x + .5, q.y + .5, q.q === "F" ? 1.62 : 1.35)
      if (q.q === "F" && !q.burnt && q.t > 0) q.t < 1 ? bar(c, x, y, S * .8, q.t, "#7be08a") : words(c, q.t > 2 ? "!" : "✓", x, y + Math.sin(t * 9) * 3, S * .5, q.t > 2 ? "#ff5a4d" : "#8dff9d", 700)
      if (q.q === "B" && CUTS.includes(q.item) && q.t > 0) bar(c, x, y, S * .8, q.t, "#ffd45a")
    }
    c.save()
    c.shadowColor = "#000b"
    c.shadowBlur = 8
    for (const p of pops) {
      const [x, y] = on(p.x, p.y + .5, 1.5 + p.t * .7)
      words(c, p.text, clamp(x, 90, W - 90), y, p.text[0] === "+" ? 30 : 19, p.color, 700)
    }
    c.restore()
    if (!scene || stage === "post" && !say.busy) hud(c, W, small)
    if (stage === "play" && ready > 0) words(c, ready > .5 ? String(Math.ceil(ready - .4)) : L("يلا", "Go"), W / 2, H * .55, 110, "#fff", 700)
    if (stage === "pre") title(c, view, L, age, L(`اليوم ${opt.day + 1}`, `Day ${opt.day + 1}`), L(...day.name), "")
    say.draw(c)
  }
  g.peek = () => ({chefs, cells, orders, today, goods, aim, say, left, coins, served, lost, stage, marks, hurry: v => left = v, rich: v => coins = v})
  say.say(day.pre, () => stage = "play")
  return g
}
MENU.kitchen = (path, o) => {
  if (path[0] !== "go") return menuOf("kitchen", path, o, {
    text: ["ستة أيام عشان ينجو مطعم الجدة حصة", "Six days to save Grandma Hessa's restaurant"],
    picks: players(o.pads).map((p, i) => ({...p, go: ["go", ...p.go], sub: i ? p.sub : ["المطبخ كله عليك", "The whole kitchen is yours"]})),
    how: [["الحركة", "Move", "الأسهم أو WASD", "Arrows or WASD"], ["خذ أو حط", "Pick up or put down", "مسطرة المسافة أو Enter", "Space or Enter"], ["التقطيع", "Chop", "اضغط مطوّل عند اللوح", "Hold at the board"], ["الطبخ", "Cook", "حط المقادير في القدر وانتظر الصح", "Fill the pot and wait for the tick"], ["التقديم", "Serve", "صحن للشباك الأحمر", "Take a plate to the red counter"]]
  })
  const all = o.load("stars") || {}, done = Object.keys(all).length, n = path[1]
  return {look: "main", text: ["اختر اليوم", "Pick a day"], now: Math.min(done, 5), picks: [...DAYS.map((d, i) => ({label: d.name, sub: i > done ? ["مقفول", "Locked"] : all[i] ? [`${all[i]} من 3 نجوم`, `${all[i]} of 3 stars`] : [`اليوم ${i + 1}`, `Day ${i + 1}`], off: i > done, opt: {n, day: i}})), {label: ["رجوع", "Back"], go: ["m"]}]}
}
