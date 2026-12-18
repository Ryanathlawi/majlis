COVERS.hall = () => {
  const arch = (r, top, foot = 620) => new Path2D(`M${-r} ${foot}V${top + r * 1.1}C${-r} ${top + r * .5} ${-r * .5} ${top + r * .36} 0 ${top} ${r * .5} ${top + r * .36} ${r} ${top + r * .5} ${r} ${top + r * 1.1}V${foot}Z`), star8 = (c, x, y, r) => {
    for (const a of [0, PI / 4]) { const p = []; for (let i = 0; i < 4; i++) p.push(x + Math.cos(a + i * PI / 2) * r, y + Math.sin(a + i * PI / 2) * r); flat(c, ...p) }
  }
  return press("#0f1c1b", [
    ["#1b3431", c => {
      full(c)
      carve(c, () => {
        c.fill(arch(500, -500))
        for (let y = -500; y < 560; y += 118) for (let x = -1300 + (Math.round(y / 118) & 1) * 59; x < 1340; x += 118) if (Math.abs(x) > 590) star8(c, x, y, 40)
      })
    }, {dry: .9}],
    ["#2c5650", c => {
      for (let y = -500; y < 560; y += 118) for (let x = -1300 + (Math.round(y / 118) & 1) * 59; x < 1340; x += 118) if (Math.abs(x) > 590) star8(c, x, y, 15)
      for (let k = 0; k < 4; k++) for (let i = 0; i < 12 + k * 4; i++) {
        const n = 12 + k * 4, a = PI + (i + .5) / n * PI, r = 150 + k * 84
        c.fill(shape([Math.cos(a) * r, -10 + Math.sin(a) * r * .9, Math.cos(a - .07) * (r + 40), -10 + Math.sin(a - .07) * (r + 40) * .9, Math.cos(a) * (r + 70), -10 + Math.sin(a) * (r + 70) * .9, Math.cos(a + .07) * (r + 40), -10 + Math.sin(a + .07) * (r + 40) * .9]))
      }
    }, {dry: .8}],
    ["#d09a3e", c => {
      c.lineWidth = 13
      c.stroke(arch(540, -526))
      c.lineWidth = 5
      c.stroke(arch(500, -492))
      for (const s of [-1, 1]) for (let y = 120; y < 560; y += 56) flat(c, s * 520, y - 14, s * 520 + 9, y, s * 520, y + 14, s * 520 - 9, y)
      for (let i = 0; i < 15; i++) { const a = PI + (i + .5) / 15 * PI; cut(c, Math.cos(a) * 92, -10 + Math.sin(a) * 92, Math.cos(a) * 138, -10 + Math.sin(a) * 130, 6) }
    }, {dry: .55}]
  ], 25)
}

COVERS.logo = () => press("#0f1c1b", [
  ["#d09a3e", c => {
    const arch = (r, top) => c.fill(new Path2D(`M${-r} 440V${top + r * 1.1}C${-r} ${top + r * .5} ${-r * .5} ${top + r * .36} 0 ${top} ${r * .5} ${top + r * .36} ${r} ${top + r * .5} ${r} ${top + r * 1.1}V440Z`))
    arch(390, -490)
    carve(c, () => arch(312, -384))
    arch(246, -282)
    carve(c, () => arch(172, -178))
    c.fillRect(-470, 440, 940, 60)
  }, {dry: .4}],
  ["#f3e4c3", c => {
    for (let i = 0; i < 9; i++) {
      const a = PI + (i + .5) / 9 * PI
      cut(c, Math.cos(a) * 56, 170 + Math.sin(a) * 56, Math.cos(a) * 130, 170 + Math.sin(a) * 190, 15)
    }
    dot(c, 0, 190, 40)
  }, {dry: .1}]
], 26)
