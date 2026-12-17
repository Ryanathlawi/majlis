const TAU = Math.PI * 2
const mix = (a, b, p) => a + (b - a) * p
const side = v => document.documentElement.dir === "rtl" ? v : 1 - v
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))
const CAMEL = new Path2D("M8 90 14 56Q14 42 28 38 38 18 50 18 62 18 69 38 78 44 84 39 89 30 89 16 91 7 100 7L113 11Q113 18 104 18L100 20Q100 45 88 54 83 60 80 60L82 90H76L70 62Q50 66 33 61L29 90H23L23 62 14 90Z")

function sky(c, w, h, ...stops) {
  const g = c.createLinearGradient(0, 0, 0, h)
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s))
  c.fillStyle = g
  c.fillRect(0, 0, w, h)
}
function ridge(c, w, h, y, amp, freq, shift, fill) {
  c.fillStyle = fill
  c.beginPath()
  c.moveTo(0, h)
  for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, h * y - Math.sin(x / w * freq + shift) * h * amp - Math.sin(x / w * freq * 2.3 + shift * 1.7) * h * amp * .35)
  c.lineTo(w + 8, h)
  c.fill()
}
function disc(c, x, y, r, fill) {
  c.fillStyle = fill
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  c.fill()
}
function box(c, x, y, w, h, r, fill) {
  c.fillStyle = fill
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
function poly(c, fill, ...p) {
  c.fillStyle = fill
  c.beginPath()
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1])
  c.fill()
}
function camel(c, x, y, s, face, fill, t = 0) {
  c.save()
  c.translate(x, y + Math.sin(t * 6) * s * .02)
  c.scale(s / 110 * face, s / 110)
  c.translate(-58, -90)
  c.fillStyle = fill
  c.fill(CAMEL)
  c.restore()
}
function wing(c, fill, f, dx) {
  c.fillStyle = fill
  c.beginPath()
  c.moveTo(-14 + dx, -4)
  c.quadraticCurveTo(-44 + dx, -48 * f, -74 + dx, -50 * f)
  c.quadraticCurveTo(-36 + dx, -84 * f, 22 + dx, -4)
  c.quadraticCurveTo(4 + dx, 6, -14 + dx, -4)
  c.fill()
}
function falcon(c, x, y, s, tilt, flap) {
  c.save()
  c.translate(x, y)
  c.rotate(tilt)
  c.scale(s / 100, s / 100)
  wing(c, "#6b3f24", flap * .9, 12)
  c.fillStyle = "#fff3e0"
  c.beginPath()
  c.moveTo(-62, 4)
  c.quadraticCurveTo(-20, -16, 24, -14)
  c.quadraticCurveTo(46, -12, 48, 0)
  c.quadraticCurveTo(30, 18, -14, 12)
  c.lineTo(-58, 18)
  c.fill()
  wing(c, "#9c5f34", flap, 0)
  poly(c, "#ffb52e", 45, -7, 60, 2, 46, 5)
  disc(c, 34, -5, 3.4, "#1b0c11")
  c.restore()
}
function tower(c, x, y, w, h) {
  c.fillStyle = "#d9a066"
  c.fillRect(x, y, w, h)
  c.fillStyle = "#b97a45"
  c.fillRect(x + w * .72, y, w * .28, h)
  c.fillStyle = "#6e3d25"
  for (let j = y + 22; j < y + h - 18; j += 52) for (let i = 0; i < 3; i++) c.fillRect(x + w * (.16 + i * .25), j, w * .11, 24)
}
function stitch(c, x, y, s, fill, bg) {
  c.fillStyle = bg
  c.fillRect(x, y, s, s)
  for (const [k, f] of [[.5, fill], [.22, bg]]) poly(c, f, x + s / 2, y + s * (.5 - k), x + s * (.5 + k), y + s / 2, x + s / 2, y + s * (.5 + k), x + s * (.5 - k), y + s / 2)
}

const DC = {2: ["#f4ead2", "#1d3b32"], 4: ["#ecd9a8", "#1d3b32"], 8: ["#e9c46a", "#1d3b32"], 16: ["#e7a64f", "#2a1608"], 32: ["#e07f47", "#2a0f08"], 64: ["#b93f2c", "#fff8ee"], 128: ["#5fae8b", "#08241c"], 256: ["#2a7a61", "#fff8ee"], 512: ["#236c86", "#fff8ee"], 1024: ["#5a4bbd", "#fff8ee"], 2048: ["#fff8ee", "#a3232f"]}
function numTile(c, x, y, s, n) {
  const [a, b] = DC[n] || DC[2048]
  box(c, x, y, s, s, s * .16, a)
  c.fillStyle = b
  c.font = `700 ${s * (n > 999 ? .31 : n > 99 ? .39 : .5)}px Plex,sans-serif`
  c.textAlign = "center"
  c.textBaseline = "middle"
  c.fillText(n, x + s / 2, y + s * .53)
}

const ART = {
  caravan(c, w, h, t, bare) {
    sky(c, w, h, "#2c1030", "#8c2f3f", "#f08a4b", "#ffcf87")
    const wide = w > h * 1.2, f = wide ? w * side(.32) : w / 2, m = Math.min(w, h)
    disc(c, f, h * .5, m * .2, "#ffe9bd")
    ridge(c, w, h, .66, .05, 7, 1 + t * .015, "#b5523c")
    ridge(c, w, h, .76, .05, 6, 3 + t * .03, "#8a3536")
    if (!bare) for (let i = 0; i < (wide ? 5 : 2); i++) camel(c, f + m * (wide ? .52 - i * .27 : .2 - i * .42), h * .8 + Math.sin(t * .5 + i) * m * .006, m * (wide ? .22 : .4), 1, "#3a1420", t * .6 + i)
    ridge(c, w, h, .84, .035, 5, 5 + t * .05, "#57202c")
  },
  falcon(c, w, h, t, bare) {
    sky(c, w, h, "#0d3b52", "#3f8a94", "#f3c58b", "#ffe2b0")
    const f = w > h * 1.2 ? w * side(.32) : w / 2, m = Math.min(w, h)
    disc(c, w > h * 1.2 ? w * side(.55) : w * .8, h * .3, m * .08, "#fff3e0")
    ridge(c, w, h, .72, .09, 9, t * .04, "#5d9a98")
    ridge(c, w, h, .82, .07, 8, 2 + t * .08, "#34757c")
    ridge(c, w, h, .93, .05, 6, 4 + t * .14, "#1c525f")
    if (!bare) falcon(c, f, h * .5 + Math.sin(t * 1.4) * m * .03, m * .62, -.12 + Math.sin(t * 1.4) * .05, .55 + .45 * Math.sin(t * 5))
  },
  sadu(c, w, h, t, bare) {
    const s = Math.min(w, h) / (w > h * 1.2 ? 7 : 3.4), C = [["#d8313f", "#1a090d"], ["#fff3e0", "#a51f2d"], ["#f08a2e", "#1a090d"], ["#1a090d", "#d8313f"]]
    for (let j = 0; j * s < h + s; j++) {
      const o = (t * s * .12 * (j % 2 ? 1 : -1) % s + s) % s
      for (let i = -1; i * s < w + s; i++) stitch(c, i * s + o, j * s, s + .6, ...C[j % 4])
    }
    if (bare) {
      c.fillStyle = "rgba(20,6,9,.6)"
      c.fillRect(0, 0, w, h)
    }
  },
  double(c, w, h, t, bare) {
    sky(c, w, h, "#071f1a", "#0f3a30", "#1d6250")
    if (bare) return
    const m = Math.min(w, h), wide = w > h * 1.2
    const set = wide ? [[.16, .44, 2, .2], [.3, .66, 64, .3], [.44, .4, 8, .2], [.5, .78, 256, .2], [.12, .78, 16, .18]] : [[.27, .27, 8, .4], [.73, .27, 2, .4], [.27, .73, 64, .4], [.73, .73, 2048, .4]]
    set.forEach(([x, y, n, k], i) => {
      const z = k * m
      c.save()
      c.translate((wide ? side(x) : x) * w, y * h + (wide ? Math.sin(t * .8 + i * 1.7) * m * .02 : 0))
      if (wide) c.rotate(Math.sin(t * .5 + i) * .08)
      c.shadowColor = "rgba(0,0,0,.35)"
      c.shadowBlur = z * .18
      c.shadowOffsetY = z * .08
      box(c, -z / 2, -z / 2, z, z, z * .16, DC[n][0])
      c.shadowColor = "transparent"
      numTile(c, -z / 2, -z / 2, z, n)
      c.restore()
    })
  }
}

function shotArt(it, c, w, h, t) {
  const img = it.shotImg
  c.fillStyle = it.c[0]
  c.fillRect(0, 0, w, h)
  if (!img.complete || !img.naturalWidth) return
  const k = Math.max(w / img.naturalWidth, h / img.naturalHeight) * (1.05 + Math.sin(t * .12) * .02), W = img.naturalWidth * k, H = img.naturalHeight * k
  c.drawImage(img, (w - W) / 2, (h - H) / 2, W, H)
}

function projectArt(it, c, w, h, t) {
  const [a, b] = it.c, m = Math.min(w, h), wide = w > h * 1.2, f = wide ? w * side(.29) : w / 2, y = wide ? h * .58 : h * .64
  c.fillStyle = a
  c.fillRect(0, 0, w, h)
  const g = c.createRadialGradient(f, y, 0, f, y, m * .95)
  g.addColorStop(0, b + "88")
  g.addColorStop(1, b + "00")
  c.fillStyle = g
  c.fillRect(0, 0, w, h)
  const img = it.shotImg || it.img
  if (!img) return
  if (!img.complete || !img.naturalWidth) return
  c.save()
  c.translate(f, y + Math.sin(t * .8) * m * .015)
  if (it.shotImg) {
    const W = wide ? w * .5 : w * 1.02, H = W * img.naturalHeight / img.naturalWidth
    c.rotate(-.04)
    c.shadowColor = "rgba(0,0,0,.5)"
    c.shadowBlur = 60
    box(c, -W / 2, -H / 2, W, H, 20, "#000")
    c.shadowColor = "transparent"
    c.clip()
    c.drawImage(img, -W / 2, -H / 2, W, H)
  } else {
    const s = m * .86
    c.rotate(Math.sin(t * .4) * .05 - .06)
    c.drawImage(img, -s / 2, -s / 2, s, s)
  }
  c.restore()
}
