let SND = null
const loadSounds = () => loadSounds.p ||= new Promise(ok => {
  const s = document.createElement("script")
  s.src = "core/horror/snd.js"
  s.onload = async () => {
    SND = {}
    const a = sound()
    await Promise.all(Object.entries(SOUNDS).map(async ([k, v]) => {
      try { SND[k] = await a.decodeAudioData(Uint8Array.from(atob(v), q => q.charCodeAt(0)).buffer) } catch {}
    }))
    ok()
  }
  s.onerror = ok
  document.head.append(s)
})

function speakers() {
  const a = sound(), out = a.createGain(), wet = a.createGain(), rev = a.createConvolver(), live = new Set(), N = a.sampleRate
  out.gain.value = conf.sfx ? .15 * conf.fx : 0
  const ir = a.createBuffer(2, N * 2.2, N)
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c)
    let q = 0
    for (let i = 0; i < d.length; i++) {
      q += ((Math.random() * 2 - 1) - q) * (.55 * Math.exp(-i / N * 1.4) + .05)
      d[i] = q * Math.exp(-i / N * 3.1) * (i < N * .012 ? 0 : 1)
    }
  }
  rev.buffer = ir
  wet.gain.value = .55
  out.connect(master)
  wet.connect(rev)
  rev.connect(out)
  const noise = a.createBuffer(1, N * 4, N), nd = noise.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1
  const me = {
    wet,
    play(name, {p, vol = 1, rate = 1, loop = false, at = 0, dry = false} = {}) {
      const buf = name === "noise" ? noise : SND?.[name]
      if (!buf) return {stop() {}, set() {}, move() {}}
      const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter()
      let pan
      s.buffer = buf
      s.loop = loop
      s.playbackRate.value = rate
      g.gain.value = vol
      f.type = "lowpass"
      f.frequency.value = 18000
      s.connect(f).connect(g)
      if (p) {
        pan = new PannerNode(a, {panningModel: "HRTF", distanceModel: "inverse", refDistance: 1.4, rolloffFactor: 1.25, positionX: p[0], positionY: p[1], positionZ: p[2]})
        g.connect(pan)
        pan.connect(out)
        pan.connect(wet)
      } else {
        g.connect(out)
        if (!dry) g.connect(wet)
      }
      s.start(a.currentTime + at)
      const h = {
        p, f, g,
        stop(t = .05) {
          g.gain.setTargetAtTime(0, a.currentTime, t)
          try { s.stop(a.currentTime + t * 6 + .05) } catch {}
        },
        set: (v, t = .2) => g.gain.setTargetAtTime(v, a.currentTime, t),
        move(q) {
          h.p = q
          if (pan) [pan.positionX.value, pan.positionY.value, pan.positionZ.value] = q
        }
      }
      live.add(h)
      s.onended = () => live.delete(h)
      return h
    },
    tone(f, d, v, type = "sine", to = f, at = 0) {
      const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + at
      o.type = type
      o.frequency.setValueAtTime(f, n)
      o.frequency.exponentialRampToValueAtTime(to, n + d)
      g.gain.setValueAtTime(.0001, n)
      g.gain.linearRampToValueAtTime(v, n + Math.min(.04, d * .2))
      g.gain.exponentialRampToValueAtTime(.0001, n + d)
      o.connect(g)
      g.connect(out)
      g.connect(wet)
      o.start(n)
      o.stop(n + d + .05)
    },
    sting(v = 1) {
      me.play("stab", {vol: .75 * v, rate: .94 + Math.random() * .1})
      for (const [f, t] of [[92, 46], [97.4, 49], [739, 698], [783, 830], [1108, 1174]]) me.tone(f, f < 200 ? 2.6 : 1.5, (f < 200 ? .22 : .035) * v, f < 200 ? "sawtooth" : "triangle", t)
      const n = me.play("noise", {vol: .25 * v})
      n.f.frequency.setValueAtTime(5000, a.currentTime)
      n.f.frequency.exponentialRampToValueAtTime(120, a.currentTime + .7)
      n.stop(.25)
    },
    ear(p, d, clear) {
      const l = a.listener
      if (l.positionX) {
        [l.positionX.value, l.positionY.value, l.positionZ.value] = p
        ;[l.forwardX.value, l.forwardY.value, l.forwardZ.value] = d
      } else {
        l.setPosition(...p)
        l.setOrientation(...d, 0, 1, 0)
      }
      for (const h of live) if (h.p) h.f.frequency.setTargetAtTime(clear(h.p) ? 16000 : 900, a.currentTime, .12)
    },
    hush(v) { out.gain.setTargetAtTime(conf.sfx ? v * .15 * conf.fx : 0, a.currentTime, .1) },
    close() {
      for (const h of [...live]) h.stop(.15)
      out.gain.setTargetAtTime(0, a.currentTime, .12)
      setTimeout(() => out.disconnect(), 1500)
    }
  }
  return me
}

const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * .25
}
const ball = (x, y, z, a, b, c, r, s, t) => {
  const k0 = Math.hypot((x - a) / r, (y - b) / s, (z - c) / t), k1 = Math.hypot((x - a) / r / r, (y - b) / s / s, (z - c) / t / t)
  return k1 ? k0 * (k0 - 1) / k1 : -Math.min(r, s, t)
}
const caps = (x, y, z, a, b, r, r2 = r) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]), 0, 1)
  return Math.hypot(x - a[0] - d[0] * q, y - a[1] - d[1] * q, z - a[2] - d[2] * q) - r - (r2 - r) * q
}
function lay(w, plan) {
  const m = w.mesh, cell = new Map(), edge = new Map(), key = (x, z) => x + "," + z, room = (x, z) => cell.get(key(x, z)), T = .08, at = (x, z) => room(Math.floor(x), Math.floor(z))
  w.roomAt = at
  for (const r of plan.rooms) for (let x = r.x; x < r.x + r.w; x++) for (let z = r.z; z < r.z + r.d; z++) cell.set(key(x, z), r)
  for (const [side, list, kind] of [[0, plan.doors || [], "door"], [0, plan.open || [], "open"], [0, plan.wins || [], "win"]]) for (const e of list) edge.set(`${e.x},${e.z},${e.s}`, {...e, kind})
  for (const r of plan.rooms) {
    const f = {mat: "floor", ...r.floor}, c = {mat: "ceil", ...r.ceil}, a = r.x, b = r.x + r.w, s = r.z, e = r.z + r.d
    const y = r.yard ? -.02 : 0
    m.quad([a, y, e], [b, y, e], [b, y, s], [a, y, s], f, [0, 1, 0])
    if (!r.sky) m.quad([a, r.h, s], [b, r.h, s], [b, r.h, e], [a, r.h, e], c, [0, -1, 0])
  }
  const out = {wall: {mat: "concrete"}, h: 0}
  const seg = (s, line, a, b, y0, y1, A, B) => {
    const P = s === "w" ? (u, y, o) => [line + o, y, u] : (u, y, o) => [u, y, line + o], n = s === "w" ? [1, 0, 0] : [0, 0, 1], neg = n.map(v => -v)
    const band = (R, o, nn) => {
      const st = R.wall || out.wall, cut = st.dado ? clamp(st.dado, y0, y1) : y0
      const q = (p0, p1, tint) => p1 - p0 > .001 && m.quad(P(a, p0, o), P(b, p0, o), P(b, p1, o), P(a, p1, o), {mat: "wall", ...st, tint}, nn)
      if (cut > y0) {
        const low = {mat: st.lowMat || st.mat || "wall", tint: st.low, wet: st.wet}
        m.quad(P(a, y0, o), P(b, y0, o), P(b, cut, o), P(a, cut, o), low, nn)
      }
      q(Math.max(y0, cut), y1, st.tint)
      if (y0 === 0 && st.skirt) {
        const c = [(a + b) / 2, o + Math.sign(o) * .008]
        s === "w" ? m.box(line + c[1], 0, c[0], .016, .11, b - a, {mat: "paint", tint: st.skirt, bev: .004}) : m.box(c[0], 0, line + c[1], b - a, .11, .016, {mat: "paint", tint: st.skirt, bev: .004})
      }
    }
    band(A, -T, neg)
    band(B, T, n)
    const end = {mat: "wall", tint: (B.wall || A.wall || out.wall).tint}
    m.quad(P(a, y0, -T), P(a, y0, T), P(a, y1, T), P(a, y1, -T), end, s === "w" ? [0, 0, -1] : [-1, 0, 0])
    m.quad(P(b, y0, T), P(b, y0, -T), P(b, y1, -T), P(b, y1, T), end, s === "w" ? [0, 0, 1] : [1, 0, 0])
    if (y0 > 0) m.quad(P(a, y0, -T), P(b, y0, -T), P(b, y0, T), P(a, y0, T), end, [0, -1, 0])
    if (y1 < Math.max(A.h || 0, B.h || 0)) m.quad(P(a, y1, -T), P(b, y1, -T), P(b, y1, T), P(a, y1, T), end, [0, 1, 0])
  }
  const solid = (s, line, a, b, tall = true) => w.walls.push(s === "w" ? {x0: line - T, x1: line + T, z0: a, z1: b, tall} : {x0: a, x1: b, z0: line - T, z1: line + T, tall})
  const X = plan.rooms.map(r => [r.x, r.x + r.w]).flat(), Z = plan.rooms.map(r => [r.z, r.z + r.d]).flat(), x0 = Math.min(...X), x1 = Math.max(...X), z0 = Math.min(...Z), z1 = Math.max(...Z)
  w.size = [x0, z0, x1, z1]
  for (const s of ["n", "w"]) for (let l = s === "w" ? x0 : z0; l <= (s === "w" ? x1 : z1); l++) {
    let run = null
    const flush = u => {
      if (!run) return
      seg(s, l, run.a - T + .003, u + T - .003, 0, Math.max(run.A.h || 0, run.B.h || 0), run.A, run.B)
      solid(s, l, run.a - T, u + T)
      run = null
    }
    const far = s === "w" ? z1 : x1
    for (let u = s === "w" ? z0 : x0; u <= far; u++) {
      const [x, z] = s === "w" ? [l, u] : [u, l], B = room(x, z) || out, A = (s === "w" ? room(x - 1, z) : room(x, z - 1)) || out, e = edge.get(`${x},${z},${s}`)
      if (A === B || u === far || e || A.yard && B === out || B.yard && A === out) {
        flush(u)
        if (A === B || u === far || !e) continue
        const H = Math.max(A.h || 0, B.h || 0)
        if (e.kind === "open") {
          if (e.top) seg(s, l, u, u + 1, e.top, H, A, B)
        } else if (e.kind === "door") {
          seg(s, l, u, u + 1, 2.1, H, A, B)
          const t = {mat: "paint", tint: e.frame || [.42, .44, .42], bev: .008}
          for (const k of [0, 1]) s === "w" ? m.box(l, 0, u + (k ? .975 : .025), .22, 2.1, .05, t) : m.box(u + (k ? .975 : .025), 0, l, .05, 2.1, .22, t)
          s === "w" ? m.box(l, 2.08, u + .5, .22, .05, 1, t) : m.box(u + .5, 2.08, l, 1, .05, .22, t)
          w.door(e, s, l, u)
        } else {
          const lo = e.lo ?? .95, hi = e.hi ?? 2.2
          seg(s, l, u, u + 1, 0, lo, A, B)
          seg(s, l, u, u + 1, hi, H, A, B)
          const t = {mat: "paint", tint: [.5, .5, .47], bev: .006}, g = (a, y, c, d, v) => s === "w" ? m.box(l, y, u + a, .06, v, c, t) : m.box(u + a, y, l, c, v, .06, t)
          for (const a of [.02, .5, .98]) g(a, lo, .04, 0, hi - lo)
          for (const y of [lo, hi - .04]) g(.5, y, 1, 0, .04)
          if (e.bars) for (let i = 1; i < 8; i++) s === "w" ? m.rod([l + .1, lo, u + i / 8], [l + .1, hi, u + i / 8], .008, {mat: "rust"}) : m.rod([u + i / 8, lo, l - .1], [u + i / 8, hi, l - .1], .008, {mat: "rust"})
          solid(s, l, u, u + 1, false)
        }
        continue
      }
      if (run && (run.A !== A || run.B !== B)) flush(u)
      run ||= {a: u, A, B}
    }
  }
}

function walker(api, LEVEL) {
  const {view, beep, award, opt, L, save, load} = api, g = {score: ""}, pl = {x: 0, z: 0, yaw: 0, pitch: 0, h: 1.62, bob: 0, run: 1, duck: false, v: 0, torch: true, has: false}
  let w, E, S, stage_ = 0, slow = 0, last = 0, scale = 1, story = null, side = [], subs = [], sub = null, goalText = null, goalAt = -9, paper = null, choice = null, picked = 0, titleOf = null, held = {}, near = null, now = 0, done = 0, stepAt = 0, heart = 0, spots = [], touch = false, padWas = {}, wheel = 0, tip = null, tapped = [], air = 1, haunts = []
  const LOOK = .0021
  const bodyHit = (x, z, r, skip) => {
    for (const b of w.walls) {
      if (b.off || b === skip) continue
      const px = clamp(x, b.x0, b.x1), pz = clamp(z, b.z0, b.z1), d = Math.hypot(x - px, z - pz)
      if (d >= r) continue
      if (d > 1e-5) {
        x = px + (x - px) / d * r
        z = pz + (z - pz) / d * r
      } else {
        const q = [[x - b.x0, -1, 0], [b.x1 - x, 1, 0], [z - b.z0, 0, -1], [b.z1 - z, 0, 1]].sort((a, c) => a[0] - c[0])[0]
        x += q[1] * (q[0] + r)
        z += q[2] * (q[0] + r)
      }
    }
    return [x, z]
  }
  const ray = (p, d, most = 30, low) => {
    let t = most
    if (d[1] < -.001) t = Math.min(t, -p[1] / d[1])
    const h = w.roomAt(p[0], p[2])?.h
    if (d[1] > .001 && h) t = Math.min(t, (h - p[1]) / d[1])
    for (const b of w.walls) {
      if (b.off || !b.tall && !low) continue
      const ax = (b.x0 - p[0]) / (d[0] || 1e-9), bx = (b.x1 - p[0]) / (d[0] || 1e-9), az = (b.z0 - p[2]) / (d[2] || 1e-9), bz = (b.z1 - p[2]) / (d[2] || 1e-9), lo = Math.max(Math.min(ax, bx), Math.min(az, bz)), hi = Math.min(Math.max(ax, bx), Math.max(az, bz))
      if (hi >= Math.max(lo, 0) && lo < t) t = Math.max(lo, 0)
    }
    return t
  }
  const clear = (a, b, slack = .35, low) => {
    const d = [b[0] - a[0], 0, b[2] - a[2]], l = Math.hypot(d[0], d[2]) || 1e-6
    return ray([a[0], 1, a[2]], [d[0] / l, 0, d[2] / l], l + 1, low) > l - slack
  }
  const real = LEVEL.real, gaitK = () => Math.min(1, pl.v / 1.4)
  const eye = () => {
    if (!real) return plain()
    const k = gaitK(), big = pl.v > 2.3 ? 1.7 : 1, side = Math.sin(pl.bob) * .017 * k * big, tired = 1 + (1 - pl.run) * 3, sh = (w?.shake || 0) * .05
    return [pl.x + Math.cos(pl.yaw) * side + (Math.random() - .5) * sh, pl.h + (Math.sin(pl.bob) ** 2 - .5) * .034 * k * big + Math.sin(now * 1.35 * Math.sqrt(tired)) * .005 * tired + (Math.random() - .5) * sh, pl.z + Math.sin(pl.yaw) * side]
  }
  const plain = () => [pl.x, pl.h + Math.sin(pl.bob * 2) * .022 * Math.min(1, pl.v) + (w?.shake || 0) * (Math.random() - .5) * .05, pl.z]
  const fwd = () => [Math.sin(pl.yaw) * Math.cos(pl.pitch), Math.sin(pl.pitch), -Math.cos(pl.yaw) * Math.cos(pl.pitch)]
  const build = () => {
    E = engine()
    if (!E) return false
    S = speakers()
    w = {
      L, S, E, pl, award, mesh: mesher(), parts: [], walls: [], lamps: [], items: [], doors: {}, marks: {}, figs: [], flags: {}, mem: opt.from ? load("mem") || {} : {}, amb: [.004, .005, .007], fog: [.001, .0014, .0018], dens: .015, mist: .5, grime: 1, dust: 260, wind: [.02, .01, .015], mirror: true, fear: 0, dark: 1, red: 0, expo: 1.15, tint: [1, 1, 1], shake: 0, zone: [], surf: "hard",
      cam: {fov: 1.15, p: [0, 0, 0], d: [0, 0, -1], roll: 0}, flash: {p: [0, 0, 0], d: [0, 0, -1], c: [0, 0, 0], half: .5, hit: [0, 0, 0], back: [0, 0, 0], m: M4.id()}, power: 1, lag: [0, 0], clear, ray,
      lamp(o) {
        const l = {r: 8, cone: .25, c: [4, 3.8, 3.2], on: 1, d: [0, -1, 0], flick: 0, now: 0, i: w.lamps.length, dirty: true, seed: Math.random() * 99, ...o}
        l.d = V3.norm(l.d)
        if (l.i > 14) throw new Error("lamps")
        w.lamps.push(l)
        return l
      },
      tube(x, z, o = {}) {
        const h = o.h || 2.8, long = o.len || 1.1, l = w.lamp({p: [x, h - .14, z], c: [3.3, 3.7, 3.5], r: 8, cone: .12, ...o}), t = {mat: "paint", tint: [.7, .7, .68]}, side = o.side
        side ? w.mesh.box(x, h - .06, z, long, .06, .2, t) : w.mesh.box(x, h - .06, z, .2, .06, long, t)
        const gl = {mat: "plastic", glow: o.glow || 7, tint: V3.norm(l.c), lamp: l.i + 1, bev: .01}
        side ? w.mesh.box(x, h - .085, z, long - .08, .028, .1, gl) : w.mesh.box(x, h - .085, z, .1, .028, long - .08, gl)
        l.hum = [x, h - .1, z]
        return l
      },
      part(fn, o = {}) {
        const m = mesher()
        fn(m)
        const p = E.part(m.data, o)
        w.parts.push(p)
        return p
      },
      solid: (x, z, a, b, tall = false) => w.walls[w.walls.push({x0: x - a / 2, x1: x + a / 2, z0: z - b / 2, z1: z + b / 2, tall}) - 1],
      item(p, label, act, o = {}) {
        const i = {p, label, act, r: .12, on: true, ...o}
        w.items.push(i)
        return i
      },
      door(e, s, l, u) {
        const c = e.tint || [.36, .42, .40], d = {a: 0, to: 0, locked: e.locked, hx: s === "w" ? l : u + .05, hz: s === "w" ? u + .05 : l, base: s === "w" ? -Math.PI / 2 : 0, flip: e.flip ? -1 : 1, e}
        d.part = w.part(m => {
          const mt = e.mat || "paint"
          m.box(.45, .01, 0, .9, 2.06, .042, {mat: mt, tint: c, bev: .006})
          if (e.glass) {
            for (const k of [-1, 1]) m.box(.45, 1.35, k * .022, .34, .5, .008, {mat: "steel", tint: [.02, .025, .03], bev: .002})
            for (const [a, b, q, r] of [[.45, 1.32, .4, .03], [.45, 1.85, .4, .03], [.265, 1.32, .03, .56], [.635, 1.32, .03, .56]]) m.box(a, b, 0, q, r, .06, {mat: "steel", tint: [.5, .5, .5], bev: .004})
          } else for (const y of [.22, 1.16]) for (const k of [-1, 1]) m.box(.45, y, k * .02, .62, .76, .014, {mat: mt, tint: c.map(v => v * .86), bev: .012})
          m.box(.45, .04, .023, .86, .18, .004, {mat: "steel", tint: [.5, .5, .5], bev: .001})
          for (const k of [-1, 1]) {
            m.rod([.83, 1.02, 0], [.83, 1.02, k * .07], .011, {mat: "steel"})
            m.rod([.84, 1.02, k * .07], [.72, 1.02, k * .07], .01, {mat: "steel"})
            m.box(.83, .94, k * .023, .045, .17, .006, {mat: "steel", tint: [.6, .58, .5], bev: .002})
          }
        })
        d.wall = w.walls[w.walls.push(s === "w" ? {x0: l - .03, x1: l + .03, z0: u, z1: u + 1, tall: true} : {x0: u, x1: u + 1, z0: l - .03, z1: l + .03, tall: true}) - 1]
        d.mid = [s === "w" ? l : u + .5, 1.05, s === "w" ? u + .5 : l]
        d.set = (a, quick) => {
          d.to = a
          if (!quick) return
          d.a = a
          d.pose()
        }
        d.open = (v, vol = .8) => {
          if (v === !!d.to) return
          d.speed = vol < .5 ? real ? 1.1 : 1.5 : vol > 1 ? 8 : real ? 2.1 : 3.2
          S.play(v ? e.creak || "dooropen" : "doorclose", {p: d.mid, vol, rate: .92 + Math.random() * .12})
          if (vol > 1) S.play("slam", {p: d.mid, vol: .6, rate: 1.2})
          d.to = v ? 1 : 0
        }
        d.slam = () => {
          d.to = d.a = 0
          d.pose()
          S.play("slam", {p: d.mid, vol: 1.3})
        }
        d.item = w.item([...d.mid], () => d.locked ? d.name || ["الباب مقفول", "The door is locked"] : d.to ? ["سكّر الباب", "Close the door"] : d.name || ["افتح الباب", "Open the door"], () => {
          if (d.locked) {
            S.play("locked", {p: d.mid, vol: .9})
            return d.locked !== true && d.locked()
          }
          const run = pl.v > 2.4
          d.open(!d.to, pl.duck ? .3 : run ? 1.4 : .8)
          w.noise = {at: now, r: pl.duck ? 1.2 : run ? 14 : 5}
          d.on?.()
        }, {r: .3})
        d.pose = () => {
          d.part.m = M4.put(d.hx, 0, d.hz, d.base + d.a * (e.swing || 1.75) * d.flip)
          d.wall.off = d.a > .12
          const m = d.part.m
          d.item.p = [m[0] * .78 + m[12], 1.02, m[2] * .78 + m[14]]
        }
        d.pose()
        if (e.id) w.doors[e.id] = d
        ;(w.allDoors ||= []).push(d)
      },
      behind(d = 1.6, h = 1.5, side = 0) {
        const s = Math.sin(pl.yaw), c = Math.cos(pl.yaw)
        return [pl.x - s * d + c * side, h, pl.z + c * d + s * side]
      },
      blink(t = .6) { w.dim = now + t },
      also: fn => side.push({it: fn()}),
      get now() { return now },
      note(id, p, title, body, seen, o = {}) {
        return w.item(p, o.label || ["اقرأ", "Read"], () => {
          w.read(title, body)
          w.flags[id] = 1
          w.mem.notes = {...w.mem.notes, [id]: 1}
          if (Object.keys(w.mem.notes).length === LEVEL.pages) award(1)
        }, {r: .16, if: seen, ...o})
      },
      nook(p, [x, z, yaw], label = ["انخش في الدولاب", "Hide in the cupboard"]) {
        const i = w.item(p, () => w.hid ? ["اطلع", "Step out"] : label, () => {
          S.play("creak2", {p, vol: pl.duck ? .2 : .45, rate: 1.3})
          if (w.hid) return w.out()
          w.hid = {x: pl.x, z: pl.z, at: now, item: i}
          i.uses = (i.uses || 0) + 1
          w.only = i
          Object.assign(pl, {x, z, yaw, pitch: 0, torch: false, duck: false})
          if (i.uses === 1) w.hint("امسك Space وأنت متخبي عشان تكتم نفسك", "Hold Space while hidden to hold your breath")
        }, {r: .3, inner: true})
        return i
      },
      out() {
        if (w.hid) [pl.x, pl.z] = [w.hid.x, w.hid.z]
        w.hid = w.only = null
      },
      haunt(part, list, size = .5) {
        const b = w.solid(list[0][0], list[0][1], size, size), h = {part, list, i: 0, at: 45 + Math.random() * 30, b}
        h.put = () => {
          const [x, z, ry] = list[h.i]
          part.m = M4.put(x, 0, z, ry)
          Object.assign(b, {x0: x - size / 2, x1: x + size / 2, z0: z - size / 2, z1: z + size / 2})
          w.lamps.forEach(l => Math.hypot(l.p[0] - x, l.p[2] - z) < l.r && (l.dirty = true))
        }
        h.put()
        haunts.push(h)
        return h
      },
      go(f, to, speed = 1.2, o = {}) {
        let path = w.nav([f.p[0], f.p[2]], to), step = 0
        return (dt = .016) => {
          while (path[0] && Math.hypot(path[0][0] - f.p[0], path[0][1] - f.p[2]) < .12) path.shift()
          const t = path[0]
          if (!t) return true
          const a = t[0] - f.p[0], b = t[1] - f.p[2], l = Math.hypot(a, b), s = Math.min(l, speed * dt), q = Math.atan2(a, b) - f.ry
          f.put(f.p[0] + a / l * s, f.p[2] + b / l * s, f.ry + Math.atan2(Math.sin(q), Math.cos(q)) * Math.min(1, dt * 7))
          step += s
          if (step > (o.stride || .7)) {
            step = 0
            S.play((o.foot || "boot") + (1 + Math.floor(Math.random() * 3)), {p: [f.p[0], .1, f.p[2]], vol: o.vol || 1, rate: .8})
          }
          for (const d of w.allDoors) if (!d.to && !d.locked && Math.hypot(d.mid[0] - f.p[0], d.mid[2] - f.p[2]) < .9) d.open(true)
          return false
        }
      },
      ring(p, label = ["ارفع السماعة", "Pick up"], sound = "phone") {
        const loop = S.play(sound, {p, vol: 1, loop: true})
        let ok = false
        const i = w.item(p, label, () => {
          ok = true
          i.on = false
          loop.stop()
          S.play("plug", {p, vol: .4})
        }, {r: .16})
        return () => ok
      },
      steps(name, n = 4, d = 2.4, gap = .52, vol = 1) {
        for (let i = 0; i < n; i++) S.play(name + (1 + i % 3), {p: w.behind(d - i * .18, 0), vol, rate: .8, at: i * gap})
      },
      figure(kind) {
        const body = puppet(E, kind === "seated" ? "mother" : kind), f = {
          p: [0, 0, 0], ry: 0, kind, parts: body.part, at: body.at, act: kind === "seated" ? "sit" : "auto", run: "walk", gait: 0, since: 9, seed: kind.length, gaze: null, y: 0,
          get on() { return f.parts.on },
          set on(v) {
            f.parts.on = v
            if (v) f.pose(now, 1)
            f.touch()
          },
          put(x, z, ry = f.ry, y = 0) {
            const s = Math.hypot(x - f.p[0], z - f.p[2])
            if (s < .5) f.gait += s
            if (s > .0005) f.movedAt = now
            f.p = [x, y, z]
            f.ry = ry
          },
          touch: () => w.lamps.forEach(l => Math.hypot(l.p[0] - f.p[0], l.p[2] - f.p[2]) < l.r && (l.dirty = true)),
          look: (x, z) => f.put(f.p[0], f.p[2], Math.atan2(x - f.p[0], z - f.p[2])),
          get far() { return Math.hypot(f.p[0] - pl.x, f.p[2] - pl.z) },
          get seen() {
            const d = [f.p[0] - pl.x, f.p[2] - pl.z], l = Math.hypot(...d) || 1, c = fwd()
            return (d[0] * c[0] + d[1] * c[2]) / l > Math.cos(Math.min(1.35, w.cam.fov * .5 * Math.max(1, view.W / view.H)) + .12) && clear([pl.x, 1, pl.z], f.p, .2)
          },
          where(n, o) {
            const [x, y, z] = body.at(n, o), m = f.parts.m
            return [0, 1, 2].map(i => m[i] * x + m[4 + i] * y + m[8 + i] * z + m[12 + i])
          },
          pose(t, dt) {
            const act = f.act === "auto" ? now - (f.movedAt ?? -9) < .16 ? f.run : "stand" : f.act
            if (act !== f.was) f.since = 0
            f.was = act
            f.since += dt
            const g = f.gaze || [pl.x, pl.h, pl.z], dx = g[0] - f.p[0], dz = g[2] - f.p[2], q = Math.atan2(dx, dz) - f.ry
            f.parts.m = M4.put(f.p[0], f.p[1], f.p[2], f.ry)
            body.set(act, t, f, [Math.atan2(Math.sin(q), Math.cos(q)), Math.atan2(g[1] - f.p[1] - (act === "crawl" ? .5 : act === "sit" ? 1.2 : body.eye[1] - .08), Math.hypot(dx, dz))], dt)
            f.parts.shine = act === "sit" ? 0 : f.shine ?? 1.6
            f.after?.()
            f.touch()
          },
          tick() {
            const n = act => act === "sit" ? 60 : act === "lunge" ? 30 : kind === "man" ? 22 : f.ease ? 45 : 12
            const k = Math.floor(now * n(f.was))
            if (!f.on || k === f.frame) return
            f.frame = k
            f.pose(now, 1 / n(f.was))
          }
        }
        w.figs.push(f)
        w.parts.push(f.parts)
        return f
      },
      sheet(i, fn) {
        const k = document.createElement("canvas"), c = k.getContext("2d")
        k.width = k.height = 512
        fn(c)
        E.paint(16 + i, k)
      },
      say(who, ar, en, hold = 0) {
        subs.push({who, ar, en, hold})
        return () => !sub && !subs.length
      },
      cut() {
        subs = []
        if (sub) voice.hush()
        if (sub?.body) sub.body.talk = 0
        sub = null
      },
      goal(ar, en) {
        goalText = ar && [ar, en]
        goalAt = now
        if (ar) beep(660, .1)
      },
      read(title, body) {
        S.play("page", {vol: .6})
        paper = {title, body}
        voice.say(body[0], {wet: S.wet})
        return () => !paper
      },
      ask(q, list, secs = 0) {
        choice = {q, list, got: -1, secs, at: now}
        w.lastPick = undefined
        picked = 0
        const c = choice
        return () => c.got >= 0
      },
      drop() { choice = paper = null },
      get reading() { return !!paper },
      get asking() { return !!choice },
      title(a, b) { titleOf = {a, b, at: now} },
      fade(to, t = 1) {
        w.fading = {from: w.dark, to, at: now, t}
        const until = now + t
        return () => now >= until
      },
      save(n) {
        save("cp", n)
        save("mem", w.mem)
      },
      end(r) {
        g.result = r
        done = .001
      },
      hint(ar, en) {
        if (touchy() && /WASD/.test(en)) [ar, en] = ["حرّك إصبعك يسار الشاشة تمشي، ويمينها تلف، والأزرار تحت", "Slide on the left to walk, on the right to look, buttons are below"]
        if (touchy() && /Space/.test(en)) [ar, en] = ["امسك زر اكتم وأنت متخبي عشان تكتم نفسك", "Hold the breath button while hidden"]
        if (touchy()) [ar, en] = [ar.replace("F يشغل", "زر كشاف يشغل").replace("بزر C", "بزر انحنِ"), en.replace(/^F turns/, "Light turns").replace("with C ", "with Duck ")]
        tip = {t: [ar, en], at: now}
      },
      flashOn(v) {
        pl.torch = v
        S.play("click", {vol: .5})
      },
      nav(a, b) {
        const q = .5, [x0, z0, x1, z1] = w.size, nx = Math.ceil((x1 - x0) / q), nz = Math.ceil((z1 - z0) / q)
        if (!w.grid) {
          const hit = (x, z) => !w.roomAt(x, z) || w.walls.some(b => !b.off && !(w.allDoors || []).some(d => d.wall === b && !d.e.shut) && x > b.x0 - .15 && x < b.x1 + .15 && z > b.z0 - .15 && z < b.z1 + .15) ? 1 : 0
          w.grid = new Uint8Array(nx * nz)
          w.east = new Uint8Array(nx * nz)
          w.south = new Uint8Array(nx * nz)
          for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
            const x = x0 + (i + .5) * q, z = z0 + (j + .5) * q, n = i + j * nx
            w.grid[n] = hit(x, z)
            w.east[n] = hit(x + q / 2, z)
            w.south[n] = hit(x, z + q / 2)
          }
        }
        const wall = (n, u, v) => u ? w.east[u > 0 ? n : n - 1] : w.south[v > 0 ? n : n - nx]
        const id = (x, z) => {
          let i = clamp(Math.floor((x - x0) / q), 0, nx - 1), j = clamp(Math.floor((z - z0) / q), 0, nz - 1)
          if (!w.grid[i + j * nx]) return i + j * nx
          let best = -1, low = 1e9
          for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
            const a = i + u, c = j + v
            if (a < 0 || c < 0 || a >= nx || c >= nz || w.grid[a + c * nx] || !clear([x, 1, z], [x0 + (a + .5) * q, 1, z0 + (c + .5) * q], .05)) continue
            const d = u * u + v * v
            if (d < low) [low, best] = [d, a + c * nx]
          }
          return best
        }
        const s = id(...a), t = id(...b)
        if (s < 0 || t < 0) return []
        const from = new Int32Array(nx * nz).fill(-1), que = [t]
        from[t] = t
        for (let h = 0; h < que.length && from[s] < 0; h++) {
          const c = que[h], i = c % nx, j = (c - i) / nx
          for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
            const x = i + u, z = j + v, n = x + z * nx
            if (x < 0 || z < 0 || x >= nx || z >= nz || w.grid[n] || from[n] >= 0 || (u && v ? w.grid[x + j * nx] || w.grid[i + z * nx] || wall(c, u, 0) || wall(c, 0, v) || wall(n, -u, 0) || wall(n, 0, -v) : wall(c, u, v))) continue
            from[n] = c
            que.push(n)
          }
        }
        if (from[s] < 0) return []
        const path = []
        for (let c = s; c !== t;) {
          c = from[c]
          path.push([x0 + (c % nx + .5) * q, z0 + (Math.floor(c / nx) + .5) * q])
        }
        return path
      }
    }
    w.lay = plan => lay(w, plan)
    LEVEL.build(w)
    w.parts.push(E.part(w.mesh.data))
    w.mesh = null
    chapter(Math.min(opt.from || 0, LEVEL.story.length - 1))
    return true
  }
  const chapter = i => {
    stage_ = i
    for (let k = 0; k <= i; k++) LEVEL.enter?.(w, k, k === i)
    story = {it: LEVEL.story[i](w)}
    side = []
  }
  const spin = (o, dt) => {
    for (let guard = 0; guard < 30; guard++) {
      if (typeof o.wait === "number") {
        o.wait -= dt
        if (o.wait > 0) return
      } else if (o.wait && !o.wait(dt)) return
      const r = o.it.next()
      if (r.done) return true
      o.wait = r.value ?? .01
      if (typeof o.wait === "number") dt = 0
    }
  }
  const tell = dt => {
    side = side.filter(o => !spin(o, dt))
    if (!story || !spin(story, dt)) return
    story = null
    if (done || !LEVEL.story[stage_ + 1]) return
    w.save(stage_ + 1)
    stage_++
    side = []
    LEVEL.enter?.(w, stage_, false)
    story = {it: LEVEL.story[stage_](w)}
  }
  const free = () => !paper && !choice && !done && !w.hold
  const pickOne = i => {
    choice.got = i
    w.lastPick = i
    choice = null
    beep(520, .06)
  }
  g.act = () => {
    if (!w) return
    if (paper) {
      paper = null
      voice.hush()
      return S.play("page", {vol: .4, rate: 1.2})
    }
    if (choice) return pickOne(picked)
    if (sub && now - sub.at > .35 && !near) return sub.end = 0
    if (near && free()) near.act(near)
  }
  g.dir = (x, y) => {
    if (!w) return
    if (choice && y) {
      picked = (picked + y + choice.list.length) % choice.list.length
      beep(420, .03)
    }
  }
  g.type = e => {
    if (!w) return false
    if (e.code === "KeyE") e.repeat || g.act()
    else if (e.code === "KeyF") w.pl.has && free() && w.flashOn(!pl.torch)
    else if (e.code === "KeyC" || e.code === "ControlLeft") pl.duck = !pl.duck
    else if (choice && /^Digit[1-4]$/.test(e.code) && choice.list[+e.code[5] - 1]) pickOne(+e.code[5] - 1)
    else if (e.code === "Space" && w.hid) api.raw.Space = 1
    else return false
    return true
  }
  g.look = (x, y) => {
    if (!w) return
    if (choice) {
      wheel += y
      if (Math.abs(wheel) > 60) {
        g.dir(0, Math.sign(wheel))
        wheel = 0
      }
      return
    }
    if (paper || w.hold) return
    const k = LOOK * (.2 + conf.sens * .16)
    pl.yaw += x * k
    pl.pitch = clamp(pl.pitch - y * k * (conf.invert ? -1 : 1), -1.35, 1.35)
  }
  g.hush = v => S?.hush(v)
  g.tap = (x, y, t) => {
    touch = t
    if (!w) return true
    if (paper) {
      g.act()
      return true
    }
    if (choice) {
      const i = tapped.findIndex(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3])
      if (i >= 0) pickOne(i)
      return true
    }
    if (!t) return false
    const {W, H} = view
    if (near && free() && w.mark && Math.hypot(x - w.mark[0], y - w.mark[1]) < 46) {
      g.act()
      return true
    }
    const b = [[W - 64, H - 70, g.act], [W - 150, H - 46, () => pl.has && w.flashOn(!pl.torch)], [W - 64, H - 158, () => w.hid ? w.held = !w.held : pl.duck = !pl.duck]].find(q => Math.hypot(x - q[0], y - q[1]) < 38)
    b?.[2]()
    return !!b
  }
  g.step = dt => {
    if (!w) return
    S.hush(voice.now?.hear && !voice.now.over ? .5 : 1)
    now += dt
    if (done) {
      done += dt
      if (done > .4) g.over = true
      return
    }
    const p = (navigator.getGamepads?.() || []).find?.(Boolean)
    if (p) {
      const d = v => Math.abs(v || 0) > .18 ? v : 0, b = (i, fn) => {
        const q = p.buttons[i]?.pressed
        if (q && !padWas[i]) fn()
        padWas[i] = q
      }
      g.look(d(p.axes[2]) * dt * 1250, d(p.axes[3]) * dt * 900)
      b(3, () => pl.has && w.flashOn(!pl.torch))
      b(1, () => pl.duck = !pl.duck)
      held.run = p.buttons[6]?.pressed || p.buttons[10]?.pressed
    }
    const o = api.ctl(0, 1), raw_ = api.raw || {}, go = free(), k = (a, b) => (raw_[a] ? 1 : 0) - (raw_[b] ? 1 : 0)
    let ix = o.x, iy = o.y
    const run = go && !w.only && !pl.duck && (raw_.ShiftLeft || raw_.ShiftRight || held.run || touch && Math.hypot(ix, iy) > .97) && pl.run > .02 && iy < 0, l = Math.hypot(ix, iy)
    if (l > 1) {
      ix /= l
      iy /= l
    }
    pl.run = clamp(pl.run + dt * (run && l > .1 ? -.13 : .16), 0, 1)
    const sp = go && !w.only ? (real ? (pl.duck ? .85 : run ? 3.3 : 1.6) * (iy > .1 ? .68 : Math.abs(ix) > .7 ? .85 : 1) : pl.duck ? .95 : run ? 3.5 : 1.85) * (w.slow || 1) : 0, pull = Math.min(1, dt * (real ? l > .1 ? run ? 3 : 4.5 : 7.5 : 9)), vx = (Math.cos(pl.yaw) * ix - Math.sin(pl.yaw) * iy) * sp, vz = (Math.sin(pl.yaw) * ix + Math.cos(pl.yaw) * iy) * sp
    pl.vx = (pl.vx || 0) + (vx - (pl.vx || 0)) * pull
    pl.vz = (pl.vz || 0) + (vz - (pl.vz || 0)) * pull
    const to = bodyHit(...bodyHit(pl.x + pl.vx * dt, pl.z + pl.vz * dt, .26), .26), tight = w.walls.some(b => !b.off && Math.hypot(to[0] - clamp(to[0], b.x0, b.x1), to[1] - clamp(to[1], b.z0, b.z1)) < .2), was = w.walls.some(b => !b.off && Math.hypot(pl.x - clamp(pl.x, b.x0, b.x1), pl.z - clamp(pl.z, b.z0, b.z1)) < .2), [nx, nz] = w.only || tight && !was ? [pl.x, pl.z] : to, mv = Math.hypot(nx - pl.x, nz - pl.z) / Math.max(dt, 1e-4)
    pl.x = nx
    pl.z = nz
    pl.v = mv
    const pace = real ? run ? 1.12 : pl.duck ? .58 : .7 : run ? 1.25 : pl.duck ? .9 : .78
    pl.bob += mv * dt * (real ? Math.PI / pace : 2.1)
    stepAt += mv * dt
    if (real) pl.lean = (pl.lean || 0) + (clamp(-ix * mv * .007 - (pl.yaw - w.lag[0]) * .05, -.03, .03) - (pl.lean || 0)) * Math.min(1, dt * 5)
    if (real ? Math.floor(pl.bob / Math.PI) !== pl.foot : stepAt > pace) {
      stepAt = 0
      pl.foot = Math.floor(pl.bob / Math.PI)
      LEVEL.step?.(w, run)
      w.noise = {at: now, r: pl.duck ? 1.2 : run ? 11 : 4.2}
      const r = w.roomAt(pl.x, pl.z), surf = w.surfAt?.(pl.x, pl.z) || r?.surf || w.surf
      S.play(`${surf}${1 + Math.floor(Math.random() * 4)}`, {vol: (pl.duck ? .12 : run ? .62 : .34) * (surf === "sand" ? 1.4 : 1), rate: .88 + Math.random() * .2})
    }
    pl.h += ((pl.duck ? .92 : 1.62) - pl.h) * Math.min(1, dt * (real ? 4.5 : 8))
    if (real && pl.run < .25 && now > (w.pant || 0)) {
      w.pant = now + 5
      S.play("breathman", {vol: .45}).stop(4.5)
    }
    for (const d of w.allDoors || []) if (d.a !== d.to) {
      d.a = Math.abs(d.to - d.a) < .004 ? d.to : d.a + (d.to - d.a) * Math.min(1, dt * (d.speed || 3.2))
      d.pose()
      w.lamps.forEach(l => Math.hypot(l.p[0] - d.hx, l.p[2] - d.hz) < l.r && (l.dirty = true))
    }
    if (choice?.secs && now > choice.at + choice.secs) pickOne(choice.list.length - 1)
    const hush = w.hid && air > 0 && (raw_.Space || p?.buttons[4]?.pressed || touch && w.held)
    w.quiet = !!hush
    air = clamp(air + dt * (hush ? -.125 : .22), 0, 1)
    if (hush && !air) {
      S.play("gasp", {vol: 1})
      w.gasped = now
      w.held = false
      w.noise = {at: now, r: 7}
    }
    if (w.hid && !hush && now > (w.huff || 0)) {
      w.huff = now + 3.4
      S.play("scared", {vol: .22}).stop(.5)
    }
    for (const h of haunts) if (go && now > h.at) {
      const next = h.list[(h.i + 1) % h.list.length], hid_ = q => Math.hypot(q[0] - pl.x, q[1] - pl.z) > 2.5 && !clear([pl.x, 1, pl.z], [q[0], 1, q[1]], .2)
      if (!hid_(h.list[h.i]) || !hid_(next)) continue
      h.i = (h.i + 1) % h.list.length
      h.at = now + 35 + Math.random() * 40
      h.put()
      S.play("scrape", {p: [next[0], .2, next[1]], vol: .7})
    }
    LEVEL.tick?.(w, dt, now)
    if (LEVEL.creep && go && now > (w.creepAt ||= now + 16)) {
      w.creepAt = now + 13 + Math.random() * 17
      let i
      do i = Math.floor(Math.random() * LEVEL.creep.length)
      while (i === w.crept)
      w.crept = i
      LEVEL.creep[i](w)
    }
    if (w.fading) {
      const f = w.fading
      w.dark = f.from + (f.to - f.from) * clamp((now - f.at) / f.t, 0, 1)
      if (now >= f.at + f.t) w.fading = null
    }
    for (const l of w.lamps) {
      let v = l.on * (l.free ? 1 : w.power)
      if (l.flick) {
        const n = Math.sin(now * 11 + l.seed) * Math.sin(now * 23.7 + l.seed * 2) + Math.sin(now * 3.1 + l.seed)
        v *= n > 1.75 - l.flick * 1.6 ? .08 + Math.random() * .3 : .94 + Math.random() * .06
      }
      if (now < w.dim) v *= l.free || Math.random() > .45 ? 1 : .06
      if (l.pulse) v *= .15 + .85 * Math.max(0, Math.sin(now * l.pulse)) ** 2
      l.now += (v - l.now) * Math.min(1, dt * (v > l.now ? 24 : 38))
    }
    near = null
    spots = []
    if (go && !w.only) {
      const e = eye(), f = fwd()
      let low = 1e9
      for (const i of w.items) {
        if (!i.on || i.if && !i.if()) continue
        const d = [i.p[0] - e[0], i.p[1] - e[1], i.p[2] - e[2]], l = Math.hypot(...d)
        if (l > (i.reach || 2) + .7) continue
        const a = Math.acos(clamp(V3.dot(d, f) / l, -1, 1)) - Math.atan(i.r / l)
        if (!clear(e, i.p, .45)) continue
        spots.push(i)
        if (l > (i.reach || 2) || a > .16 || a * 3 + l * .2 > low) continue
        low = a * 3 + l * .2
        near = i
      }
    }
    if (go && w.only) near = w.only
    if (!sub && subs.length) {
      sub = subs.shift()
      sub.at = now
      const body = sub.who && w.figs.find(f => f.on && (f.parts.skin && f.kind === sub.who || f.kind === "seated" && sub.who === "mother"))
      const at = body ? body.where("head") : w.from?.[sub.who]
      sub.v = voice.say(sub.ar, {p: at, wet: at ? S.wet : null})
      sub.body = body
      sub.end = now + (sub.hold || 1.3 + L(sub.ar, sub.en).length * .052)
    }
    if (sub?.body) sub.body.talk = sub.v?.hear?.() || 0
    if (sub && (sub.v ? sub.v.over ? now > (sub.end = Math.min(sub.end, now + .35)) || sub.left && now > sub.left : now > sub.at + sub.v.dur + 1.5 : now > sub.end)) {
      if (sub.body) sub.body.talk = 0
      sub = null
    }
    heart += dt * (.9 + w.fear * 1.5)
    if (heart > 1) {
      heart = 0
      if (w.fear > .18) {
        S.tone(62, .16, .5 * w.fear, "sine", 38)
        S.tone(54, .18, .38 * w.fear, "sine", 34, .17)
      }
    }
    tell(dt)
    if (w) {
      w.lag[0] += (pl.yaw - w.lag[0]) * Math.min(1, dt * 11)
      w.lag[1] += (pl.pitch - w.lag[1]) * Math.min(1, dt * 11)
      S.ear(eye(), fwd(), q => clear(eye(), q, .6))
    }
  }
  const aim = () => {
    const e = eye(), c = w.cam, f = w.flash, y = w.lag[0], q = w.lag[1], sw = Math.sin(pl.bob) * .012 * Math.min(1, pl.v)
    c.p = e
    c.d = fwd()
    if (real) c.d[1] += (Math.sin(pl.bob) ** 2 - .5) * .009 * gaitK()
    c.roll = Math.sin(pl.bob) * (real ? -.005 : .004) * Math.min(1, pl.v) + (real && pl.lean || 0) + (w.roll || 0)
    f.d = [Math.sin(y + sw) * Math.cos(q), Math.sin(q) - .015, -Math.cos(y + sw) * Math.cos(q)]
    f.d = V3.norm(f.d)
    f.p = [e[0] + Math.cos(y) * .16 + f.d[0] * .05, e[1] - .2, e[2] + Math.sin(y) * .16 + f.d[2] * .05]
    const on = pl.has && pl.torch ? (w.weak ? (Math.sin(now * 17) * Math.sin(now * 7.3) > .2 ? .12 : .75) : 1) * (w.beam ?? 1) * (now < w.dim && Math.random() > .4 ? .04 : 1) : 0, t = ray(f.p, f.d, 16)
    f.c = [15 * on, 13.6 * on, 11.3 * on]
    f.hit = [f.p[0] + f.d[0] * (t - .25), f.p[1] + f.d[1] * (t - .25), f.p[2] + f.d[2] * (t - .25)]
    const b = on * .5 / (1 + t * t * .12)
    f.back = [b, b * .9, b * .74]
    w.figs.forEach(f => f.tick())
    w.aim?.()
    if (w.enemyLight) w.enemyLight()
  }
  g.draw = (c, t) => {
    const {W, H} = view, T = c.getTransform().a
    if (!w) {
      c.fillStyle = "#000"
      c.fillRect(0, 0, W, H)
      words(c, E === null ? L("جهازك ما يدعم الرسوم المطلوبة", "This device cannot run the graphics") : L("لحظة، نجهّز المكان", "One moment, setting the scene"), W / 2, H / 2, 20, "#b9b2a4")
      words(c, L("البس سماعات وطفّ النور", "Wear headphones and turn off the light"), W / 2, H / 2 + 36, 15, "#6d675d")
      if (E === null) return
      slow++
      if (slow === 3) Promise.all([loadSounds(), voice.load(LEVEL.id), ...(LEVEL.humans || []).map(loadHuman)]).then(() => g.ready = true)
      if (slow > 4 && g.ready) {
        try {
          if (!build()) E = null
        } catch (e) {
          E = null
          console.error(e)
        }
        slow = 0
        last = t
      }
      return
    }
    const d = t - last
    last = t
    if (d > 0 && d < .2) {
      slow = slow * .96 + d * .04
      if (slow > .026 && scale > .45) {
        scale *= .88
        slow = .016
      }
    }
    aim()
    const most = Math.min(1, Math.sqrt(2.1e6 / (W * T * H * T))) * ([0, .5, .75, 1][conf.gfx] || scale) * (g.q || 1), a = Math.max(160, Math.round(W * T * most / 4) * 4), b = Math.max(90, Math.round(H * T * most / 4) * 4)
    w.cam.fov = W < H ? 1.35 : 1.15
    E.draw(w, a, b, t % 1000)
    c.drawImage(E.canvas, 0, 0, W, H)
    hud_(c, W, H)
  }
  const onto = (p, W, H) => {
    const c = w.cam, m = M4.look(c.p, c.d, c.roll), [x, y, z] = [0, 1, 2].map(i => m[i] * p[0] + m[4 + i] * p[1] + m[8 + i] * p[2] + m[12 + i]), k = H / 2 / Math.tan(c.fov / 2) / -z
    return z < -.15 && [W / 2 + x * k, H / 2 - y * k]
  }
  const hud_ = (c, W, H) => {
    const s = Math.min(1, W / 720), rtl = L(true, false), ink = "#e9e2d2"
    c.save()
    if (w.only && !w.only.bare) {
      const n = 9, h = H / n
      for (let i = 0; i < n; i++) {
        const q = c.createLinearGradient(0, i * h, 0, i * h + h)
        q.addColorStop(0, "#050403")
        q.addColorStop(.5, "#0b0806")
        q.addColorStop(.54, "rgba(0,0,0,.25)")
        q.addColorStop(.96, "rgba(0,0,0,.1)")
        q.addColorStop(1, "#050403")
        c.fillStyle = q
        c.fillRect(0, i * h, W, h + 1)
      }
      c.fillStyle = "#040302"
      c.fillRect(0, 0, W * .13, H)
      c.fillRect(W * .87, 0, W * .13, H)
    }
    c.shadowColor = "rgba(0,0,0,.9)"
    c.shadowBlur = 8
    if (free() && w.dark < .5) {
      if (!near) disc(c, W / 2, H / 2, 1.6, "rgba(233,226,210,.45)")
      for (const i of spots) {
        const q = i !== near && onto(i.p, W, H)
        if (!q) continue
        c.strokeStyle = "rgba(242,217,160,.5)"
        c.lineWidth = 1.5
        c.beginPath()
        c.arc(...q, 5, 0, TAU)
        c.stroke()
        disc(c, ...q, 2, "rgba(242,217,160,.75)")
      }
      if (near) {
        const l = typeof near.label === "function" ? near.label() : near.label, q = near !== w.only && onto(near.p, W, H) || [W / 2, H / 2], x = clamp(q[0], 90, W - 90), y = clamp(q[1], 40, H - 120)
        w.mark = [x, y]
        disc(c, x, y, 15, "rgba(12,9,6,.62)")
        c.strokeStyle = "#f2d9a0"
        c.lineWidth = 2
        c.beginPath()
        c.arc(x, y, 15 + Math.sin(now * 4) * 1.2, 0, TAU)
        c.stroke()
        touch ? disc(c, x, y, 5, "#f2d9a0") : words(c, pads().length ? "A" : "E", x, y + 1, 15, "#f2d9a0", 700)
        const tag = L(...l), bw = tag.length * 8.6 + 26
        c.fillStyle = "rgba(12,9,6,.62)"
        c.beginPath()
        c.roundRect(x - bw / 2, y + 22, bw, 27, 13)
        c.fill()
        words(c, tag, x, y + 36, 17, "#f2d9a0", 600)
      }
      if (w.hid) {
        c.strokeStyle = "rgba(233,226,210,.16)"
        c.lineWidth = 4
        c.beginPath()
        c.arc(W / 2, H - 46, 18, 0, TAU)
        c.stroke()
        c.strokeStyle = air < .3 ? "#d9583f" : w.quiet ? "#f2d9a0" : "rgba(233,226,210,.6)"
        c.beginPath()
        c.arc(W / 2, H - 46, 18, -Math.PI / 2, -Math.PI / 2 + TAU * air)
        c.stroke()
        if (!touch) words(c, pads().length ? "LB" : "Space", W / 2 + 56, H - 45, 13, "rgba(233,226,210,.7)", 600)
      }
    }
    if (goalText && (now - goalAt < 7 || w.goalStay)) {
      const px = 18 * Math.max(s, .85)
      c.globalAlpha = clamp(Math.min((now - goalAt) * 2, 7 - now + goalAt), w.goalStay && now > goalAt + 1 ? .55 : 0, 1)
      rows(c, L(...goalText), px, W - 32).forEach((q, i) => words(c, q, W / 2, 74 + i * px * 1.45, px, ink, 600))
      c.globalAlpha = 1
    }
    if (tip && now - tip.at < 6) {
      c.globalAlpha = clamp(Math.min((now - tip.at) * 2, 6 - now + tip.at), 0, 1)
      rows(c, L(...tip.t), 16, W - 32).forEach((q, i) => words(c, q, W / 2, H - 150 + i * 24, 16, "#c9b37d", 600))
      c.globalAlpha = 1
    }
    if (pl.run < .98 && free()) {
      c.fillStyle = "rgba(233,226,210,.4)"
      c.fillRect(W / 2 - 50 * pl.run, H - 14, 100 * pl.run, 2)
    }
    c.restore()
    if (sub) {
      const px = 21 * Math.max(s, .84) * (.6 + conf.text * .08), ls = rows(c, L(sub.ar, sub.en), px, Math.min(W - 40, 760)), y = H - 64 - (ls.length - 1) * px * 1.5 - (touch ? 90 : 0)
      c.save()
      c.globalAlpha = clamp((now - sub.at) * 5, 0, 1)
      c.shadowColor = "#000"
      c.shadowBlur = 10
      if (sub.who) words(c, L(...LEVEL.cast[sub.who]), W / 2, y - px * 1.5, px * .72, "#c9a45c", 600)
      ls.forEach((q, i) => {
        for (let k = 0; k < 2; k++) words(c, q, W / 2, y + i * px * 1.5, px, sub.who ? "#f4eee0" : "#cfc6b4", 600)
      })
      c.restore()
    }
    if (titleOf && now - titleOf.at < 6) {
      const q = now - titleOf.at
      c.globalAlpha = clamp(Math.min(q * .8, (6 - q) * .9), 0, 1)
      words(c, L(...titleOf.a), W / 2, H * .44, Math.min(58, W / 9), ink, 700)
      words(c, L(...titleOf.b), W / 2, H * .44 + 54, 18, "#a89c84")
      c.globalAlpha = 1
    }
    if (paper) {
      const pw = Math.min(W - 32, 520), px = 19 * Math.max(s, .86), body = L(...paper.body).split("\n").flatMap(q => q ? rows(c, q, px, pw - 72) : [""]), ph = Math.min(H - 40, body.length * px * 1.62 + 120), x = (W - pw) / 2, y = (H - ph) / 2
      c.fillStyle = "rgba(0,0,0,.72)"
      c.fillRect(0, 0, W, H)
      c.save()
      c.translate(W / 2, H / 2)
      c.rotate(-.008)
      c.translate(-W / 2, -H / 2)
      c.shadowColor = "#000"
      c.shadowBlur = 40
      const gd = c.createLinearGradient(x, y, x + pw, y + ph)
      gd.addColorStop(0, "#d9ccb0")
      gd.addColorStop(.6, "#cdbd9c")
      gd.addColorStop(1, "#a8946f")
      c.fillStyle = gd
      c.fillRect(x, y, pw, ph)
      c.shadowBlur = 0
      c.fillStyle = "rgba(90,60,30,.12)"
      for (let i = 0; i < 5; i++) c.fillRect(x, y + ph * (i + .5) / 5, pw, 1)
      words(c, L(...paper.title), W / 2, y + 42, px * 1.2, "#3a2418", 700)
      c.direction = rtl ? "rtl" : "ltr"
      c.textAlign = rtl ? "right" : "left"
      c.textBaseline = "middle"
      c.fillStyle = "#2b1d16"
      c.font = `600 ${px}px Plex,sans-serif`
      body.forEach((q, i) => c.fillText(q, rtl ? x + pw - 36 : x + 36, y + 88 + i * px * 1.62))
      c.restore()
      words(c, touch ? L("اضغط عشان ترجع", "Tap to put it back") : L("E عشان ترجعها", "E to put it back"), W / 2, Math.min(H - 14, y + ph + 22), 14, "#a89c84")
    }
    if (choice) {
      c.fillStyle = "rgba(0,0,0,.5)"
      c.fillRect(0, 0, W, H)
      const bw = Math.min(W - 40, 560), y0 = H / 2 - choice.list.length * 33 + 20
      words(c, L(...choice.q), W / 2, y0 - 46, 23 * Math.max(s, .8), ink, 700)
      tapped = choice.list.map((q, i) => {
        const r = [W / 2 - bw / 2, y0 + i * 66, bw, 54]
        box(c, ...r, 4, i === picked ? "#d9ccb0" : "rgba(20,18,16,.85)")
        words(c, L(...q), W / 2, r[1] + 28, 19 * Math.max(s, .82), i === picked ? "#241812" : ink, 600)
        return r
      })
      if (choice.secs) {
        const k = clamp(1 - (now - choice.at) / choice.secs, 0, 1)
        c.fillStyle = k < .35 ? "#b3352a" : "#c9a45c"
        c.fillRect(W / 2 - bw / 2 * k, y0 - 18, bw * k, 3)
      }
    }
    if (touch && free()) for (const [x, y, t, on] of [[W - 64, H - 70, L("تفاعل", "Use"), near], [W - 150, H - 46, L("كشاف", "Light"), pl.torch && pl.has], w.hid ? [W - 64, H - 158, L("اكتم", "Hush"), w.quiet] : [W - 64, H - 158, L("انحنِ", "Duck"), pl.duck]]) {
      disc(c, x, y, 32, on ? "rgba(217,204,176,.34)" : "rgba(255,255,255,.1)")
      words(c, t, x, y, 13, ink, 600)
    }
  }
  g.close = () => {
    if (!w) return
    S.close()
    E.drop(w.parts)
    LEVEL.close?.(w)
    w = null
  }
  g.peek = () => ({w, pl, chapter, get near() { return near }, get stage() { return stage_ }, get sub() { return sub }, get choice() { return choice }, get paper() { return paper }, pickOne, get goal() { return goalText }, get scale() { return scale }, get slow() { return slow }})
  return g
}
const pickUp = (key, list, text) => (_, {load}) => {
  const n = load("cp") || 0
  return {text, picks: [n && {label: ["كمّل من وين وقفت", "Continue"], sub: [`الفصل ${n + 1} من ${list().length}`, `Chapter ${n + 1} of ${list().length}`], opt: {from: n}}, {label: ["ابدأ من الأول", "Start from the beginning"], opt: {from: 0}}].filter(Boolean)}
}
