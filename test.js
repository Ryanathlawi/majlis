const fs = require("fs"), assert = require("assert")
const src = fs.readFileSync(__dirname + "/games/double/double.js", "utf8")
const slide = new Function(src.slice(src.indexOf("function slide"), src.indexOf("GAMES.double")) + "return slide")()
assert.deepStrictEqual(slide([2, 2, 2, 2]), [[4, 4, 0, 0], 8])
assert.deepStrictEqual(slide([0, 2, 0, 2]), [[4, 0, 0, 0], 4])
assert.deepStrictEqual(slide([4, 2, 2, 0]), [[4, 4, 0, 0], 4])
assert.deepStrictEqual(slide([2, 4, 8, 16]), [[2, 4, 8, 16], 0])
const beam = fs.readFileSync(__dirname + "/games/beam/beam.js", "utf8"), quest = fs.readFileSync(__dirname + "/games/lamp/lamp.js", "utf8")
const {trace, FLIP} = new Function(beam.slice(0, beam.indexOf("const RAY")) + "return {trace, FLIP}")()
const LEVELS = new Function(fs.readFileSync(__dirname + "/games/beam/levels.js", "utf8") + "return LEVELS")()
LEVELS.forEach(([par, text], n) => {
  const g = text.split("|").map(r => [...r]), spots = g.flatMap((r, y) => r.flatMap((q, x) => FLIP[q] ? [[x, y]] : []))
  let least = 99
  for (let m = 0; m < 1 << spots.length; m++) {
    const c = g.map(r => [...r]), on = spots.filter((_, i) => m >> i & 1)
    on.forEach(([x, y]) => c[y][x] = FLIP[c[y][x]])
    if (trace(c).solved) least = Math.min(least, on.length)
  }
  assert.strictEqual(least, par, "level " + (n + 1))
})
const read = (f, out) => new Function("GAMES", "MENU", "ART", fs.readFileSync(__dirname + "/" + f, "utf8") + `;return ${out}`)({}, {}, {})
const {DISHES, KITCHENS, DAYS, CUTS} = read("games/kitchen/kitchen.js", "{DISHES, KITCHENS, DAYS, CUTS}")
for (const d of DAYS) {
  const map = KITCHENS[d.map], need = new Set(d.dishes.flatMap(k => [...DISHES[k].pot || [], ...DISHES[k].add]).map(x => x.replace("+", ""))), floor = (x, y) => map[y]?.[x] === "."
  let spots = 0
  map.forEach((r, y) => [...r].forEach((q, x) => {
    assert.strictEqual(r.length, 11)
    if (!"?FBPW".includes(q)) return
    assert(floor(x + 1, y) || floor(x - 1, y) || floor(x, y + 1) || floor(x, y - 1), `${d.name[1]} ${x},${y}`)
    spots += q === "?"
  }))
  assert(spots >= need.size, d.name[1])
}
const {press, LAMPS} = read("games/train/train.js", "{press, LAMPS}")
assert(LAMPS.reduce(press, LAMPS.reduce(press, Array(5).fill(true))).every(Boolean))
const {WORDS, judge} = read("games/word/word.js", "{WORDS, judge}")
for (const list of [WORDS.ar, WORDS.en]) {
  const all = list.split(" ")
  assert(all.every(w => w.length === all[0].length) && new Set(all).size === all.length)
}
assert.deepStrictEqual(judge("apple", [..."papal"]), [1, 1, 2, 0, 1])
const {CASES} = new Function("CAST", "GAMES", "MENU", fs.readFileSync(__dirname + "/games/case/case.js", "utf8") + ";return {CASES}")({}, {}, {})
for (const q of CASES) {
  const got = new Set(Object.keys(q.clues).filter(k => q.clues[k].at)), lies = Object.values(q.people).flatMap(p => p.say.filter(s => s[2]))
  for (let i = 0; i < 5; i++) lies.forEach(s => got.has(s[2]) && s[4] && got.add(s[4]))
  assert(lies.every(s => got.has(s[2])) && q.people[q.culprit], q.name[1])
  assert.strictEqual(got.size, Object.keys(q.clues).length, q.name[1])
}
const {PIXELS} = new Function(fs.readFileSync(__dirname + "/games/paint/pixels.js", "utf8") + ";return {PIXELS}")()
for (const [k, ink, cells] of PIXELS) assert(cells.length === 1296 && new Set(cells).size === ink.split(" ").length, k)
const {SKIES} = new Function("GAMES", "MENU", "Path2D", fs.readFileSync(__dirname + "/games/camp/camp.js", "utf8") + ";return {SKIES}")({}, {}, class {})
for (const [k, , p, lines] of SKIES) {
  const reach = new Set([lines[0]])
  for (let i = 0; i < 12; i++) for (const [a, b] of lines.split(" ")) if (reach.has(a) || reach.has(b)) reach.add(a).add(b)
  assert(lines.split(" ").every(([a, b]) => a < b && p[a] && p[b]) && reach.size === p.length, k[1])
}
const lamp = fs.readFileSync(__dirname + "/games/lamp/story.js", "utf8")
const {CHAPTERS, lampLevel, lampStep, born, T} = new Function("CAST", "TAU", "clamp", quest.slice(0, quest.indexOf("const ride")) + quest.slice(quest.indexOf("const ride"), quest.indexOf("GAMES.lamp")) + lamp + ";return {CHAPTERS, lampLevel, lampStep, born, T}")({}, Math.PI * 2, (v, a, b) => Math.max(a, Math.min(b, v)))
CHAPTERS.forEach((ch, n) => {
  const lv = lampLevel(n), left = new Set(lv.wisps.keys())
  assert(lv.memo && lv.gate && ch.say && ch.out && (ch.mem || ch.npc), "story " + n)
  for (let i = 0; i < lv.lamps.length - 1; i++) {
    const goal = lv.lamps[i + 1].x, mine = new Set([...left].filter(j => lv.wisps[j].x > lv.lamps[i].x - 60 && lv.wisps[j].x < goal + 60)), seen = new Set
    let todo = [born(lv, i)], done = false, spent = 0
    while (todo.length && !(done && !mine.size) && spent < 6000000) {
      todo.sort((a, b) => a.x - b.x)
      const s0 = spent % 3 ? todo.pop() : todo.splice(Math.random() * todo.length | 0, 1)[0]
      for (const x of [1, 0, -1]) for (const j of [0, 1]) {
        const s = {...s0, gone: {...s0.gone}, took: {...s0.took}, slain: {...s0.slain}}
        let dead = false
        for (let k = 0; k < 8 && !dead; k++) {
          lampStep(s, {x, j}, 1 / 60, lv)
          spent++
          dead = s.ev === "die"
          for (const w of mine) if (Math.hypot(lv.wisps[w].x - s.x, lv.wisps[w].y - s.y + 14) < 30) mine.delete(w) && left.delete(w)
          if (s.ground && s.on < 0 && s.x >= goal && s.y === 12 * T) done = true
        }
        const key = [s.x / 14 | 0, s.y / 14 | 0, s.vy / 130 | 0, s.used, s.held, lv.rides.length || lv.foes.length ? s.t % 6 / .75 | 0 : 0].join()
        if (dead || s.x < lv.lamps[i].x - 120 || s.x > goal + 90 || seen.has(key)) continue
        seen.add(key)
        todo.push(s)
      }
    }
    if (!done) console.log(`chapter ${n + 1} part ${i} ${["S", ...ch.map, "E"][i]}`)
    if (mine.size) console.log("wisp", n + 1, [...mine].map(w => ["S", ...ch.map, "E"][lv.wisps[w].x / 640 | 0]))
  }
})
const hunt = new Function("GAMES", "MENU", "ITEMS", ["game", "world", "skill", "folk", "trial", "touch", "ult"].map(f => fs.readFileSync(__dirname + `/games/rahaf/${f}.js`, "utf8")).join("\n") + ";return STAR")({}, {}, [[{key: "rahaf"}]])
const halls = [1, 2, 3, 4, 5, 6].flatMap(hunt.chain)
assert.deepStrictEqual([...halls].sort(), Object.keys(hunt.rooms).filter(id => !hunt.rooms[id].side).sort())
const earned = halls.flatMap(id => hunt.build(id).o).reduce((n, [k]) => n + (hunt.foes[k] ? hunt.worth[k] : 0), 6 * hunt.worth.boss)
assert(hunt.skills.every(b => b.l.length === hunt.cost.length))
const board = hunt.skills.length * hunt.cost.reduce((a, b) => a + b), income = earned + hunt.trials.reduce((n, q) => n + q.pay, 0)
assert(income > board * .45 && income < board * .8, "economy " + income + " of " + board)
for (const id of halls) for (const q of hunt.build(id).things.filter(o => o.k === "Y")) assert(hunt.build(id).m[q.r + 1][q.c] === "#", "board " + id)
for (const [id, c, r] of hunt.loot) assert("#=".includes(hunt.build(id).m[r + 1][c]) && hunt.build(id).m[r][c] === ".", "loot " + id)
for (let i = 1; i < 7; i++) assert(hunt.plot(i, 1000, 386).spots.every(o => o.x >= -1 && o.x + o.w <= 1001 && o.y + o.h <= 387), "map " + i)
console.log("ok")
