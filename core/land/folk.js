const once = fn => {
  let v
  return () => v ||= fn()
}
const BONE = once(() => sculpt(q => q.lathe([[0, -.5], [.7, -.36], [1, 0], [1, 1], [.7, 1.36], [0, 1.5]].map(([r, y]) => [r, y < 0 ? y * .12 : y > 1 ? 1 + (y - 1) * .12 : y]), "#ffffff", MT.cloth, {seg: 14})))
const EYE = once(() => sculpt(q => {
  const P = []
  for (const [a, c] of [[0, "#0c0808"], [.36, "#0c0808"], [.361, "#4a2c18"], [.58, "#70452a"], [.64, "#2a1710"], [.66, "#f6f1ea"], [1, "#f6f1ea"], [1.5, "#efe6dc"], [2.2, "#e6d8cc"], [Math.PI, "#e6d8cc"]]) P.push([Math.sin(a), Math.cos(a), rgb3(c)])
  q.at(0, 0, 0, () => q.lathe(P.reverse(), "#ffffff", MT.glass, {seg: 22}), 0, Math.PI / 2)
}))
const LID = once(() => sculpt(q => q.lathe(Array.from({length: 9}, (_, i) => [Math.cos(i / 8 * Math.PI / 2), Math.sin(i / 8 * Math.PI / 2)]), "#ffffff", MT.skin, {seg: 20})))
const DOT = once(() => sculpt(q => q.ball(0, 0, 0, 1, "#ffffff", MT.skin)))
const HAND = once(() => sculpt(q => {
  const tips = [[-.032, -.135, .02], [-.012, -.152, .016], [.01, -.147, .016], [.03, -.126, .022]], base = [[-.027, -.075, 0], [-.009, -.08, 0], [.009, -.079, 0], [.026, -.073, 0]]
  const f = p => {
    let d = SDF.min(SDF.el(p, 0, -.045, 0, .04, .048, .02), SDF.cap(p, [0, .02, 0], [0, -.02, 0], .026), .03)
    base.forEach((b, i) => {
      const m = [(b[0] + tips[i][0]) / 2, (b[1] + tips[i][1]) / 2, .004]
      d = SDF.min(d, Math.min(SDF.cap(p, b, m, .0105), SDF.cap(p, m, tips[i], .0102, .008)), .008)
    })
    return SDF.min(d, Math.min(SDF.cap(p, [-.03, -.03, .006], [-.055, -.062, .022], .013), SDF.cap(p, [-.055, -.062, .022], [-.06, -.092, .032], .0115, .009)), .012)
  }
  q.blob(f, [-.085, -.175, -.035], [.055, .055, .06], .0065, () => ["#ffffff", MT.skin])
}))
const SHOE = once(() => sculpt(q => {
  q.ball(0, .035, .045, .05, "#ffffff", MT.matte, .04, .11)
  q.box(0, 0, .04, .1, .02, .22, "#20161a", MT.matte, .01)
}))
const FOLK = {}
function folkOf(who) {
  if (FOLK[who]) return FOLK[who]
  const p = CAST[who], kid = (p.h || 1) < .8, slim = !!p.trousers, woman = p.head === "hijab", {el, cap, min} = SDF
  const skin = q => {
    let d = min(el(q, 0, 1.505, 0, .132, .168, .148), el(q, 0, 1.415, .034, .092, .082, .096), .07)
    for (const s of [-1, 1]) {
      d = min(d, el(q, s * .06, 1.455, .096, .046, .042, .04), .04)
      d = min(d, el(q, s * .136, 1.495, -.005, .018, .038, .026), .016)
    }
    d = min(d, cap(q, [0, 1.515, .142], [0, 1.468, .168], .013, .021), .028)
    d = min(d, min(el(q, -.02, 1.462, .15, .014, .012, .014), el(q, .02, 1.462, .15, .014, .012, .014), .01), .014)
    for (const s of [-1, 1]) d = Math.max(d, -el(q, s * .054, 1.517, .16, .04, .028, .036))
    d = min(d, el(q, 0, 1.418, .126, .036, .012, .014), .014)
    return min(d, cap(q, [0, 1.2, -.01], [0, 1.4, -.006], .062, .056), .03)
  }
  const face = (q, w, h, y = 1.478) => el(q, 0, y, .175, w, h, .125)
  const cloth = {
    hijab: q => Math.max(min(el(q, 0, 1.512, -.014, .168, .196, .182), el(q, 0, 1.29, .004, .2, .1, .168), .09), -face(q, .104, .138)),
    shemagh: q => Math.max(min(el(q, 0, 1.535, -.012, .166, .16, .18), el(q, 0, 1.34, -.062, .215, .2, .118), .09), -el(q, 0, 1.44, .18, .122, .2, .165)),
    hair: q => Math.max(min(el(q, 0, 1.548, -.016, .15, .15, .166), el(q, 0, 1.655, .03, .1, .04, .1), .05), -face(q, .124, .125, 1.472)),
    slick: q => Math.max(el(q, 0, 1.548, -.022, .143, .143, .158), -face(q, .128, .132, 1.478)),
    buns: q => Math.min(Math.max(el(q, 0, 1.54, -.018, .152, .158, .168), -face(q, .126, .122, 1.468)), Math.min(el(q, -.12, 1.67, -.02, .06, .06, .06), el(q, .12, 1.67, -.02, .06, .06, .06))),
    chef: q => Math.max(el(q, 0, 1.53, -.02, .143, .13, .156), -face(q, .13, .125, 1.478)),
    cap: q => Math.max(el(q, 0, 1.53, -.02, .143, .13, .156), -face(q, .13, .125, 1.478)),
    wrap: q => Math.max(el(q, 0, 1.52, -.02, .14, .12, .152), -face(q, .13, .125, 1.478))
  }[p.head], hue = ["chef", "wrap"].includes(p.head) ? "#1d1310" : p.head === "cap" ? p.beard || "#1d1310" : p.cloth
  const beard = p.beard && (q => min(Math.max(min(el(q, 0, 1.4, .04, .1, .092, .112), cap(q, [-.115, 1.49, .03], [-.08, 1.4, .06], .022), .04), -el(q, 0, 1.432, .155, .045, .022, .06), q[1] - 1.475), cap(q, [-.04, 1.438, .148], [.04, 1.438, .148], .011), .01))
  const front = (x, y) => {
    let z = .3
    while (z > 0 && skin([x, y, z]) > .0008) z -= Math.max(.0006, skin([x, y, z]) * .6)
    return z
  }
  const check = p.head === "shemagh" && p.check !== p.cloth, blush = woman || kid ? .09 : .04
  const head = sculpt(q => {
    q.blob(x => Math.min(skin(x), cloth(x), beard ? beard(x) : 9), [-.27, 1.12, -.25], [.27, 1.78, .22], .0088, x => {
      const a = skin(x), b = cloth(x), c = beard ? beard(x) : 9
      if (b < a && b < c) return [x[1] < 1.36 && p.fold ? p.fold : check ? p.check : hue, check ? MT.check : woman || p.head === "shemagh" ? MT.cloth : MT.matte]
      if (c < a) return [p.beard, MT.matte]
      const k = Math.max(0, 1 - Math.hypot(Math.abs(x[0]) - .068, (x[1] - 1.45) * 1.2) / .045) * (x[2] > .05 ? 1 : 0), lip = x[2] > .1 && Math.abs(x[1] - 1.418) < .011 && Math.abs(x[0]) < .034 ? .45 : 0
      return [lerp3(lerp3(rgb3(p.skin), [.85, .36, .3], k * blush * 2.4), [.66, .26, .24], lip), MT.skin]
    })
    if (p.lip) q.tube([-.045, -.02, 0, .02, .045].map(x => [x, 1.441 - Math.abs(x) * .18, front(x, 1.44) + .004]), t => .0075 - Math.abs(t - .5) * .009, p.lip, MT.matte, 8)
    if (p.head === "shemagh") for (const y of [1.588, 1.608]) q.tube(Array.from({length: 29}, (_, i) => [Math.sin(i / 28 * TAU) * .156, y + Math.cos(i / 28 * TAU) * -.012, Math.cos(i / 28 * TAU) * .17 - .012]), .0135, "#15100e", MT.cloth, 8)
    if (p.head === "chef") {
      q.lathe([[.142, 1.58], [.146, 1.6], [.143, 1.68], [.18, 1.73], [.186, 1.79], [.13, 1.845], [0, 1.86]], "#fbfaf6", MT.cloth, {seg: 28, zs: 1.06})
      for (let i = 0; i < 12; i++) q.tube([[Math.sin(i * .5236) * .144, 1.68, Math.cos(i * .5236) * .152], [Math.sin(i * .5236) * .183, 1.74, Math.cos(i * .5236) * .194], [Math.sin(i * .5236) * .14, 1.84, Math.cos(i * .5236) * .148]], .008, "#e6e4de", MT.cloth, 6)
    }
    if (p.head === "cap") {
      q.lathe([[.146, 1.57], [.15, 1.6], [.145, 1.64], [.18, 1.69], [.12, 1.73], [0, 1.735]], p.cloth, MT.cloth, {zs: 1.08})
      q.lathe([[.1, 1.585], [.2, 1.57], [.2, 1.578], [.1, 1.594]], "#0d1430", MT.paint, {from: -.9, to: .9, zs: 1.15})
    }
    if (p.head === "wrap") for (let i = 0; i < 5; i++) q.tube(Array.from({length: 25}, (_, k) => [Math.sin(k / 24 * TAU) * (.152 - i * .012), 1.575 + i * .027 + Math.sin(k / 24 * TAU + i * 1.3) * .014, Math.cos(k / 24 * TAU) * (.164 - i * .012) - .01]), .027, p.cloth, MT.cloth, 8)
    if (p.glasses) {
      for (const s of [-1, 1]) {
        q.tube(Array.from({length: 21}, (_, i) => [s * .056 + Math.cos(i / 20 * TAU) * .042, 1.514 + Math.sin(i / 20 * TAU) * .036, .158 - Math.abs(Math.cos(i / 20 * TAU) * s + 1) * .008]), .0042, "#241a26", MT.paint, 6)
        q.tube([[s * .096, 1.52, .148], [s * .146, 1.515, .02]], .0038, "#241a26", MT.paint, 6)
      }
      q.tube([[-.014, 1.518, .162], [0, 1.523, .168], [.014, 1.518, .162]], .004, "#241a26", MT.paint, 6)
    }
  })
  const body = sculpt(q => {
    const bot = slim ? .7 : .05, zs = woman ? .76 : .72
    q.lathe(slim ? [[0, .7], [.168, .7], [.182, .74], [.172, .92], [.19, 1.1], [.196, 1.2], [.16, 1.285], [.075, 1.33], [.062, 1.37], [0, 1.37]] : woman ? [[0, .05], [.25, .05], [.262, .08], [.21, .45], [.168, .86], [.176, 1.04], [.184, 1.16], [.168, 1.24], [.135, 1.3], [.07, 1.335], [.058, 1.36], [0, 1.36]] : [[0, .06], [.218, .06], [.226, .09], [.198, .5], [.182, .85], [.19, 1.08], [.196, 1.2], [.16, 1.285], [.08, 1.33], [.066, 1.365], [0, 1.365]], p.robe, MT.cloth, {seg: 34, zs})
    for (const s of [-1, 1]) q.ball(s * .165, 1.225, 0, .066, p.robe, MT.cloth, .064, .064)
    if (!slim && !woman) {
      q.tube([[0, 1.335, .062], [0, 1.2, .142], [0, 1.0, .141]], .006, p.dark, MT.cloth, 6, .5)
      for (let i = 0; i < 4; i++) q.ball(0, 1.28 - i * .07, .106 + Math.min(i, 1.6) * .023, .0085, "#f6efe0", MT.paint)
    }
    if (slim) {
      if (p.tie) {
        q.at(0, 0, .002, () => {
          q.tri([-.062, 1.33, .07], [.062, 1.33, .07], [0, 1.02, .141], "#f2efe9", MT.cloth, [0, .15, 1])
          q.box(0, 1.265, .112, .04, .04, .03, p.tie, MT.cloth, .012)
          q.tube([[0, 1.28, .116], [0, 1.18, .142], [0, 1.0, .146]], t => .014 + t * .014, p.tie, MT.cloth, 8, .3)
        })
        for (const s of [-1, 1]) q.tube([[s * .06, 1.345, .05], [s * .052, 1.22, .13], [s * .006, 1.0, .146]], t => .026 - t * .012, p.dark, MT.cloth, 8, .35)
      }
      for (let i = 0; i < 3; i++) q.ball(0, .95 - i * .075, .131, .009, "#14100f", MT.paint)
    }
    if (p.apron) {
      q.lathe([[.2, bot + (slim ? -.12 : .32)], [.215, bot + (slim ? 0 : .5)], [.181, .92], [.192, 1.05], [.19, 1.16]], p.apron, MT.cloth, {seg: 18, from: -.95, to: .95, zs: .77})
      q.tube(Array.from({length: 25}, (_, i) => [Math.sin(i / 24 * TAU) * .183, .94, Math.cos(i / 24 * TAU) * .142]), .011, p.apron, MT.cloth, 6)
      for (const s of [-1, 1]) q.tube([[s * .1, 1.16, .128], [s * .085, 1.29, .07], [s * .05, 1.335, -.02]], .012, p.apron, MT.cloth, 6)
    }
    if (p.gold) for (let i = 0; i < 4; i++) q.ball(0, 1.24 - i * .12, .141, .011, "#f0c65a", MT.metal)
  })
  const shut = sculpt(q => q.tube([-.03, -.015, 0, .015, .03].map(x => [x, 1.4165 + x * x * 9, front(x, 1.4175) + .0012]), t => .0042 - Math.abs(t - .5) * .004, "#7a2f2c", MT.matte, 6))
  const brow = [-1, 1].map(s => sculpt(q => q.tube([.026, .05, .078].map(x => [s * x, 1.562 - (x - .05) ** 2 * 9, front(s * x, 1.56) + .003]), t => .0085 - Math.abs(t - .4) * .006, p.old || p.beard ? p.beard || "#8d8681" : "#1d100d", MT.matte, 8, .7)))
  return FOLK[who] = {p, kid, slim, woman, head, body, shut, brow, mouth: front(0, 1.418), skin: rgb3(p.skin), robe: rgb3(p.robe), sleeve: rgb3(slim || woman ? p.robe : p.robe), legs: rgb3(p.trousers || p.dark)}
}
const boneAt = (a, b, r, s = r) => {
  const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d) || .001
  return pose(a[0], a[1], a[2], Math.atan2(d[0], d[2]), Math.acos(clamp(d[1] / l, -1, 1)), 0, r, l, s)
}
const POSES = {
  stand: (t, s) => [.215 * s, .78 + Math.sin(t * 1.5) * .004, .04 + Math.sin(t * .7 + s) * .008],
  hold: (t, s) => [.11 * s, 1.0, .3],
  chop: (t, s) => s < 0 ? [-.06, .98 + Math.abs(Math.sin(t * 15)) * .1, .33] : [.13, .97, .31],
  stir: (t, s) => s < 0 ? [-.04 + Math.cos(t * 4) * .06, 1.06, .34 + Math.sin(t * 4) * .05] : [.2, .95, .22],
  talk: (t, s) => [(.17 + Math.sin(t * 2.1 + s) * .03) * s, .98 + Math.sin(t * 2.7 + s * 1.4) * .07, .27 + Math.sin(t * 1.9 + s * 2) * .04],
  think: (t, s) => s < 0 ? [-.035, 1.335 + Math.sin(t * 1.4) * .008, .165] : [.02, 1.03, .18],
  fold: (t, s) => [-.1 * s, 1.06, .17 + (s > 0 ? .03 : 0)],
  hip: (t, s) => [.2 * s, .93, .06],
  cheer: (t, s) => [.27 * s, 1.62 + Math.sin(t * 9 + s) * .06, .08],
  wave: (t, s) => s < 0 ? [-.3 + Math.sin(t * 8) * .06, 1.55, .12] : [.215, .78, .04],
  point: (t, s) => s < 0 ? [-.12, 1.2, .46] : [.215, .78, .04],
  sad: (t, s) => [.07 * s, .86, .2],
  lens: (t, s) => s < 0 ? [-.07, 1.42, .34] : [.13, 1.02, .2],
  reach: (t, s) => [.11 * s, 1.12, .42],
  pray: (t, s) => [.016 * s, 1.16, .24]
}
function folk(s, who, M, {t = 0, walk = 0, pace = 1, talk = 0, act = "stand", from, mix = 1, look = 0, nod = 0, mood = 0, seed = 0, lean = 0, bend = 0, sit = 0, light = 0} = {}) {
  const f = folkOf(who), k = f.p.h || 1, tt = t + seed * 7.3, w = Math.sin(walk), run = walk ? pace : 0, bob = walk ? Math.abs(Math.cos(walk)) * .028 * run : 0, base = M4.mul(M, pose(0, (bob - sit * .42) * k, 0, 0, lean * .12 + bend, walk ? Math.cos(walk) * .025 * run : Math.sin(tt * .55) * .014, k)), put = (m, x, c) => s.put(m, M4.mul(base, x), c, light)
  const breath = 1 + Math.sin(tt * 1.5) * .008
  put(f.body, pose(0, 0, 0, w * .07 * run, 0, 0, 1, 1, breath))
  const glance = look + (walk ? 0 : Math.sin(tt * .37) * .16 + Math.sin(tt * .9) * .05), big = f.kid ? 1.2 : 1.06, H = M4.mul(base, M4.mul(pose(0, 1.3, 0, glance * .75, nod + (talk ? Math.sin(tt * 5.3) * .035 : 0) + (mood < 0 ? .12 : 0) + Math.sin(tt * .8) * .018, Math.sin(tt * .6) * .03, big), pose(0, -1.3, 0)))
  const hp = (m, x, c) => s.put(m, M4.mul(H, x), c, light)
  s.put(f.head, H, [1, 1, 1], light)
  const bl = (tt * .31) % 1, shut = bl > .965 ? 1 : bl > .95 ? .5 : 0, sleepy = mood < 0 ? .25 : 0
  for (const e of [-1, 1]) {
    hp(EYE(), pose(e * .054, 1.514, .112, glance * .35 + Math.sin(Math.floor(tt * .9) * 12.9) * .12, Math.sin(Math.floor(tt * .7) * 7.7) * .05, 0, .036, .034, .034))
    hp(LID(), pose(e * .054, 1.514, .112, 0, -.42 + shut * 1.6 + sleepy + (f.p.old ? .14 : 0), e * (mood < 0 ? -.2 : .04), .0385, .0365, .0368), f.skin)
    hp(LID(), pose(e * .054, 1.514, .112, 0, Math.PI + .5 - shut * .3 - Math.max(0, mood) * .12, 0, .038, .036, .0362), f.skin)
  }
  f.brow.forEach((b, i) => hp(b, pose(0, (mood > .5 ? .008 : 0) + (talk ? Math.max(0, Math.sin(tt * 3.1)) * .006 : 0), 0, 0, 0, mood < 0 ? (i ? -.05 : .05) : 0)))
  const open = talk ? Math.abs(Math.sin(tt * 11) * .7 + Math.sin(tt * 17.3) * .3) * talk : 0
  if (open > .18) hp(DOT(), pose(0, 1.417, f.mouth - .002, 0, 0, 0, .023 - open * .004, .004 + open * .015, .007), [.34, .08, .08])
  else hp(f.shut, pose(0, mood < 0 ? 2.835 : 0, 0, 0, 0, 0, 1, mood < 0 ? -1 : 1, 1))
  const P = POSES[act] || POSES.stand, O = from && POSES[from], out = []
  for (const e of [-1, 1]) {
    let h = P(tt, e)
    if (O && mix < 1) h = lerp3(O(tt, e), h, ease(mix))
    if (walk && act === "stand") h = [e * .21, .8 + Math.abs(w) * .02 * run, e * w * .2 * run + .03]
    const a = [e * .168, 1.225, 0], d = h.map((v, i) => v - a[i]), l = Math.min(Math.hypot(...d), .515), u = V3.norm(d), up = .27, lo = .25, c = clamp((l * l + up * up - lo * lo) / (2 * l * up), -1, 1), pole = V3.norm([e * .55, -1, -.55]), g = V3.dot(pole, u), v = V3.norm(pole.map((x, i) => x - u[i] * g)), sn = Math.sqrt(1 - c * c), E = a.map((x, i) => x + (u[i] * c + v[i] * sn) * up), W = a.map((x, i) => x + u[i] * l)
    put(BONE(), boneAt(a, E, .057, .057), f.robe)
    put(BONE(), boneAt(E, W.map((x, i) => x + (E[i] - x) * .06), .05, .05), f.robe)
    const z = V3.norm(E.map((x, i) => x - W[i])), hand = M4.mul(pose(...W, Math.atan2(z[0], z[2]), Math.acos(clamp(z[1], -1, 1))), pose(0, -.004, 0, act === "stand" || walk ? e * -1.4 : e * .5, 0, 0, e * 1.08, 1.08, 1.08))
    put(HAND(), hand, f.skin)
    out.push(M4.mul(base, pose(...W)))
  }
  for (const e of [-1, 1]) {
    const sw = walk ? e * w * .2 * run : 0, lift = walk ? Math.max(0, Math.cos(walk) * e) * .07 * run : 0, foot = sit ? [e * .09, .45, .42] : [e * .08, .04 + lift, sw]
    if (f.slim || sit) {
      const hip = [e * .08, .74, 0], knee = sit ? [e * .1, .84, .36] : [e * .085, .41 + lift * .5, sw * .5 + .03 + lift * .5]
      put(BONE(), boneAt(hip, knee, .078, .078), f.legs)
      put(BONE(), boneAt(knee, [foot[0], foot[1] + .06, foot[2]], .062, .062), f.legs)
    }
    put(SHOE(), pose(foot[0], foot[1] - .04, foot[2], e * .12, lift * 3), [.17, .11, .1])
  }
  return {hands: out, head: M4.mul(H, pose(0, 1.5, 0)), mid: M4.mul(base, pose(0, 1.02, .33))}
}
const placed = m => [m[12], m[13], m[14]]

const MUG = {}
function mug(who, mode = 0) {
  const k = who + mode + conf.light
  if (MUG[k]) return MUG[k]
  const E = land(), c = document.createElement("canvas")
  c.width = c.height = 320
  if (!E) return MUG[k] = c
  const s = E.scene(), h = CAST[who].h || 1, y = 1.47 * h + (h < .8 ? .06 : 0), p = rgb3(CAST[who].color)
  s.mood = {...MOODS.day, sun: [.5, .62, .75], zen: p.map(v => v * v * .34), hor: p.map(v => v * v * .75), cloud: [0, 0], fog: [0, 0, 1], expo: 1, ray: 0}
  s.spread = [1.6, 3]
  s.t = 1
  folk(s, who, pose(0, 0, 0, .32), {t: .8, talk: mode === 1 ? .9 : 0, mood: mode === 2 ? -1 : .6, act: "stand"})
  const keep = [E.canvas.width, E.canvas.height]
  E.open(320, 320)
  E.render(s, {eye: [0, y + .02, 1.5 * Math.max(.82, h)], at: [0, y - .05, 0], fov: .42})
  c.getContext("2d").drawImage(E.canvas, 0, 0)
  E.open(...keep)
  return MUG[k] = c
}
