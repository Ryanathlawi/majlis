COVERS.beam = () => {
  const path = [-1300, 330, -620, 330, -340, -300, 40, -60], tall = [[-620, 330, 1.02], [-340, -300, -.3]]
  return press("#171331", [
    ["#3a2a6b", c => {
      full(c)
      carve(c, () => {
        hatch(c, null, .5, 44, 9, {len: 200, box: 1500, skip: .05})
        dot(c, 40, -10, 300)
      })
    }, {dry: .9}],
    ["#f5e9cc", c => {
      c.lineJoin = "miter"
      c.lineWidth = 34
      c.beginPath()
      for (let i = 0; i < path.length; i += 2) c.lineTo(path[i], path[i + 1])
      c.stroke()
    }, {dry: .5}],
    ["#ef4b5f", c => flat(c, 60, -70, 1320, -560, 1320, -290, 90, -30), {dry: .45}],
    ["#f3b233", c => flat(c, 70, -40, 1320, -250, 1320, 60, 90, 10), {dry: .45}],
    ["#29a6a0", c => flat(c, 60, -10, 1320, 110, 1320, 440, 80, 60), {dry: .45}],
    ["#bfe0d6", c => {
      flat(c, 30, -380, 190, -170, 150, 250, 10, 370, -120, 220, -150, -160)
      flat(c, -190, 20, -104, 110, -96, 330, -190, 380, -270, 290, -268, 110)
      flat(c, 230, 110, 290, 190, 270, 360, 190, 390, 150, 300, 166, 180)
      for (const [x, y, a] of tall) {
        c.save()
        c.translate(x, y)
        c.rotate(a)
        c.fillRect(-120, -20, 240, 40)
        c.restore()
      }
    }, {dry: .3}],
    ["#171331", c => {
      const w = (...p) => line(c, 8, p)
      flat(c, 30, -372, 24, -120, 8, 360, -112, 216, -142, -156)
      flat(c, -190, 28, -180, 130, -190, 372, -262, 286, -260, 114)
      flat(c, 230, 118, 222, 220, 192, 382, 156, 298, 172, 184)
      w(24, -120, 188, -170)
      w(24, -120, 150, 250)
      carve(c, () => {
        hatch(c, null, 1.2, 15, 4, {len: 70, box: 520, y: 80})
        for (let i = 0; i < 3; i++) cut(c, -130 + i * 30, -140 + i * 14, 20, -110 + i * 120, 9)
      })
    }, {dry: .4}],
    ["#f5e9cc", c => {
      for (let i = 0; i < 70; i++) {
        const x = jit(1270), y = jit(530), s = 3 + R() ** 3 * 10
        if (Math.hypot(x - 20, y) > 420) cut(c, x - s, y, x + s, y, s * .4), cut(c, x, y - s, x, y + s, s * .4)
      }
      for (const [x, y, a] of tall) for (let i = 0; i < 7; i++) {
        const b = a - PI * (.2 + i * .1)
        cut(c, x + Math.cos(b) * 60, y + Math.sin(b) * 60, x + Math.cos(b) * (110 + R() * 60), y + Math.sin(b) * (110 + R() * 60), 5)
      }
    }, {dry: .1}]
  ], 7)
}

COVERS.caravan = () => {
  const herd = [[-400, 168, 2.35], [-60, 116, 2.5], [290, 146, 2.35]], place = (c, [x, y, s], fn) => {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    c.translate(-58, -90)
    fn()
    c.restore()
  }
  return press("#f3dcae", [
    ["#e2703a", c => {
      full(c)
      carve(c, () => {
        dot(c, 40, -90, 380)
        for (let i = 0; i < 26; i++) { const x = jit(1250), y = -510 + R() * 420; if (Math.abs(x - 40) > 520) cut(c, x, y, x + 150 + R() * 240, y + jit(5), 6) }
      })
    }, {dry: .6}],
    ["#f0b048", c => {
      dot(c, 40, -90, 350)
      carve(c, () => { for (let i = 0; i < 9; i++) cut(c, -350 + jit(40), 20 + i * 24, 430 + jit(40), 20 + i * 24, 2 + i * .9, jit(6)) })
    }, {dry: .5}],
    ["#a93a35", c => {
      c.fill(shape([-1400, 700, -1400, 40, -1120, -30, -800, 70, -420, 168, -60, 116, 300, 150, 700, 70, 1040, -20, 1400, 60, 1400, 700]))
      carve(c, () => hatch(c, shape([-1400, 60, -1120, -10, -800, 90, -420, 190, -60, 140, 300, 170, 700, 90, 1040, 0, 1400, 80, 1400, 330, -1400, 330]), .1, 24, 5, {len: 150, box: 1400, y: 160}))
    }, {dry: .5}],
    ["#3b1426", c => {
      c.fill(shape([-1400, 700, -1400, 300, -900, 250, -300, 360, 300, 300, 900, 240, 1400, 320, 1400, 700]))
      carve(c, () => { for (let j = 0; j < 9; j++) line(c, 3 + R() * 3, [-1300, 330 + j * 34, -860, 284 + j * 36, -300, 392 + j * 26, 300, 334 + j * 32, 900, 276 + j * 38, 1300, 340 + j * 34]) })
    }, {dry: .4}],
    ["#2a0f1c", c => {
      for (const q of herd) place(c, q, () => c.fill(CAMEL_))
      for (let i = 0; i < 2; i++) line(c, 3.5, [herd[i][0] + 128, herd[i][1] - 178, herd[i + 1][0] - 150, herd[i + 1][1] - 70, herd[i + 1][0] - 98, herd[i + 1][1] - 70])
      c.save()
      c.translate(540, 118)
      c.fill(shape([-26, 0, -24, -86, -32, -118, -12, -134, 18, -132, 30, -108, 22, -60, 30, 0]))
      dot(c, 4, -152, 17, 20)
      c.fill(shape([-18, -152, -10, -178, 14, -178, 26, -156, 24, -120, 8, -134, -14, -126, -26, -110]))
      line(c, 6, [52, 4, 46, -150])
      line(c, 13, [14, -108, 36, -96, 48, -104])
      line(c, 3.5, [-22, -80, -70, -50, -114, -196])
      c.restore()
    }, {dry: .15}],
    ["#e9d3a2", c => {
      for (const q of herd) place(c, q, () => {
        flat(c, 28, 34, 72, 33, 76, 60, 26, 60)
        for (let i = 0; i < 7; i++) cut(c, 29 + i * 7, 60, 28 + i * 7, 70, 1.3)
      })
    }, {dry: .15}],
    ["#b3262c", c => {
      for (const q of herd) place(c, q, () => {
        for (let i = 0; i < 5; i++) flat(c, 32 + i * 9, 41, 36 + i * 9, 46, 32 + i * 9, 51, 28 + i * 9, 46)
        flat(c, 28, 54, 74, 54, 75, 57, 27, 57)
        flat(c, 34, 33, 40, 18, 58, 16, 66, 32)
      })
    }, {dry: .15, rough: .6}]
  ], 8)
}

const FACE = [
  ["#f2e2ba", c => c.fill(shape([-160, 60, -90, 50, -20, 110, 0, 200, -40, 300, -120, 360, -150, 260])), {dry: .1}],
  ["#3a1d1a", c => {
    c.fill(shape([-128, -300, -10, -352, 126, -322, 226, -220, 270, -70, 320, 110, 430, 320, 560, 620, -330, 620, -250, 420, -186, 250, -176, 120, -214, 40, -226, -60, -206, -190]))
    c.fill(shape([-196, -206, -290, -214, -372, -160, -406, -70, -396, -14, -366, -54, -316, -92, -250, -92, -206, -60]))
    carve(c, () => {
      for (let j = 0; j < 11; j++) for (let i = 0; i < 6 + j; i++) {
        const y = -10 + j * 54 + jit(8), x = -150 + i * 66 + (j % 2) * 33 + j * 5 + jit(8)
        cut(c, x, y, x + 14, y + 46, 8, 10)
        cut(c, x + 30, y, x + 14, y + 46, 5, -8)
      }
      for (let i = 0; i < 42; i++) { const a = -2.5 + R() * 2.5, r = 130 + R() * 150; cut(c, 20 + Math.cos(a) * r, -90 + Math.sin(a) * r, 20 + Math.cos(a + .26) * (r + 14), -90 + Math.sin(a + .26) * (r + 14), 4.4, 6) }
      c.fill(shape([-150, 70, -96, 60, -44, 110, -24, 190, -60, 280, -130, 350, -164, 372, -150, 260, -156, 150]))
    })
  }, {dry: .35}],
  ["#3a1d1a", c => {
    for (let i = 0; i < 20; i++) { const y = 70 + i * 15; cut(c, -150 + jit(40), y, -130 + jit(40), y + 34, 8, 6) }
    c.fill(shape([-120, -60, -96, 20, -112, 110, -140, 170, -152, 100, -156, 10]))
  }, {dry: .2}],
  ["#f2a92f", c => {
    c.fill(shape([-206, -196, -272, -200, -300, -150, -270, -96, -214, -82, -196, -140]))
    dot(c, -92, -148, 62, 58)
  }, {dry: .2}],
  ["#1a0d10", c => {
    dot(c, -98, -146, 43, 42)
    flat(c, -190, -216, -60, -232, 20, -190, -50, -206, -180, -190)
    dot(c, -250, -152, 12, 7, .5)
  }, {dry: .05}],
  ["#f7ecd2", c => {
    dot(c, -112, -162, 12)
    cut(c, -386, -64, -330, -160, 7, -14)
  }, {dry: 0, rough: .6}]
]
COVERS.falcon = () => press("#e9d5a6", [
  ["#3f8d8f", c => {
    full(c)
    carve(c, () => {
      dot(c, 70, -60, 420)
      for (let i = 0; i < 30; i++) { const x = jit(1260), y = jit(520); if (Math.abs(x - 70) > 520) cut(c, x, y, x + 120 + R() * 220, y + jit(8), 5) }
    })
  }, {dry: .6}],
  ["#d9603b", c => {
    for (const [x, w, hh] of [[-1120, 130, 420], [-900, 96, 300], [-700, 150, 500], [760, 140, 460], [960, 100, 330], [1120, 150, 540]]) {
      c.fillRect(x - w / 2, 560 - hh, w, hh)
      for (let i = -1; i <= 1; i++) flat(c, x + i * w * .4 - 12, 560 - hh, x + i * w * .4 + 12, 560 - hh, x + i * w * .4, 530 - hh)
      carve(c, () => {
        for (let i = -1; i <= 1; i++) { c.beginPath(); c.roundRect(x + i * w * .28 - 11, 590 - hh, 22, 92, 11); c.fill() }
        for (let j = 0; j < 4; j++) c.fillRect(x - w / 2, 706 - hh + j * 60, w, 6)
      })
    }
  }, {dry: .5}],
  ...FACE
], 9)
COVERS.falcon.plates = FACE

COVERS.sadu = () => {
  const q = 13, ink = {r: "#b3202c", k: "#1c1214", w: "#f1e3c4", o: "#dd7a2a"}, tri = (x, n) => Math.abs((x % n + n) % n - n / 2)
  const tone = (x, y) => {
    const b = Math.abs(y)
    if (b < 13) return tri(x, 26) + b < 5 ? "k" : tri(x, 26) + b < 8 ? "w" : tri(x, 26) + b < 13 ? "r" : tri(x + 13, 26) + b < 8 ? "o" : "k"
    if (b === 13 || b === 14) return "w"
    if (b < 18) return x % 4 < 2 ? "k" : "r"
    if (b === 18) return "w"
    if (b < 27) return tri(x, 14) < (b - 18) * .8 ? "w" : "k"
    if (b === 27) return "o"
    if (b < 31) return (x + b & 3) < 2 ? "r" : "o"
    if (b === 31) return "w"
    return tri(x + 4, 18) + Math.abs(b - 37) < 6 ? "o" : "r"
  }
  return press("#120b0d", Object.entries(ink).map(([k, color], n) => [color, c => {
    for (let y = -42; y <= 42; y++) for (let x = -99; x <= 99; x++) {
      if (tone(x + 200 * 91, y) !== k) continue
      const X = x * q + jit(1.6), Y = y * q + jit(1.2), s = y % 2 ? 1 : -1
      c.lineWidth = 8.6 + jit(1.6)
      c.beginPath()
      c.moveTo(X - 4.5, Y - 2.4 * s)
      c.lineTo(X + 4.5, Y + 2.4 * s)
      c.stroke()
    }
    if (k === "w") for (let i = 0; i < 7; i++) {
      const x = jit(1200), y = jit(500)
      line(c, 4, [x, y, x + 24, y + 18, x + 12, y + 44, x + 40 + jit(16), y + 60])
    }
  }, {dry: .45, rough: 1.1}]), 10)
}

COVERS.double = () => {
  const type = (c, n, x, y, px, a = 0, font = "Rockwell Extra Bold, Rockwell, Georgia") => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    c.font = `900 ${px}px ${font}`
    c.textAlign = "center"
    c.textBaseline = "alphabetic"
    const m = c.measureText(n)
    c.fillText(n, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2)
    c.restore()
  }
  return press("#efe3c6", [
    ["#1f6f5c", c => {
      full(c)
      carve(c, () => {
        c.fillRect(-500, -500, 1000, 1000)
        for (const s of [-1, 1]) for (const [n, x, y, p, a] of [["16", 760, -260, 420, -.08], ["32", 1050, 240, 460, .1], ["64", 700, 330, 260, .05]]) type(c, n, x * s, y * (s > 0 ? 1 : -1), p, a * s)
      })
    }, {dry: .8}],
    ["#e8a52c", c => type(c, "4", -130, -60, 900, -.07), {dry: .8, mul: 1}],
    ["#d63c2e", c => type(c, "2", 170, 70, 900, .05), {dry: .8, mul: 1}],
    ["#1b1a1c", c => {
      type(c, "8", -330, 330, 250, .04)
      type(c, "2048", 260, -404, 130, 0)
      c.lineWidth = 12
      c.strokeRect(-478, -478, 956, 956)
      c.fillRect(-210, 400, 640, 10)
      c.fillRect(-210, 424, 640, 24)
    }, {dry: .5}]
  ], 11)
}

COVERS.carrom = () => press("#e3b878", [
  ["#c98a47", c => {
    for (let j = 0; j < 60; j++) {
      const p = []
      for (let x = -1400; x <= 1400; x += 160) p.push(x, -560 + j * 19 + Math.sin(x / 420 + j * .13) * 16 + jit(3))
      rope(c, 4 + R() * 3, p)
    }
  }, {dry: .9}],
  ["#8e2b25", c => {
    c.lineWidth = 12
    for (const r of [196, 168]) { c.beginPath(); c.arc(0, -60, r, 0, 7); c.stroke() }
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4
      c.fill(shape([Math.cos(a) * 24, -60 + Math.sin(a) * 24, Math.cos(a - .24) * 90, -60 + Math.sin(a - .24) * 90, Math.cos(a) * 156, -60 + Math.sin(a) * 156, Math.cos(a + .24) * 90, -60 + Math.sin(a + .24) * 90]))
    }
    for (const y of [350, 420]) c.fillRect(-1300, y, 2600, 8)
    for (const x of [-640, 640]) { dot(c, x, 389, 32) }
  }, {dry: .5}],
  ["#1d1416", c => {
    for (const x of [-1, 1]) {
      c.beginPath()
      c.arc(x * 1290, -540, 150, 0, 7)
      c.fill()
    }
    for (const [x, y] of [[-250, -220], [-110, -330], [210, -250], [330, -60], [-310, 40], [650, -330], [-720, -170], [90, -190], [900, 60], [-980, 190]]) dot(c, x + 9, y + 11, 54)
    for (const [x, y] of [[30, -400], [-20, -80], [300, -380], [-440, -120], [-560, 160], [760, -120], [-860, -350], [1010, 260]]) dot(c, x + 9, y + 11, 54)
    dot(c, 160, 20, 58)
    dot(c, 64, 208, 84)
  }, {dry: .2}],
  ["#f3e4c3", c => {
    for (const [x, y] of [[30, -400], [-20, -80], [300, -380], [-440, -120], [-560, 160], [760, -120], [-860, -350], [1010, 260]]) {
      dot(c, x, y, 52)
      carve(c, () => { for (const r of [38, 22]) { c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke() } })
    }
    for (const [x, y] of [[-250, -220], [-110, -330], [210, -250], [330, -60], [-310, 40], [650, -330], [-720, -170], [90, -190], [900, 60], [-980, 190]]) for (const r of [38, 22]) { c.lineWidth = 3.4; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke() }
  }, {dry: .25}],
  ["#d5392c", c => {
    dot(c, 150, 8, 54)
    carve(c, () => { for (const r of [40, 24]) { c.lineWidth = 4; c.beginPath(); c.arc(150, 8, r, 0, 7); c.stroke() } })
  }, {dry: .25}],
  ["#f3e4c3", c => {
    for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * .2; cut(c, 56 + Math.cos(a) * 100, 190 + Math.sin(a) * 100, 56 + Math.cos(a) * (150 + R() * 60), 190 + Math.sin(a) * (150 + R() * 60), 7) }
  }, {dry: .2}],
  ["#2c6e73", c => {
    dot(c, 56, 196, 78)
    carve(c, () => {
      c.lineWidth = 5
      c.beginPath()
      c.arc(56, 196, 60, 0, 7)
      c.stroke()
      for (let i = 0; i < 8; i++) cut(c, 56, 196, 56 + Math.cos(i * .785) * 50, 196 + Math.sin(i * .785) * 50, 9)
    })
  }, {dry: .25}],
  ["#8f5433", c => {
    c.save()
    c.translate(20, 430)
    c.rotate(.06)
    c.fill(shape([-120, 260, -150, 90, -140, -10, -70, -56, 40, -50, 118, -10, 136, 90, 110, 260]))
    line(c, 50, [66, -10, 92, -100, 52, -152])
    line(c, 52, [-70, 10, -76, -90, 14, -134])
    line(c, 50, [-120, 40, -150, -40, -110, -92])
    line(c, 46, [112, 30, 158, -40, 150, -104])
    c.restore()
  }, {dry: .4}],
  ["#3a1d18", c => {
    c.save()
    c.translate(20, 430)
    c.rotate(.06)
    for (const p of [[40, -20, 66, -90, 34, -126], [-40, -10, -48, -70, 0, -104], [-96, 10, -118, -40, -92, -70], [96, 20, 130, -30, 126, -76]]) cut(c, p[0], p[1], p[2], p[3], 5, 4)
    for (const [x, y, a] of [[50, -156, -.5], [14, -138, .4], [-108, -94, .3], [150, -108, 0]]) dot(c, x, y, 11, 8, a)
    for (let i = 0; i < 16; i++) cut(c, -100 + i * 14, 30 + jit(20), -104 + i * 14, 100 + jit(30), 3)
    c.restore()
  }, {dry: .3}]
], 12)

COVERS.case = () => {
  const ridge = (c, r, w) => {
    const p = []
    for (let i = 0; i <= 50; i++) {
      const a = i / 50 * PI * 2 + 1.3
      p.push(Math.cos(a) * r * .78 + Math.sin(r / 40) * 8, Math.sin(a) * r * (Math.sin(a) > 0 ? 1.06 : 1) + (noise(Math.cos(a) * 3 + 20, Math.sin(a) * 3 + r / 70) - .5) * r * .34)
    }
    for (let i = 0; i < p.length / 2 - 1; i++) {
      if (noise(i * .9, r) > .84 && r > 90) continue
      c.lineWidth = w * (.75 + noise(i * .4, r / 9) * .6)
      c.beginPath()
      c.moveTo(p[i * 2], p[i * 2 + 1])
      c.lineTo(p[i * 2 + 2], p[i * 2 + 3])
      c.stroke()
    }
  }
  return press("#e8d8b0", [
    ["#24272f", c => {
      full(c)
      carve(c, () => {
        c.save()
        c.rotate(-.07)
        flat(c, -450, -640, 470, -640, 450, 640, -470, 640)
        c.restore()
        c.save()
        c.translate(-930, 90)
        c.rotate(.13)
        flat(c, -230, -170, 230, -170, 230, 170, -230, 170)
        c.restore()
        c.save()
        c.translate(930, -70)
        c.rotate(-.1)
        flat(c, -240, -190, 240, -190, 240, 190, -240, 190)
        c.restore()
      })
    }, {dry: .9}],
    ["#8b9aa0", c => {
      c.save()
      c.translate(-930, 90)
      c.rotate(.13)
      flat(c, -206, -146, 206, -146, 206, 110, -206, 110)
      carve(c, () => {
        flat(c, -150, 110, -150, -40, -90, -100, -20, -40, -20, 110)
        flat(c, 10, 110, 10, -80, 150, -80, 150, 110)
        hatch(c, null, 0, 16, 3, {len: 80, box: 240, skip: .5})
      })
      c.restore()
      c.save()
      c.translate(930, -70)
      c.rotate(-.1)
      flat(c, -214, -164, 214, -164, 214, 120, -214, 120)
      carve(c, () => {
        dot(c, 0, -50, 58, 68)
        c.fill(shape([-120, 120, -90, 40, 0, 22, 90, 40, 120, 120]))
      })
      c.restore()
    }, {dry: .7}],
    ["#1c1a22", c => {
      for (let r = 62; r < 420; r += 25) ridge(c, r, 11)
      c.save()
      c.translate(930, -70)
      c.rotate(-.1)
      c.fill(shape([-66, -30, -70, -110, 0, -138, 70, -110, 66, -30, 90, 40, 40, 24, 46, -60, 0, -90, -46, -60, -40, 24, -90, 40]))
      c.restore()
      for (let i = 0; i < 4; i++) c.fillRect(-400, 452 + i * 24, 300 + R() * 360, 7)
    }, {dry: .75}],
    ["#1c1a22", c => {
      dot(c, 0, -22, 34)
      flat(c, -14, -10, 14, -10, 30, 64, -30, 64)
    }, {dry: .15}],
    ["#c9342b", c => {
      line(c, 7, [-930, -60, -600, 40, -300, -40, 0, -20])
      line(c, 7, [0, -20, 300, -190, 600, -170, 930, -230])
      line(c, 7, [0, -20, 120, 300, 560, 420, 900, 620])
      for (const [x, y] of [[-930, -62], [930, -232]]) dot(c, x, y, 22)
      c.save()
      c.translate(300, 330)
      c.rotate(-.24)
      c.lineWidth = 12
      c.strokeRect(-150, -52, 300, 104)
      c.lineWidth = 5
      c.strokeRect(-132, -36, 264, 72)
      c.font = "700 66px Arial"
      c.textAlign = "center"
      c.fillText("سري", 0, 18)
      c.restore()
    }, {dry: .7}],
    ["#f6edd4", c => { for (const [x, y] of [[-936, -70], [924, -240]]) dot(c, x, y, 6) }, {dry: 0}]
  ], 13)
}

COVERS.word = () => {
  const L_ = [["ق", -330, -250, -.12], ["م", -110, -330, .08], ["ر", 130, -300, -.06], ["ح", 350, -210, .14], ["ن", 300, 30, -.1], ["س", 90, 110, .09], ["ل", 60, 330, -.05]], side = [["ب", -760, -220, .2], ["د", -980, 140, -.14], ["ك", -640, 260, .1], ["ت", 740, 330, -.16], ["ه", 980, -20, .12], ["ف", 760, -330, -.1], ["ي", -1130, -330, .1], ["ط", 1160, 340, .15]]
  const col = ["#d8452f", "#e9a62f", "#2b7f7a", "#26364f"], all = [...L_, ...side], block = (c, [, x, y, a], s = 104) => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    flat(c, -s, -s, s, -s, s, s, -s, s)
    c.restore()
  }
  return press("#f1e4c8", [
    ["#e2cfa4", c => hatch(c, null, .4, 40, 12, {len: 240, box: 1500}), {dry: .9}],
    ["#2a1c1a", c => all.forEach(q => block(c, [0, q[1] + 16, q[2] + 18, q[3]])), {dry: .4}],
    ...col.map((k, i) => [k, c => {
      all.forEach((q, j) => {
        if (j % 4 !== i) return
        block(c, q)
        carve(c, () => {
          c.save()
          c.translate(q[1], q[2])
          c.rotate(q[3])
          c.lineWidth = 5
          c.strokeRect(-88, -88, 176, 176)
          c.restore()
        })
      })
    }, {dry: .6}]),
    ["#f8efd8", c => all.forEach(q => {
      c.save()
      c.translate(q[1], q[2])
      c.rotate(q[3])
      c.font = "700 150px Aldhabi, 'Arabic Typesetting', 'Segoe UI'"
      c.font = "700 128px 'Segoe UI'"
      c.textAlign = "center"
      c.textBaseline = "alphabetic"
      const m = c.measureText(q[0])
      c.fillText(q[0], (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2)
      c.restore()
    }), {dry: .3}]
  ], 14)
}

COVERS.paint = () => {
  const arch = (r, hh) => [-r, 620, -r, hh, -r * .92, hh - r * .5, -r * .5, hh - r * 1.02, 0, hh - r * 1.34, r * .5, hh - r * 1.02, r * .92, hh - r * .5, r, hh, r, 620]
  const stroke = (c, p, w, n = 26) => {
    for (let i = 0; i < n; i++) {
      const o = (i / (n - 1) - .5) * w, q = p.map((v, k) => v + (k % 2 ? -Math.abs(o) * .2 + o * -.55 : (p[k] > 0 ? 1 : -1) * o * Math.min(1, Math.abs(p[k]) / 70)) + jit(1.4))
      line(c, w / n * (.8 + R() * .9), q)
    }
  }
  return press("#f3e8cf", [
    ["#e8d6ae", c => hatch(c, null, -.5, 34, 12, {len: 260, box: 1500}), {dry: .9}],
    ["#1f6f78", c => { stroke(c, arch(430, 120), 118); dot(c, -860, 260, 120, 90, .4); for (let i = 0; i < 14; i++) dot(c, -860 + jit(260), 260 + jit(200), 6 + R() * 18) }, {dry: .95}],
    ["#e7a22d", c => { stroke(c, arch(292, 140), 112); dot(c, 880, -230, 110, 130, .2); for (let i = 0; i < 14; i++) dot(c, 880 + jit(260), -230 + jit(230), 6 + R() * 18) }, {dry: .95}],
    ["#d3412f", c => { stroke(c, arch(160, 170), 108); dot(c, 820, 330, 130, 90, -.3); for (let i = 0; i < 16; i++) dot(c, 820 + jit(260), 330 + jit(170), 6 + R() * 20); dot(c, -900, -290, 84, 96) }, {dry: .95}],
    ["#2a1b1d", c => {
      c.save()
      c.translate(160, 330)
      c.rotate(.62)
      c.fill(shape([0, 20, -34, -50, -38, -110, -22, -140, 22, -140, 38, -110, 34, -50]))
      c.fill(shape([-15, -216, -21, -330, -9, -640, 9, -640, 21, -330, 15, -216]))
      c.restore()
    }, {dry: .4}],
    ["#b9bcae", c => {
      c.save()
      c.translate(160, 330)
      c.rotate(.62)
      flat(c, -24, -136, 24, -136, 17, -226, -17, -226)
      c.restore()
    }, {dry: .2}],
    ["#2a1b1d", c => {
      c.save()
      c.translate(160, 330)
      c.rotate(.62)
      for (const y of [-156, -206]) c.fillRect(-24, y, 48, 5)
      c.restore()
    }, {dry: .1}],
    ["#d3412f", c => {
      c.save()
      c.translate(160, 330)
      c.rotate(.62)
      c.fill(shape([0, 26, -32, -44, -20, -70, 4, -50, 22, -74, 33, -44]))
      c.restore()
    }, {dry: .3}]
  ], 15)
}
