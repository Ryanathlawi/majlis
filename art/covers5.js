COVERS.camp = () => {
  const tongue = (x, w, h) => [x - w, 250, x - w * 1.15, 110, x - w * .4, -h * .35, x + w * .1, -h, x + w * .3, -h * .42, x + w * 1.1, 90, x + w * .9, 250]
  const stars = [[-690, -400], [-540, -452], [-420, -396], [-300, -340], [-246, -226], [-60, -206], [-30, -330]]
  return press("#152247", [
    ["#20356b", c => hatch(c, null, 0, 30, 10, {len: 420, box: 1500}), {dry: .9}],
    ["#4b2d4d", c => c.fill(shape([-1400, 130, -900, 70, -420, 120, 80, 60, 620, 110, 1000, 40, 1400, 100, 1400, 640, -1400, 640])), {dry: .5}],
    ["#1a1020", c => c.fill(shape([-1400, 250, -800, 220, -200, 250, 400, 222, 1400, 250, 1400, 640, -1400, 640])), {dry: .3}],
    ["#f4e2b4", c => {
      for (let i = 0; i < 90; i++) dot(c, jit(1280), -500 + R() * 460, 1.5 + R() ** 4 * 7)
      stars.forEach(([x, y]) => dot(c, x, y, 13))
      c.lineWidth = 4
      for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]) line(c, 4, [...stars[a], ...stars[b]])
    }, {dry: .2}],
    ["#d3412f", c => {
      for (const [x, w, h] of [[-120, 120, 190], [120, 130, 230], [0, 150, 330]]) c.fill(shape(tongue(x, w, h)))
    }, {dry: .5}],
    ["#f08a3c", c => { for (const [x, w, h] of [[-84, 78, 90], [86, 84, 110], [0, 104, 200]]) c.fill(shape(tongue(x, w, h))) }, {dry: .4}],
    ["#f9d98a", c => {
      c.fill(shape(tongue(4, 58, 60)))
      for (let i = 0; i < 22; i++) dot(c, jit(240), -190 - R() * 260, 3 + R() * 6)
    }, {dry: .3}],
    ["#8f5433", c => {
      for (const a of [-.34, .3, -.06]) {
        c.save()
        c.translate(0, 292)
        c.rotate(a)
        flat(c, -260, -26, 260, -26, 260, 26, -260, 26)
        c.restore()
      }
    }, {dry: .5}],
    ["#e7a22d", c => {
      c.save()
      c.translate(560, 420)
      c.scale(3.7, 3.7)
      c.fill(new Path2D("M-18 0C-34-14-30-40-14-50L-9-66C-14-72-10-82 0-84V-94H4V-84C14-82 16-72 11-66L15-52 48-62 44-50 20-32C28-18 26-6 18 0Z"))
      c.lineWidth = 6
      c.beginPath()
      c.arc(-24, -36, 18, 1.2, 4.6)
      c.stroke()
      c.restore()
    }, {dry: .4}],
    ["#1a1020", c => {
      c.save()
      c.translate(560, 420)
      c.scale(3.7, 3.7)
      for (const y of [-52, -30, -14]) c.fillRect(-22, y, 40, 2)
      c.restore()
      for (let i = 0; i < 12; i++) dot(c, -330 + i * 60, 372 + Math.sin(i * 2.1) * 12, 40, 28)
    }, {dry: .2}]
  ], 71)
}
COVERS.sand = () => {
  const ring = (c, x, y, from, n, w) => {
    for (let i = 0; i < n; i++) {
      const p = [], r = from + i * 44
      for (let j = 0; j <= 40; j++) p.push(x + Math.cos(j / 40 * PI * 2) * r * 1.08, y + Math.sin(j / 40 * PI * 2) * r * .92)
      line(c, w, p)
    }
  }
  const combed = (c, w, o) => {
    for (let i = -14; i < 15; i++) {
      const p = []
      for (let x = -1320; x <= 1320; x += 60) {
        const d = Math.hypot((x + 120) / 1.08, (i * 44 + o + 20) / .92)
        p.push(x, i * 44 + o + Math.sin(x / 260) * 34 + (d < 430 ? (i * 44 + 20 < 0 ? -1 : 1) * (430 - d) * .9 : 0))
      }
      line(c, w, p)
    }
  }
  return press("#e2c08a", [
    ["#c99a5d", c => combed(c, 15, 0), {dry: .8}],
    ["#f3dfb4", c => combed(c, 9, -15), {dry: .8}],
    ["#e2c08a", c => dot(c, -120, -20, 440, 380), {dry: 0}],
    ["#c99a5d", c => ring(c, -120, -20, 190, 6, 15), {dry: .7}],
    ["#f3dfb4", c => ring(c, -124, -28, 178, 6, 8), {dry: .7}],
    ["#8f6a42", c => c.fill(shape([-260, 60, -180, 112, -40, 118, 80, 80, 110, 20, 60, 90, -120, 130])), {dry: .3}],
    ["#3a3a40", c => c.fill(shape([-280, 10, -256, -90, -170, -150, -50, -156, 50, -100, 86, -10, 40, 70, -80, 96, -210, 78])), {dry: .4}],
    ["#7e8288", c => c.fill(shape([-250, -30, -220, -100, -150, -136, -60, -136, 10, -100, -60, -96, -150, -70, -210, -10])), {dry: .9}],
    ["#1f6f78", c => c.fill(shape([1400, -640, 560, -640, 640, -470, 590, -300, 720, -160, 700, 20, 840, 170, 820, 330, 980, 460, 1000, 640, 1400, 640])), {dry: .5}],
    ["#fbf1d8", c => {
      line(c, 34, [560, -640, 640, -470, 590, -300, 720, -160, 700, 20, 840, 170, 820, 330, 980, 460, 1000, 640])
      for (let i = 0; i < 60; i++) dot(c, 640 + R() * 620, -520 + R() * 1060, 3 + R() * 8)
    }, {dry: .5}],
    ["#d3412f", c => {
      c.save()
      c.translate(420, 300)
      for (let i = 0; i < 5; i++) {
        c.rotate(PI * .4)
        c.fill(shape([-30, 0, -16, -110, 0, -140, 16, -110, 30, 0]))
      }
      c.restore()
    }, {dry: .6}]
  ], 72)
}
COVERS.dots = () => {
  const S = 108, art = ["............", "...44444....", "..4444444...", ".444444444..", ".444111444..", ".44111111444", ".4111211144.", "331111111...", ".3.11111....", "..3111111...", "...111111111", "...111111111"]
  const each = (c, fn) => { for (let y = 0; y < 12; y++) for (let x = 0; x < 26; x++) fn(x * S - 1400, y * S - 640, art[y][x - 7] || ".", x, y) }
  const inked = (x, y) => x + y * .5 < 17.5
  const tile = k => c => each(c, (x, y, q, i, j) => q === k && inked(i, j) && flat(c, x + 4, y + 4, x + S - 4, y + 4, x + S - 4, y + S - 4, x + 4, y + S - 4))
  return press("#f3e8cf", [
    ["#1f6f78", tile("."), {dry: .6}],
    ["#f3c14e", tile("4"), {dry: .6}],
    ["#3a2214", tile("1"), {dry: .4}],
    ["#d3412f", tile("3"), {dry: .5}],
    ["#fbf1d8", tile("2"), {dry: .1}],
    ["#b89f78", c => {
      for (let i = 0; i <= 26; i++) line(c, 4, [i * S - 1400, -640, i * S - 1400, 640])
      for (let i = 0; i <= 12; i++) line(c, 4, [-1400, i * S - 640, 1400, i * S - 640])
    }, {dry: .4}],
    ["#3a2214", c => {
      c.font = "700 46px Georgia,serif"
      c.textAlign = "center"
      c.textBaseline = "middle"
      each(c, (x, y, q, i, j) => inked(i, j) || c.fillText({".": 1, 4: 2, 1: 3, 3: 4, 2: 5}[q], x + S / 2 + jit(3), y + S / 2 + jit(3)))
    }, {dry: .3}],
    ["#d3412f", c => {
      c.save()
      c.translate(560, -40)
      c.rotate(.5)
      c.fill(shape([0, 120, -46, 40, -40, -20, 40, -20, 46, 40]))
      c.restore()
    }, {dry: .4}],
    ["#8f5433", c => {
      c.save()
      c.translate(560, -40)
      c.rotate(.5)
      c.fill(shape([-26, -90, -34, -240, -10, -520, 10, -520, 34, -240, 26, -90]))
      c.restore()
    }, {dry: .5}],
    ["#8a8d86", c => {
      c.save()
      c.translate(560, -40)
      c.rotate(.5)
      flat(c, -40, -14, 40, -14, 28, -96, -28, -96)
      c.restore()
    }, {dry: .3}]
  ], 73)
}

COVERS.mars = () => press("#14070b", [
  ["#f3e6c8", c => {
    for (let i = 0; i < 260; i++) dot(c, -1280 + R() * 2560, -540 + R() * 760, 2 + R() * 5)
  }, {dry: .1}],
  ["#c2431f", c => {
    dot(c, 380, 700, 980, 620)
    dot(c, -1500, 900, 900, 700)
  }, {dry: .5}],
  ["#7a2414", c => {
    for (const [x, y, r] of [[120, 260, 70], [520, 200, 46], [760, 330, 90], [-180, 420, 60], [330, 400, 34], [-900, 330, 80], [1000, 180, 50]]) dot(c, x, y, r, r * .45)
  }, {dry: .4}],
  ["#3c6fb6", c => dot(c, -330, -300, 92)],
  ["#e8321c", c => {
    dot(c, -330, -300, 40)
    c.lineWidth = 12
    c.beginPath()
    c.arc(-330, -300, 120, 0, PI * 2)
    c.stroke()
  }, {dry: .15}],
  ["#14070b", c => dot(c, -330, -300, 15)],
  ["#f2a33a", c => {
    c.save()
    c.translate(40, 60)
    c.rotate(.42)
    flat(c, -55, 150, 55, 150, 85, 270, 0, 380, -85, 270)
    c.restore()
  }, {dry: .3}],
  ["#efe7d4", c => {
    c.save()
    c.translate(40, 60)
    c.rotate(.42)
    flat(c, -70, 150, 70, 150, 70, -230, 40, -330, 0, -380, -40, -330, -70, -230)
    flat(c, -70, 60, -150, 170, -70, 150)
    flat(c, 70, 60, 150, 170, 70, 150)
    c.restore()
  }, {dry: .2}],
  ["#1d6b44", c => {
    c.save()
    c.translate(40, 60)
    c.rotate(.42)
    flat(c, -70, -150, 70, -150, 70, -118, -70, -118)
    dot(c, 0, -40, 24)
    c.restore()
  }, {dry: .15}],
  ["#b52a18", c => {
    c.save()
    c.translate(40, 60)
    c.rotate(.42)
    flat(c, -70, 60, -150, 170, -70, 150)
    flat(c, 70, 60, 150, 170, 70, 150)
    c.restore()
  }, {dry: .2}]
], 74)
