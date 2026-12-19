function air(parts) {
  const a = sound(), out = a.createGain(), N = a.sampleRate, buf = a.createBuffer(1, N * 5, N), d = buf.getChannelData(0), G = {}
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  out.connect(master)
  const srcs = Object.entries(parts).map(([k, [type, f, q]], i) => {
    const s = a.createBufferSource(), b = a.createBiquadFilter(), g = G[k] = a.createGain()
    s.buffer = buf
    s.loop = true
    b.type = type
    b.frequency.value = f
    b.Q.value = q
    g.gain.value = 0
    s.connect(b).connect(g).connect(out)
    s.start(0, i)
    return s
  })
  const me = {
    hush(v) { out.gain.setTargetAtTime(conf.sfx ? v * conf.fx / 10 : 0, a.currentTime, .12) },
    set(k, v, t = .6) { G[k].gain.setTargetAtTime(v, a.currentTime, t) },
    pop(f, len, v, q = 3) {
      const s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(), n = a.currentTime
      s.buffer = buf
      b.type = "bandpass"
      b.frequency.value = f
      b.Q.value = q
      g.gain.setValueAtTime(v, n)
      g.gain.exponentialRampToValueAtTime(.0001, n + len)
      s.connect(b).connect(g).connect(out)
      s.start(n, Math.random() * 4, len + .05)
    },
    close() {
      out.gain.setTargetAtTime(0, a.currentTime, .2)
      setTimeout(() => {
        srcs.forEach(s => s.stop())
        out.disconnect()
      }, 1500)
    }
  }
  me.hush(1)
  return me
}
const inBox = (r, x, y) => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]
function pills(c, list, view, y0) {
  const gap = 8, hh = 42, lines = [[]]
  c.font = "600 17px Plex,sans-serif"
  const w = list.map(p => c.measureText(p.t).width + 34)
  let x = 0
  list.forEach((p, i) => {
    if (x + w[i] > view.W - 20 && lines.at(-1).length) {
      lines.push([])
      x = 0
    }
    lines.at(-1).push(i)
    x += w[i] + gap
  })
  const out = []
  lines.forEach((ln, j) => {
    const y = y0 - (lines.length - j) * (hh + gap)
    let at = (view.W - ln.reduce((a, i) => a + w[i] + gap, -gap)) / 2
    for (const i of root.dir === "rtl" ? [...ln].reverse() : ln) {
      box(c, at, y, w[i], hh, 21, list[i].on ? "#e8b64c" : "rgba(20,14,10,.72)")
      words(c, list[i].t, at + w[i] / 2, y + hh / 2 + 1, 17, list[i].on ? "#1a1406" : "#f4e8d0", 600)
      out.push([at, y, w[i], hh, list[i].fn])
      at += w[i] + gap
    }
  })
  return out
}
