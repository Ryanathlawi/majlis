Object.assign(SCRAP, {
  HX: 17, HZ: 12.5, U: 1 / 72, CAP: 130,
  sky: w => ["day", "day", "dusk", "night", "night", "dawn"][(w - 1) % 6],
  level: n => (n + 3) ** 2,
  wtier(k, t) {
    const w = SCRAP.weapons[k], v = (a, i = Math.min(3, t)) => Array.isArray(a) ? a[i] : a, up = 1.34 ** Math.max(0, t - 3)
    return {...w, k, t, d: v(w.d) * up, cd: v(w.cd) * .97 ** Math.max(0, t - 3), burn: (v(w.burn) || 0) * up, chain: v(w.chain), shots: v(w.shots) || 1, pierce: v(w.pierce) || 0, bounce: v(w.bounce) || 0, critbounce: v(w.critbounce) || 0, same: v(w.same) || 0}
  },
  sheet(p) {
    const c = SCRAP.chars[p.char], s = Object.fromEntries([...Object.keys(SCRAP.stats), ...Object.keys(SCRAP.fx)].map(k => [k, 0])), add = (m, n, own) => {
      for (const k in m) s[k] += m[k] * n * (!own && m[k] > 0 && c.gain?.[k] || 1)
    }
    add(c.m, 1, 1)
    add(p.up, 1)
    for (const id in p.items) add(SCRAP.item[id].m, p.items[id])
    s.hp += 10 + p.lvl
    const sets = {}
    for (const w of new Set(p.weapons.map(w => w.k))) for (const k of SCRAP.weapons[w].set) sets[k] = (sets[k] || 0) + p.weapons.filter(x => x.k === w).length
    for (const k in sets) if (sets[k] > 1) add(SCRAP.sets[k][2], Math.min(6, sets[k]) - 1, 1)
    s.sets = sets
    s.turret += p.weapons.filter(w => SCRAP.weapons[w.k].turret).length
    if (c.blood) s.hp -= p.paid || 0
    for (const [a, n, b, v] of c.turn || []) s[b] += Math.max(0, Math.floor(s[a] / n)) * v
    if (c.hoard) s.dmg += Math.floor(p.cash / c.hoard)
    s.dodge = Math.min(s.dodge, c.cap || 60)
    s.hp = Math.max(1, Math.round(s.hp))
    s.slots = Math.max(1, Math.min(24, 6 + s.slots + (c.grow ? p.lvl : 0)))
    s.price = Math.max(-70, s.price)
    for (const k in SCRAP.stats) s[k] = Math.round(s[k])
    return s
  },
  can(p, k) {
    const only = SCRAP.chars[p.char].only, a = SCRAP.weapons[k].act, near = a === "stab" || a === "sweep"
    return !only || (only === "melee" ? near : !near)
  },
  fresh(picks, danger = 0) {
    return {danger, wave: 0, tally: {}, players: picks.map(([char, k]) => ({char, lvl: 0, xp: 0, cash: 0, bag: 0, up: {}, items: {}, weapons: [{k, t: SCRAP.chars[char].tier || 0}], shop: [], rolls: 0, free: 0, ups: 0, crates: []}))}
  },
  tally(run, k, n = 1) {
    run.tally[k] = (run.tally[k] || 0) + n
  },
  peak(run, k, n) {
    run.tally[k] = Math.max(run.tally[k] || 0, n)
  },
  wtprice: (k, t) => SCRAP.weapons[k].price * [1, 2.1, 3.9, 7][Math.min(3, t)] * 2 ** Math.max(0, t - 3),
  worth(run, base) {
    const w = Math.max(1, run.wave)
    return (base + w + base * .1 * w) * 1.085 ** Math.max(0, w - 20)
  },
  price(run, p, base, s = SCRAP.sheet(p)) {
    return Math.max(1, Math.floor(SCRAP.worth(run, base) * (1 + s.price / 100)))
  },
  tier(wave, luck, rnd = Math.random) {
    const k = Math.max(.2, 1 + luck / 100)
    if (rnd() < Math.min(.016, Math.max(0, wave - 11) * .0009 * k)) return 4
    if (rnd() < Math.min(.07, Math.max(0, wave - 7) * .0023 * k) * Math.max(.35, 1 - Math.max(0, wave - 14) * .04)) return 3
    if (rnd() < Math.min(.25, Math.max(0, wave - 3) * .02 * k)) return 2
    if (rnd() < Math.min(.6, Math.max(0, wave - 1) * .06 * k)) return 1
    return 0
  },
  any: list => list[Math.floor(Math.random() * list.length)],
  offer(run, p, s, weapon, last = []) {
    if (weapon) {
      const twin = s.slots < 3 && p.weapons.length >= s.slots && Math.random() < .5 && SCRAP.any(p.weapons.filter(w => !p.shop.some(o => o.id === w.k)))
      if (twin) return {w: 1, id: twin.k, t: twin.t, price: SCRAP.price(run, p, SCRAP.wtprice(twin.k, twin.t), s)}
      const t = Math.max(SCRAP.chars[p.char].tier || 0, SCRAP.tier(run.wave, s.luck)), here = p.shop.filter(o => o.w).map(o => o.id), all = Object.keys(SCRAP.weapons).filter(k => SCRAP.can(p, k) && (SCRAP.weapons[k].from || 0) <= t && !here.includes(k)), mine = p.weapons.map(w => w.k).filter(k => all.includes(k)), r = Math.random(), kin = all.filter(k => SCRAP.weapons[k].set.some(x => s.sets[x])), fresh = l => l.filter(k => !last.includes(k)), k = r < .2 && mine.length ? SCRAP.any(mine) : r < .35 + Math.max(0, 6 - run.wave) * .03 && fresh(kin).length ? SCRAP.any(fresh(kin)) : SCRAP.any(fresh(all).length ? fresh(all) : all)
      return {w: 1, id: k, t, price: SCRAP.price(run, p, SCRAP.wtprice(k, t), s)}
    }
    const t = SCRAP.tier(run.wave, s.luck), held = p.shop.filter(o => o && !o.w).map(o => o.id), pool = SCRAP.items.filter(i => i.tier === t && !(i.max && (p.items[i.id] || 0) >= i.max) && !held.includes(i.id)), i = SCRAP.any(pool.length ? pool : SCRAP.items.filter(i => !i.max && !held.includes(i.id)))
    return {id: i.id, t: i.tier, price: SCRAP.price(run, p, i.price, s)}
  },
  stock(run, p) {
    const s = SCRAP.sheet(p), keep = p.shop.filter(o => o?.lock && !o.sold), last = p.shop.filter(o => o?.w).map(o => o.id), n = run.wave < 3 ? 2 : run.wave < 6 ? 1 : 0
    p.shop = keep
    while (p.shop.length < 4) p.shop.push(SCRAP.offer(run, p, s, p.shop.filter(o => o.w).length < n || p.shop.filter(o => !o.w).length >= 4 - n && n > 1 || Math.random() < .35, last))
    p.dealt = 1
  },
  open(run, p) {
    p.rolls = 0
    p.free = 1 + SCRAP.sheet(p).reroll
    SCRAP.stock(run, p)
  },
  rollcost(run, p) {
    if (p.free > 0 || p.shop.every(o => o.sold)) return 0
    const step = Math.max(1, Math.floor(run.wave * .4))
    return Math.floor((Math.floor(run.wave * .75) + step * (p.rolls + 1)) * 1.085 ** Math.max(0, run.wave - 20))
  },
  roll(run, p) {
    const n = SCRAP.rollcost(run, p)
    if (p.cash < n) return false
    if (n) p.rolls++
    else if (p.free > 0) p.free--
    SCRAP.spend(run, p, n)
    SCRAP.stock(run, p)
    return true
  },
  pay(run, p, n) {
    if (SCRAP.chars[p.char].blood) p.paid = (p.paid || 0) + n
    else SCRAP.spend(run, p, n)
  },
  forgecost: (run, p, i) => SCRAP.bill(p, {price: SCRAP.price(run, p, SCRAP.wtprice(p.weapons[i].k, p.weapons[i].t) * 1.6)}),
  forge(run, p, i) {
    const n = SCRAP.forgecost(run, p, i)
    if (SCRAP.purse(p) < n) return false
    SCRAP.pay(run, p, n)
    p.weapons[i].t++
    return true
  },
  toss(run, p, id) {
    if (!p.items[id]) return false
    p.cash += SCRAP.scrap(run, p, SCRAP.item[id].price)
    if (!--p.items[id]) delete p.items[id]
    return true
  },
  spend(run, p, n) {
    p.cash -= n
    SCRAP.tally(run, "spent", n)
  },
  purse(p, s = SCRAP.sheet(p)) {
    return SCRAP.chars[p.char].blood ? s.hp - 1 : p.cash
  },
  room(p, o, s = SCRAP.sheet(p)) {
    return p.weapons.length < s.slots || p.weapons.some(w => w.k === o.id && w.t === o.t)
  },
  bill(p, o) {
    return SCRAP.chars[p.char].blood ? Math.max(1, Math.ceil(o.price / 6)) : o.price
  },
  buy(run, p, i) {
    const o = p.shop[i], s = SCRAP.sheet(p), n = SCRAP.bill(p, o)
    if (o.sold || SCRAP.purse(p, s) < n || o.w && !SCRAP.room(p, o, s)) return false
    SCRAP.pay(run, p, n)
    o.sold = 1
    o.lock = 0
    if (!o.w) return p.items[o.id] = (p.items[o.id] || 0) + 1
    if (p.weapons.length < s.slots) return p.weapons.push({k: o.id, t: o.t})
    p.weapons.find(w => w.k === o.id && w.t === o.t).t++
    SCRAP.tally(run, "merge")
    return true
  },
  twin: (p, i) => p.weapons.findIndex((w, j) => j !== i && w.k === p.weapons[i].k && w.t === p.weapons[i].t),
  merge(run, p, i) {
    const j = SCRAP.twin(p, i)
    if (j < 0) return false
    p.weapons[i].t++
    p.weapons.splice(j, 1)
    SCRAP.tally(run, "merge")
    return true
  },
  scrap(run, p, base) {
    const s = SCRAP.sheet(p)
    return Math.max(1, Math.floor(SCRAP.worth(run, base) * (.25 + s.recycle / 100)))
  },
  sell(run, p, i) {
    if (p.weapons.length < 2) return false
    const w = p.weapons[i]
    p.cash += SCRAP.scrap(run, p, SCRAP.wtprice(w.k, w.t))
    p.weapons.splice(i, 1)
    return true
  },
  choices(p, i = p.lvl - p.ups + 1) {
    const s = SCRAP.sheet(p), keys = Object.keys(SCRAP.ups), out = []
    while (out.length < 4) {
      const k = SCRAP.any(keys), t = i === 5 ? 1 : [10, 15, 20].includes(i) ? 2 : i >= 25 && i % 5 === 0 ? 3 : i === 1 ? 0 : SCRAP.tier(i, s.luck)
      if (!out.some(o => o.k === k)) out.push({k, t, v: SCRAP.ups[k][t]})
    }
    return out
  },
  gift(run, p) {
    const s = SCRAP.sheet(p), t = Math.max(0, SCRAP.tier(run.wave + 4, s.luck)), pool = SCRAP.items.filter(i => i.tier === t && !(i.max && (p.items[i.id] || 0) >= i.max))
    return (pool.length ? SCRAP.any(pool) : SCRAP.item.jam).id
  },
  beyond: (w, big) => (1 + Math.min(19, w - 1) ** 2 * .0065) * 1.28 ** Math.min(12, Math.max(0, w - 20)) * Math.max(1, w / 32) ** (big ? 2 : 3),
  begin(run) {
    run.wave++
    const w = run.wave, D = SCRAP.dangers[run.danger], boss = w === 10 || w >= 20 && w % 5 === 0, sky = SCRAP.sky(w)
    if (w === 11) run.nights = [[11, 12], [14, 15], [17, 18]].map(SCRAP.any)
    const elite = w < 20 ? w === 15 || (run.nights || []).slice(0, D.big || 0).includes(w) : w % 5 === 3, keys = Object.keys(SCRAP.twists)
    let twist = null
    if (w > 20 && !boss) {
      const old = run.twists || []
      twist = SCRAP.any(keys.filter(k => !old.includes(k)))
      run.twists = [...old, twist].slice(-4)
    }
    run.zone = Math.floor((w - 1) / 5) % SCRAP.zones.length
    const T = {...SCRAP.twists[twist]}, bet = SCRAP.bets[run.bet]
    if (bet) {
      for (const k of ["count", "loot", "hp"]) T[k] = (T[k] || 1) * (bet[k] || 1)
      T.big = (T.big || 0) + (bet.big || 0)
    }
    const more = Math.max(0, ...run.players.map(p => SCRAP.sheet(p).time))
    const A = {run, w, t: 0, D, boss, elite, twist, sky, bet: run.bet, T, foes: [], shots: [], bad: [], drops: [], marks: [], pits: [], towers: [], trees: [], ev: [], next: .6, kills: 0, crates: 0, over: 0, left: (boss ? 110 : Math.min(80, 20 + w * 6)) + more}
    run.bet = null
    A.ps = run.players.map((p, i) => {
      const s = SCRAP.sheet(p), n = run.players.length, e = {p, i, s, x: n > 1 ? (i - (n - 1) / 2) * 2 : 0, z: 0, vx: 0, vz: 0, hp: s.hp, inv: 0, face: 0, walk: 0, drip: 0, zap: 2, still: 0, w: p.weapons.map(w => ({...SCRAP.wtier(w.k, w.t), wait: Math.random() * .4, a: 0, hit: null}))}
      p.cash += s.start + Math.min(150, Math.floor(p.cash * s.interest / 100))
      if (s.twin || s.luck) e.luck = s.luck
      for (const [k, c] of [["turret", s.turret], ["tesla", s.tesla], ["medic", s.medic]]) for (let j = 0; j < c; j++) A.towers.push({k, e, ...SCRAP.spot(A, 3), wait: Math.random(), a: 0})
      for (let j = 0; j < s.mine; j++) A.towers.push({k: "mine", e, ...SCRAP.spot(A, 1), dmg: 14 + s.eng * 1.1 + w, boom: 1.8})
      for (let j = 0; j < s.trees; j++) SCRAP.bush(A)
      return e
    })
    for (let i = 0; i < 1 + (A.T.trees || 0) + (Math.random() < .5 ? 1 : 0); i++) SCRAP.bush(A)
    const n = run.players.length, bosses = ["heap", "vend", "spud", "metro"], elites = ["washer", "lamp", "sofa", "fan"], call = (k, d) => A.marks.push({k, ...SCRAP.spot(A, 8), t: d, big: 1})
    if (boss) for (let i = 0; i < 1 + (w < 20 ? 0 : (D.two || 0) + Math.floor((w - 20) / 20)); i++) call(bosses[(w / 5 + i) % 4], 1.8 + i)
    if (elite) for (let i = 0; i < 1 + Math.floor(Math.max(0, w - 20) / 12); i++) call(SCRAP.any(elites), 6 + i * 6)
    for (let i = 0; i < (A.T.big || 0); i++) call(SCRAP.any(elites), 5 + i * 12)
    A.mult = 1 + (n - 1) * .65
    return A
  },
  spot(A, far) {
    for (let i = 0; ; i++) {
      const x = (Math.random() * 2 - 1) * (SCRAP.HX - 1.2), z = (Math.random() * 2 - 1) * (SCRAP.HZ - 1.2)
      if (i > 30 || !A.ps || A.ps.every(e => Math.hypot(e.x - x, e.z - z) > far)) return {x, z}
    }
  },
  bush(A) {
    A.trees.push({...SCRAP.spot(A, 3), hp: 6 + A.w * 2, r: .55, tree: 1, shake: 0})
  },
  foe(A, k, x, z, o = {}) {
    const d = SCRAP.foes[k], w = A.w - 1, R = A.run, T = A.T, S = A.ps.map(e => e.s), sum = q => S.reduce((n, s) => n + s[q], 0), hard = SCRAP.beyond(A.w, d.big), early = d.big > 1 && A.w < 20, night = A.sky === "night", pain = 1.13 ** Math.min(12, Math.max(0, A.w - 20)) * Math.max(1, A.w / 32) ** 3, crowd = d.big ? 1 + (A.ps.length - 1) * .8 : 1
    const hp = (d.hp + d.up * w) * A.D.hp * (d.big ? 1 : T.hp || 1) * (1 + sum("foehp") / 100) * hard * crowd * (early ? .35 : 1)
    const f = {k, d, x, z, hp, max: hp, r: d.r * (d.big ? 1 : T.size || 1), v: d.v * (T.spd || 1) * (night ? 1.08 : 1) * (1 + sum("foespd") / 100) * (1 - Math.min(.5, sum("slow") / 100)) * (1 + Math.min(.35, w * .008)) * (.92 + Math.random() * .16), dmg: Math.max(1, Math.round((d.dmg + d.du * w) * A.D.dmg * (T.dmg || 1) * (early ? .65 : 1) * (1 + sum("foedmg") / 100) * pain)), a: 0, t: Math.random() * 2, cd: 1 + Math.random() * 1.5, flash: 0, kx: 0, kz: 0, slow: 0, ice: 0, burn: 0, bt: 0, tick: 0, age: 0, walk: Math.random() * 9, y: 0, ...o}
    A.foes.push(f)
    return f
  },
  near(A, x, z) {
    let best = null, low = 1e9
    for (const e of A.ps) {
      const q = e.dead ? 1e9 : Math.hypot(e.x - x, e.z - z)
      if (q < low) [best, low] = [e, q]
    }
    return best
  },
  aim(A, x, z, r, skip) {
    let best = null, low = r
    for (const f of A.foes) {
      if (skip?.has(f)) continue
      const q = Math.hypot(f.x - x, f.z - z) - f.r
      if (q < low) [best, low] = [f, q]
    }
    if (!best) for (const f of A.trees) {
      const q = Math.hypot(f.x - x, f.z - z) - f.r
      if (q < low) [best, low] = [f, q]
    }
    return best
  },
  power(A, e, w, crit) {
    const s = e.s
    let n = w.d
    for (const k in w.sc) n += w.sc[k] * s[k]
    if (w.same) n += w.same * (e.w.filter(x => x.k === w.k).length - 1)
    const pct = s.dmg + (s.run && e.moving ? s.run : 0) + (s.rage && e.hp < e.s.hp / 2 ? s.rage : 0) + (A.sky === "night" ? s.night : 0)
    return Math.max(1, n * Math.max(.05, 1 + pct / 100) * (A.T.hit || 1) * (crit ? w.crit[1] : 1))
  },
  heal(A, e, n, why) {
    if (e.dead || e.hp >= e.s.hp) return
    e.hp = Math.min(e.s.hp, e.hp + n)
    if (why) A.ev.push({k: "heal", x: e.x, z: e.z, n})
  },
  hurt(A, f, n, e, o = {}) {
    if (f.hp <= 0) return
    if (f.d?.big && e) n *= 1 + e.s.boss / 100
    n = Math.max(1, Math.round(n))
    f.hp -= n
    f.flash = .12
    if (f.tree) f.shake = .3
    A.ev.push({k: "hit", x: f.x, z: f.z, n, crit: o.crit, r: f.r, quiet: o.quiet})
    if (!f.tree) {
      const m = f.d.big ? .06 : 1 / (1 + f.r * .8), l = Math.hypot(o.dx || 0, o.dz || 0) || 1
      f.kx += (o.dx || 0) / l * (o.kb || 0) * m * .55
      f.kz += (o.dz || 0) / l * (o.kb || 0) * m * .55
      if (o.burn) {
        f.burn = Math.max(f.burn, o.burn)
        f.bt = 3
      }
      if (o.slow) f.slow = Math.max(f.slow, 1)
      if (e && o.arm) {
        if (e.s.freeze && !f.d.big && Math.random() * 100 < e.s.freeze) f.ice = 1.6
        const p = e.s.steal + (o.steal || 0)
        if (p > 0 && A.t > e.drip && Math.random() * 100 < p) {
          e.drip = A.t + .1
          if (e.hp < e.s.hp) SCRAP.tally(A.run, "stolen")
          SCRAP.heal(A, e, 1, 1)
        }
      }
    }
    if (f.hp <= 0) SCRAP.slay(A, f, e)
  },
  drop(A, k, x, z, n = 1) {
    if (k === "nut" && A.drops.length > 110) {
      let best = null, low = 1e9
      for (const d of A.drops) {
        const q = d.k === "nut" && !d.go && !d.gone ? Math.hypot(d.x - x, d.z - z) : 1e9
        if (q < low) [best, low] = [d, q]
      }
      if (best) return best.n += n
    }
    const a = Math.random() * 6.3, q = .3 + Math.random() * .7
    A.drops.push({k, n, x, z, vx: Math.cos(a) * q * 4, vz: Math.sin(a) * q * 4, t: 0})
  },
  slay(A, f, e) {
    const R = A.run, luck = Math.max(0, 1 + (e?.s.luck || 0) * (A.T.luck || 1) / 100)
    if (f.tree) {
      SCRAP.tally(R, "bushes")
      A.ev.push({k: "bush", x: f.x, z: f.z})
      SCRAP.drop(A, "food", f.x, f.z)
      for (let i = 0; i < 2; i++) SCRAP.drop(A, "nut", f.x, f.z)
      if (Math.random() < .2 * luck) SCRAP.drop(A, "crate", f.x, f.z)
      return
    }
    A.kills++
    SCRAP.tally(R, "kills")
    A.ev.push({k: "die", x: f.x, z: f.z, r: f.r, c: f.d.c, big: f.d.big})
    const gain = f.d.xp * (A.T.loot || 1) * (A.sky === "night" ? 1.25 : 1) * (1 + Math.max(0, A.w - 20) * .025) * (f.kid ? .3 : 1), n = Math.floor(gain) + (Math.random() < gain % 1 ? 1 : 0), lump = Math.max(1, Math.ceil(n / 12))
    for (let i = n; i > 0; i -= lump) SCRAP.drop(A, "nut", f.x, f.z, Math.min(i, lump))
    if (f.k === "cart" || f.d.big) SCRAP.drop(A, f.d.big ? "chest" : "crate", f.x, f.z)
    else if (Math.random() < .011 * luck * (1 + (e?.s.crate || 0) / 100) / (1 + A.crates)) {
      A.crates++
      SCRAP.drop(A, "crate", f.x, f.z)
    }
    if (Math.random() < .028 * luck) SCRAP.drop(A, "food", f.x, f.z)
    if (f.d.big) {
      SCRAP.tally(R, "win", f.d.big > 1 ? 1 : 0)
      if (f.d.big > 1 && !A.foes.some(q => q !== f && q.hp > 0 && q.d.big > 1) && !A.marks.some(m => m.big)) A.left = Math.min(A.left, 2.5)
    }
    if (f.d.split) for (let i = 0; i < 3; i++) SCRAP.foe(A, f.d.split, f.x + Math.cos(i * 2.1) * .6, f.z + Math.sin(i * 2.1) * .6, {kid: 1})
    if (A.T.boom) A.pits.push({x: f.x, z: f.z, r: 1.35, t: .55, all: .55, dmg: f.dmg})
    if (e?.s.boom && Math.random() * 100 < e.s.boom) SCRAP.boom(A, e, f.x, f.z, 1.6, 6 + A.w * 1.3 + e.s.elem + e.s.eng * .5)
    if (e?.s.killheal && Math.random() * 100 < e.s.killheal) SCRAP.heal(A, e, 1, 1)
  },
  boom(A, e, x, z, r, n) {
    r *= 1 + e.s.boomsize / 100
    n *= 1 + e.s.boomdmg / 100
    SCRAP.tally(A.run, "booms")
    A.ev.push({k: "boom", x, z, r})
    for (const f of A.all) if (f.hp > 0 && Math.hypot(f.x - x, f.z - z) < r + f.r) SCRAP.hurt(A, f, n, e, {dx: f.x - x, dz: f.z - z, kb: 9})
  },
  bite(A, e, n, x, z) {
    if (e.dead || e.inv > 0 || A.over) return
    const s = e.s, arm = s.armor + (e.still > .4 ? s.still : 0)
    if (Math.random() * 100 < s.dodge) {
      e.inv = .3
      A.ev.push({k: "dodge", x: e.x, z: e.z})
      if (s.dodgeheal) SCRAP.heal(A, e, s.dodgeheal, 1)
      return
    }
    n = Math.max(1, Math.round(n * (arm >= 0 ? 1 / (1 + arm / 15) : 2 - 1 / (1 - arm / 15))))
    e.hp -= n
    e.inv = Math.max(.25, Math.min(.55, n / s.hp * 2))
    A.ev.push({k: "hurt", x: e.x, z: e.z, n, i: e.i})
    if (e.hp > 0) return
    if (s.revive && !e.back) {
      e.back = 1
      e.hp = Math.ceil(s.hp * .5)
      e.inv = 2
      return A.ev.push({k: "revive", x: e.x, z: e.z})
    }
    e.dead = 1
    e.hp = 0
    A.ev.push({k: "down", x: e.x, z: e.z})
    if (A.ps.every(q => q.dead)) A.over = "dead"
  },
  take(A, e, d) {
    const p = e.p, s = e.s
    if (d.k === "nut") {
      let n = d.n
      if (s.twin && Math.random() * 100 < s.twin) n *= 2
      if (p.bag > 0) {
        const b = Math.min(p.bag, n)
        p.bag -= b
        n += b
      }
      p.cash += n
      SCRAP.learn(A, e, n)
      A.ev.push({k: "pick", x: d.x, z: d.z, n})
      SCRAP.peak(A.run, "bank", p.cash)
    } else if (d.k === "food") {
      SCRAP.tally(A.run, "eaten")
      SCRAP.heal(A, e, Math.max(1, 3 + s.heal), 1)
      if (s.eatboom) SCRAP.boom(A, e, e.x, e.z, 2.8, s.eatboom + A.w * 2 + s.luck * .1)
      A.ev.push({k: "eat", x: e.x, z: e.z})
    } else {
      p.crates.push(d.k)
      SCRAP.heal(A, e, 3)
      A.ev.push({k: "crate", x: e.x, z: e.z})
    }
  },
  learn(A, e, n) {
    const p = e.p
    p.xp += n * Math.max(.1, 1 + e.s.xp / 100)
    while (p.xp >= SCRAP.level(p.lvl)) {
      p.xp -= SCRAP.level(p.lvl)
      p.lvl++
      p.ups++
      e.s.hp++
      e.hp++
      SCRAP.peak(A.run, "level", p.lvl)
      A.ev.push({k: "level", x: e.x, z: e.z, i: e.i})
    }
  },
  spit(A, f, a, v = 5.2, r = .24) {
    if (A.bad.length < 260) A.bad.push({x: f.x, z: f.z, vx: Math.sin(a) * v, vz: Math.cos(a) * v, r, dmg: f.dmg * (f.d.big ? .8 : 1), life: 6, c: f.d.c, look: f.d.ammo})
  },
  step(A, dt, input) {
    if (A.over) return
    A.t += dt
    A.left -= dt
    if (A.left <= 0) return A.over = "win"
    SCRAP.spawn(A, dt)
    A.all = [...A.foes, ...A.trees]
    A.ps.forEach((e, i) => e.dead || SCRAP.walk(A, e, dt, input[i] || {x: 0, y: 0}))
    SCRAP.crowd(A, dt)
    SCRAP.fly(A, dt)
    for (const t of A.towers) SCRAP.tower(A, t, dt)
    for (const q of A.pits) {
      q.t -= dt
      if (q.t > 0) continue
      A.ev.push({k: q.zap ? "bolt" : "burst", x: q.x, z: q.z, r: q.r})
      for (const e of A.ps) if (Math.hypot(e.x - q.x, e.z - q.z) < q.r + .3) SCRAP.bite(A, e, q.dmg, q.x, q.z)
    }
    for (const d of A.drops) {
      d.t += dt
      d.x = Math.max(-SCRAP.HX, Math.min(SCRAP.HX, d.x + d.vx * dt))
      d.z = Math.max(-SCRAP.HZ, Math.min(SCRAP.HZ, d.z + d.vz * dt))
      d.vx *= 1 - Math.min(1, dt * 6)
      d.vz *= 1 - Math.min(1, dt * 6)
      if (d.t < .25) continue
      const e = SCRAP.near(A, d.x, d.z)
      if (!e || d.k === "food" && e.hp >= e.s.hp && !e.s.eatboom) continue
      const l = Math.hypot(e.x - d.x, e.z - d.z), R = 1.7 * Math.max(.3, 1 + e.s.pick / 100)
      if (l < R || d.go) {
        d.go = (d.go || 5) + dt * 26
        d.x += (e.x - d.x) / l * Math.min(l, d.go * dt)
        d.z += (e.z - d.z) / l * Math.min(l, d.go * dt)
      }
      if (l < .55) {
        d.gone = 1
        SCRAP.take(A, e, d)
      }
    }
    A.drops = A.drops.filter(d => !d.gone)
    A.pits = A.pits.filter(q => q.t > 0)
    A.trees = A.trees.filter(f => f.hp > 0)
    A.foes = A.foes.filter(f => f.hp > 0 && !f.gone)
    A.shots = A.shots.filter(q => q.life > 0)
    A.bad = A.bad.filter(q => q.life > 0)
    A.towers = A.towers.filter(t => !t.gone)
  },
  spawn(A, dt) {
    for (const m of A.marks) {
      m.t -= dt
      if (m.t > 0) continue
      SCRAP.foe(A, m.k, m.x, m.z)
      if (m.big) A.ev.push({k: "roar", x: m.x, z: m.z, foe: m.k})
    }
    A.marks = A.marks.filter(m => m.t > 0)
    if (A.T.rain && Math.random() < dt * A.T.rain * 1.6) {
      const e = SCRAP.any(A.ps), near = Math.random() < .5, q = near ? {x: e.x + Math.random() * 4 - 2, z: e.z + Math.random() * 4 - 2} : SCRAP.spot(A, 0)
      A.pits.push({...q, r: 1.7, t: 1.1, all: 1.1, dmg: 3 + A.w * .8, zap: 1})
    }
    if (A.T.thief && (A.crook ||= 0, A.crook < A.T.thief) && A.t > A.crook * 7 + 3) {
      A.crook++
      A.marks.push({k: "cart", ...SCRAP.spot(A, 6), t: 1})
    } else if (!A.thief && A.w > 3 && A.t > 12) {
      A.thief = 1
      if (Math.random() < .18) A.marks.push({k: "cart", ...SCRAP.spot(A, 6), t: 1})
    }
    A.next -= dt
    if (A.next > 0 || A.left < 1.6) return
    A.next = 1.15 + Math.random() * .7
    const pool = Object.entries(SCRAP.foes).filter(([k, d]) => d.w && A.w >= d.from - Math.min(2, A.run.danger)), rate = Math.min(3.6 + Math.max(0, A.w - 23) * .05, 1 + A.w * .115, 5) * (A.boss ? .5 : 1) * (A.T.count || 1) * A.mult * (1 + A.ps.reduce((n, e) => n + e.s.more, 0) / 100)
    let n = rate * A.next + (A.debt || 0)
    A.debt = n % 1
    n = Math.floor(n)
    const room = SCRAP.CAP - A.foes.length - A.marks.length
    while (n > 0) {
      let r = Math.random() * pool.reduce((a, [, d]) => a + d.w * (A.w - d.from > 9 && d.w > 5 ? .5 : 1), 0), k = pool[0][0]
      for (const [q, d] of pool) {
        r -= d.w * (A.w - d.from > 9 && d.w > 5 ? .5 : 1)
        if (r <= 0) {
          k = q
          break
        }
      }
      const c = Math.min(n, SCRAP.foes[k].pack || 1 + Math.floor(Math.random() * 3)), o = SCRAP.spot(A, 4.6)
      for (let i = 0; i < c && A.marks.length + A.foes.length < SCRAP.CAP; i++) A.marks.push({k, x: Math.max(-SCRAP.HX + .5, Math.min(SCRAP.HX - .5, o.x + (Math.random() - .5) * 2.6)), z: Math.max(-SCRAP.HZ + .5, Math.min(SCRAP.HZ - .5, o.z + (Math.random() - .5) * 2.6)), t: .95 + i * .06})
      n -= c
      if (room <= 0) break
    }
  },
  walk(A, e, dt, k) {
    const s = e.s, l = Math.hypot(k.x, k.y), v = 6.1 * Math.max(.15, 1 + s.move / 100), g = Math.min(1, dt * 14)
    e.moving = l > .15
    e.vx += ((e.moving ? k.x / Math.max(1, l) * v : 0) - e.vx) * g
    e.vz += ((e.moving ? k.y / Math.max(1, l) * v : 0) - e.vz) * g
    e.x = Math.max(-SCRAP.HX + .5, Math.min(SCRAP.HX - .5, e.x + e.vx * dt))
    e.z = Math.max(-SCRAP.HZ + .5, Math.min(SCRAP.HZ - .5, e.z + e.vz * dt))
    e.walk += Math.hypot(e.vx, e.vz) * dt * 2.6
    e.still = e.moving ? 0 : e.still + dt
    if (e.moving) e.face = Math.atan2(k.x, k.y)
    e.inv -= dt
    if (s.regen > 0) SCRAP.heal(A, e, (.2 + (s.regen - 1) * .089) * dt)
    if (e.hp < s.hp / 2) SCRAP.tally(A.run, "low", dt)
    if (s.zap && (e.zap -= dt) <= 0) {
      e.zap = 2
      const f = A.foes.length && SCRAP.any(A.foes)
      if (f) {
        A.ev.push({k: "bolt", x: f.x, z: f.z, r: 1})
        SCRAP.hurt(A, f, (s.zap + s.elem) * Math.max(.1, 1 + s.dmg / 100), e)
      }
    }
    const fast = s.rate >= 0 ? 1 / (1 + s.rate / 100) : 1 - s.rate / 100
    e.w.forEach((w, i) => {
      const n = e.w.length, a = i / n * Math.PI * 2 + .5, ring = n > 8 ? .95 + (i % 2) * .35 : .85
      w.x = e.x + Math.sin(a) * ring
      w.z = e.z + Math.cos(a) * ring * .8
      const R = Math.max(1, (w.r + s.range * (w.act === "stab" || w.act === "sweep" ? .5 : 1)) * SCRAP.U)
      w.wait -= dt
      if (w.go > 0) return SCRAP.swing(A, e, w, R, dt)
      if (w.act === "mine") {
        if (w.wait > 0) return
        w.wait = w.cd * fast
        const own = A.towers.filter(t => t.own && t.e === e && !t.gone)
        if (own.length > 27) own[0].gone = 1
        return A.towers.push({k: "mine", e, x: e.x, z: e.z, dmg: SCRAP.power(A, e, w), boom: w.boom, own: 1})
      }
      const f = SCRAP.aim(A, w.x, w.z, R)
      if (f) {
        const to = Math.atan2(f.x - w.x, f.z - w.z), d = Math.atan2(Math.sin(to - w.a), Math.cos(to - w.a))
        w.a += d * Math.min(1, dt * 18)
      } else w.a += Math.atan2(Math.sin(e.face - w.a), Math.cos(e.face - w.a)) * Math.min(1, dt * 5)
      if (!f || w.wait > 0) return
      w.a = Math.atan2(f.x - w.x, f.z - w.z)
      const crit = Math.random() * 100 < w.crit[0] + s.crit
      w.kick = 1
      if (w.act === "stab" || w.act === "sweep") {
        w.go = w.span = Math.max(.12, .27 * Math.min(1, fast))
        w.wait = w.cd * fast
        w.hit = new Set
        w.crits = crit
        A.ev.push({k: "swing", x: w.x, z: w.z, w: w.k})
        return
      }
      w.wait = w.cd * fast * (.93 + Math.random() * .14)
      w.held = (w.held || 0) + 1
      if (w.act === "shoot" && w.held < (A.shots.length > 240 ? 4 : A.shots.length > 140 ? 2 : 1)) return
      const dmg = SCRAP.power(A, e, w, crit) * w.held, opt = {crit, kb: w.kb, burn: w.burn && w.burn + s.elem * .5 + s.burn, slow: w.slow, steal: w.steal || 0, arm: 1}
      w.held = 0
      if (w.act === "zap") {
        const seen = new Set
        let at = f, from = w
        for (let j = 0; j <= w.chain && at; j++) {
          seen.add(at)
          A.ev.push({k: "zap", x: from.x, z: from.z, x2: at.x, z2: at.z})
          SCRAP.hurt(A, at, dmg * .9 ** j, e, {...opt, dx: at.x - w.x, dz: at.z - w.z})
          from = {x: at.x, z: at.z}
          at = SCRAP.aim(A, at.x, at.z, 3.4, seen)
          if (at?.tree) at = null
        }
        return
      }
      const shots = w.shots + (s.xshot && Math.random() * 100 < s.xshot ? 1 : 0)
      for (let j = 0; j < shots; j++) {
        const q = w.a + (shots > 1 ? (j - (shots - 1) / 2) * (w.spread || .2) / 1.6 : 0) + (w.spread ? (Math.random() - .5) * w.spread : 0)
        A.shots.push({x: w.x + Math.sin(q) * .5, z: w.z + Math.cos(q) * .5, vx: Math.sin(q) * w.v, vz: Math.cos(q) * w.v, a: q, dmg, e, opt, look: w.look, life: R / w.v * 1.25 + .06, pierce: w.pierce + s.pierce, bounce: w.bounce + s.bounce + (crit ? w.critbounce : 0), boom: w.boom, home: w.home, hit: new Set})
      }
      A.ev.push({k: "shoot", x: w.x, z: w.z, w: w.k, a: w.a})
    })
  },
  swing(A, e, w, R, dt) {
    w.go -= dt
    const u = 1 - Math.max(0, w.go) / w.span, sweep = w.act === "sweep"
    w.out = sweep ? R * .72 * Math.sin(Math.min(1, u * 1.15) * Math.PI) ** .5 : R * Math.sin(u * Math.PI) * .95
    w.turn = sweep ? (u - .5) * 2.7 : 0
    if (w.go <= 0) [w.out, w.turn] = [0, 0]
    const a = w.a + w.turn, tx = w.x + Math.sin(a) * (w.out + .55), tz = w.z + Math.cos(a) * (w.out + .55), ux = tx - w.x, uz = tz - w.z, L = ux * ux + uz * uz || 1
    for (const f of A.all) {
      if (f.hp <= 0 || w.hit.has(f)) continue
      const k = Math.max(0, Math.min(1, ((f.x - w.x) * ux + (f.z - w.z) * uz) / L))
      if (Math.hypot(f.x - w.x - ux * k, f.z - w.z - uz * k) > f.r + .32) continue
      w.hit.add(f)
      SCRAP.hurt(A, f, SCRAP.power(A, e, w, w.crits), e, {crit: w.crits, kb: w.kb, dx: f.x - e.x, dz: f.z - e.z, burn: w.burn && w.burn + e.s.elem * .5 + e.s.burn, slow: w.slow, steal: w.steal || 0, arm: 1})
    }
  },
  fly(A, dt) {
    for (const q of A.shots) {
      q.life -= dt
      if (q.home) {
        const f = SCRAP.aim(A, q.x, q.z, 9, q.hit)
        if (f) {
          const to = Math.atan2(f.x - q.x, f.z - q.z), d = Math.atan2(Math.sin(to - q.a), Math.cos(to - q.a)), v = Math.hypot(q.vx, q.vz)
          q.a += Math.max(-7 * dt, Math.min(7 * dt, d))
          q.vx = Math.sin(q.a) * v
          q.vz = Math.cos(q.a) * v
        }
      }
      q.x += q.vx * dt
      q.z += q.vz * dt
      if (Math.abs(q.x) > SCRAP.HX + 1 || Math.abs(q.z) > SCRAP.HZ + 1) q.life = 0
      for (const f of A.all) {
        if (Math.abs(f.x - q.x) > f.r + .2 || f.hp <= 0 || q.hit.has(f) || Math.hypot(f.x - q.x, f.z - q.z) > f.r + .2) continue
        q.hit.add(f)
        if (q.boom) {
          SCRAP.boom(A, q.e, q.x, q.z, q.boom, q.dmg)
          q.life = 0
          break
        }
        SCRAP.hurt(A, f, q.dmg, q.e, {...q.opt, dx: q.vx, dz: q.vz})
        if (q.bounce > 0) {
          const g = SCRAP.aim(A, q.x, q.z, 5, q.hit)
          q.bounce--
          if (g) {
            const v = Math.hypot(q.vx, q.vz)
            q.a = Math.atan2(g.x - q.x, g.z - q.z)
            q.vx = Math.sin(q.a) * v
            q.vz = Math.cos(q.a) * v
            q.life = Math.max(q.life, .45)
            q.dmg *= .85
            break
          }
        }
        if (q.pierce-- > 0) q.dmg *= .8
        else {
          q.life = 0
          break
        }
      }
    }
    for (const q of A.bad) {
      q.life -= dt
      q.x += q.vx * dt
      q.z += q.vz * dt
      if (Math.abs(q.x) > SCRAP.HX + .6 || Math.abs(q.z) > SCRAP.HZ + .6) q.life = 0
      for (const e of A.ps) if (!e.dead && q.life > 0 && Math.hypot(e.x - q.x, e.z - q.z) < q.r + .32) {
        if (e.inv <= 0) q.life = 0
        SCRAP.bite(A, e, q.dmg, q.x, q.z)
      }
    }
  },
  tower(A, t, dt) {
    const e = t.e, s = e.s, pct = Math.max(.1, 1 + s.dmg / 200)
    if (t.k === "mine") {
      const f = A.foes.find(f => Math.hypot(f.x - t.x, f.z - t.z) < f.r + .5)
      if (!f) return
      t.gone = 1
      return SCRAP.boom(A, e, t.x, t.z, t.boom, t.dmg)
    }
    t.wait -= dt
    if (t.k === "medic") {
      if (t.wait > 0) return
      t.wait = 6
      const q = A.ps.filter(q => !q.dead && q.hp < q.s.hp)[0]
      if (q) SCRAP.heal(A, q, 2 + s.eng * .15, 1)
      return
    }
    const f = SCRAP.aim(A, t.x, t.z, 8 + s.range * SCRAP.U)
    if (!f || f.tree) return
    t.a = Math.atan2(f.x - t.x, f.z - t.z)
    if (t.wait > 0) return
    if (t.k === "tesla") {
      t.wait = 1.5
      const seen = new Set
      let at = f, from = t
      for (let j = 0; j < 4 && at && !at.tree; j++) {
        seen.add(at)
        A.ev.push({k: "zap", x: from.x, z: from.z, x2: at.x, z2: at.z})
        SCRAP.hurt(A, at, (8 + s.eng * .7 + s.elem * .7) * pct, e)
        from = {x: at.x, z: at.z}
        at = SCRAP.aim(A, at.x, at.z, 3.4, seen)
      }
      return
    }
    t.wait = .85
    t.kick = 1
    A.shots.push({x: t.x + Math.sin(t.a) * .5, z: t.z + Math.cos(t.a) * .5, vx: Math.sin(t.a) * 17, vz: Math.cos(t.a) * 17, a: t.a, dmg: (7 + s.eng * .85) * pct, e, opt: {kb: 2}, look: "slug", life: .8, pierce: 0, bounce: 0, hit: new Set})
    A.ev.push({k: "shoot", x: t.x, z: t.z, w: "turret", a: t.a})
  },
  crowd(A, dt) {
    const F = A.foes, eyes = F.filter(f => f.k === "cam")
    for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) {
      const a = F[i], b = F[j], x = b.x - a.x, z = b.z - a.z, r = (a.r + b.r) * .82
      if (Math.abs(x) > r || Math.abs(z) > r) continue
      const l = Math.hypot(x, z) || .01
      if (l >= r) continue
      const k = (r - l) / l * .5 * Math.min(1, dt * 12), m = a.r / (a.r + b.r)
      a.x -= x * k * (1 - m) * 2
      a.z -= z * k * (1 - m) * 2
      b.x += x * k * m * 2
      b.z += z * k * m * 2
    }
    for (const f of F) {
      if (f.hp <= 0) continue
      f.age += dt
      f.t += dt
      f.flash -= dt
      f.slow -= dt
      f.x += f.kx * dt * 9
      f.z += f.kz * dt * 9
      f.kx *= 1 - Math.min(1, dt * 9)
      f.kz *= 1 - Math.min(1, dt * 9)
      if (f.bt > 0) {
        f.bt -= dt
        if ((f.tick -= dt) <= 0) {
          f.tick = .5
          SCRAP.hurt(A, f, f.burn * .5, null, {quiet: 1})
          if (f.hp <= 0) continue
        }
      }
      if (f.ice > 0) {
        f.ice -= dt
        continue
      }
      f.buff = eyes.some(e => e !== f && Math.hypot(e.x - f.x, e.z - f.z) < 3.8)
      const e = SCRAP.near(A, f.x, f.z)
      if (!e) continue
      const dx = e.x - f.x, dz = e.z - f.z, l = Math.hypot(dx, dz) || .01, v = f.v * (f.slow > 0 ? .5 : 1) * (f.buff ? 1.3 : 1)
      f.mx = f.mz = 0
      SCRAP.minds[f.d.ai](A, f, e, dx / l, dz / l, l, v, dt)
      f.x = Math.max(-SCRAP.HX + f.r * .6, Math.min(SCRAP.HX - f.r * .6, f.x + f.mx * dt))
      f.z = Math.max(-SCRAP.HZ + f.r * .6, Math.min(SCRAP.HZ - f.r * .6, f.z + f.mz * dt))
      const q = Math.hypot(f.mx, f.mz)
      f.walk += q * dt * 3
      if (q > .2 && !f.wind) f.a += Math.atan2(Math.sin(Math.atan2(f.mx, f.mz) - f.a), Math.cos(Math.atan2(f.mx, f.mz) - f.a)) * Math.min(1, dt * 9)
      if (f.y > .6) continue
      for (const e of A.ps) if (!e.dead && Math.hypot(e.x - f.x, e.z - f.z) < f.r + .3 && e.inv <= 0) {
        SCRAP.bite(A, e, f.dmg * (f.buff ? 1.2 : 1), f.x, f.z)
        if (e.s.thorn) SCRAP.hurt(A, f, e.s.thorn, e)
      }
    }
  },
  sweep(A) {
    if (A.sweep) return A.sweep
    const nuts = A.drops.filter(d => d.k === "nut"), left = nuts.reduce((n, d) => n + d.n, 0), S = A.ps.map(e => SCRAP.sheet(e.p)), mine = Math.floor(left / A.ps.length)
    const all = S.some(s => s.magnet) || Math.random() * 100 < Math.min(85, 25 + Math.max(0, ...S.map(s => s.luck)) * .1 + S.reduce((n, s) => n + s.sweep, 0))
    nuts.forEach((d, i) => d.got = all || i % 2 === 0)
    return A.sweep = {all, mine, got: all ? mine : Math.ceil(mine / 2)}
  },
  done(run, A) {
    const alive = A.foes.length, out = []
    SCRAP.peak(run, "wave", run.wave)
    SCRAP.peak(run, "calm", alive)
    if (run.wave === 20) run.won = 1
    const {mine, got} = SCRAP.sweep(A)
    for (const e of A.ps) {
      const p = e.p, c = SCRAP.chars[p.char], s = SCRAP.sheet(p), h = s.harvest
      for (const d of A.drops) if (d.k === "crate" || d.k === "chest") if (e === A.ps[A.drops.indexOf(d) % A.ps.length]) p.crates.push(d.k)
      if (A.bet === "tough") p.crates.push("crate", "crate")
      p.cash += got
      SCRAP.learn(A, e, got)
      p.bag += mine - got
      if (h) {
        p.cash = Math.max(0, p.cash + h)
        if (h > 0) {
          SCRAP.learn(A, e, h)
          if (run.wave < 20) p.up.harvest = (p.up.harvest || 0) + Math.ceil(h * .05)
        }
      }
      if (c.peace) {
        const n = Math.round(alive * .7)
        p.cash += n
        SCRAP.learn(A, e, n)
      }
      out.push({h, left: mine - got})
      const q = SCRAP.sheet(p)
      SCRAP.peak(run, "luck", q.luck)
      SCRAP.peak(run, "towers", q.turret + q.tesla + q.medic)
      SCRAP.peak(run, "speed", q.move)
      SCRAP.peak(run, "dodge", q.dodge)
      SCRAP.peak(run, "bank", p.cash)
      p.gifts = p.crates.map(k => {
        if (k !== "chest") return SCRAP.gift(run, p)
        const r = Math.random(), t = run.wave < 15 ? 3 : r < .08 ? 4 : r < .5 ? 3 : 2
        return SCRAP.any(SCRAP.items.filter(i => i.tier === t && !(i.max && (p.items[i.id] || 0) >= i.max))).id
      })
      p.crates = []
    }
    return out
  },
  sums: ["merge", "bushes", "spent", "booms", "stolen", "win", "eaten", "kills"],
  unlocked(run, life) {
    return Object.values(SCRAP.chars).filter(c => c.open && !life.open?.[c.id]).filter(c => {
      const [k, n] = c.open
      if (k === "danger") return run.won && run.danger >= n
      return (run.tally[k] || 0) + (SCRAP.sums.includes(k) ? life[k] || 0 : 0) >= n
    }).map(c => c.id)
  }
})
SCRAP.minds = {
  chase(A, f, e, x, z, l, v) {
    f.mx = x * v
    f.mz = z * v
  },
  hunt(A, f, e, x, z, l, v, dt) {
    f.v = Math.min(6.4, f.v + dt * .5)
    f.mx = x * v
    f.mz = z * v
  },
  spit(A, f, e, x, z, l, v, dt) {
    const k = l > 6.5 ? 1 : l < 4.2 ? -1 : 0, side = Math.sin(f.age * .7 + f.walk * .01) * .6
    f.mx = (x * k - z * side) * v
    f.mz = (z * k + x * side) * v
    f.a = Math.atan2(x, z)
    if ((f.cd -= dt) > 0 || l > 10) return
    f.cd = 2.3 + Math.random()
    SCRAP.spit(A, f, Math.atan2(x, z))
    A.ev.push({k: "spit", x: f.x, z: f.z})
  },
  dash(A, f, e, x, z, l, v, dt) {
    f.cd -= dt
    if (f.wind > 0) {
      if ((f.wind -= dt) > 0) return
      f.wind = 0
      f.rush = .42
    }
    if (f.rush > 0) {
      f.rush -= dt
      f.y = Math.sin(Math.max(0, f.rush) / .42 * Math.PI) * .5
      if (f.d.roll) f.spin = f.rush > 0 ? (1 - f.rush / .42) * Math.PI * 2 * (Math.sin(f.a) < 0 ? -1 : 1) : 0
      f.mx = Math.sin(f.a) * v * 3.3
      f.mz = Math.cos(f.a) * v * 3.3
      return
    }
    f.y = 0
    if (l < 5 && f.cd <= 0) {
      f.wind = .5
      f.a = Math.atan2(x, z)
      f.cd = 2.6 + Math.random()
      return
    }
    f.mx = x * v
    f.mz = z * v
  },
  egg(A, f) {
    if (f.age < 5) return
    f.gone = 1
    A.ev.push({k: "die", x: f.x, z: f.z, r: f.r, c: f.d.c})
    for (let i = 0; i < 3; i++) SCRAP.foe(A, i ? "can" : "tv", f.x + Math.cos(i * 2) * .5, f.z + Math.sin(i * 2) * .5, {kid: 1})
  },
  heal(A, f, e, x, z, l, v, dt) {
    const q = A.foes.filter(o => o.d.ai !== "heal").sort((a, b) => a.hp / a.max - b.hp / b.max)[0]
    if (q) {
      const a = q.x - f.x, b = q.z - f.z, k = Math.hypot(a, b) || 1
      if (k > 1.6) [f.mx, f.mz] = [a / k * v, b / k * v]
    } else [f.mx, f.mz] = [-x * v, -z * v]
    if ((f.cd -= dt) > 0) return
    f.cd = 2.6
    A.ev.push({k: "mend", x: f.x, z: f.z})
    for (const o of A.foes) if (o !== f && Math.hypot(o.x - f.x, o.z - f.z) < 3.4) o.hp = Math.min(o.max, o.hp + o.max * (o.d.big ? .01 : .25))
  },
  bloom(A, f, e, x, z, l, v, dt) {
    if (l > 5) [f.mx, f.mz] = [x * v, z * v]
    f.a = Math.atan2(x, z)
    if ((f.cd -= dt) > 0) return
    f.cd = 3
    for (let i = -2; i < 3; i++) SCRAP.spit(A, f, Math.atan2(x, z) + i * .26, 4.4)
    A.ev.push({k: "spit", x: f.x, z: f.z})
  },
  buff(A, f, e, x, z, l, v) {
    const k = l > 6 ? 1 : l < 4.5 ? -1 : 0
    f.mx = x * k * v
    f.mz = z * k * v
    f.a = Math.atan2(x, z)
  },
  burst(A, f, e, x, z, l, v, dt) {
    if (f.lit) {
      if ((f.lit -= dt) > 0) return
      f.gone = 1
      return
    }
    f.mx = x * v
    f.mz = z * v
    if (l > 1.5) return
    f.lit = .7
    A.pits.push({x: f.x, z: f.z, r: 1.9, t: .7, all: .7, dmg: f.dmg})
  },
  flee(A, f, e, x, z, l, v) {
    if (f.age > 14) {
      f.gone = 1
      A.ev.push({k: "poof", x: f.x, z: f.z})
      return
    }
    const c = Math.hypot(f.x / SCRAP.HX, f.z / SCRAP.HZ), pull = Math.max(0, c - .55) * 2.2, side = Math.sin(f.age * 1.3) * .8
    let a = -x * (l < 7 ? 1 : .2) - f.x / SCRAP.HX * pull - z * side, b = -z * (l < 7 ? 1 : .2) - f.z / SCRAP.HZ * pull + x * side
    const k = Math.hypot(a, b) || 1
    f.mx = a / k * v
    f.mz = b / k * v
  },
  big(A, f, e, x, z, l, v, dt) {
    const mad = f.hp < f.max * .5, boss = f.d.big > 1, face = Math.atan2(x, z)
    if (!f.do) {
      f.mx = x * v
      f.mz = z * v
      if ((f.cd -= dt) > 0) return
      f.n = (f.n ?? -1) + 1
      f.do = f.d.moves[f.n % f.d.moves.length]
      f.wind = {roll: .7, dash: .65, leap: .45, rain: .4}[f.do] || .5
      f.a = face
      f.job = 0
      f.aim = [e.x, e.z]
      return
    }
    if (f.wind > 0) {
      if (f.do === "dash" || f.do === "roll") f.a = face
      f.wind -= dt
      if (f.wind > 0) return
      f.wind = 0
      f.job = 0
      if (f.do === "leap") {
        const q = Math.min(l, 8)
        f.from = [f.x, f.z]
        f.aim = [f.x + x * q, f.z + z * q]
        A.pits.push({x: f.aim[0], z: f.aim[1], r: f.r + 1.1, t: .75, all: .75, dmg: f.dmg})
      }
    }
    const was = f.job
    f.job += dt
    const end = () => {
      f.do = null
      f.y = 0
      f.cd = (mad ? .75 : 1.35) + Math.random() * .5
    }, every = s => Math.floor(was / s) !== Math.floor(f.job / s) || !was
    if (f.do === "dash") {
      f.mx = Math.sin(f.a) * v * 4
      f.mz = Math.cos(f.a) * v * 4
      if (f.job > .62) end()
    } else if (f.do === "roll") {
      const s = v * 3.6, px = f.x + Math.sin(f.a) * s * dt, pz = f.z + Math.cos(f.a) * s * dt, wx = Math.abs(px) > SCRAP.HX - f.r * .6, wz = Math.abs(pz) > SCRAP.HZ - f.r * .6
      if (wx || wz) {
        const dx = Math.sin(f.a) * (wx ? -Math.sign(px * Math.sin(f.a)) || 1 : 1), dz = Math.cos(f.a) * (wz ? -Math.sign(pz * Math.cos(f.a)) || 1 : 1)
        f.a = Math.atan2(dx, dz)
        A.ev.push({k: "thud", x: f.x, z: f.z})
        if (A.foes.length + A.marks.length < SCRAP.CAP) A.marks.push({k: f.d.call, ...SCRAP.spot(A, 3), t: .9})
      }
      f.mx = Math.sin(f.a) * s
      f.mz = Math.cos(f.a) * s
      f.spin = (f.spin || 0) + (f.mx < 0 ? -1 : 1) * dt * 7
      if (f.job > (mad ? 2.4 : 1.7)) {
        f.spin = 0
        end()
      }
    } else if (f.do === "leap") {
      const u = Math.min(1, f.job / .75)
      f.x = f.from[0] + (f.aim[0] - f.from[0]) * u
      f.z = f.from[1] + (f.aim[1] - f.from[1]) * u
      f.y = Math.sin(u * Math.PI) * 3
      if (u === 1) end()
    } else if (f.do === "ring") {
      const n = boss ? 20 : 14
      for (let i = 0; i < n; i++) SCRAP.spit(A, f, i / n * Math.PI * 2 + f.n, 4.6, .3)
      A.ev.push({k: "spit", x: f.x, z: f.z})
      end()
    } else if (f.do === "fan") {
      f.a = face
      if (every(.32)) for (let i = -2; i < 3; i++) SCRAP.spit(A, f, face + i * .22, 6, .27)
      if (f.job > (mad ? 1.25 : .9)) end()
    } else if (f.do === "spin") {
      f.a += dt * 5
      if (every(.09)) for (let i = 0; i < (boss ? 3 : 2); i++) SCRAP.spit(A, f, f.job * 2.4 + i * Math.PI * 2 / (boss ? 3 : 2), 4.2, .27)
      if (f.job > (mad ? 2.6 : 1.9)) end()
    } else if (f.do === "call") {
      for (let i = 0; i < (boss ? 6 : 4); i++) A.marks.push({k: f.d.call, x: Math.max(-16, Math.min(16, f.x + Math.cos(i * 1.6) * 2.6)), z: Math.max(-11.5, Math.min(11.5, f.z + Math.sin(i * 1.6) * 2.6)), t: .9})
      end()
    } else if (f.do === "rain") {
      const n = boss ? 9 : 6
      if (every(.12)) A.pits.push({x: e.x + (f.job < .1 ? 0 : (Math.random() - .5) * 8), z: e.z + (f.job < .1 ? 0 : (Math.random() - .5) * 7), r: 1.5, t: 1, all: 1, dmg: f.dmg})
      if (f.job > n * .12) end()
    }
  }
}
