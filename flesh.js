window.HUMAN ||= {}
const loadHuman = kind => (loadHuman[kind] ||= new Promise(ok => {
  const s = document.createElement("script")
  s.src = `assets/h/${kind}.js`
  s.onload = async () => {
    const d = HUMAN[kind], im = new Image()
    im.src = d.skin
    await im.decode()
    d.img = im
    ok()
  }
  s.onerror = ok
  document.head.append(s)
}))
const dice = n => {
  const q = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return q - Math.floor(q)
}
const sway_ = (t, s = 0) => Math.sin(t * 1.7 + s) * .5 + Math.sin(t * 2.9 + s * 2.3) * .3 + Math.sin(t * 5.3 + s * 4.1) * .2
const BODY = {
  arms(p, l, r) {
    for (const [s, k, [fwd, out = 0, elbow = 0, twist = 0]] of [["L", 1, l], ["R", -1, r]]) {
      p["upperarm01." + s] = [-fwd, 0, -k * (p.hang - out)]
      p["lowerarm01." + s] = [-elbow, -k * twist, 0]
    }
  },
  claw(p, v, t = 0, sides = "LR") {
    for (const s of sides) for (let a = 1; a < 6; a++) for (let b = 1; b < 4; b++) {
      const k = s === "L" ? 1 : -1, q = v * (b === 1 ? .25 : .75) + (t ? Math.max(0, Math.sin(t * 9 + a * 1.9 + (s === "L" ? 0 : 2))) * .4 : 0)
      p[`finger${a}-${b}.${s}`] = a === 1 ? [0, k * q * .3, -k * q * .3] : [0, 0, -k * q]
    }
  },
  bend(p, v, tilt = 0, yaw = 0) {
    for (const n of ["spine04", "spine03", "spine02", "spine01"]) p[n] = [v / 4, yaw / 4, tilt / 4]
  },
  legs(p, ph, stride, lift, drag = 0) {
    for (const [s, o] of [["L", 0], ["R", Math.PI]]) {
      const a = Math.sin(ph + o), up = Math.max(0, Math.cos(ph + o)) * (s === "R" ? 1 - drag : 1)
      p["upperleg01." + s] = [-a * stride - up * lift * .6, 0, 0]
      p["lowerleg01." + s] = [up * lift * 1.5 + .06, 0, 0]
      p["foot." + s] = [a * stride * .5 - up * lift * .4 + (s === "R" ? drag * .4 : 0), 0, 0]
    }
  }
}
const ACTS = {
  mother: {
    stand(p, t, f) {
      const n = Math.floor(t / 2.7), snap = dice(n + f.seed) > .4 ? 1 : -1, b = Math.sin(t * 2.6)
      BODY.bend(p, .42 + b * .02, snap * .10, sway_(t * .4) * .1)
      BODY.arms(p, [.12 + b * .02, .06, .28], [.04, .02, .16])
      BODY.claw(p, .55, t)
      BODY.legs(p, .4, .07, 0)
      p.tilt = snap * (.42 + .12 * dice(n + 3))
      p.jaw = [.10 + .05 * b + (dice(Math.floor(t * 3)) > .82 ? .16 : 0), 0, 0]
      p.morph = .75
    },
    walk(p, t, f) {
      const g = f.gait * 5.2, j = dice(Math.floor(t * 11)) - .5
      BODY.bend(p, .60 + Math.sin(g * 2) * .07, Math.sin(g) * .24, Math.sin(g) * .2)
      BODY.legs(p, g, .46, .5, .85)
      BODY.arms(p, [1.25 + Math.sin(g) * .2, .12, .35 + j * .2], [.22 - Math.sin(g) * .3, .16, .5])
      BODY.claw(p, .5, t)
      p["wrist.L"] = [-.5 + j * .5, 0, 0]
      p.tilt = -.5 + j * .5 + (dice(Math.floor(t * 3.1)) > .8 ? .9 : 0)
      p.jaw = [.32 + Math.abs(j) * .4, 0, 0, 0, -.012, 0]
      p.morph = 1
    },
    crawl(p, t, f) {
      const g = f.gait * 6.5, a = Math.sin(g), j = dice(Math.floor(t * 12)) - .5
      p.root = [1.22, 0, a * .10]
      BODY.bend(p, .30, a * .3, a * .25)
      BODY.arms(p, [1.75 + a * .55, .42, .35 + Math.max(0, -a) * .5], [1.75 - a * .55, .42, .35 + Math.max(0, a) * .5])
      BODY.claw(p, .25, t)
      for (const [s, k] of [["L", 1], ["R", -1]]) {
        p["wrist." + s] = [-1.0, 0, 0]
        p["upperleg01." + s] = [-1.9 + a * k * .45, 0, k * .42]
        p["lowerleg01." + s] = [1.9 - a * k * .3, 0, 0]
        p["foot." + s] = [.7, 0, 0]
      }
      p.neck01 = [-.4, 0, 0]
      p.neck02 = [-.4, 0, 0]
      p.back = 1.1
      p.tilt = j * .9 + (dice(Math.floor(t * 2.3)) > .6 ? 1.1 : -.25)
      p.jaw = [.5 + j * .3, 0, 0, 0, -.015, 0]
      p.morph = 1
      p.low = true
    },
    lunge(p, t, f) {
      const j = dice(Math.floor(t * 24)) - .5, q = dice(Math.floor(t * 24) + 9) - .5, a = Math.min(1, f.since * 5)
      BODY.bend(p, .34 * a + j * .06, q * .2)
      BODY.arms(p, [1.45 + j * .2, .26, .55], [1.6 + q * .2, .26, .35])
      BODY.claw(p, .62, t * 2)
      BODY.legs(p, .6, .2, 0)
      p.tilt = j * 1.1
      p.shake = q * .5
      p.jaw = [.35 + a * .75 + j * .1, 0, 0, 0, -.034 * a, 0]
      p.neck01 = [.1, 0, 0, 0, .03 * a, .02 * a]
      p.morph = 1.25
    },
    sit(p, t) {
      const b = Math.sin(t * 1.25), q = Math.sin(t * 21) * .006
      p.root = [-.06, 0, 0]
      BODY.bend(p, .20 + b * .012)
      BODY.arms(p, [.34, .10, .66 + q, .55], [.38, .10, .60 - q, .60])
      BODY.claw(p, .35)
      for (const [s, k] of [["L", 1], ["R", -1]]) {
        p["upperleg01." + s] = [-1.42, 0, -k * .02]
        p["lowerleg01." + s] = [1.36, 0, 0]
      }
      p.tilt = .07
      p.nod = .06 + b * .012
      p.jaw = [p.talk * .16, 0, 0]
      p.morph = 0
      p.soft = true
    }
  },
  man: {
    stand(p, t, f) {
      const b = Math.sin(t * 1.5), n = Math.floor(t / 4.1)
      BODY.bend(p, .12 + b * .03)
      BODY.arms(p, [.05, .10, .16], f.torch ? [.3, .04, .95] : [.05, .10, .16])
      BODY.claw(p, .5, dice(n) > .7 ? t * .6 : 0, "L")
      BODY.claw(p, 1.5, 0, f.torch ? "R" : "")
      BODY.legs(p, .5, .06, 0)
      p.tilt = (dice(n + 5) - .3) * .55
      p.jaw = [p.talk * .2, 0, 0]
      p.morph = .8
    },
    walk(p, t, f) {
      const g = f.gait * 4.0
      BODY.bend(p, .16 + Math.sin(g * 2) * .03, Math.sin(g) * .07, Math.sin(g) * .14)
      BODY.legs(p, g, .46, .42)
      BODY.arms(p, [-Math.sin(g) * .42, .08, .22], f.torch ? [.4 + Math.sin(g) * .1, .04, .9] : [Math.sin(g) * .42, .08, .22])
      BODY.claw(p, .7, 0, "L")
      BODY.claw(p, 1.5, 0, "R")
      p.tilt = .22
      p.morph = .9
    },
    chase(p, t, f) {
      const g = f.gait * 3.3, j = dice(Math.floor(t * 14)) - .5
      BODY.bend(p, .46 + Math.sin(g * 2) * .06, Math.sin(g) * .16, Math.sin(g) * .28)
      BODY.legs(p, g, .86, .95)
      BODY.arms(p, [1.5 + Math.sin(g) * .28, .12, .25 + j * .2], f.torch ? [.5 + Math.sin(g) * .5, .16, 1.35] : [1.3, .1, .4])
      BODY.claw(p, .45, t, "L")
      BODY.claw(p, 1.5, 0, "R")
      p.tilt = .35 + j * .45
      p.shake = j * .22
      p.jaw = [.35, 0, 0]
      p.morph = 1.2
    },
    lunge(p, t, f) {
      const j = dice(Math.floor(t * 24)) - .5, q = dice(Math.floor(t * 24) + 5) - .5
      BODY.bend(p, .30 + j * .05, q * .1)
      BODY.arms(p, [1.32 + j * .15, .22, .16, .4], [1.38 + q * .15, .22, .16, .4])
      BODY.claw(p, .8, t)
      BODY.legs(p, .6, .2, 0)
      p.tilt = .35 + j * .5
      p.shake = q * .3
      p.jaw = [.5, 0, 0]
      p.morph = 1.3
    }
  }
}
ACTS.thing = {
  stand(p, t, f) {
    const n = Math.floor(t / 3.3)
    BODY.bend(p, .10)
    BODY.arms(p, [.03, .02, .10], [.03, .02, .06])
    BODY.claw(p, .30)
    BODY.legs(p, .4, .04, 0)
    p.tilt = (dice(n + f.seed) > .5 ? 1 : -1) * (.5 + dice(n) * .25)
    p.jaw = [.30, 0, 0, 0, -.012, 0]
    p.morph = .8
  },
  still(p, t, f) {
    ACTS.thing.stand(p, f.frozen || 0, f)
    Object.assign(p, {still: true, tilt: f.lean ?? .55})
  },
  walk(p, t, f) {
    const g = f.gait * 3.6, j = dice(Math.floor(t * 9)) - .5
    BODY.bend(p, .18, Math.sin(g) * .05, Math.sin(g) * .06)
    BODY.legs(p, g, .40, .34, .3)
    BODY.arms(p, [.06 + Math.sin(g) * .05, .03, .12], [.95 + j * .1, .10, .55])
    BODY.claw(p, .35, t, "R")
    BODY.claw(p, .3, 0, "L")
    p.tilt = .45 + j * .5
    p.jaw = [.35 + Math.abs(j) * .5, 0, 0, 0, -.014, 0]
    p.morph = 1
  },
  chase(p, t, f) {
    const g = f.gait * 2.9, j = dice(Math.floor(t * 14)) - .5
    BODY.bend(p, .5 + Math.sin(g * 2) * .05, Math.sin(g) * .2, Math.sin(g) * .22)
    BODY.legs(p, g, .9, .9)
    BODY.arms(p, [1.45 + Math.sin(g) * .3, .16, .2 + j * .2], [1.55 - Math.sin(g) * .3, .16, .3])
    BODY.claw(p, .4, t)
    p.tilt = j * 1.2
    p.shake = j * .3
    p.jaw = [.75, 0, 0, 0, -.03, 0]
    p.morph = 1.2
  },
  lunge(p, t, f) {
    const j = dice(Math.floor(t * 24)) - .5, q = dice(Math.floor(t * 24) + 5) - .5, a = Math.min(1, f.since * 5)
    BODY.bend(p, .52 * a + j * .05, q * .15)
    BODY.arms(p, [1.4 + j * .15, .24, .5], [1.5 + q * .15, .24, .4])
    BODY.claw(p, .6, t * 2)
    BODY.legs(p, .6, .2, 0)
    p.tilt = j * 1.2
    p.shake = q * .5
    p.jaw = [.4 + a * .8, 0, 0, 0, -.045 * a, 0]
    p.morph = 1.25
  }
}
ACTS.girl = {
  stand(p, t, f) {
    const b = Math.sin(t * 1.9), sob = Math.max(0, Math.sin(t * 7.3)) * (f.cry || 0)
    BODY.bend(p, .2 + b * .015 + sob * .06)
    BODY.arms(p, [.05 + sob * .04, .02, .14], [.03, .03, .1])
    BODY.claw(p, .3)
    BODY.legs(p, .4, .03, 0)
    const n = Math.floor(t * 3), jerk = dice(n + f.seed) > .86 ? (dice(n) - .5) * .8 : 0
    p.tilt = .78 + sway_(t * .3) * .08 + jerk
    p.shake = jerk * .5
    p.nod = .3 + sob * .08
    p.soft = true
    p.jaw = [.05 + sob * .14, 0, 0]
    p.morph = .25
  },
  cry(p, t, f) {
    const sob = Math.max(0, Math.sin(t * 7.3)), h = Math.sin(t * 2.1)
    BODY.bend(p, .38 + sob * .09 + h * .02, 0, 0)
    BODY.arms(p, [1.05 + sob * .05, -.18, 2.25, .3], [1.0 + sob * .05, -.18, 2.3, .3])
    BODY.claw(p, .45)
    BODY.legs(p, .4, .03, 0)
    p.nod = .55 + sob * .1
    p.tilt = .08
    p.soft = true
    p.jaw = [.18 + sob * .2, 0, 0]
    p.morph = .3
  },
  still(p, t, f) {
    ACTS.girl.stand(p, f.frozen || 0, f)
    p.still = true
  },
  walk(p, t, f) {
    const g = f.gait * 4.4, j = dice(Math.floor(t * 6)) - .5
    BODY.bend(p, .26, Math.sin(g) * .05, Math.sin(g) * .05)
    BODY.legs(p, g, .3, .16, .7)
    BODY.arms(p, [.04 + Math.sin(g) * .03, .02, .12], [.06 - Math.sin(g) * .03, .02, .1])
    BODY.claw(p, .3)
    p.nod = .45
    p.tilt = .22 + j * .12
    p.soft = true
    p.jaw = [.08, 0, 0]
    p.morph = .25
  },
  crawl(p, t, f) {
    ACTS.mother.crawl(p, t, f)
    p.morph = 1.3
  },
  chase(p, t, f) {
    const g = f.gait * 3.3, j = dice(Math.floor(t * 16)) - .5
    BODY.bend(p, .62 + Math.sin(g * 2) * .06, Math.sin(g) * .18, Math.sin(g) * .2)
    BODY.legs(p, g, .85, .8)
    BODY.arms(p, [-.55 + Math.sin(g) * .2, .3, .1], [-.6 - Math.sin(g) * .2, .3, .1])
    BODY.claw(p, .8, t * 2)
    p.nod = -.55
    p.tilt = .6 + j * .9
    p.shake = j * .4
    p.jaw = [.9, 0, 0, 0, -.03, 0]
    p.morph = 1.5
  },
  lunge(p, t, f) {
    const a = Math.min(1, f.since * 7), j = dice(Math.floor(t * 30)) - .5, q = dice(Math.floor(t * 30) + 7) - .5
    BODY.bend(p, .1 * a + j * .04, q * .1)
    BODY.arms(p, [1.25 * a + j * .12, .1, .25], [1.35 * a + q * .12, .1, .3])
    BODY.claw(p, .7, t * 3)
    BODY.legs(p, .4, .05, 0)
    p.nod = -.25 * a
    p.tilt = j * .9
    p.shake = q * .35
    p.jaw = [.2 + a * .95, 0, 0, 0, -.03 * a, 0]
    p.morph = 1.4
  }
}
function puppet(E, kind) {
  const d = HUMAN[kind], B = d.bones, ix = Object.fromEntries(B.map((b, i) => [b[0], i])), part = E.human(d), G = B.map(() => M4.id()), cur = {}
  part.pose = new Float32Array(183 * 4)
  part.on = false
  const w0 = B[ix["wrist.L"]], u0 = B[ix["upperarm01.L"]], hang = Math.atan2(w0[2] - u0[2], u0[3] - w0[3]), hip = B[ix["upperleg01.L"]][3]
  const at = (n, o = [0, 0, 0]) => {
    const b = B[ix[n]], m = G[ix[n]], q = [b[2] + o[0], b[3] + o[1], b[4] + o[2]]
    return [0, 1, 2].map(i => m[i] * q[0] + m[4 + i] * q[1] + m[8 + i] * q[2] + m[12 + i])
  }
  const run = (lift = 0) => B.forEach(([n, up, x, y, z], i) => {
    const r = cur[n] || [0, 0, 0], q = /^(lowerarm|wrist)/.test(n) ? hang * Math.sign(x) : 0
    let a = M4.put(x + (r[3] || 0), y + (r[4] || 0) + (up < 0 ? lift : 0), z + (r[5] || 0), r[1], r[0], r[2])
    if (q) a = M4.mul(M4.mul(M4.mul(M4.put(x, y, z), M4.put(0, 0, 0, 0, 0, q)), M4.put(0, 0, 0, r[1], r[0], r[2])), M4.put(0, 0, 0, 0, 0, -q))
    for (let k = 0; k < 3; k++) a[12 + k] -= a[k] * x + a[4 + k] * y + a[8 + k] * z
    G[i] = up < 0 ? a : M4.mul(G[up], a)
  })
  return {
    part, at,
    set(act, t, f, look, dt) {
      const p = {hang, tilt: 0, talk: f.talk || 0, shake: 0, nod: 0, morph: 0, back: 0}
      ACTS[kind][act](p, t, f)
      const [yaw, pitch] = look, most = p.soft ? .55 : act === "crawl" ? 1 : 1.9, y = clamp(yaw, -most, most), rx = -clamp(pitch, -.5, .7)
      const sp = ["spine04", "spine03", "spine02", "spine01"].reduce((s, n) => s + (p[n]?.[0] || 0), 0) + (p.root?.[0] || 0) + (p.neck01?.[0] || 0) + (p.neck02?.[0] || 0)
      for (const [n, k] of [["neck01", .2], ["neck02", .2], ["neck03", .2], ["head", .4]]) {
        const q = p[n] || [0, 0, 0]
        p[n] = [q[0] + (rx - sp * .92 + p.nod) * k, q[1] + (y + p.shake) * k, q[2] + p.tilt * k, ...q.slice(3)]
      }
      const ey = clamp(yaw - y, -.4, .4) + (p.soft ? 0 : (dice(Math.floor(t * 5)) - .5) * .05)
      p["eye.L"] = p["eye.R"] = [p.soft ? .05 : 0, ey, 0]
      const k = f.since < .3 && !f.cut ? Math.min(1, dt * 14) : 1
      for (const [n] of B) {
        const a = cur[n] ||= [0, 0, 0, 0, 0, 0], b = p[n] || []
        for (let i = 0; i < 6; i++) a[i] += ((b[i] || 0) - a[i]) * k
      }
      run()
      const ft = [["foot.L", "toe"], ["foot.R", "toe"]].map(([n]) => at(n)[1] - B[ix[n]][3])
      const low = p.low ? Math.min(...["foot.L", "foot.R", "lowerleg01.L", "lowerleg01.R", "finger3-2.L", "finger3-2.R"].map(n => at(n)[1])) - .035 : act === "sit" ? at("upperleg01.L")[1] - (f.seatY ?? .60) : Math.min(...ft)
      run(-low)
      G.forEach((m, i) => {
        for (let r = 0; r < 3; r++) part.pose.set([m[r], m[4 + r], m[8 + r], m[12 + r]], (i * 3 + r) * 4)
      })
      part.morph = p.morph
    },
    eye: d.eye, hip
  }
}
