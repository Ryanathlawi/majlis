const TILE = (c, x, y, s, a) => {
  c.save()
  c.translate(x, y)
  c.rotate(a)
  c.beginPath()
  c.roundRect(-s / 2, -s / 2, s, s, s * .2)
  c.fill()
  c.restore()
}
const GLYPH = (c, t, x, y, px, a = 0) => {
  c.save()
  c.translate(x, y)
  c.rotate(a)
  c.font = `700 ${px}px sans-serif`
  c.textAlign = "center"
  c.textBaseline = "middle"
  c.fillText(t, 0, 0)
  c.restore()
}
COVERS.wheel = () => press("#1b1530", [
  ["#2a2148", c => { for (let i = 0; i < 90; i++) dot(c, jit(1280), jit(540), 3 + R() * 5) }, {dry: .3}],
  ["#f2b544", c => { for (let i = 0; i < 12; i += 2) { c.beginPath(); c.moveTo(0, 40); c.arc(0, 40, 430, i * PI / 6, (i + 1) * PI / 6); c.fill() } }, {dry: .4}],
  ["#ff7a59", c => { for (let i = 1; i < 12; i += 2) { c.beginPath(); c.moveTo(0, 40); c.arc(0, 40, 430, i * PI / 6, (i + 1) * PI / 6); c.fill() } }, {dry: .4}],
  ["#f4e8d0", c => {
    dot(c, 0, 40, 92)
    flat(c, -60, -470, 60, -470, 0, -360)
    c.lineWidth = 14
    c.beginPath()
    c.arc(0, 40, 446, 0, PI * 2)
    c.stroke()
  }, {dry: .2}]
], 61)
COVERS.quiz = () => press("#14122a", [
  ["#5ab8ff", c => TILE(c, -170, -150, 300, -.04)],
  ["#f2b544", c => TILE(c, 170, -150, 300, .05)],
  ["#4fd1a5", c => TILE(c, -170, 190, 300, .03)],
  ["#ff7a59", c => TILE(c, 170, 190, 300, -.05)],
  ["#1a1226", c => ["1", "2", "3", "4"].forEach((t, i) => GLYPH(c, t, i % 2 ? -170 : 170, i < 2 ? -150 : 190, 200)), {dry: .2}],
  ["#f4e8d0", c => { GLYPH(c, "؟", -900, 0, 620, -.15); GLYPH(c, "؟", 900, 40, 520, .18) }, {dry: .5}]
], 62)
COVERS.fakkha = () => press("#1a1328", [
  ...[["#ff7a59", "ف", -330, -120, -.2], ["#f2b544", "ك", -110, 60, .12], ["#4fd1a5", "ه", 110, -140, -.08], ["#5ab8ff", "ا", 330, 70, .2]].map(([col, t, x, y, a]) => [col, c => TILE(c, x, y, 240, a)]),
  ["#1a1226", c => [["ف", -330, -120, -.2], ["ك", -110, 60, .12], ["ه", 110, -140, -.08], ["ا", 330, 70, .2]].forEach(([t, x, y, a]) => GLYPH(c, t, x, y + 10, 170, a)), {dry: .2}],
  ["#f4e8d0", c => { for (let i = 0; i < 40; i++) TILE(c, jit(1250), jit(520), 18 + R() * 30, R() * 3) }, {dry: .6}]
], 63)
COVERS.count = () => press("#101a1c", [
  ["#1d3a3c", c => { for (let i = 0; i < 9; i++) GLYPH(c, String(i + 1), -1150 + i * 290, 330 - i * 60, 240, jit(.1)) }, {dry: .5}],
  ["#4fd1a5", c => GLYPH(c, "100", 0, 40, 520), {dry: .3}],
  ["#f4e8d0", c => { c.lineWidth = 20; c.beginPath(); c.arc(0, 40, 470, PI * .8, PI * 2.2); c.stroke(); dot(c, 0, -430, 26) }, {dry: .3}]
], 64)
