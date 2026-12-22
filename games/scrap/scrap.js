{
const {shape, line, ball, blob, oval} = SCRAP.pen, INK = SCRAP.ink
const spikes = (n, a, b) => Array.from({length: n * 2}, (_, i) => [Math.cos(i / n * Math.PI) * (i % 2 ? a : b * (.85 + i * 7 % 5 * .07)), Math.sin(i / n * Math.PI) * (i % 2 ? a : b * (.85 + i * 7 % 5 * .07)), 1])
Object.assign(SCRAP.kit, {
  cross() {
    line(11, [-44, -40], [2, 2], [42, 44])
    line(11, [44, -42], [-2, 0], [-44, 42])
    SCRAP.pen.ink([[-42, -38], [2, 2], [40, 42]], 7, {color: "#b0503a"})
    SCRAP.pen.ink([[42, -40], [-2, 0], [-42, 40]], 7, {color: "#b0503a"})
  },
  star() {
    for (let i = 0; i < 7; i++) {
      const a = i * .9
      SCRAP.pen.ink([[Math.cos(a) * 14, Math.sin(a) * 13], [Math.cos(a) * 38, Math.sin(a) * 36]], 8, {color: "#cf7430"})
    }
    shape(spikes(6, 9, 20), "#f1ddaa", {w: 2.6})
  },
  blast() {
    shape(spikes(11, 40, 64), "#cf7430", {w: 5})
    shape(spikes(9, 25, 43), "#e6b450", {w: 3.4})
    blob(spikes(7, 11, 21), "#f3ead2")
  },
  flame() {
    shape([[-14, 4], [-19, -14], [-8, -28, 1], [-5, -18], [3, -42, 1], [9, -20], [17, -26, 1], [18, -8], [10, 5]], "#cf7430", {w: 3.6})
    blob([[-6, 2], [-6, -10], [1, -22, 1], [7, -8], [5, 2]], "#e9bd55")
  },
  arrowhead: () => shape([[-22, -26, 1], [32, 0, 1], [-22, 26, 1], [-10, 0, 1]], "#b0503a", {w: 5})
})
}
SCRAP.draw = {
  strip(c, x, y, w, h, color, lw = 3.4) {
    c.beginPath()
    c.moveTo(x, y + 2)
    c.lineTo(x + w * .52, y - 1)
    c.lineTo(x + w, y + 1.5)
    c.lineTo(x + w + 2, y + h)
    c.lineTo(x + w * .46, y + h + 1.5)
    c.lineTo(x - 1.5, y + h - 1)
    c.closePath()
    c.fillStyle = color
    c.fill()
    c.lineJoin = "round"
    c.lineWidth = lw
    c.strokeStyle = SCRAP.ink
    c.stroke()
  },
  bar(c, x, y, w, h, k, color, text) {
    const D = SCRAP.draw, q = (w - 4) * clamp(k, 0, 1)
    D.strip(c, x, y, w, h, "#eadfc7", h > 12 ? 3.4 : 2)
    if (q > 1) {
      c.fillStyle = color
      c.fillRect(x + 2, y + 2, q, h - 4)
      if (h > 12) {
        c.beginPath()
        for (let i = x + 4; i < x + q - 6; i += 7) {
          c.moveTo(i, y + h - 4)
          c.lineTo(i + 6, y + h * .55)
        }
        c.lineWidth = 1.4
        c.strokeStyle = "#2c241f70"
        c.stroke()
        c.fillStyle = SCRAP.ink
        c.fillRect(x + q, y + 2, 2.4, h - 4)
      }
    }
    if (text) h > 18 ? D.text(c, text, x + w / 2, y + h / 2 + 1, h * .66) : words(c, text, x + w / 2, y + h / 2 + 1, h * .8, SCRAP.ink, 700)
  },
  text(c, s, x, y, px, color = "#f3ead2", align = "center") {
    c.font = `700 ${px}px Plex,sans-serif`
    c.textAlign = align
    c.textBaseline = "middle"
    c.lineJoin = "round"
    c.lineWidth = px * .24
    c.strokeStyle = SCRAP.ink
    c.strokeText(s, x, y)
    c.fillStyle = color
    c.fillText(s, x, y)
  },
  shade(c, x, y, r) {
    c.beginPath()
    c.ellipse(x, y, r, r * .3, 0, 0, TAU)
    c.fillStyle = "#4a3b3640"
    c.fill()
  },
  ring(c, x, y, r, color, a = 1, fill = 0, k = SCRAP.K) {
    c.save()
    c.globalAlpha *= a
    c.beginPath()
    c.ellipse(x, y, r, r * k, 0, 0, TAU)
    c.lineWidth = 8
    c.strokeStyle = SCRAP.ink
    c.stroke()
    c.lineWidth = 4
    c.strokeStyle = color
    c.stroke()
    if (fill) {
      c.globalAlpha *= .4
      c.beginPath()
      c.ellipse(x, y, r * fill, r * k * fill, 0, 0, TAU)
      c.fillStyle = color
      c.fill()
    }
    c.restore()
  },
  bolt(c, x, y, x2, y2, a) {
    const n = Math.max(3, Math.hypot(x2 - x, y2 - y) / 24 | 0), p = Array.from({length: n + 1}, (_, i) => [x + (x2 - x) * i / n + (i && i < n ? (Math.random() - .5) * 24 : 0), y + (y2 - y) * i / n + (i && i < n ? (Math.random() - .5) * 24 : 0)])
    c.save()
    c.globalAlpha *= a
    c.lineJoin = "round"
    for (const [w, s] of [[9, SCRAP.ink], [4.4, "#f0d98a"]]) {
      c.beginPath()
      p.forEach((q, i) => c[i ? "lineTo" : "moveTo"](...q))
      c.lineWidth = w
      c.strokeStyle = s
      c.stroke()
    }
    c.restore()
  },
  chip(c, x, y, r, color, a) {
    if (r < .8) return
    c.beginPath()
    for (let i = 0; i < 5; i++) c[i ? "lineTo" : "moveTo"](x + Math.cos(a * 9 + i * 1.257) * r * (i % 2 ? 1 : .75), y + Math.sin(a * 9 + i * 1.257) * r * (i % 2 ? 1 : .75))
    c.closePath()
    c.fillStyle = color
    c.fill()
    c.lineWidth = Math.min(2.4, r * .5)
    c.strokeStyle = SCRAP.ink
    c.stroke()
  },
  foe(c, f, x, y, U, t) {
    const d = f.d, wind = f.wind > 0 || f.lit > 0, soft = /bag|bin|heap|tater|spud/.test(f.k), sq = soft ? 1 + Math.sin(f.walk * 1.6) * .1 : 1, k = f.r * 2.5 * U / SCRAP.size[f.k] * (f.age < .25 ? .3 + f.age * 2.8 : 1), up = (f.y || 0) + (d.fly ? .7 + Math.sin(t * 3 + f.x) * .1 : 0), flip = Math.sin(f.a) < 0 ? -1 : 1, shiver = wind ? Math.sin(t * 60) * .05 * f.r * U : 0
    const o = SCRAP.beast(f.k, Math.floor(d.fly ? t * 12 + f.x : f.walk * .9 + t * 1.5) & 1), fx = k * flip / Math.sqrt(sq), fy = k * sq * (wind ? .88 : 1), r = soft ? 0 : Math.sin(f.walk) * .06
    const dye = f.flash > 0 ? d.big ? "#fff6e02c" : "#fff6e0d8" : f.ice > 0 ? "#86aebfb0" : wind ? "#c0452f80" : f.buff ? "#c7973f60" : f.slow > 0 ? "#86aebf60" : ""
    if (!f.spin) return SCRAP.stamp(c, o, x + shiver, y - up * U, 1, r, fx, fy, dye)
    const mid = (o.y + o.h / 2) * k
    c.save()
    c.translate(x, y - up * U + mid)
    c.rotate(f.spin)
    SCRAP.stamp(c, o, 0, -mid, 1, 0, k * flip, k, dye)
    c.restore()
  }
}
SCRAP.ear = {
  guns: {
    pistol: ["pistol", 2, .3], dual: ["dual", 2, .24], revolver: ["revolver", 2, .36], rifle: ["rifle", 2, .36], sniper: ["sniper", 2, .42], shotgun: ["shotgun", 2, .36], autoshot: ["autoshot", 2, .28], auto: ["auto", 2, .22], lmg: ["lmg", 2, .24], smg: ["smg", 2, .17], minigun: ["minigun", 3, .15],
    turret: ["turret", 2, .12], nailgun: ["nail", 1, .22], firework: ["launch", 1, .5], grenade: ["launch", 1, .5, 1.3], bazooka: ["launch", 1, .7, .8], spiker: ["bow", 2, .3, .8], crossbow: ["bow", 2, .22], sling: ["light", 2, .14, 1.3], disc: ["blade", 3, .14, 1.4], syringe: ["bow", 2, .14, 1.6],
    tennis: ["light", 2, .16], molotov: ["heavy", 3, .14, 1.2], remote: ["light", 2, .1, 1.5], foam: ["spray", 1, .16], flamer: ["fire", 1, .2]
  },
  arms: {knife: "blade", machete: "blade", sickle: "blade", katana: "blade", pike: "stab", fork: "stab", glove: "light", torch: "light", taser: "light", axe: "heavy", bat: "heavy", pan: "heavy", flail: "heavy", golf: "heavy", hammer: "heavy", wrench: "heavy"},
  load: () => SCRAP.ear.wait ||= new Promise(ok => {
    const s = document.createElement("script")
    s.src = "games/scrap/snd.js"
    s.onerror = ok
    s.onload = async () => {
      const a = sound(), bus = a.createDynamicsCompressor(), out = {}
      bus.threshold.value = -16
      bus.ratio.value = 6
      bus.release.value = .12
      bus.connect(master)
      await Promise.all(Object.entries(SCRAP.wav).map(async ([k, v]) => {
        try { out[k] = await a.decodeAudioData(Uint8Array.from(atob(v), q => q.charCodeAt(0)).buffer) } catch {}
      }))
      SCRAP.wav = null
      Object.assign(SCRAP.ear, {bus, bufs: out})
      ok()
    }
    document.head.append(s)
  }),
  play(k, vol, rate = 1) {
    const buf = SCRAP.ear.bufs?.[k]
    if (!buf || !conf.sfx) return !!buf
    const a = sound(), s = a.createBufferSource(), g = a.createGain()
    s.buffer = buf
    s.playbackRate.value = rate
    g.gain.value = vol * conf.fx / 10
    s.connect(g).connect(k.startsWith("ui-") ? master : SCRAP.ear.bus)
    s.start()
    return true
  },
  any: (k, n, vol, rate = 1) => SCRAP.ear.play(k + (1 + Math.random() * n | 0), vol, rate * (.95 + Math.random() * .1)),
  tone: (k, vol = .5) => SCRAP.ear.play("ui-" + k, vol),
  take(on) {
    const E = SCRAP.ear, old = E.old ||= {...sfx}
    Object.assign(sfx, on ? {move: () => E.tone("hover", .55) || old.move(), ok: () => E.tone("select") || old.ok(), back: () => E.tone("back") || old.back()} : old)
  }
}
SCRAP.skies = {dusk: {c: "#be5a004d"}, dawn: {c: "#64053d2e"}, night: {c: "#040e3c90", glow: 1}}
SCRAP.life = load => load("life") || {open: {}, best: {}, danger: 0}

GAMES.scrap = ({view, award, opt, load, save}) => {
  const g = {score: "", over: false}, life = SCRAP.life(load), n = opt?.n || 1
  let run, A, lair, stage = "pick", laid = 0, zoom = 1, clock = 0, cam, wait = 0, title = 0, pops = [], bits = [], zaps = [], shake = 0, seen = {}, hint = 9, fps = 0, started = 0
  SCRAP.ear.load()
  SCRAP.ear.take(1)
  const gloom = document.createElement("canvas"), lamp = document.createElement("canvas")
  lamp.width = lamp.height = 128
  {
    const q = lamp.getContext("2d"), l = q.createRadialGradient(64, 64, 0, 64, 64, 64)
    l.addColorStop(0, "#000")
    l.addColorStop(.45, "#000000a8")
    l.addColorStop(1, "#0000")
    q.fillStyle = l
    q.fillRect(0, 0, 128, 128)
  }
  const cold = Object.keys(SCRAP.foes).flatMap(k => [[k, 0], [k, 1]]), warm = () => {
    if (g.shut || !cold.length) return
    const o = SCRAP.beast(...cold.pop())
    SCRAP.cut(o, 1)
    setTimeout(warm, 25)
  }
  setTimeout(warm, 400)
  let lag = .016, then = 0
  const pace = t => {
    const d = t - then
    then = t
    if (stage !== "wave" || d <= 0 || d > .25) return
    lag += (d - lag) * .02
    if (lag < .023 || (SCRAP.sharp || 3.7e6) <= 9e5) return
    SCRAP.sharp = g.sharp = Math.max(9e5, Math.min(SCRAP.sharp || 3.7e6, innerWidth * innerHeight * Math.min(devicePixelRatio || 1, 1.5) ** 2) * .7)
    lag = .016
  }
  const api = {
    keep: () => save("run", run),
    quit: () => {
      sfx.back()
      if (stage === "rest") api.keep()
      lair.shut()
      menuCard(["m"])
    }
  }
  const start = () => {
    lair?.shut()
    A = SCRAP.begin(run)
    laid = run.zone
    stage = "wave"
    title = 3.2
    cam = null
    pops = []
    bits = []
    zaps = []
    hint = run.wave < 2 ? 9 : 0
    conf.sfx && [0, 7, 12].forEach((v, i) => note(330 * 2 ** (v / 12), .5, .03, "triangle", .01, i * .08))
    wake()
  }
  const settle = () => {
    for (const k of SCRAP.sums) {
      life[k] = (life[k] || 0) + (run.tally[k] || 0)
      run.tally[k] = 0
    }
    for (const p of run.players) life.best[p.char] = Math.max(life.best[p.char] || 0, run.wave)
    if (run.won) life.danger = Math.max(life.danger || 0, Math.min(5, run.danger + 1))
    for (const id of SCRAP.unlocked(run, life)) {
      life.open[id] = 1
      toast("", L("شخصية جديدة", "New survivor"), pick(SCRAP.chars[id].n))
    }
    save("life", life)
    const w = run.wave
    if (w >= 10) award(0)
    if (run.players.some(p => p.weapons.some(x => x.t > 2))) award(1)
    if (w >= 20) award(2)
    if (Object.keys(life.open).length >= 8) award(3)
    if (w >= 35) award(4)
    if (run.won && run.danger > 4) award(5)
    if (w >= 50) award(6)
  }
  const rest = () => {
    stage = "rest"
    for (let i = run.seat || 0; i < run.players.length; i++) {
      const p = run.players[i], go = () => {
        api.keep()
        rest()
      }
      run.seat = i
      if (p.ups > 0) return lair.ups(p, i, go)
      if (p.gifts?.length) return lair.gift(p, i, go)
      if (!p.ready) {
        p.ready = 1
        SCRAP.open(run, p)
        api.keep()
      }
      return lair.shop(p, i, i === run.players.length - 1, () => {
        p.ready = 0
        run.seat = i + 1
        if (run.seat < run.players.length) return go()
        run.seat = 0
        run.next = 1
        api.keep()
        run.next = 0
        start()
      })
    }
  }
  const choose = () => {
    lair = SCRAP.lair({players: Array(n).fill(0)}, api)
    const picks = [], step = i => {
      if (i === n) return lair.pickDanger(life, d => {
        life.last = d
        save("life", life)
        run = SCRAP.fresh(picks, d)
        lair.shut()
        lair = SCRAP.lair(run, api)
        start()
      }, () => step(n - 1))
      picks.length = i
      lair.pickChar(i, life, id => lair.pickWeapon(i, id, k => {
        picks[i] = [id, k]
        step(i + 1)
      }, () => step(i)), () => i ? step(i - 1) : api.quit())
    }
    step(0)
  }
  const open = () => {
    started = 1
    const old = opt?.resume && load("run")
    if (!old) return choose()
    run = old
    lair = SCRAP.lair(run, api)
    if (run.next) {
      run.next = 0
      return start()
    }
    A = null
    rest()
  }
  const burst = (x, z, c, k, r = .5, v = 3) => {
    if (bits.length > 180) return
    for (let i = 0; i < k; i++) {
      const a = Math.random() * TAU, w = v * (.3 + Math.random())
      bits.push({x: x + Math.cos(a) * r * .3, y: .3 + Math.random() * .4, z: z + Math.sin(a) * r * .3, vx: Math.cos(a) * w, vy: 1 + Math.random() * 3, vz: Math.sin(a) * w, t: 0, m: .35 + Math.random() * .3, r: r * (.35 + Math.random() * .4), c})
    }
  }
  const sound = (k, gap, f) => {
    if (!conf.sfx || clock - (seen[k] ?? -9) < gap) return
    seen[k] = clock
    f()
  }
  const hear = {
    shoot: e => sound("shoot" + (SCRAP.ear.guns[e.w]?.[0] || ""), .065, () => SCRAP.ear.guns[e.w] && SCRAP.ear.any(...SCRAP.ear.guns[e.w]) ? 0 : ["firework", "shotgun", "rifle", "revolver", "autoshot", "sniper", "grenade", "bazooka", "spiker"].includes(e.w) ? (note(120, .18, .022, "triangle"), note(70, .22, .03, "sine")) : note(["molotov", "foam", "remote", "flamer", "tennis"].includes(e.w) ? 760 : e.w === "laser" ? 560 : 320 + Math.random() * 60, .07, ["nailgun", "smg", "auto", "lmg", "minigun", "flamer"].includes(e.w) ? .004 : .008, "triangle")),
    swing: e => sound("swing", .08, () => SCRAP.ear.arms[e.w] && SCRAP.ear.any(SCRAP.ear.arms[e.w], 2, .13) ? 0 : note(210 + Math.random() * 40, .1, .009, "triangle", .02)),
    hit: () => sound("hit", .06, () => note(150 + Math.random() * 60, .07, .012, "sine")),
    die: e => sound("die", .07, () => note(e.big ? 70 : 200 + Math.random() * 80, e.big ? 1 : .14, e.big ? .08 : .014, "sine")),
    boom: () => sound("boom", .1, () => SCRAP.ear.any("boom", 2, .4, 1.1) || (note(62, .5, .06, "sine"), note(96, .25, .025, "triangle"))),
    pick: () => {
      if (clock - (seen.chain ?? -9) > .8) seen.up = 0
      seen.chain = clock
      sound("pick", .045, () => note(660 * 2 ** (Math.min(12, seen.up = (seen.up || 0) + 1) / 12), .1, .01, "sine"))
    },
    hurt: () => sound("hurt", .1, () => (note(110, .22, .05, "triangle"), note(82, .3, .04, "sine"))),
    heal: () => sound("heal", .4, () => note(880, .2, .008, "sine", .03)),
    eat: () => note(520, .12, .02, "triangle"),
    crate: () => SCRAP.ear.tone("reward", .4) || [0, 4, 7, 12].forEach((v, i) => note(523 * 2 ** (v / 12), .4, .025, "triangle", .004, i * .06)),
    level: () => SCRAP.ear.tone("level-up", .4) || [0, 5, 9, 12].forEach((v, i) => note(587 * 2 ** (v / 12), .5, .025, "sine", .005, i * .06)),
    zap: () => sound("zap", .08, () => note(1300 + Math.random() * 500, .06, .007, "triangle")),
    bolt: () => sound("bolt", .12, () => (note(90, .4, .05, "triangle"), note(1500, .05, .01, "triangle"))),
    burst: () => sound("boom", .1, () => SCRAP.ear.any("boom", 2, .3, 1.35) || note(75, .4, .045, "sine")),
    dodge: () => sound("dodge", .2, () => note(980, .1, .01, "sine", .03)),
    thud: () => sound("boom", .1, () => SCRAP.ear.any("boom", 2, .25, .8) || note(60, .4, .05, "sine")),
    roar: () => [58, 77, 51].forEach((f, i) => note(f, 1.2, .07, "triangle", .08, i * .16)),
    down: () => [0, -4, -9].forEach((v, i) => note(330 * 2 ** (v / 12), .6, .035, "triangle", .01, i * .14)),
    revive: () => [0, 7, 12, 19].forEach((v, i) => note(392 * 2 ** (v / 12), .8, .035, "sine", .01, i * .08))
  }
  const pop_ = (text, x, y, z, c, size, life = .7) => {
    if (pops.length > 46) pops.shift()
    pops.push({text, sum: +text || 0, x: x + (Math.random() - .5) * .3, y, z, c, size, t: 0, life})
  }
  const flash = q => zaps.length < 60 && zaps.push(q)
  const read = e => {
    if (conf.sfx) hear[e.k]?.(e)
    if (e.k === "hurt") SCRAP.hands.buzz(170, .7)
    else if (e.k === "roar" || e.k === "down") SCRAP.hands.buzz(480, 1)
    else if (e.k === "crate") SCRAP.hands.buzz(90, 0, .6)
    if (e.k === "hit") {
      const o = pops.length > 10 && pops.find(q => q.sum && q.t < .3 && Math.abs(q.x - e.x) < 1.3 && Math.abs(q.z - e.z) < 1)
      if (o) {
        o.sum += e.n
        o.text = String(o.sum)
        if (e.crit) o.c = "#e2b04a"
      } else if (!e.quiet || e.n > 3) pop_(String(e.n), e.x, 1 + e.r, e.z, e.crit ? "#e2b04a" : e.quiet ? "#d98a4a" : "#f3ead2", e.crit ? 27 : 19)
      if (!e.quiet && zaps.length < 40) zaps.push({star: 1, x: e.x, z: e.z, r: e.x * 5, t: 0, m: .13})
    } else if (e.k === "die") {
      burst(e.x, e.z, e.c, e.big ? 34 : 7, e.big ? .9 : .42, e.big ? 6 : 3)
      if (e.big) shake = .7
    } else if (e.k === "hurt") {
      pop_(`\u2066${-e.n}\u2069`, e.x, 1.7, e.z, "#d9674f", 30)
      shake = Math.max(shake, .35)
    } else if (e.k === "heal" && e.n >= 1) pop_(`\u2066+${Math.round(e.n)}\u2069`, e.x, 1.7, e.z, "#b4c480", 20)
    else if (e.k === "dodge") pop_(L("راوغ", "Dodge"), e.x, 1.7, e.z, "#b5c9c6", 20)
    else if (e.k === "boom" || e.k === "burst") {
      flash({blast: 1, x: e.x, z: e.z, r: e.r, t: 0, m: .34})
      burst(e.x, e.z, "#6b5e51", 6, e.r * .4, e.r * 2)
      shake = Math.max(shake, .18)
    } else if (e.k === "thud") {
      burst(e.x, e.z, "#7b5a3e", 10, .8, 5)
      shake = Math.max(shake, .3)
    } else if (e.k === "zap") flash({...e, t: 0, m: .16})
    else if (e.k === "bolt") {
      flash({up: 1, x: e.x, z: e.z, t: 0, m: .25})
      flash({ring: 1, x: e.x, z: e.z, r: e.r, t: 0, m: .3, c: "#5d7f8c"})
      burst(e.x, e.z, "#f0d98a", 6, .3, 4)
    } else if (e.k === "mend") zaps.push({ring: 1, x: e.x, z: e.z, r: 3.4, t: 0, m: .45, c: "#7f8f62"})
    else if (e.k === "bush") burst(e.x, e.z, "#6f94a0", 12, .4, 3.5)
    else if (e.k === "level") {
      pop_(L("مستوى جديد", "Level up"), e.x, 2.1, e.z, "#e2b04a", 25, 1.2)
      zaps.push({ring: 1, x: e.x, z: e.z, r: 1.8, t: 0, m: .5, c: "#c7973f"})
    } else if (e.k === "crate") pop_(L("صندوق", "Crate"), e.x, 2, e.z, "#e2b04a", 24, 1.1)
    else if (e.k === "revive") {
      pop_(L("رجعت للحياة", "Back to life"), e.x, 2.1, e.z, "#e2b04a", 28, 1.4)
      burst(e.x, e.z, "#c7973f", 22, .5, 5)
    } else if (e.k === "roar") pop_(pick(SCRAP.foes[e.foe].n), e.x, 3.2, e.z, "#d9674f", 30, 1.6)
  }
  g.step = dt => {
    if (!started) return open()
    clock += dt
    if (!A) return
    title -= dt
    hint -= dt
    shake = Math.max(0, shake - dt * 1.8)
    for (const b of bits) {
      b.t += dt
      b.x += b.vx * dt
      b.y = Math.max(.06, b.y + b.vy * dt)
      b.z += b.vz * dt
      b.vy -= dt * 9
      b.vx *= 1 - dt * 3
      b.vz *= 1 - dt * 3
    }
    bits = bits.filter(b => b.t < b.m)
    for (const q of [...pops, ...zaps]) q.t += dt
    pops = pops.filter(q => q.t < q.life)
    zaps = zaps.filter(q => q.t < q.m)
    if (wait > 0) {
      wait -= dt
      if (stage === "won") {
        for (const d of A.drops) if (d.got && !d.gone) {
          const e = SCRAP.near(A, d.x, d.z) || A.ps[0], k = Math.min(1, dt * (3 + (d.pull = (d.pull || 0) + dt * 14)))
          d.x += (e.x - d.x) * k
          d.z += (e.z - d.z) * k
          if (Math.hypot(e.x - d.x, e.z - d.z) < .5) {
            d.gone = 1
            if (conf.sfx) hear.pick()
          }
        }
        A.drops = A.drops.filter(d => !d.gone || d.k !== "nut")
      }
      if (wait > 0) return
      if (stage === "won") {
        run.seat = 0
        SCRAP.done(run, A)
        settle()
        api.keep()
        return rest()
      }
      const top = Math.max(life.top || 0, run.wave), record = run.wave > (life.top || 0)
      life.top = top
      SCRAP.peak(run, "wave", run.wave)
      settle()
      save("run", null)
      g.result = {title: record ? L("رقم جديد", "New record") : L("طحت", "You fell"), text: L(`وصلت الموجة ${run.wave} وهزمت ${run.kills || 0} من الأعداء`, `You reached wave ${run.wave} and beat ${run.kills || 0} enemies`)}
      g.over = true
      return
    }
    if (stage !== "wave") return
    const slow = Math.min(dt, 1 / 30)
    SCRAP.step(A, slow, A.ps.map((_, i) => {
      return SCRAP.hands.move(i, n)
    }))
    A.ev.forEach(read)
    A.ev = []
    if (!A.over) return
    run.kills = (run.kills || 0) + A.kills
    stage = A.over === "win" ? "won" : "lost"
    wait = stage === "won" ? 1.7 : 2.2
    if (stage === "won") {
      for (const f of A.foes) burst(f.x, f.z, f.d.c, 5, .4, 3)
      A.gone = A.foes.length
      SCRAP.sweep(A)
      conf.sfx && [0, 4, 7, 12, 16].forEach((v, i) => note(440 * 2 ** (v / 12), .7, .028, "triangle", .005, i * .08))
    }
  }
  g.draw = (c, t) => {
    const {W, H} = view, D = SCRAP.draw
    if (!A) {
      c.fillStyle = "#d9ccb0"
      return c.fillRect(0, 0, W, H)
    }
    pace(t)
    const live = A.ps.filter(e => !e.dead), all = live.length ? live : A.ps, mx = all.reduce((q, e) => q + e.x, 0) / all.length, mz = all.reduce((q, e) => q + e.z, 0) / all.length, wide = all.length > 1 ? Math.max(...all.map(e => Math.max(Math.abs(e.x - mx) / Math.max(1, W / H), Math.abs(e.z - mz)))) : 0
    const K = SCRAP.K, land_ = SCRAP.ground(SCRAP.zones[laid].id), GW = land_.W / land_.P, GH = land_.H / land_.P
    zoom += ((H > W ? 1 : 1) / (1 + Math.max(0, wide - 4.5) * .13) - zoom) * .1
    const map = conf.map, U = map ? Math.min(W / (SCRAP.HX * 2 + 1.4), H / (SCRAP.HZ * 2 * K + 2.6)) : Math.max(Math.min(H / 12, W / 9.5) * zoom, W / GW, H / GH), rx = Math.max(0, GW / 2 - W / 2 / U), rz = Math.max(0, GH / 2 - H / 2 / U)
    const want = map ? [0, -.5] : [clamp(mx, -rx, rx), clamp(mz * K, -rz, rz)]
    if (map) {
      cam = want
      zoom = 1
    }
    cam ||= [...want]
    if (!map) cam = cam.map((v, i) => clamp(v + (want[i] - v) * .11, i ? -rz : -rx, i ? rz : rx))
    const quake = map ? 0 : shake, ox = W / 2 - cam[0] * U + (quake ? Math.sin(t * 71) * quake * 7 : 0), oy = H / 2 - cam[1] * U + (quake ? Math.cos(t * 83) * quake * 6 : 0), X = x => ox + x * U, Y = z => oy + z * K * U, a = U / 62, px_ = innerHeight / H
    SCRAP.hands.aim.from = [X(A.ps[0].x) * px_, Y(A.ps[0].z) * px_]
    for (const i of [-1, 1, 0]) for (const j of [-1, 1, 0]) {
      const x = ox + i * GW * U, y = oy + j * GH * U
      if (Math.abs(x - W / 2) > (GW * U + W) / 2 || Math.abs(y - H / 2) > (GH * U + H) / 2) continue
      c.save()
      c.translate(x, y)
      c.scale(i ? -1 : 1, j ? -1 : 1)
      c.drawImage(land_.c, -GW / 2 * U, -GH / 2 * U, GW * U, GH * U)
      c.restore()
    }
    if (map) {
      const x0 = X(-SCRAP.HX - .7), x1 = X(SCRAP.HX + .7), y0 = Y(-SCRAP.HZ) - 1.6 * U, y1 = Y(SCRAP.HZ) + .8 * U
      c.fillStyle = "#2c241f90"
      c.beginPath()
      c.rect(0, 0, W, H)
      c.rect(x0, y0, x1 - x0, y1 - y0)
      c.fill("evenodd")
    }
    const seen_ = (x, z, r = 2.5) => X(x + r) > 0 && X(x - r) < W && Y(z + r) > -U && Y(z - r) < H + U, item_ = (id, x, y, k, r, fx, fy, dye) => SCRAP.stamp(c, SCRAP.bit(id), x, y, k * a, r, fx, fy, dye), shade = (x, z, r, y = 0) => D.shade(c, X(x), Y(z), r * U * (1 - Math.min(.4, y * .2)))
    for (const q of A.pits) D.ring(c, X(q.x), Y(q.z), q.r * U, q.zap ? "#5d7f8c" : "#a4553b", 1, 1 - q.t / q.all)
    for (const m of A.marks) item_("cross", X(m.x), Y(m.z), (m.big ? 1.3 : .55) * (.9 + Math.sin(clock * 16) * .12), 0, 1, K, m.k === "cart" ? "#5d7f8cff" : "")
    if (n > 1 || map) for (const e of live) D.ring(c, X(e.x), Y(e.z), U * .62, TEAM[e.i], 1)
    for (const q of zaps) if (q.ring) D.ring(c, X(q.x), Y(q.z), q.r * U * (1 - (1 - q.t / q.m) ** 2 * .6), q.c, 1 - q.t / q.m)
    for (const e of A.ps) shade(e.x, e.z, .5)
    if (stage !== "won") for (const f of A.foes) if (seen_(f.x, f.z)) shade(f.x, f.z, f.r * 1.05, (f.y || 0) + (f.d.fly ? .7 : 0))
    for (const f of A.trees) shade(f.x, f.z, .52)
    for (const d of A.drops) if (d.k === "nut" && seen_(d.x, d.z)) {
      const y = Math.abs(Math.sin(clock * 3 + d.x * 2)) * .08, k = Math.min(1, d.t * 6) * Math.min(1.1, .4 + Math.sqrt(d.n) * .1)
      shade(d.x, d.z, .16)
      item_("nut", X(d.x), Y(d.z) - (y + .12) * U, k, Math.sin(d.x * 7) * .6)
    }
    const list = []
    for (const d of A.drops) if (d.k !== "nut") list.push([d.z, () => {
      shade(d.x, d.z, d.k === "food" ? .24 : .48)
      item_(d.k, X(d.x), Y(d.z) - Math.abs(Math.sin(clock * 3 + d.x)) * .1 * U, Math.min(1, d.t * 6) * (d.k === "food" ? .62 : .72), Math.sin(clock * 2 + d.z) * .05)
    }])
    for (const f of A.trees) {
      list.push([f.z, () => item_("bush", X(f.x) + (f.shake > 0 ? Math.sin(clock * 50) * .05 * U : 0), Y(f.z), .78, 0, 1, 1, f.flash > 0 ? "#fff6e0d0" : "")])
      f.flash -= .016
      f.shake -= .016
    }
    for (const q of A.towers) list.push([q.k === "mine" ? q.z - 9 : q.z, () => {
      if (q.k === "mine") return item_("mine", X(q.x), Y(q.z), .5)
      shade(q.x, q.z, .42)
      q.kick = Math.max(0, (q.kick || 0) - .1)
      item_(q.k, X(q.x), Y(q.z), .66)
      if (q.k === "turret") {
        const r = Math.atan2(Math.cos(q.a) * K, Math.sin(q.a))
        item_("gun", X(q.x) - Math.cos(r) * q.kick * .12 * U, Y(q.z) - .56 * U - Math.sin(r) * q.kick * .12 * U, .66, r, 1, Math.cos(r) < 0 ? -1 : 1)
      }
    }])
    if (stage !== "won") for (const f of A.foes) if (seen_(f.x, f.z, 3)) list.push([f.z, () => {
      D.foe(c, f, X(f.x), Y(f.z), U, clock)
      if (f.bt > 0) item_("flame", X(f.x) + Math.sin(clock * 9 + f.walk) * .1 * U, Y(f.z) - f.r * U * .4, .5 + f.r * .5, 0, Math.sin(clock * 17 + f.x) > 0 ? 1 : -1, .9 + Math.sin(clock * 21) * .12)
      if (f.hp < f.max && f.max > 40 && !f.d.big && (A.foes.length < 40 || f.flash > -.8)) D.bar(c, X(f.x) - (map ? 14 : 22), Y(f.z) + SCRAP.beast(f.k).y * f.r * 2.5 * U / SCRAP.size[f.k] - (f.d.fly ? .75 : 0) * U - (map ? 7 : 10), map ? 28 : 44, map ? 6 : 8, f.hp / f.max, "#a85443")
    }])
    for (const e of A.ps) list.push([e.z, () => {
      const id = e.p.char, k = U * .0064, x = X(e.x), y = Y(e.z)
      if (Math.abs(e.vx) > .6) e.flip = e.vx < 0 ? -1 : 1
      if (e.dead) return SCRAP.stand(c, id, x, y, k, clock, {down: 1, flip: e.flip || 1})
      const arms = e.w.map(w => {
        w.kick = Math.max(0, (w.kick || 0) - .09)
        const q = w.a + (w.turn || 0), out = (w.out || 0) - w.kick * (w.act === "shoot" ? .16 : 0), many = e.w.length > 8 ? .7 : 1, flat = SCRAP.upright.has(w.k), r = Math.atan2(Math.cos(q) * K, Math.sin(q)), left = Math.cos(r) < 0 ? -1 : 1, s = U * .0047 * many * (flat ? .86 : 1)
        const px = X((w.x ?? e.x) + Math.sin(q) * out), py = Y((w.z ?? e.z) + Math.cos(q) * out) - .62 * U + Math.sin(clock * 2.6 + (w.x || 0) * 3) * .03 * U, rot = flat ? left * w.kick * .5 : r, grip = (SCRAP.grip[w.k] ?? -78) * s
        return {x: flat ? px : px + Math.cos(r) * grip, y: flat ? py + 24 * s : py + Math.sin(r) * grip, draw: () => SCRAP.stamp(c, SCRAP.arm(w.k), px, py, s, rot, flat ? left : 1, flat ? 1 : left)}
      }), side = arms.map((_, i) => Math.sin(i / arms.length * TAU + .5)), R = side.indexOf(Math.max(...side)), Q = arms.length > 1 ? side.indexOf(Math.min(...side)) : -1, back = arms.filter((q, i) => i !== R && i !== Q && q.y < y - .8 * U), front = arms.filter((q, i) => i !== R && i !== Q && !back.includes(q))
      back.forEach(q => q.draw())
      SCRAP.stand(c, id, x, y, k, clock, {walk: e.walk, pace: Math.min(1, Math.hypot(e.vx, e.vz) / 4), flip: e.flip || 1, hurt: e.inv > 0 && Math.sin(clock * 30) > 0, reach: (e.flip || 1) > 0 ? [arms[Q], arms[R]] : [arms[R], arms[Q]]})
      front.forEach(q => q.draw())
    }])
    list.sort((p, q) => p[0] - q[0]).forEach(q => q[1]())
    const sky = SCRAP.skies[A.sky]
    if (sky && (sky.glow || SCRAP.zones[laid].id !== "metro")) {
      if (sky.glow) {
        const z = 6, q = gloom.getContext("2d")
        if (gloom.width !== Math.ceil(W / z) || gloom.height !== Math.ceil(H / z)) [gloom.width, gloom.height] = [Math.ceil(W / z), Math.ceil(H / z)]
        q.globalCompositeOperation = "copy"
        q.fillStyle = sky.c
        q.fillRect(0, 0, gloom.width, gloom.height)
        q.globalCompositeOperation = "destination-out"
        for (const [e, r] of [...live.map(e => [e, 5.2]), ...A.towers.filter(t => t.k !== "mine").map(t => [t, 2.4])]) q.drawImage(lamp, (X(e.x) - r * U) / z, (Y(e.z) - (.4 + r) * U) / z, r * U * 2 / z, r * U * 2 / z)
        c.drawImage(gloom, 0, 0, W, H)
      } else {
        c.fillStyle = sky.c
        c.fillRect(0, 0, W, H)
      }
    }
    for (const q of A.shots) {
      const x = X(q.x), y = Y(q.z) - .62 * U, r = Math.atan2(Math.cos(q.a) * K, Math.sin(q.a))
      if (q.look === "disc" || ["bottle", "stone", "tennis", "grenade"].includes(q.look)) item_(q.look, x, y, q.look === "bottle" ? .8 : .5, clock * 14)
      else if (q.look === "foam") {
        c.globalAlpha = clamp(q.life * 5, 0, .9)
        item_("foam", x, y, .5 + Math.sin(q.x * 5) * .12, q.x)
        c.globalAlpha = 1
      } else if (q.look === "flame") {
        c.globalAlpha = clamp(q.life * 6, 0, .95)
        item_("flame", x, y + .2 * U, .42 + clamp(.35 - q.life, 0, .35) * 1.6, r + Math.PI / 2, Math.sin(clock * 30 + q.x) > 0 ? 1 : -1)
        c.globalAlpha = 1
      } else item_(q.look, x, y, .55, r)
    }
    for (const q of A.bad) q.look ? item_(q.look, X(q.x), Y(q.z) - .5 * U, q.r * 2.6, Math.atan2(q.vz * K, q.vx)) : item_("spit", X(q.x), Y(q.z) - .5 * U, q.r * 2.4, clock * 5)
    for (const b of bits) D.chip(c, X(b.x), Y(b.z) - b.y * U, b.r * U * .55 * (1 - b.t / b.m * .6), b.c, b.x)
    for (const q of zaps) {
      const k = q.t / q.m
      if (q.star) item_("star", X(q.x), Y(q.z) - .5 * U, .35 + k * .3, q.r)
      else if (q.blast) {
        c.globalAlpha = Math.min(1, (1 - k) * 2.5)
        item_("blast", X(q.x), Y(q.z) - .2 * U, q.r * (.55 + Math.sqrt(k) * .55), q.x * 3)
        c.globalAlpha = 1
      } else if (!q.ring) q.up ? D.bolt(c, X(q.x), -20, X(q.x), Y(q.z), 1 - k) : D.bolt(c, X(q.x), Y(q.z) - .6 * U, X(q.x2), Y(q.z2) - .5 * U, 1 - k)
    }
    for (const p of pops) {
      c.globalAlpha = Math.min(1, (p.life - p.t) * 4)
      D.text(c, p.text, X(p.x), Y(p.z) - (p.y + p.t * 1.3) * U, p.size * (map ? .68 : 1) * (1 + Math.max(0, .12 - p.t) * 3), p.c)
    }
    c.globalAlpha = 1
    const dim = Math.max(0, 1 - (3.3 - title) * 3)
    if (dim > 0) {
      c.fillStyle = `rgba(217,204,176,${dim})`
      c.fillRect(0, 0, W, H)
    }
    const ar = conf.lang === "ar", small = W < 700, w = small ? 122 : n > 2 ? Math.min(150, W / 8) : 164, left = Math.max(0, A.left), cx = small ? ar ? W - 50 : 50 : W / 2, cy = small ? 52 : 0
    const under = (e, x0, x1, y1) => X(e.x) > x0 - 20 && X(e.x) < x1 + 20 && Y(e.z) - U * 1.5 < y1
    const rows = Math.ceil(n / (small ? 1 : 2)) * (small ? 68 : 78) + 16, wide_ = (small || n < 2 ? w : w * 2 + 14) + 16
    if (map && live.some(e => under(e, ar ? 0 : W - wide_, ar ? wide_ : W, rows) || under(e, cx - 58, cx + 58, 74 + cy))) c.globalAlpha = .3
    A.ps.forEach((e, i) => {
      const col = small ? 0 : i % 2 * (w + 14), x = ar ? 16 + col : W - 16 - w - col, y = 14 + (small ? i * 68 : (i >> 1) * 78), p = e.p, nx = ar ? x + 13 : x + w - 13, s = ar ? 1 : -1
      D.bar(c, x, y, w, small ? 20 : 23, e.hp / e.s.hp, n > 1 ? TEAM[i] : "#a85443", `\u2066${Math.ceil(e.hp)} / ${e.s.hp}\u2069`)
      D.bar(c, ar ? x : x + w * .22, y + (small ? 24 : 27), w * .78, small ? 14 : 15, p.xp / SCRAP.level(p.lvl), "#8a8d54", L(`مستوى ${p.lvl}`, `Level ${p.lvl}`))
      SCRAP.stamp(c, SCRAP.bit("nut"), nx, y + (small ? 51 : 57), small ? .33 : .4, .2)
      D.text(c, String(p.cash), nx + s * (small ? 13 : 17), y + (small ? 51 : 57), small ? 18 : 21, "#f3ead2", ar ? "left" : "right")
      if (p.bag > 0) D.text(c, `\u2066+${p.bag}\u2069`, nx + s * ((small ? 20 : 27) + String(p.cash).length * (small ? 11 : 14)), y + (small ? 52 : 58), small ? 13 : 14, "#e2b04a", ar ? "left" : "right")
    })
    D.strip(c, cx - (small ? 38 : 46), 12 + cy, small ? 76 : 92, small ? 50 : 52, "#eadfc7", 3)
    words(c, L(`الموجة ${A.w}`, `Wave ${A.w}`), cx, small ? 25 + cy : 25, small ? 12 : 13, "#2c241f", 700)
    words(c, String(Math.ceil(left)), cx, small ? 46 + cy : 48, small ? 23 : 25, left < 5.5 ? "#a4452f" : "#2c241f", 700)
    c.globalAlpha = 1
    const big = A.foes.filter(f => f.d.big)
    if (stage === "wave") big.sort((p, q) => q.d.big - p.d.big).slice(0, 3).forEach((f, i) => {
      const bw = Math.min(230, W * .5)
      D.bar(c, W / 2 - bw / 2, H - 30 - i * 25, bw, 19, f.hp / f.max, f.d.big > 1 ? "#7d5a72" : "#a85443", `${pick(f.d.n)} \u2066${Math.ceil(f.hp / f.max * 100)}%\u2069`)
    })
    for (const f of big) {
      const qx = X(f.x), qy = Y(f.z)
      if (qx > 20 && qx < W - 20 && qy > 20 && qy < H - 20) continue
      const q = Math.atan2(qy - H / 2, qx - W / 2)
      SCRAP.stamp(c, SCRAP.bit("arrowhead"), clamp(W / 2 + Math.cos(q) * W, 34, W - 34), clamp(H / 2 + Math.sin(q) * H, 120, H - 80), .7, q)
    }
    const card = (text, sub, k, color = "#eadfc7") => {
      const px = Math.min(58, W / 10), y = H * .3
      c.save()
      c.globalAlpha = clamp(k, 0, 1)
      c.font = `700 ${px}px Plex,sans-serif`
      const tw = c.measureText(text).width
      c.font = `600 ${px * .42}px Plex,sans-serif`
      const bw = Math.min(W - 16, Math.max(tw, sub ? c.measureText(sub).width : 0) + px * 1.5)
      c.translate(W / 2, y)
      c.rotate(-.012)
      D.strip(c, -bw / 2, -px, bw, sub ? px * 2.5 : px * 1.9, color, 5)
      words(c, text, 0, -px * .02, Math.min(px, (bw - px * .6) / tw * px), "#2c241f", 700)
      if (sub) words(c, sub, 0, px * .92, Math.min(px * .42, W / 26), "#5d4f41", 600)
      c.restore()
    }
    const T = A.twist && SCRAP.twists[A.twist], Zn = SCRAP.zones[laid]
    if (stage === "won") card(L("خلصت الموجة", "Wave cleared"), A.sweep?.mine ? A.sweep.all ? L(`حظك حلو، رجعت لك كل الصواميل ${A.sweep.got}`, `Lucky, you got every nut back: ${A.sweep.got}`) : L(`رجع لك نص الصواميل المتروكة ${A.sweep.got}`, `Half the nuts left behind came back: ${A.sweep.got}`) : L(`هزمت ${A.kills} من الأعداء`, `${A.kills} enemies beaten`), 1, "#cfd0a4")
    else if (stage === "lost") card(L("طحت", "You fell"), "", 1, "#d9a08c")
    else if (title > 0) card(A.boss ? L("موجة زعيم", "Boss wave") : T ? pick(T.n) : A.elite ? L("وحش كبير في الطريق", "An elite is coming") : (A.w - 1) % 5 === 0 ? pick(Zn.n) : L(`الموجة ${A.w}`, `Wave ${A.w}`), T ? pick(T.say) : A.w === 1 ? L("اصمد لين ينتهي الوقت", "Hold out until the timer ends") : A.sky === "night" ? L("الليل، الأعداء أسرع والصواميل أكثر", "Night, faster enemies and more nuts") : "", Math.min(title, (3.2 - title) * 4))
    if (hint > 0 && title < 0) {
      c.globalAlpha = Math.min(1, hint)
      D.text(c, touchy() ? L("اسحب بإصبعك في أي مكان عشان تتحرك", "Drag anywhere to move") : n > 1 ? L("تحركوا، والأسلحة تطلق لحالها", "Keep moving, the weapons fire by themselves") : SCRAP.hands.hint(), W / 2, H - 40, Math.min(22, W / 27))
      c.globalAlpha = 1
    }
    const f = [...fingers.values()][0]
    if (f && touchy()) {
      const k = innerHeight / H, x = f.x0 / k, y = f.y0 / k, q = Math.atan2(f.y - f.y0, f.x - f.x0), l = Math.min(44, Math.hypot(f.x - f.x0, f.y - f.y0) / k)
      c.globalAlpha = .6
      D.ring(c, x, y, 46, "#eadfc7", 1, 0, 1)
      disc(c, x + Math.cos(q) * l, y + Math.sin(q) * l, 22, "#2c241f")
      disc(c, x + Math.cos(q) * l, y + Math.sin(q) * l, 18, "#eadfc7")
      c.globalAlpha = 1
    }
  }
  g.sharp = SCRAP.sharp
  g.close = () => {
    g.shut = 1
    lair?.shut()
    SCRAP.ear.take(0)
  }
  g.peek = () => ({A, run, life, start, rest, stage: () => stage, jump: w => {
    run.wave = w - 1
    lair.shut()
    start()
  }})
  return g
}

MENU.scrap = (path, o) => {
  const old = o.load("run"), life = SCRAP.life(o.load)
  if (path[0] === "co") return {look: "main", text: ["كم لاعب معك؟", "How many players?"], picks: [...players(o.pads).slice(1).map(p => ({...p, go: undefined, opt: {n: p.go[0]}})), {label: ["رجوع", "Back"], go: ["m"]}]}
  return menuOf("scrap", path, o, {
    title: ["ناجي واحد ضد مدينة صحت أغراضها", "One survivor against a city whose junk woke up"],
    text: life.top ? [`أبعد موجة وصلتها ${life.top}`, `Your furthest wave is ${life.top}`] : ["اصمد، اشتر، ادمج، وكمّل بدون نهاية", "Survive, shop, merge and never stop"],
    picks: [old && {label: ["كمّل جولتك", "Continue your run"], sub: [`الموجة ${old.wave + 1}`, `Wave ${old.wave + 1}`], opt: {n: old.players.length, resume: 1}}, {label: ["جولة جديدة", "New run"], opt: {n: 1}}, {label: ["العب مع أصحابك", "Play together"], sub: ["من لاعبين لأربعة", "Two to four players"], go: ["co"]}, {label: ["التحكم", "Controls"], sub: ["الكيبورد والماوس واليد", "Keyboard, mouse and controller"], run: () => SCRAP.hands.open()}].filter(Boolean),
    how: [["الحركة", "Move", "بالكيبورد أو الماوس أو اليد، وتغيّر الأزرار من التحكم", "Keyboard, mouse or controller, change the buttons in Controls"], ["الأسلحة", "Weapons", "تطلق لحالها على الأقرب", "Fire at the nearest enemy"], ["الصواميل", "Nuts", "خبرة وفلوس للمتجر", "Experience and money"], ["سلاحين متشابهين", "Two matching weapons", "ادمجهم في سلاح أقوى", "Merge into a stronger one"], ["كل 5 موجات", "Every 5 waves", "مكان جديد، والزعماء في الموجة 10 ومن 20 وفوق", "A new place, bosses on wave 10 and from 20 on"], ["الصواميل المتروكة", "Nuts left behind", "نصها يرجع لك نهاية الموجة، وبالحظ كلها", "Half come back when the wave ends, all of them with luck"]]
  })
}
SHOWS.scrap = (() => {
  const LONG = 11, cast = [
    ["street", "naji", ["bat", "shotgun", "axe", "crossbow"], ["bag", "can", "tv", "suitcase", "boot", "can", "bag", "lamp"]],
    ["park", "cook", ["pan", "knife", "molotov", "firework"], ["cart", "carton", "bulb", "brolly", "boot", "washer", "can", "cam"]],
    ["yard", "wreck", ["chainsaw", "wrench", "disc", "nailgun"], ["gas", "bin", "tap", "bag", "can", "suitcase", "tv", "sofa"]]
  ]
  let born = 0
  return {
    flat: 1,
    at(i) {
      born = performance.now() - (i * LONG + 3) * 1000
    },
    draw(c, W, H, now) {
      born ||= performance.now()
      const all = (performance.now() - born) / 1000 % (LONG * cast.length), i = Math.floor(all / LONG), u = all - i * LONG, [zone, who, arms, mob] = cast[i], tall = H > W * 1.05, ar = conf.lang === "ar"
      const o = SCRAP.ground(zone, 1), z = tall ? W / 430 : Math.max(H / 430, W / 1100), s = z / o.z, run = u * (o.W / o.z - W / z) / LONG, base = tall ? H * .52 : H * .8, k = z * .52, U = k / .0064, hx = W * (tall ? .62 : ar ? .4 : .84)
      c.fillStyle = "#d9ccb0"
      c.fillRect(0, 0, W, H)
      const top = tall ? base - 330 * z : Math.min(0, base - 330 * z), bottom = top + o.H * s
      c.drawImage(o.c, -run * z, top, o.W * s, o.H * s)
      if (top > 0) c.drawImage(o.c, 0, 1, o.W, 2, -run * z, 0, o.W * s, top + 1)
      if (bottom < H) c.drawImage(o.c, 0, o.H - 3, o.W, 2, -run * z, bottom - 1, o.W * s, H - bottom + 2)
      const D = SCRAP.draw, t = now
      for (let j = 0; j < 26; j++) {
        const x = (j * 71 - run) * z
        if (x > hx + 20 && x < W + 60) {
          D.shade(c, x, base + Math.sin(j * 5) * 24 * z, 12 * z)
          SCRAP.stamp(c, SCRAP.bit(j % 6 === 4 ? "food" : "nut"), x, base + Math.sin(j * 5) * 24 * z - 9 * z, z * (j % 6 === 4 ? .5 : .42), j)
        }
      }
      const list = mob.map((q, j) => {
        const d = SCRAP.foes[q], x = hx - (1.5 + (j >> 1) * 1.28 + (d.big ? 1 : 0)) * U + Math.sin(t * 1.4 + j * 2) * .18 * U, y = base + ((j % 2) * 2 - 1) * (.5 + j % 3 * .22) * U * .8 - (d.big ? .5 * U : 0), hop = q === "boot" || q === "can" ? Math.abs(Math.sin(t * 6 + j)) * .3 : 0
        return [y, () => {
          D.shade(c, x, y, d.r * U * 1.3)
          D.foe(c, {k: q, d, r: d.r * (d.big ? .8 : 1.05), a: 1, walk: t * 8 + j, age: 9, x: j, y: hop}, x, y, U, t)
        }]
      })
      list.push([base, () => {
        D.shade(c, hx, base, .55 * U)
        const hold = arms.map((w, j) => {
          const q = j / 4 * TAU + .7, hit = Math.max(0, Math.sin(t * 5 + j * 1.7)) ** 6 * .5, near = !SCRAP.upright.has(w), left = Math.cos(q) < 0 ? -1 : 1, r = near ? q * .35 * left + (left < 0 ? Math.PI : 0) : 0, x = hx + Math.cos(q) * (1.05 + hit) * U, y = base - .85 * U + Math.sin(q) * .62 * U, g = (SCRAP.grip[w] ?? -78) * .0047 * U
          return {x: near ? x + Math.cos(r) * g : x, y: near ? y + Math.sin(r) * g : y + .1 * U, draw: () => SCRAP.stamp(c, SCRAP.arm(w), x, y, U * .0047, r, near ? 1 : left, near ? left : 1)}
        })
        hold.slice(2).forEach(q => q.draw())
        SCRAP.stand(c, who, hx, base, k, t, {walk: t * 9, pace: 1, reach: [hold[1], hold[0]]})
      }])
      list.sort((a, b) => a[0] - b[0]).forEach(q => q[1]())
      const dim = 1 - clamp(Math.min(u, LONG - u) / .5, 0, 1)
      if (dim) {
        c.fillStyle = `rgba(44,36,31,${dim})`
        c.fillRect(0, 0, W, H)
      }
      return true
    }
  }
})()
