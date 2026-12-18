const voice = {
  key(s) {
    let h = 2166136261
    for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0
    return h.toString(36)
  },
  load(game) {
    const id = `${game}.${conf.lang}`
    voice.pack = id
    if (!["shift", "station", "tape", "mars", "train", "case", "dana", "kitchen", "lamp", "mamar"].includes(game) || voice[id]) return voice[id]
    return voice[id] = new Promise(ok => {
      const s = document.createElement("script")
      s.src = `assets/v/${id}.js`
      s.onload = s.onerror = () => ok()
      document.head.append(s)
    })
  },
  say(text, {p, wet} = {}) {
    voice.hush()
    const raw = window.VOICE?.[voice.pack]?.[voice.key(text)]
    if (!raw || !conf.voice) return null
    const a = sound(), me = voice.now = {dur: raw.length * .75 / 5000, level: 0}
    a.decodeAudioData(Uint8Array.from(atob(raw), c => c.charCodeAt(0)).buffer).then(b => {
      if (voice.now !== me) return
      const s = a.createBufferSource(), g = a.createGain(), n = a.createAnalyser(), d = new Float32Array(512)
      s.buffer = b
      g.gain.value = conf.voice * .13
      s.connect(n).connect(g)
      let end = g
      if (p) {
        end = new PannerNode(a, {panningModel: "HRTF", distanceModel: "inverse", refDistance: 2.6, rolloffFactor: .7, positionX: p[0], positionY: p[1], positionZ: p[2]})
        g.connect(end)
      }
      end.connect(master)
      if (wet) end.connect(wet)
      s.start()
      me.dur = b.duration
      me.hear = () => {
        n.getFloatTimeDomainData(d)
        return me.level = Math.min(1, Math.sqrt(d.reduce((x, v) => x + v * v, 0) / 512) * 7)
      }
      me.hold = v => s.playbackRate.value = v ? 0 : 1
      me.stop = () => {
        g.gain.setTargetAtTime(0, a.currentTime, .03)
        s.stop(a.currentTime + .2)
      }
      s.onended = () => me.over = true
    }).catch(() => me.over = true)
    return me
  },
  hush() {
    voice.now?.stop?.()
    voice.now = null
  },
  hold: v => voice.now?.hold?.(v)
}
