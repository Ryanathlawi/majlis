{
const {shape, line, oval, put, box} = SCRAP.pen, {OLIVE, MUSTARD, RUST, SKIN, DENIM, BROWN, BONE, DARK, GREEN} = SCRAP.hue
const {hats, mops, faces, tops, packs, marks} = SCRAP.wear, pair = f => [-1, 1].forEach(f)
const TAN = "#b9835c", DEEP = "#8a5a3d", PALE = "#e2b593", GREY = "#a8a294"
const F = {
  naji: {top: ["jacket", OLIVE, "#6e6d43"], pack: ["bag"], marks: ["scarf"], hair: ["bangs"], hat: ["beanie"], face: ["flatm", "stubble", "plaster"]},
  mover: {wide: 1.24, skin: TAN, top: ["bib", BROWN, "#c9b48c"], legs: BROWN, face: ["beard"], brow: 2, shoe: DARK, bare: 1},
  boxer: {skin: TAN, top: ["shirt", RUST, BONE, 1], marks: [["collar", RUST]], legs: DARK, hair: ["short", "#2f2623"], face: ["frown", "plaster", "scar"], brow: -4, hand: "mitt", bare: 1},
  scout: {top: ["jacket", GREEN, "#64724e"], marks: ["strap"], hair: ["tail"], hat: ["cap"], face: ["smirk"], legs: "#7d6d52"},
  spark: {skin: PALE, top: ["coat", BONE, "#ddd0ae"], marks: ["stains"], hair: ["wild"], face: ["smile", "goggles"], legs: DARK, hand: "rubber"},
  sneak: {skin: PALE, top: ["hoodie", "#5a565c", "#49464c"], hat: ["hood"], face: [["mask", "#353238"]], legs: "#3f3c42", brow: -3},
  lucky: {skin: TAN, top: ["shirt", "#c98f4a", "#7fa08c"], hair: ["bangs", "#6b3f2a"], hat: ["bucket"], face: ["smile", "freckles"], legs: "#b7a47c"},
  maker: {top: ["bib", DENIM, "#b0644c"], hat: ["back", "#8f7a4a", "#6d5c36"], face: ["smirk", "stubble"], pack: ["tank"], legs: DENIM},
  duel: {top: ["coat", "#6b4c40", "#543a31"], hair: ["short", "#7d7466"], face: ["frown", "patch", "stubble"], brow: -3, legs: DARK},
  hoard: {wide: 1.05, pack: ["heap"], top: ["jacket", "#8f6f4a", "#755a3b"], marks: ["strap"], hat: ["beanie", "#5f7565", "#4a5d50"], face: ["tash", "stubble"], legs: "#5d6a5f"},
  garden: {top: ["shirt", "#b7a985", "#9c8d69", 1], marks: ["apron"], hair: ["bangs", GREY], hat: ["straw"], face: [["tash", GREY], "flatm"], legs: "#6d7a5a"},
  racer: {skin: DEEP, top: ["hoodie", "#6f94a0", "#587a86"], marks: ["stripe"], hair: ["curls"], hat: ["band", BONE], face: ["smirk"], legs: "#587a86", shoe: BONE},
  trader: {pack: ["bag", "#8a6a3c"], top: ["vest", "#7a5a38", BONE], marks: ["chain"], hat: ["flat"], face: ["smile", ["tash", "#5b3a26"]], legs: "#6d655c"},
  rookie: {tall: .86, wide: .94, skin: PALE, pack: ["bag", RUST], top: ["hoodie", MUSTARD, "#a8822f"], hair: ["bangs", "#9c5f34"], hat: ["bike"], face: ["worry", "freckles"], legs: DENIM, brow: 4},
  fury: {skin: "#cf8a68", top: ["vest", DARK, "#8c4430"], marks: ["chain"], hair: ["mohawk"], face: ["grit", "scar"], brow: -6, legs: "#4d4a48", bare: 1},
  acro: {wide: .92, skin: PALE, top: ["shirt", BONE, "#4f4a4c", 1], hair: ["curls", RUST], face: ["paint", "smile"], legs: "#4f4a4c", brow: 3},
  wreck: {wide: 1.12, skin: TAN, top: ["vest", "#cf7a35", "#6d655c"], marks: ["tape"], hat: ["hard"], face: ["beard"], legs: "#5d6a72"},
  doc: {skin: PALE, top: ["coat", "#cdd6c6", "#b3bfae"], marks: ["stains"], hair: ["combed", "#3a3330"], face: ["glasses", "clinic"], late: ["mirror"], legs: "#7a8a80", bald: 1, hand: "rubber"},
  miser: {top: ["coat", "#5f6b56", "#4c5745"], marks: [["scarf", "#8a7a8a"]], hair: ["bangs", GREY], hat: ["top"], face: ["monocle", "frown"], legs: "#4e4a44", brow: -2},
  debt: {skin: PALE, top: ["suit"], hair: ["combed"], face: ["worry", "sweat", "stubble"], legs: "#595249", brow: 5},
  calm: {skin: TAN, top: ["poncho"], hair: ["long"], face: [["beard", "#6b4a34"]], late: ["daisy"], legs: "#a89468", brow: 3},
  cook: {wide: 1.2, top: ["shirt", BONE, "#cfc3a4", 1], marks: [["apron", "#d9c9a4"], ["collar", RUST]], hat: ["chef"], face: ["smile", "tash"], legs: "#6c7480"},
  guard: {wide: 1.12, top: ["plates"], marks: ["pads"], hat: ["pot"], face: ["frown", "stubble"], legs: "#5a5650", hand: "mitten"},
  wild: {top: ["jacket", "#c98a3a", "#8c4430"], marks: ["stripe", ["scarf", "#6f94a0"]], hat: ["moto"], face: ["smile"], legs: DARK, brow: -4}
}
const call = (lib, list = []) => list.forEach(q => Array.isArray(q) ? lib[q[0]](...q.slice(1)) : lib[q]()), named = (c, k) => c.marks?.some(m => m === k || m[0] === k)
const body = (c, b) => {
  const g = SCRAP.pen.g, skin = c.skin || SKIN
  g.scale(c.wide || 1, c.tall || 1)
  if (c.pack) call(packs, [c.pack])
  call(tops, [c.top])
  if (!named(c, "scarf")) shape([[-17, -152], [17, -152], [21, -134], [0, -124], [-21, -134]], skin, {w: 4})
  call(marks, c.marks)
  g.scale(1 / (c.wide || 1) ** .6, 1)
  if (!/hood|moto/.test(c.hat?.[0])) pair(s => shape(oval(s * 45, -178, 8, 11), skin, {w: 4}))
  shape([[-43, -200], [-44, -172], [-31, -149], [0, -138], [31, -149], [44, -172], [43, -200], [30, -220], [0, -227], [-30, -220]], skin, {w: 5.5, shade: [[24, -220], [60, -220], [50, -140], [8, -134], [32, -166]]})
  faces.eyes(b, {w: c.bald, tilt: -(c.brow || 0)})
  faces.nose()
  if (c.hair) call(mops, [c.hair])
  call(faces, c.face)
  if (c.hat) call(hats, [c.hat])
  call(marks, c.late)
}
const leg = c => {
  shape([[-15, -8, 1], [-17, 20], [-15, 40, 1], [14, 41, 1], [17, 20], [16, -8, 1]], c.legs || DENIM, {shade: [[3, -10], [24, -10], [24, 50], [5, 50]]})
  if (!c.legs) shape([[-7, 10, 1], [8, 9, 1], [9, 23, 1], [-6, 25, 1]], "#8c7a55", {w: 2.4})
  shape([[-16, 36, 1], [16, 35, 1], [19, 46], [30, 53], [28, 63, 1], [-17, 63, 1]], c.shoe || "#5a4334", {w: 4.6})
  line(3, [-16, 57], [28, 57])
  line(2, [-6, 42], [8, 45])
  line(2, [-4, 48], [10, 51])
}
const fist = c => {
  if (c.hand === "mitt") {
    shape([[-14, -15], [8, -22], [26, -10], [27, 10], [10, 20], [-14, 14]], "#8c4430", {w: 5, shade: [[4, 0], [34, -10], [34, 26], [-14, 26]]})
    shape([[-6, -14], [4, -26], [16, -20], [12, -8]], RUST, {w: 4})
    return box(-20, -14, 9, 28, BONE, {w: 3})
  }
  const col = c.hand === "rubber" ? "#7f9f8a" : c.hand === "mitten" ? BROWN : c.skin || SKIN
  shape([[-12, -11], [4, -14], [14, -6], [13, 9], [0, 14], [-12, 10]], col, {w: 3.8})
  for (let i = 0; i < 4; i++) shape(oval(13 - i % 3 * 1.3, -9 + i * 6.3, 7.4, 4.1, 7), col, {w: 2.6})
  shape(oval(1, -12, 8.4, 4.2, 7, -.3), col, {w: 2.8})
}
const arm = c => {
  const t = c.top[0], col = t === "plates" ? DARK : t === "poncho" ? "#a89468" : t === "suit" ? "#6d655c" : t === "bib" || t === "vest" ? c.top[2] : c.top[1]
  if (c.bare) {
    shape([[-10, -15], [24, -15], [56, -11, 1], [56, 11, 1], [24, 14], [-10, 14]], c.skin || SKIN, {w: 5, shade: [[-14, 3], [60, 1], [60, 24], [-14, 24]]})
    if (t !== "vest") shape([[-15, -18], [16, -19, 1], [18, 17, 1], [-14, 17]], col, {w: 4.6})
  } else {
    shape([[-13, -17], [24, -17], [54, -14, 1], [55, 13, 1], [24, 16], [-12, 16]], col, {w: 5, shade: [[-20, 3], [60, 1], [60, 24], [-20, 24]]})
    shape([[46, -15, 1], [57, -15, 1], [58, 14, 1], [47, 14, 1]], col, {w: 3})
    line(2, [16, -8], [22, 2], [18, 9])
  }
  put(68, 0, 1, 0, () => fist(c))
}
SCRAP.parts = id => {
  const c = F[id]
  return {body: b => SCRAP.art("b" + id, () => body(c, b), b), leg: SCRAP.art("l" + id, () => leg(c)), arm: SCRAP.art("a" + id, () => arm(c)), wide: c.wide || 1, tall: c.tall || 1}
}
SCRAP.stand = (c, id, x, y, k, t, {walk = 0, pace = 0, flip = 1, hurt = 0, down = 0, reach = []} = {}) => {
  const p = SCRAP.parts(id), step = Math.sin(walk), bob = pace ? Math.abs(Math.cos(walk)) * 7 * pace : Math.sin(t * 2.3) * 1.4, blink = !down && (t * .31 + id.length * .37) % 1 > .965 ? 1 : 0
  const m = c.getTransform()
  c.save()
  c.translate(x, y)
  if (down) {
    c.rotate(-1.45 * flip)
    c.translate(0, k * 50)
  }
  c.scale(k * flip, k)
  const put = (o, x, y, r = 0, fx = 1, fy = 1) => {
    SCRAP.stamp(c, o, x, y, 1, r, fx, fy)
    if (hurt) SCRAP.stamp(c, o, x, y, 1, r, fx, fy, "#c0452fa0")
  }
  for (const s of [-1, 1]) put(p.leg, s * 23 * p.wide, -60 * p.tall - Math.max(0, s * Math.cos(walk)) * 9 * pace, step * s * .2 * pace, s, p.tall)
  const arm = i => {
    const s = i ? 1 : -1, g = reach[i], sx = s * 47 * p.wide, sy = -126 * p.tall - bob
    let a = (s > 0 ? 1.25 : Math.PI - 1.25) + step * .5 * pace, l = 1
    if (g) {
      const dx = (g.x - x) / k * flip - sx, dy = (g.y - y) / k - sy
      a = Math.atan2(dy, dx)
      l = Math.min(1.35, Math.max(.8, Math.hypot(dx, dy) / 70))
    }
    if (g?.draw) {
      c.save()
      c.setTransform(m)
      g.draw()
      c.restore()
    }
    put(p.arm, sx, sy, a, l, Math.cos(a) < 0 ? -.86 : .86)
  }
  if (reach[0]?.y < y - k * 150) arm(0)
  if (reach[1]?.y < y - k * 150) arm(1)
  put(p.body(blink), 0, -bob, pace ? step * .025 : 0)
  if (!(reach[0]?.y < y - k * 150)) arm(0)
  if (!(reach[1]?.y < y - k * 150)) arm(1)
  c.restore()
}
}
