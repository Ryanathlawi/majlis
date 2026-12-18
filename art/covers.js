const CAMEL_ = new Path2D("M8 90 14 56Q14 42 28 38 38 18 50 18 62 18 69 38 78 44 84 39 89 30 89 16 91 7 100 7L113 11Q113 18 104 18L100 20Q100 45 88 54 83 60 80 60L82 90H76L70 62Q50 66 33 61L29 90H23L23 62 14 90Z")

COVERS.train = () => {
  const deck = 262, cars = [[-470, 220], [-236, 220], [-2, 220]]
  return press("#1b2a4e", [
    ["#2a4067", c => {
      for (let i = 0; i < 5; i++) c.fill(shape([-1400, 600, -1300, 150 + i * 50, -900, 90 + jit(50) + i * 55, -420, 190 + i * 50, 80, 120 + jit(40) + i * 56, 620, 200 + i * 46, 1000, 100 + i * 55, 1400, 190 + i * 40, 1400, 600]))
      carve(c, () => hatch(c, null, .06, 26, 3.5, {len: 170}))
    }, {dry: .9}],
    ["#f0dfb8", c => {
      dot(c, 60, -120, 356)
      for (let i = 0; i < 90; i++) {
        const x = jit(1270), y = -530 + R() * 560, s = 2 + R() ** 3 * 8
        if (Math.hypot(x - 60, y + 120) > 400) cut(c, x - s, y, x + s, y, s * .5), cut(c, x, y - s * 1.4, x, y + s * 1.4, s * .4)
      }
      carve(c, () => {
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * PI * 2, r = i % 3 ? 300 : 278
          cut(c, 60 + Math.cos(a) * 328, -120 + Math.sin(a) * 328, 60 + Math.cos(a) * r, -120 + Math.sin(a) * r, i % 3 ? 7 : 13)
        }
        for (let i = 0; i < 46; i++) {
          const a = .1 + i * .036, q = 190 + R() * 60
          cut(c, 60 + Math.cos(a) * 346, -120 + Math.sin(a) * 346, 60 + Math.cos(a + .1) * q, -120 + Math.sin(a + .1) * q, 4.5, 12)
        }
      })
    }, {dry: .55}],
    ["#1b2a4e", c => {
      c.save()
      c.translate(60, -120)
      cut(c, -30, 2, 178, 8, 13)
      cut(c, -26, 44, 190, -192, 8)
      dot(c, 0, 0, 17)
      c.restore()
    }, {dry: .1}],
    ["#8fa6b8", c => {
      const s = [330, 70, 300, 10, 340, -60, 296, -120, 350, -190, 440, -210, 470, -290, 590, -300, 660, -380, 800, -370, 900, -450, 1080, -420, 1290, -500, 1290, -330, 1120, -320, 1020, -250, 860, -270, 760, -190, 640, -200, 590, -110, 470, -110, 440, -20, 372, 0, 366, 70]
      c.fill(shape(s.map((v, i) => i % 2 ? v + 30 : v * -1 + 40)))
      carve(c, () => {
        for (let i = 0; i < 40; i++) {
          const t = R(), x = -(330 + t * 900) + 40, y = 20 - t * 420 + jit(60)
          cut(c, x, y, x - 60 - R() * 90, y - 10 + jit(30), 5, 26)
        }
      })
    }, {dry: .9, mul: 0}],
    ["#0c1226", c => {
      c.fillRect(-1290, deck, 2580, 34)
      for (let x = -1400; x < 1400; x += 236) {
        c.beginPath()
        c.rect(x, deck, 236, 400)
        c.moveTo(x + 206, 600)
        c.lineTo(x + 206, deck + 150)
        c.arc(x + 118, deck + 150, 88, 0, PI, true)
        c.lineTo(x + 30, 600)
        c.closePath()
        c.fill("evenodd")
      }
      for (const [x, w] of cars) {
        c.beginPath()
        c.roundRect(x + 170, deck - 122, w, 98, [20, 20, 4, 4])
        c.fill()
        for (const k of [40, 74, 150, 184]) dot(c, x + 170 + k, deck - 16, 17)
        c.fillRect(x + 150, deck - 38, 260, 9)
      }
      const e = -300
      c.fillRect(e - 212, deck - 84, 250, 46)
      c.beginPath()
      c.roundRect(e - 238, deck - 110, 176, 74, [34, 8, 4, 34])
      c.fill()
      flat(c, e - 72, deck - 156, e + 36, deck - 162, e + 36, deck - 30, e - 62, deck - 30)
      flat(c, e - 92, deck - 170, e + 54, deck - 176, e + 54, deck - 158, e - 92, deck - 154)
      flat(c, e - 204, deck - 106, e - 172, deck - 106, e - 164, deck - 176, e - 212, deck - 176)
      dot(c, e - 124, deck - 112, 22, 20)
      flat(c, e - 240, deck - 44, e - 290, deck - 2, e - 224, deck - 4)
      for (const [k, r] of [[-200, 20], [-146, 30], [-78, 30], [-10, 30]]) dot(c, e + k, deck - r + 2, r)
      carve(c, () => {
        for (let i = 0; i < 7; i++) cut(c, e - 226 + i * 24, deck - 102 + jit(4), e - 226 + i * 24, deck - 52, 2.5)
        for (let x = -1290; x < 1290; x += 59) cut(c, x, deck + 26, x + 40, deck + 26, 2.5)
        for (let x = -1400; x < 1400; x += 236) for (let j = 0; j < 8; j++) {
          const a = PI + (j + .5) / 8 * PI
          cut(c, x + 118 + Math.cos(a) * 94, deck + 150 + Math.sin(a) * 94, x + 118 + Math.cos(a) * 114, deck + 150 + Math.sin(a) * 114, 2.6)
        }
        for (const [k, r] of [[-146, 30], [-78, 30], [-10, 30]]) for (let i = 0; i < 5; i++) cut(c, e + k, deck - r + 2, e + k + Math.cos(i * 1.26) * r * .8, deck - r + 2 + Math.sin(i * 1.26) * r * .8, 2.2)
      })
    }, {dry: .25}],
    ["#f2a541", c => {
      for (const [x] of cars) for (let i = 0; i < 5; i++) {
        c.beginPath()
        c.roundRect(x + 188 + i * 38, deck - 102, 27, 38, [12, 12, 2, 2])
        c.fill()
      }
      c.fillRect(-350, deck - 138, 48, 44)
      flat(c, -536, deck - 92, -520, deck - 92, -520, deck - 74, -536, deck - 74)
      for (let i = 0; i < 7; i++) cut(c, -548, deck - 83, -760 - R() * 190, deck - 140 + i * 30, 8)
    }, {dry: .25}],
    ["#0c1226", c => {
      const x = -2 + 188 + 14 + 38 * 2
      dot(c, x, deck - 84, 8, 10)
      flat(c, x - 12, deck - 63, x + 12, deck - 63, x + 7, deck - 78, x - 7, deck - 78)
    }, {dry: 0, rough: .5}]
  ], 1)
}

COVERS.kitchen = () => {
  const bowls = [[-360, -250, 92], [372, 236, 100], [352, -272, 74], [-402, 214, 80]], plate = 300
  return press("#e8d6ae", [
    ["#b23a2c", c => {
      full(c)
      carve(c, () => {
        for (const y of [-470, 470]) {
          for (let x = -1300; x < 1300; x += 92) {
            flat(c, x, y - 38, x + 46, y, x, y + 38, x - 46, y)
          }
          c.fillRect(-1300, y - 58, 2600, 9)
          c.fillRect(-1300, y + 50, 2600, 9)
        }
        hatch(c, null, 0, 46, 2.4, {len: 260, skip: .5, box: 1300, bend: 2})
      })
    }, {dry: .7}],
    ["#37201a", c => {
      for (const y of [-470, 470]) for (let x = -1300; x < 1300; x += 92) flat(c, x, y - 15, x + 18, y, x, y + 15, x - 18, y)
      dot(c, 14, 20, plate + 22)
      for (const [x, y, r] of bowls) dot(c, x + 10, y + 14, r + 5)
    }, {dry: .3}],
    ["#f3e7c9", c => {
      dot(c, 0, 0, plate + 14)
      carve(c, () => {
        c.lineWidth = 5
        c.beginPath()
        c.arc(0, 0, plate - 16, 0, 7)
        c.stroke()
        for (let i = 0; i < 44; i++) {
          const a = i / 44 * PI * 2
          flat(c, Math.cos(a) * (plate - 4), Math.sin(a) * (plate - 4), Math.cos(a + .05) * (plate + 4), Math.sin(a + .05) * (plate + 4), Math.cos(a) * (plate + 8), Math.sin(a) * (plate + 8), Math.cos(a - .05) * (plate + 4), Math.sin(a - .05) * (plate + 4))
        }
      })
      for (const [x, y, r] of bowls) dot(c, x, y, r)
    }, {dry: .25}],
    ["#e29a2d", c => {
      dot(c, 0, 0, 252, 246)
      carve(c, () => {
        for (let i = 0; i < 640; i++) {
          const a = R() * 7, r = Math.sqrt(R()) * 244, x = Math.cos(a) * r, y = Math.sin(a) * r, b = R() * PI
          cut(c, x, y, x + Math.cos(b) * 24, y + Math.sin(b) * 24, 5)
        }
      })
      dot(c, -360, -250, 70)
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + .4, x = Math.cos(a) * 188, y = Math.sin(a) * 188
        dot(c, x, y, 40)
      }
    }, {dry: .35}],
    ["#8c3b1b", c => {
      c.save()
      c.rotate(-.35)
      c.fill(shape([-150, 10, -128, -78, -40, -104, 46, -96, 120, -44, 138, 24, 96, 88, 6, 106, -92, 92]))
      c.fill(shape([88, 40, 150, 20, 196, 46, 214, 92, 186, 106, 160, 86, 108, 92]))
      c.fill(shape([70, -50, 130, -96, 180, -100, 206, -132, 226, -112, 204, -76, 150, -50, 96, -20]))
      c.restore()
      for (let i = 0; i < 34; i++) {
        const a = R() * 7, r = 168 + R() * 70
        dot(c, Math.cos(a) * r, Math.sin(a) * r, 10, 7, R() * 3)
      }
      dot(c, 372, 236, 78)
      dot(c, -402, 214, 60)
    }, {dry: .45}],
    ["#3f6b3a", c => {
      for (let i = 0; i < 40; i++) {
        const a = R() * 7, r = 60 + R() * 170, x = Math.cos(a) * r, y = Math.sin(a) * r
        cut(c, x, y, x + jit(34), y + jit(34), 10)
      }
      dot(c, 352, -272, 54)
    }, {dry: .4}],
    ["#f3e7c9", c => {
      for (let i = 0; i < 4; i++) {
        const a = i * 1.57 + .4, x = Math.cos(a) * 188, y = Math.sin(a) * 188
        c.lineWidth = 4
        c.beginPath()
        c.arc(x, y, 31, 0, 7)
        c.stroke()
        for (let j = 0; j < 7; j++) cut(c, x, y, x + Math.cos(j * .9) * 28, y + Math.sin(j * .9) * 28, 3)
      }
      c.save()
      c.rotate(-.35)
      for (let i = 0; i < 26; i++) cut(c, -120 + R() * 210, -70 + R() * 130, -80 + R() * 210, -60 + R() * 130, 4, 12)
      c.restore()
      for (let i = 0; i < 22; i++) {
        const a = R() * 7, r = R() * 200
        cut(c, Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r + jit(20), Math.sin(a) * r + 14, 7)
      }
      for (let i = 0; i < 12; i++) cut(c, 330 + R() * 70, 190 + R() * 80, 350 + R() * 70, 200 + R() * 80, 4)
    }, {dry: .3}],
    ["#37201a", c => {
      hand(c, -330, 10, 1.45, 1.35)
      hand(c, 345, -30, -1.6, 1.35, -1)
      hand(c, -60, 385, .1, 1.35)
      hand(c, 96, -398, 3.05, 1.3, -1)
      c.lineCap = "butt"
      line(c, 78, [-440, 22, -700, 40, -1300, 10])
      line(c, 78, [455, -26, 700, -50, 1300, 20])
      line(c, 76, [-66, 495, -70, 700])
      line(c, 74, [106, -500, 110, -700])
    }, {dry: .35}],
    ["#2c6e73", c => {
      c.lineCap = "butt"
      line(c, 126, [-560, 30, -800, 44, -1300, 10])
      line(c, 116, [104, -494, 112, -700])
      carve(c, () => {
        hatch(c, null, .1, 24, 3.4, {len: 90, box: 1300})
      })
    }, {dry: .6}],
    ["#f3e7c9", c => {
      c.lineCap = "butt"
      line(c, 130, [580, -38, 800, -50, 1300, 20])
      line(c, 124, [-66, 492, -70, 700])
      carve(c, () => hatch(c, null, -.1, 30, 2.6, {len: 120, box: 1300}))
    }, {dry: .4}]
  ], 2)
}

COVERS.dana = () => press("#0f4a5c", [
  ["#1d7180", c => {
    full(c)
    carve(c, () => {
      for (let i = 0; i < 30; i++) {
        const x = -1400 + i * 96 + jit(24)
        cut(c, x, -560, x - 260, 150 + R() * 380, 20 + R() * 14)
      }
      c.beginPath()
      c.ellipse(0, 700, 1500, 420, 0, 0, 7)
      c.fill()
    })
  }, {dry: .9}],
  ["#f1e2bd", c => {
    flat(c, -1300, -600, 1300, -600, 1300, -402, 900, -394, 500, -404, 100, -392, -300, -404, -800, -394, -1300, -404)
    carve(c, () => { for (let i = 0; i < 44; i++) { const x = jit(1270), y = -416 - R() ** 2 * 60; cut(c, x, y, x + 70 + R() * 70, y, 3.4) } })
  }, {dry: .35}],
  ["#0a2530", c => {
    c.fill(shape([-210, -402, -232, -452, -150, -434, 60, -432, 150, -458, 196, -478, 168, -420, 130, -376, 60, -356, -110, -356, -180, -376]))
    line(c, 8, [-30, -440, -26, -540])
    flat(c, -24, -540, 130, -520, 96, -448, -20, -452)
    line(c, 5, [120, -380, 176, -240, 92, -150, 36, -118])
    for (const [x, y, s, a] of [[-560, -70, 1.7, .1], [690, 70, 1.15, 3.0]]) {
      c.save()
      c.translate(x, y)
      c.rotate(a)
      c.scale(s, s * (x > 0 ? -1 : 1))
      c.fill(shape([210, 6, 150, -32, 60, -52, -60, -38, -150, -10, -200, 0, -150, 14, -50, 40, 60, 44, 150, 30]))
      c.fill(shape([50, -46, 6, -112, -14, -116, -10, -40], true))
      flat(c, -186, 0, -262, -70, -236, 4, -252, 52)
      flat(c, 70, 34, 20, 92, 8, 90, 24, 36)
      c.restore()
    }
    carve(c, () => {
      for (const [x, y, s] of [[-560, -70, 1], [690, 70, -1]]) {
        hatch(c, shape([x - 300, y + 10, x, y + 14, x + 330, y + 26, x + 200, y + 90, x - 200, y + 80]), .1 * s, 15, 3.4, {len: 60, x, y, box: 340})
        dot(c, x + (s > 0 ? 282 : -196), y + (s > 0 ? 8 : 2), 6)
        for (let i = 0; i < 4; i++) cut(c, x + s * (180 - i * 18), y - 24, x + s * (170 - i * 18), y + 34, 3, 8)
      }
    })
  }, {dry: .35}],
  ["#f1e2bd", c => {
    c.save()
    c.translate(0, -24)
    c.rotate(.12)
    line(c, 27, [4, -34, -2, -6, 2, 22])
    line(c, 11, [0, -32, 34, -56, 30, -92])
    line(c, 11, [0, -30, -30, 4, -40, 44])
    line(c, 13, [-4, 22, -22, -8 + 70, -14, 106])
    line(c, 13, [6, 22, 22, 64, 44, 96])
    cut(c, -14, 100, -34, 128, 9)
    cut(c, 44, 92, 60, 118, 9)
    c.restore()
    dot(c, 3, -80, 18, 20)
    for (let i = 0; i < 12; i++) {
      c.lineWidth = 3
      c.beginPath()
      c.arc(-16 + jit(26), -126 - i * 19, 4 + R() * 9, 0, 7)
      c.stroke()
    }
  }, {dry: .15, rough: .7}],
  ["#d9674a", c => {
    const top = [], low = []
    for (let i = 0; i <= 44; i++) {
      const t = i / 44, a = PI + t * PI, k = 1 + (i % 4 === 2 ? -.045 : .02)
      top.push(Math.cos(a) * 450 * k, 392 + Math.sin(a) * 262 * k)
      low.push(Math.cos(a) * 430 * k, 452 - Math.sin(a) * 190 * k)
    }
    for (let i = 10; i >= -10; i--) top.push(i * 43, 392 + (i % 2 ? 16 : -14) - (1 - (i / 10) ** 2) * 46), low.push(i * 41, 452 + (i % 2 ? 14 : -14) + (1 - (i / 10) ** 2) * 30)
    c.fill(shape(top))
    c.fill(shape(low))
    carve(c, () => {
      for (let i = 0; i < 11; i++) {
        const a = PI + (i + .5) / 11 * PI
        cut(c, Math.cos(a) * 452, 392 + Math.sin(a) * 264, Math.cos(a) * 120, 360 + Math.sin(a) * 40, 11, Math.cos(a) * 20)
        cut(c, Math.cos(a) * 420, 452 - Math.sin(a) * 190, Math.cos(a) * 150, 480, 9)
      }
    })
  }, {dry: .6}],
  ["#f1e2bd", c => {
    dot(c, 0, 414, 92)
    carve(c, () => { for (let i = 0; i < 18; i++) { const a = .2 + i * .09; cut(c, Math.cos(a) * 86, 414 + Math.sin(a) * 86, Math.cos(a + .2) * 46, 414 + Math.sin(a + .2) * 46, 4, 6) } })
    for (let i = 0; i < 22; i++) {
      const a = -PI * (.08 + i / 21 * .84), q = 560 + (i % 2) * 70
      cut(c, Math.cos(a) * 490, 400 + Math.sin(a) * 300, Math.cos(a) * q, 400 + Math.sin(a) * q * .64, 5)
    }
  }, {dry: .3}],
  ["#0a2530", c => {
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
      const x = s * (560 + i * 84 + jit(20)), hh = 130 + R() * 200
      for (let j = 0; j < 7; j++) cut(c, x + Math.sin(j) * 8, 560 - j * hh / 7, x + (j % 2 ? 46 : -46), 560 - j * hh / 7 - 60, 11, 8)
      line(c, 7, [x, 570, x + 12, 560 - hh / 2, x - 4, 560 - hh])
    }
  }, {dry: .5}]
], 3)

COVERS.lamp = () => press("#12131f", [
  ["#e0a23a", c => {
    for (let k = 0; k < 4; k++) {
      const n = 46 + k * 22
      for (let i = 0; i < n; i++) {
        const a = i / n * PI * 2 + jit(.03), r = 300 + k * 190 + jit(26), q = r + 130 + R() * 70
        cut(c, Math.cos(a) * r, 10 + Math.sin(a) * r * .92, Math.cos(a) * q, 10 + Math.sin(a) * q * .92, 8.5 - k * 1.5)
      }
    }
    carve(c, () => {
      c.fill(shape([-560, 560, -470, 330, -300, 230, -120, 300, 60, 420, 220, 420, 380, 540, 380, 700, -560, 700]))
    })
  }, {dry: .7}],
  ["#b5532a", c => {
    dot(c, 0, 0, 350, 338)
    carve(c, () => { for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2 + jit(.04); cut(c, Math.cos(a) * 345, Math.sin(a) * 334, Math.cos(a) * (250 - R() * 60), Math.sin(a) * (250 - R() * 60), 7) } })
  }, {dry: .5}],
  ["#f6d98a", c => {
    c.beginPath()
    c.moveTo(-128, 190)
    c.lineTo(-168, -20)
    c.lineTo(0, -196)
    c.lineTo(168, -20)
    c.lineTo(128, 190)
    c.closePath()
    c.fill()
  }, {dry: .2}],
  ["#d8552f", c => {
    c.fill(shape([4, -16, 20, 40, 44, 92, 40, 146, 0, 172, -40, 146, -44, 96, -18, 50]))
    carve(c, () => c.fill(shape([2, 72, 18, 106, 18, 138, 0, 154, -18, 138, -14, 108])))
  }, {dry: .2}],
  ["#12131f", c => {
    const bar = (w, ...p) => line(c, w, p)
    bar(15, -168, -20, -128, 190)
    bar(15, 168, -20, 128, 190)
    bar(11, -58, -64, -44, 190)
    bar(11, 58, -64, 44, 190)
    bar(17, -170, -20, 170, -20)
    flat(c, -150, 186, 150, 186, 172, 226, -172, 226)
    flat(c, -112, 226, 112, 226, 138, 256, -138, 256)
    c.fill(shape([-176, -18, -110, -96, -44, -190, 0, -206, 44, -190, 110, -96, 176, -18, 100, -34, 0, -40, -100, -34]))
    flat(c, -22, -196, 22, -196, 16, -246, -16, -246)
    c.lineWidth = 13
    c.beginPath()
    c.arc(0, -292, 44, 0, 7)
    c.stroke()
    carve(c, () => {
      for (let i = -4; i <= 4; i++) cut(c, i * 30, -44, i * 12, -170, 4.4)
      for (let i = -5; i <= 5; i++) flat(c, i * 28, 196, i * 28 + 9, 206, i * 28, 216, i * 28 - 9, 206)
    })
  }, {dry: .15}],
  ["#8f5a34", c => {
    c.save()
    c.translate(70, -330)
    c.rotate(-.52)
    c.lineCap = "butt"
    line(c, 84, [0, 40, 40, -60, 90, -420])
    c.lineCap = "round"
    c.fill(shape([-46, 48, -56, 0, -36, -44, 10, -62, 48, -40, 58, 10, 40, 52, 0, 64]))
    for (let i = 0; i < 4; i++) line(c, 24, [-40 + i * 25, 20, -50 + i * 25, 52, -34 + i * 25, 66])
    line(c, 22, [44, 0, 34, 52, 2, 60])
    carve(c, () => {
      for (let i = 0; i < 3; i++) cut(c, -28 + i * 25, 14, -30 + i * 25, 62, 3)
      hatch(c, shape([10, -60, 90, -60, 150, -420, 60, -420]), -1.4, 14, 3, {len: 60, box: 440, y: -200})
    })
    c.restore()
  }, {dry: .5}],
  ["#f4ecd6", c => {
    for (const [x, y, s] of [[-420, 330, 1.5], [-560, 60, 1], [-690, 380, 1.1], [470, 400, 1.2], [620, 120, .9], [-360, -400, .8], [760, 420, 1.3], [-900, 220, 1.2], [930, -240, 1], [1060, 300, 1.4]]) for (const d of [-1, 1]) {
      c.save()
      c.translate(x + d * 26 * s, y)
      c.rotate(d * .38)
      c.scale(s, s)
      c.fill(shape([-19, 0, -2, -10, 19, -2, 4, 9]))
      carve(c, () => dot(c, -d * 3, 0, 4.4, 7))
      c.restore()
    }
  }, {dry: .1, rough: .6}]
], 4)

COVERS.race = () => press("#f2c474", [
  ["#e98b3c", c => {
    full(c)
    carve(c, () => {
      dot(c, 190, -170, 236)
      for (let i = 0; i < 18; i++) { const x = jit(1250), y = -500 + R() * 330; cut(c, x, y, x + 130 + R() * 240, y + jit(5), 5) }
    })
  }, {dry: .6}],
  ["#c4502c", c => {
    c.fill(shape([-1400, 700, -1400, 60, -1000, -20, -640, 96, -300, 40, 60, 140, 420, 10, 760, -70, 1080, 40, 1400, -20, 1400, 700]))
    carve(c, () => {
      hatch(c, shape([420, 10, 760, -70, 1080, 40, 1400, 0, 1400, 300, 900, 260, 600, 180]), .35, 22, 4.6, {len: 130, x: 800, box: 600})
      hatch(c, shape([-1400, 60, -1000, -20, -640, 96, -700, 260, -1400, 300]), .22, 22, 4.6, {len: 130, x: -1000, box: 600})
    })
  }, {dry: .5}],
  ["#7d2437", c => {
    c.fill(shape([-1400, 700, -1400, 330, -1100, 300, -760, 210, -420, 168, -120, 236, 60, 330, 330, 420, 700, 380, 1060, 260, 1400, 300, 1400, 700]))
    carve(c, () => {
      for (let j = 0; j < 12; j++) line(c, 3 + R() * 3, [-1300, 400 + j * 34, -800, 290 + j * 36, -420, 250 + j * 34, -60, 330 + j * 28, 260, 470 + j * 20, 420, 520 + j * 20])
      hatch(c, shape([420, 430, 720, 390, 1060, 270, 1400, 310, 1400, 600, 600, 600]), -.22, 26, 5, {len: 150, x: 900, y: 400, box: 600})
    })
  }, {dry: .45}],
  ["#f6e6c2", c => {
    for (let i = 0; i < 64; i++) {
      const t = R() ** .7, x = -230 - t * 640 + jit(40), y = 150 + t * 90 + jit(30 + t * 130) - t * 110, r = 16 + t * 62 * R()
      dot(c, x, y, r, r * .8)
    }
    carve(c, () => { for (let i = 0; i < 70; i++) { const x = -260 - R() * 620, y = 110 + jit(130); cut(c, x, y, x - 50, y + jit(26), 5, 12) } })
  }, {dry: .75}],
  ["#f6e6c2", c => {
    c.save()
    c.translate(20, 40)
    c.rotate(.16)
    c.fill(shape([-246, 20, -250, -44, -236, -60, -110, -62, -100, -144, -84, -158, 66, -158, 84, -146, 122, -70, 236, -54, 254, -38, 258, 20, 250, 36, -240, 36]))
    for (const x of [-158, 162]) dot(c, x, 46, 40)
    c.restore()
  }, {dry: .12}],
  ["#1d1424", c => {
    c.save()
    c.translate(20, 40)
    c.rotate(.16)
    flat(c, -84, -140, -14, -142, -12, -78, -88, -78)
    flat(c, 2, -142, 58, -140, 96, -78, 4, -78)
    c.fillRect(-262, 18, 534, 24)
    for (const x of [-158, 162]) {
      dot(c, x, 46, 68)
      c.beginPath()
      c.arc(x, 46, 84, PI, 0)
      c.lineWidth = 10
      c.stroke()
    }
    line(c, 8, [-96, -166, -240, -70])
    c.fillRect(-104, -172, 190, 9)
    c.lineWidth = 5
    c.strokeRect(-244, -104, 130, 40)
    line(c, 5, [100, -74, 112, -220])
    carve(c, () => {
      for (const x of [-158, 162]) {
        dot(c, x, 46, 31)
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; cut(c, x + Math.cos(a) * 56, 46 + Math.sin(a) * 56, x + Math.cos(a) * 70, 46 + Math.sin(a) * 70, 5) }
      }
      cut(c, -76, -90, -36, -138, 5)
      cut(c, 16, -90, 46, -138, 5)
    })
    for (const x of [-158, 162]) dot(c, x, 46, 11)
    line(c, 4, [-6, -74, -8, 16])
    line(c, 4, [100, -70, 98, 10])
    c.restore()
  }, {dry: .25, rough: .7}],
  ["#c4502c", c => {
    c.save()
    c.translate(20, 40)
    c.rotate(.16)
    flat(c, -246, -22, 254, -20, 256, -4, -246, -6)
    flat(c, 112, -220, 180, -204, 114, -184)
    c.restore()
  }, {dry: .3}]
], 5)

COVERS.arena = () => {
  const ram = (c, f) => {
    c.save()
    c.scale(f, 1)
    c.translate(-22, 0)
    c.fill(shape([26, -46, 40, 60, 60, 170, 96, 220, 150, 216, 190, 150, 270, 120, 380, 190, 560, 330, 780, 420, 900, 620, 1300, 640, 1300, -60, 900, -90, 620, -150, 420, -220, 300, -250, 170, -224, 80, -160]))
    c.restore()
  }, horn = (c, f, w) => {
    c.save()
    c.scale(f, 1)
    c.translate(-22, 0)
    for (let i = 0; i < 130; i++) {
      const t = i / 130, a = -2.05 + t * 7.6, r = 212 * (1 - t * .78)
      dot(c, 268 + Math.cos(a) * r, -70 + Math.sin(a) * r, w * (1 - t * .78))
    }
    c.restore()
  }, rings = (c, f) => {
    c.save()
    c.scale(f, 1)
    c.translate(-22, 0)
    for (let i = 0; i < 34; i++) {
      const t = i / 34, a = -2.05 + t * 7.6, r = 212 * (1 - t * .78), w = 64 * (1 - t * .78)
      cut(c, 268 + Math.cos(a) * (r - w), -70 + Math.sin(a) * (r - w), 268 + Math.cos(a + .12) * (r + w), -70 + Math.sin(a + .12) * (r + w), 6.5 * (1 - t * .6), 6)
    }
    c.restore()
  }, fur = (c, f) => {
    c.save()
    c.scale(f, 1)
    hatch(c, shape([330, 150, 560, 320, 780, 410, 900, 610, 1300, 640, 1300, -60, 900, -80, 620, -140, 540, 60]), .5, 32, 6, {len: 70, bend: 22, x: 800, y: 200, box: 700})
    cut(c, 118, -30, 176, -44, 12, 10)
    cut(c, 70, 176, 104, 160, 6)
    cut(c, 66, 204, 128, 198, 4)
    for (let i = 0; i < 9; i++) cut(c, 70 + i * 13, -90 + i * 20, 92 + i * 13, -72 + i * 22, 4)
    c.restore()
  }
  return press("#f0dcae", [
    ["#e9a93b", c => {
      for (let i = 0; i < 40; i++) {
        const a = i / 40 * PI * 2
        c.beginPath()
        c.moveTo(Math.cos(a) * 60, -30 + Math.sin(a) * 60)
        c.lineTo(Math.cos(a - .05) * 1600, -30 + Math.sin(a - .05) * 1600)
        c.lineTo(Math.cos(a + .045) * 1600, -30 + Math.sin(a + .045) * 1600)
        c.fill()
      }
    }, {dry: .8}],
    ["#cf3f2e", c => { ram(c, -1); carve(c, () => fur(c, -1)) }, {dry: .45}],
    ["#1f5f86", c => { ram(c, 1); carve(c, () => fur(c, 1)) }, {dry: .45}],
    ["#f0dcae", c => { horn(c, -1, 74); horn(c, 1, 74); for (const f of [-1, 1]) dot(c, f * 92, 34, 24, 15, f * .5) }, {dry: .1}],
    ["#1c1622", c => {
      for (const f of [-1, 1]) {
        horn(c, f, 64)
        carve(c, () => rings(c, f))
        c.save()
        c.scale(f, 1)
        dot(c, 92, 36, 11, 12)
        line(c, 10, [58, 14, 92, 10, 122, 34])
        dot(c, 92, 190, 11, 7, .6)
        line(c, 6, [104, 216, 140, 190, 168, 160])
        c.restore()
      }
    }, {dry: .3}],
    ["#1c1622", c => {
      for (let i = 0; i < 15; i++) {
        const a = -PI / 2 + jit(.75), r = 190 + R() * 60, q = r + 70 + R() * 150
        cut(c, Math.cos(a) * r * .6, -60 + Math.sin(a) * r, Math.cos(a) * q * .8, -60 + Math.sin(a) * q, 8)
      }
      flat(c, -1300, 470, -600, 452, 0, 474, 700, 456, 1300, 470, 1300, 560, -1300, 560)
      carve(c, () => hatch(c, null, 0, 20, 4, {len: 120, y: 500, box: 1300}))
    }, {dry: .5}]
  ], 6)
}
