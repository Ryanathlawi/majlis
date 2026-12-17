const fs = require("fs"), assert = require("assert")
const src = fs.readFileSync(__dirname + "/games.js", "utf8")
const slide = new Function(src.slice(src.indexOf("function slide"), src.indexOf("const GAMES")) + "return slide")()
assert.deepStrictEqual(slide([2, 2, 2, 2]), [[4, 4, 0, 0], 8])
assert.deepStrictEqual(slide([0, 2, 0, 2]), [[4, 0, 0, 0], 4])
assert.deepStrictEqual(slide([4, 2, 2, 0]), [[4, 4, 0, 0], 4])
assert.deepStrictEqual(slide([2, 4, 8, 16]), [[2, 4, 8, 16], 0])
const quest = fs.readFileSync(__dirname + "/quest.js", "utf8")
const {trace, FLIP} = new Function(quest.slice(0, quest.indexOf("const CHUNK")) + "return {trace, FLIP}")()
const LEVELS = new Function(fs.readFileSync(__dirname + "/levels.js", "utf8") + "return LEVELS")()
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
console.log("ok")
