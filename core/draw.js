const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const angle = a => Math.atan2(Math.sin(a), Math.cos(a))
const TEAM = ["#ff5a4d", "#4da3ff", "#ffc53d", "#5fd38a"]
const TEAMS = [["الأحمر", "Red"], ["الأزرق", "Blue"], ["الأصفر", "Yellow"], ["الأخضر", "Green"]]
const GLOW = {}
function glow(c, x, y, r, color, a = 1) {
  if (!GLOW[color]) {
    const k = GLOW[color] = document.createElement("canvas"), g = k.getContext("2d")
    k.width = k.height = 128
    const q = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    q.addColorStop(0, color)
    q.addColorStop(.3, color + "77")
    q.addColorStop(1, color + "00")
    g.fillStyle = q
    g.fillRect(0, 0, 128, 128)
  }
  c.save()
  c.globalCompositeOperation = "lighter"
  c.globalAlpha *= a
  c.drawImage(GLOW[color], x - r, y - r, r * 2, r * 2)
  c.restore()
}
function seeded(s) {
  return () => {
    s = s + 0x6D2B79F5 | 0
    let t = Math.imul(s ^ s >>> 15, 1 | s)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
function sparks() {
  let p = []
  return {
    add(x, y, n, color, v = 160, life = .6, r = 3) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * TAU, s = v * (.25 + Math.random() * .75), l = life * (.5 + Math.random() * .5)
        p.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l, m: l, color, r: r * (.5 + Math.random() * .7)})
      }
    },
    step(dt) {
      for (const q of p) {
        q.x += q.vx * dt
        q.y += q.vy * dt
        q.vx *= 1 - 2.4 * dt
        q.vy *= 1 - 2.4 * dt
        q.l -= dt
      }
      p = p.filter(q => q.l > 0)
    },
    draw(c) {
      c.save()
      for (const q of p) {
        c.globalAlpha = q.l / q.m
        disc(c, q.x, q.y, q.r, q.color)
      }
      c.restore()
    }
  }
}
function words(c, text, x, y, px, color = "#fff", weight = 600, align = "center") {
  c.font = `${weight} ${px}px Plex,sans-serif`
  c.textAlign = align
  c.textBaseline = "middle"
  c.fillStyle = color
  c.fillText(text, x, y)
}

function palm(c, x, y, s) {
  disc(c, x + s * .25, y + s * .3, s * .7, "rgba(0,0,0,.18)")
  c.strokeStyle = "#3f8a4a"
  c.lineCap = "round"
  c.lineWidth = s * .2
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + x
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(x + Math.cos(a) * s * .6, y + Math.sin(a) * s * .6, x + Math.cos(a + .35) * s, y + Math.sin(a + .35) * s)
    c.stroke()
  }
  disc(c, x, y, s * .16, "#6b3f24")
}

function star(c, r, n = 8, k = .765) {
  c.beginPath()
  for (let i = 0; i < n * 2; i++) {
    const a = i / n * Math.PI, q = i % 2 ? r * k : r
    c.lineTo(Math.cos(a) * q, Math.sin(a) * q)
  }
  c.closePath()
}

function players(pads) {
  return [[1, "لاعب واحد", "1 player", "ضد الكمبيوتر", "Against the computer"], [2, "لاعبين", "2 players", "الأسهم وEnter، وWASD وSpace", "Arrows and Enter, WASD and Space"], [3, "3 لاعبين", "3 players", "يحتاج يد تحكم", "Needs a controller"], [4, "4 لاعبين", "4 players", "يحتاج يدين تحكم", "Needs two controllers"]]
    .map(([n, a, e, s, z]) => ({label: [a, e], sub: [s, z], go: [n], off: pads < n - 2}))
}
