const fs = require("fs"), assert = require("assert")
const src = fs.readFileSync(__dirname + "/games/double/double.js", "utf8")
const slide = new Function(src.slice(src.indexOf("function slide"), src.indexOf("GAMES.double")) + "return slide")()
assert.deepStrictEqual(slide([2, 2, 2, 2]), [[4, 4, 0, 0], 8])
assert.deepStrictEqual(slide([0, 2, 0, 2]), [[4, 0, 0, 0], 4])
assert.deepStrictEqual(slide([4, 2, 2, 0]), [[4, 4, 0, 0], 4])
assert.deepStrictEqual(slide([2, 4, 8, 16]), [[2, 4, 8, 16], 0])
for (const [, k] of fs.readFileSync(__dirname + "/core/data.js", "utf8").matchAll(/"key": "(\w+)"[^\n]*?"group": "mine"/g)) for (const f of k === "rahaf" ? ["-s.webp"] : [".mp4", ".webp", "-s.webp"]) assert(fs.existsSync(`${__dirname}/assets/c/${k}${f}`), k + f)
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
const hunt = new Function("GAMES", "MENU", "ITEMS", ["game", "world", "den", "boss", "titans", "skill", "folk", "trial", "south", "touch", "ult"].map(f => fs.readFileSync(__dirname + `/games/rahaf/${f}.js`, "utf8")).join("\n;") + ";return STAR")({}, {}, [[{key: "rahaf"}]])
const halls = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(hunt.chain), story = halls.filter(id => hunt.rooms[id].ch < 7)
assert.deepStrictEqual([...halls].sort(), Object.keys(hunt.rooms).filter(id => !hunt.rooms[id].side).sort())
const earned = story.flatMap(id => hunt.build(id).o).reduce((n, [k]) => n + (hunt.foes[k] ? hunt.worth[k] : 0), 6 * hunt.worth.boss)
assert(hunt.skills.every(b => b.l.length === hunt.cost.length))
const board = hunt.skills.length * hunt.cost.reduce((a, b) => a + b), income = earned + hunt.trials.filter(q => !q.dlc).reduce((n, q) => n + q.pay, 0)
assert(income > board * .45 && income < board * .8, "economy " + income + " of " + board)
for (const id of halls) for (const q of hunt.build(id).things.filter(o => o.k === "Y")) assert(hunt.build(id).m[q.r + 1][q.c] === "#", "board " + id)
for (const [id, c, r] of hunt.loot) assert("#=".includes(hunt.build(id).m[r + 1][c]) && hunt.build(id).m[r][c] === ".", "loot " + id)
for (const id of halls) for (const q of hunt.build(id).things.filter(o => hunt.foes[o.k])) assert(hunt.den.kinds[hunt.den.homes[hunt.rooms[id].theme || "desert"][q.k]], "beast " + q.k + " " + id)
for (let i = 1; i < 10; i++) assert(hunt.plot(i, 1000, 386).spots.every(o => o.x >= -1 && o.x + o.w <= 1001 && o.y + o.h <= 387), "map " + i)
const closet = new Function("STAR", "RAHAF", "NAJM", "store", "mine", "location", "seeded", fs.readFileSync(__dirname + "/games/rahaf/idle.js", "utf8") + "\n;" + fs.readFileSync(__dirname + "/games/rahaf/moves.js", "utf8") + "\n;" + fs.readFileSync(__dirname + "/games/rahaf/wear.js", "utf8") + ";return STAR")(hunt, {ink: {}}, {ink: {}}, {v: {}, get(k, d) { return this.v[k] ?? d }, set(k, v) { this.v[k] = v }}, k => k, {protocol: "https:"}, () => Math.random)
const blank = {f: {}, q: {}}
assert.strictEqual(new Set(closet.wear.flat.map(i => i.key)).size, closet.wear.flat.length)
assert.deepStrictEqual(closet.wear.earn([blank]), [])
for (const i of closet.wear.flat) assert(i.n.every(Boolean) && (!i.need || i.need.every(Boolean) && i.got(blank) === 0), i.key)
for (const i of closet.wear.items.m.move) assert(closet.idle.len[i.id] && closet.idle.pops[i.id], i.id)
assert(!closet.wear.has("n.head.shmagh") && closet.wear.earn([{...blank, kin: {z: 10}}]).some(i => i.id === "shmagh") && closet.wear.has("n.head.shmagh"))
const trash = new Function(["data", "run"].map(f => fs.readFileSync(__dirname + `/games/scrap/${f}.js`, "utf8")).join("\n") + ";return SCRAP")()
const drawn = ["arms", "wear", "folk", "beasts", "things", "scrap"].map(f => fs.readFileSync(__dirname + `/games/scrap/${f}.js`, "utf8")).join("\n")
for (const i of trash.items) {
  assert(new RegExp(`\\n  ${i.id}(\\(|:)`).test(drawn), "item art " + i.id)
  for (const k in i.m) assert(trash.stats[k] || trash.fx[k], i.id + " " + k)
}
for (const id of [...Object.keys(trash.weapons), ...fs.readFileSync(__dirname + "/games/scrap/run.js", "utf8").match(/(?<=look: ")\w+/g), ...Object.values(trash.weapons).map(w => w.look).filter(Boolean), ...Object.keys(trash.foes), ...Object.keys(trash.chars)]) assert(new RegExp(`\\n  ${id}(\\(|:)`).test(drawn), "art " + id)
for (const c of Object.values(trash.chars)) {
  assert(c.start.every(k => (trash.weapons[k].from || 0) <= (c.tier || 0)) && (!c.open || trash.goals[c.open[0]]), c.id)
  for (const k in c.m) assert(trash.stats[k] || trash.fx[k], c.id + " " + k)
  const run = trash.fresh([[c.id, c.start[0]]], 0), p = run.players[0]
  const A = trash.begin(run)
  for (let i = 0; i < 1500 && !A.over; i++) {
    A.ps[0].hp = A.ps[0].s.hp
    trash.step(A, 1 / 30, [{x: Math.sin(i / 20), y: Math.cos(i / 20)}])
  }
  assert.strictEqual(A.over, "win", c.id)
  trash.done(run, A)
  trash.open(run, p)
  for (let i = 0; i < 40; i++) {
    run.wave = i
    trash.stock(run, p)
    assert.strictEqual(new Set(p.shop.map(o => o.id)).size, 4, "repeat " + c.id)
    assert(p.shop.every(o => !o.w || (trash.weapons[o.id].from || 0) <= o.t))
  }
  assert(p.shop.length === 4 && p.shop.every(o => o.price > 0) && Number.isFinite(p.cash), "shop " + c.id)
}
const forge = trash.fresh([["naji", "pistol"]], 0), smith = forge.players[0]
smith.weapons = [{k: "machete", t: 0}, {k: "machete", t: 0}]
trash.merge(forge, smith, 0)
assert.deepStrictEqual(smith.weapons.map(w => [w.k, w.t]), [["machete", 1]])
forge.wave = 199
const far = trash.begin(forge)
for (let i = 0; i < 300 && !far.over; i++) trash.step(far, 1 / 30, [{x: 0, y: 0}])
assert(far.foes.every(f => Number.isFinite(f.hp) && Number.isFinite(f.x)))
const places = fs.readFileSync(__dirname + "/games/scrap/place.js", "utf8")
const odds = w => {
  const n = [0, 0, 0, 0, 0]
  for (let i = 0; i < 40000; i++) n[trash.tier(w, 100)]++
  return n
}
const mid = odds(14), late = odds(34)
assert(late[3] < mid[3] && late[4] > 0 && late[4] < late[3] && odds(9)[4] === 0, "odds " + mid + " " + late)
for (const z of trash.zones) assert(new RegExp(`\\n  ${z.id}\\(W`).test(places), "zone " + z.id)
forge.wave = 5
smith.cash = 1e6
const before = smith.weapons[0].t
assert(trash.forge(forge, smith, 0) && smith.weapons[0].t === before + 1 && smith.cash < 1e6)
smith.items = {jam: 2}
const purse = smith.cash
assert(trash.toss(forge, smith, "jam") && smith.items.jam === 1 && smith.cash > purse)
assert(trash.toss(forge, smith, "jam") && !("jam" in smith.items) && !trash.toss(forge, smith, "jam"))
smith.rolls = 9
trash.open(forge, smith)
assert.strictEqual(trash.rollcost(forge, smith), 0)
for (const [wave, first, third] of [[10, 7, 13], [49, 22, 42]]) {
  const r = {...forge, wave}
  for (let shop = 0; shop < 2; shop++) {
    trash.open(r, smith)
    while (smith.free > 0) trash.roll(r, smith)
    assert.strictEqual(trash.rollcost(r, smith), first)
    trash.roll(r, smith)
    trash.roll(r, smith)
    assert.strictEqual(trash.rollcost(r, smith), third)
  }
}
for (const [k, b] of Object.entries(trash.bets)) {
  const plain = trash.begin(trash.fresh([["naji", "pistol"]], 0)), run = trash.fresh([["naji", "pistol"]], 0)
  run.bet = k
  const A = trash.begin(run)
  assert(run.bet === null && A.bet === k && ["count", "hp", "loot", "big"].some(q => (A.T[q] || 0) !== (plain.T[q] || 0)), "bet " + k)
}
for (let i = 0; i < 40; i++) {
  const run = trash.fresh([["naji", "pistol"]], 0), p = run.players[0], A = trash.begin(run)
  A.drops = Array.from({length: 11}, () => ({k: "nut", n: 1, x: 0, z: 0}))
  const s = trash.sweep(A), cash = p.cash
  assert(s === trash.sweep(A) && s.got === (s.all ? 11 : 6))
  trash.done(run, A)
  assert(p.cash >= cash + s.got && p.bag === 11 - s.got)
}
console.log("ok")
