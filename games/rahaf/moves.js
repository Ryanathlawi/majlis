STAR.moves = {
  build: {
    len: 11, pops: [[1.2, "r", "spark"], [4, "n", "ask"], [6.2, "r", "star"], [8.2, "n", "wow"], [8.7, "r", "laugh"]],
    pose(t, r, n, h) {
      n.x = 48
      h.rest(r)
      h.rest(n, 1)
      if (t < 8) {
        const beat = t * 1.15 % 2, mine = beat < 1, u = beat % 1, lift = Math.sin(u * Math.PI), tall = Math.min(6, Math.floor(t * 1.15 / 1)) * 3.6, put = (o, i) => o.R = o.L = h.meet(n, 24, -4 - tall - lift * 10)[i]
        mine ? put(r, 0) : put(n, 1)
        r.L = [-18, -8]
        n.R = [16, -8]
        if (mine) n.L = [-10, -24]
        r.nod = n.nod = .12
        r.lean = mine ? .1 : .03
        n.lean = mine ? -.02 : -.1
      } else { h.giggle(r, 14); h.giggle(n, 12); r.R = [12, -48]; n.L = [-12, -50]; if (t < 8.6) r.joy = n.joy = 0, r.mouth = n.mouth = 1 }
    },
    draw(c, q, x, y) {
      const count = Math.min(7, Math.floor(q.t * 1.15 - .6) + 1), fall = STAR.smooth(q.t, 8, 8.6)
      for (let i = 0; i < count; i++) {
        c.fillStyle = ["#b98d5c", "#8e6b48", "#cfa873"][i % 3]
        c.strokeStyle = "rgba(20,12,24,.6)"
        c.lineWidth = .8
        c.beginPath()
        c.ellipse(x(24) + (i % 2 ? 1 : -1) * (1 + fall * i * 3.4), y(-2 - i * 3.6 * (1 - fall)), 7.4 - i * .7, 2.3, fall * i, 0, Math.PI * 2)
        c.fill()
        c.stroke()
      }
    }
  },
  hide: {
    len: 10, pops: [[.8, "r", "ask"], [3, "n", "spark"], [5.2, "r", "wow"], [6, "n", "laugh"], [7.2, "r", "laugh"]],
    pose(t, r, n, h) {
      n.x = t < 1 ? 38 : t < 4.6 ? 60 - STAR.smooth(t, 2, 4.4) * 34 : 34
      if (t > .6 && t < 5) Object.assign(r, {yaw: -.44, R: [-2, -76], L: [-18, -76], shut: 1, nod: -.06, mouth: t > 1 && t < 3.4 ? .4 * Math.abs(Math.sin(t * 5)) : 0})
      if (t > 1.8 && t < 4.5) Object.assign(n, {sit: .16, lean: -.1, L: [-16, -46], R: [2, -46], joy: 1, nod: .06})
      if (t > 4.4 && t < 5.1) n.L = [-32, -58]
      if (t > 5 && t < 5.7) Object.assign(r, {y: -5, mouth: 1, R: [24, -74], L: [-24, -74], lean: -.08})
      if (t > 5.6 && t < 9) h.giggle(r, 15), h.giggle(n, 13), r.R = [14, -52], r.L = [-8, -44], n.L = [-6, -42], n.R = [6, -42]
    }
  },
  trace: {
    len: 10.5, pops: [[6.4, "r", "wow"], [7.4, "n", "heart"], [8.4, "r", "star"]],
    dots: [[6, -84], [18, -96], [30, -84], [42, -97], [54, -88], [44, -76], [30, -84]],
    pose(t, r, n, h) {
      n.x = 42
      const u = Math.min(5.99, Math.max(0, (t - .8) * 1.15)), i = Math.floor(u), D = STAR.moves.trace.dots, a = D[i], b = D[i + 1], f = u - i, at = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
      r.nod = -.16
      n.nod = -.13
      if (t < 6.2) n.L = h.meet(n, at[0], at[1])[1]
      else if (t < 9.4) { r.joy = n.joy = 1; r.mouth = .7; r.R = [18, -66 - Math.abs(Math.sin(t * 8)) * 6]; r.L = [2, -62]; n.yaw = -.44 }
    },
    draw(c, q, x, y, k) {
      const D = STAR.moves.trace.dots, u = Math.max(0, (q.t - .8) * 1.15), a = 1 - STAR.smooth(q.t, 9, 10)
      if (a <= 0) return
      c.save()
      c.globalAlpha = a
      c.strokeStyle = "rgba(190,214,255,.8)"
      c.lineWidth = 1.2
      c.beginPath()
      c.moveTo(x(D[0][0]), y(D[0][1]))
      for (let i = 1; i < D.length && i - 1 < u; i++) { const f = Math.min(1, u - i + 1), [p, s] = [D[i - 1], D[i]]; c.lineTo(x(p[0] + (s[0] - p[0]) * f), y(p[1] + (s[1] - p[1]) * f)) }
      c.stroke()
      D.forEach((d, i) => { if (i <= u) { k.glow(c, x(d[0]), y(d[1]), 12, "rgba(200,220,255,A)", .5); STAR.spark(c, x(d[0]), y(d[1]), 4.5 + Math.sin(q.t * 5 + i), "#f4f8ff") } })
      c.restore()
    }
  },
  moth: {
    len: 10, solo: 1, pops: [[1, "r", "wow"], [3.4, "n", "ask"], [6.6, "r", "heart"], [7.6, "n", "spark"]],
    at(t) {
      const u = STAR.smooth(t, 5, 6), v = STAR.smooth(t, 8.2, 9.6)
      return [(20 + Math.sin(t * 1.7) * 26) * (1 - u) + 15 * u + v * 60, (-70 + Math.sin(t * 2.9) * 14) * (1 - u) - 35 * u - v * 70]
    },
    pose(t, r, n, h) {
      const [x, y] = STAR.moves.moth.at(t)
      n.x = 44
      r.nod = Math.max(-.2, Math.min(.16, (y + 48) / 160))
      n.nod = r.nod * .8
      r.yaw = x < -2 ? -.44 : .44
      if (t > 1.6 && t < 5) { const z = h.meet(n, x, y + 4 + Math.sin(t * 9) * 4); x > 0 ? r.R = z[0] : r.L = z[0]; r.lean = x / 500; if (t > 3) n.L = z[1] }
      if (t >= 5 && t < 8.4) Object.assign(r, {R: h.meet(n, 15, -31)[0], L: [8, -52], joy: t > 6 ? 1 : 0}), Object.assign(n, {lean: -.1, L: [-12, -44], joy: t > 6.6 ? 1 : 0})
      if (t >= 8.4) r.R = [24, -82], n.L = [-20, -76]
    },
    draw(c, q, x, y, k) {
      const [a, b] = STAR.moves.moth.at(q.t), s = Math.abs(Math.sin(q.t * (q.t > 6 && q.t < 8.2 ? 4 : 19)))
      k.glow(c, x(a), y(b), 22, "rgba(190,235,255,A)", .6)
      c.fillStyle = "#e3f4ff"
      for (const d of [-1, 1]) { c.beginPath(); c.ellipse(x(a) + d * (1 + s * 2.6), y(b) - 1.5, 1 + s * 2.8, 3.8, d * .5, 0, Math.PI * 2); c.fill() }
      c.fillStyle = "#37406e"
      c.fillRect(x(a) - .7, y(b) - 3, 1.4, 5.4)
    }
  },
  train: {
    len: 10.4, solo: 1, pops: [[1, "r", "spark"], [4.4, "n", "ask"], [7.4, "r", "star"], [8.4, "n", "laugh"]],
    pose(t, r, n, h) {
      n.x = 46
      const list = [[[26, -62], [4, -50], .06, .12], [[30, -50], [-20, -60], .12, .16], [[8, -82], [-6, -80], -.05, .04], [[32, -44], [26, -38], .14, .2], [[24, -80], [-24, -40], -.04, .1]]
      const step = (o, s, u) => { const [a, b, lean, sit] = list[Math.floor(Math.max(0, u)) % list.length], m = p => [p[0] * s, p[1]]; s > 0 ? (o.R = m(a), o.L = m(b)) : (o.L = m(a), o.R = m(b)); o.lean = lean * s; o.sit = sit }
      if (t < 7) step(r, 1, t * 1.15), step(n, -1, t * 1.15 - .35)
      else if (t < 9.2) Object.assign(r, {R: [6, -46], L: [-6, -46], nod: .16, lean: .08}), Object.assign(n, {R: [6, -46], L: [-6, -46], nod: .16, lean: -.08, joy: t > 8 ? 1 : 0})
    }
  },
  rps: {
    len: 11, pops: [[3.1, "r", "cut"], [3.1, "n", "paper"], [4.6, "r", "star"], [7.6, "r", "rock"], [7.6, "n", "paper"], [9, "n", "star"], [9.2, "r", "laugh"]],
    pose(t, r, n, h) {
      n.x = 38
      const go = (a, won, lost) => {
        const u = t - a, shake = u < 1.5 ? Math.abs(Math.sin(u * Math.PI * 2)) * 14 : 0
        if (u < 2.6) { r.R = [22, -48 - shake]; n.L = [-20, -50 - shake]; r.L = [-3, -42]; n.R = [3, -42]; r.nod = n.nod = .05; if (u > 1.5) r.R[0] = 30, n.L[0] = -27 }
        else Object.assign(won, {R: [20, -88], L: [-20, -88], joy: 1, mouth: .9, y: -Math.abs(Math.sin(t * 8)) * 6}), Object.assign(lost, {nod: .16, R: [10, -72], L: [-14, -34], lean: 0})
      }
      if (t > .6 && t < 4.9) go(.8, r, n)
      if (t > 5.1) go(5.3, n, r)
    }
  },
  flute: {
    len: 12, solo: 1, pops: [[1.2, "r", "note"], [2.8, "n", "heart"], [4, "r", "note"], [5.4, "n", "note"], [6.8, "r", "note"], [8.4, "n", "star"], [9.8, "r", "heart"]],
    pose(t, r, n, h) {
      n.x = 44
      h.rest(r)
      h.rest(n, 1)
      const w = Math.sin(t * 1.8)
      if (t > .8 && t < 10.6) Object.assign(r, {R: [25, -39 + Math.sin(t * 9) * 1.2], L: [15, -45 + Math.sin(t * 11) * 1], lean: w * .04, nod: .05 + w * .03, shut: 1}), Object.assign(n, {lean: w * .06, nod: w * .07, joy: t > 2.4 ? 1 : 0, R: [10 + Math.abs(Math.sin(t * 3.6)) * 7, -32], L: [-6 - Math.abs(Math.sin(t * 3.6)) * 7, -32]})
    },
    draw(c, q, x, y, k, st) {
      if (q.t < 1.1 || q.t > 10.5) return
      const a = st.r.L, b = st.r.R, s = .48, l = v => [v[0] * s - st.r.lean * v[1] * s, v[1] * s], p = l([a[0] - 6, a[1] - 5]), e = l([b[0] + 13, b[1] + 8])
      c.lineCap = "round"
      for (const [w, col] of [[3.4, "#3a2213"], [2.2, "#d7a862"]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x(p[0]), y(p[1])); c.lineTo(x(e[0]), y(e[1])); c.stroke() }
    }
  },
  snack: {
    len: 10, pops: [[1.4, "r", "heart"], [4.2, "n", "wow"], [5.6, "n", "star"], [7.4, "r", "laugh"]],
    pose(t, r, n, h) {
      n.x = 40
      h.rest(r)
      h.rest(n, 1)
      const give = t > 1 && t < 3, z = h.meet(n, 20, -19)
      if (give) r.R = z[0], n.L = t > 1.8 ? z[1] : [-12, -26], r.lean = .06, n.lean = -.05
      if (t > 3 && t < 7.4) { const bite = Math.abs(Math.sin(t * 2.2)); r.R = [12, -30 - bite * 18]; n.L = [-11, -34 - bite * 18]; r.mouth = bite * .7; n.mouth = bite * .7; r.nod = n.nod = .05; if (t > 5) r.joy = n.joy = 1 }
      if (t >= 7.4 && t < 9) h.giggle(r, 13), h.giggle(n, 11), r.y = n.y = 0
    },
    draw(c, q, x, y, k, st) {
      const date = (a, b) => { c.fillStyle = "#5a2a14"; c.strokeStyle = "rgba(20,10,10,.7)"; c.lineWidth = .7; c.beginPath(); c.ellipse(a, b, 2.9, 1.9, .4, 0, Math.PI * 2); c.fill(); c.stroke(); c.fillStyle = "rgba(255,205,150,.7)"; c.fillRect(a - 1, b - 1.1, 1.4, .7) }
      if (q.t > .8 && q.t < 6.8) date(x(st.r.R[0] * .48 + 2.6), y(st.r.R[1] * .48 - 2))
      if (q.t > 2.6 && q.t < 6.8) date(x(q.gap + st.n.L[0] * .46 - 2.6), y(st.n.L[1] * .46 - 2))
    }
  },
  hop: {
    len: 9.4, pops: [[1, "r", "wow"], [3.2, "n", "wow"], [5.6, "r", "star"], [7.6, "n", "laugh"], [7.9, "r", "laugh"]],
    pose(t, r, n, h) {
      n.x = 46
      const jump = (o, a, tall) => {
        const u = t - a
        if (u < 0 || u > 1.3) return
        if (u < .35) Object.assign(o, {sit: .3, R: [-4, -30], L: [-24, -34], lean: 0})
        else if (u < 1) { const v = (u - .35) / .65; Object.assign(o, {y: -Math.sin(v * Math.PI) * tall, R: [20, -90], L: [-20, -90], mouth: .9, joy: 1}) }
        else Object.assign(o, {sit: .28, R: [22, -44], L: [-22, -44]})
      }
      jump(r, .6, 20)
      jump(n, 2, 28)
      jump(r, 3.4, 34)
      jump(n, 4.8, 46)
      jump(r, 6.1, 26)
      jump(n, 6.1, 26)
      if (t > 7.5) h.giggle(r, 13), h.giggle(n, 12)
    }
  },
  fly: {
    len: 11, pops: [[2, "r", "wow"], [4, "n", "star"], [6, "r", "heart"], [8.6, "n", "laugh"]],
    pose(t, r, n, h) {
      const up = STAR.smooth(t, .8, 2.6) * (1 - STAR.smooth(t, 7.4, 8.8)), a = STAR.smooth(t, 3, 6.6)
      n.x = 42
      n.float = up > .2 ? 1 : 0
      n.y = -up * 46 - Math.sin(t * 2.6) * 3 * up
      if (up > .1) Object.assign(n, {yaw: -.44 + a * Math.PI * 4, R: [26, -58 + Math.sin(t * 4) * 6], L: [-26, -58 - Math.sin(t * 4) * 6], joy: 1, mouth: .5, whirl: 1})
      r.nod = -.2 * up
      r.mouth = up * .6
      if (t > 2.4 && t < 7.6) r.R = [26, -82 + Math.sin(t * 5) * 4], r.L = [-4, -60], r.joy = t > 4 ? 1 : 0
      if (t > 8.8) r.R = [13, -58 - Math.abs(Math.sin(t * 9)) * 4], r.L = [5, -56], r.joy = n.joy = 1
    },
    draw(c, q, x, y, k) {
      const up = STAR.smooth(q.t, .8, 2.6) * (1 - STAR.smooth(q.t, 7.4, 8.8))
      for (let i = 0; i < 12; i++) {
        const u = (q.t * .8 + i / 12) % 1, a = i * 2.4 + q.t * 3
        STAR.spark(c, x(q.gap + Math.cos(a) * 15 * (1 - u * .4)), y(-4 - up * 46 + u * (12 + up * 40)), 3.4 * (1 - u) * up, i % 2 ? "#cfe0ff" : "#fff3c8")
      }
    }
  },
  tickle: {
    len: 8.6, pops: [[1.2, "r", "wow"], [1.9, "r", "laugh"], [4.6, "n", "wow"], [5.3, "n", "laugh"]],
    pose(t, r, n, h) {
      n.x = t < 3.8 || t > 4 && t < 7 ? 25 : 34
      const w = Math.sin(t * 22) * 3
      if (t > .8 && t < 3.6) h.giggle(r, 17), r.lean = -.1 + Math.sin(t * 17) * .03, r.R = [8, -40], r.L = [-10, -44], n.L = [-28 + w, -44], n.R = [-17 - w, -38], n.lean = -.08, n.joy = 1
      if (t > 4.1 && t < 6.8) h.giggle(n, 18), n.lean = .12 + Math.sin(t * 18) * .03, n.L = [-6, -42], n.R = [8, -44], r.R = [32 + w, -42], r.L = [22 - w, -36], r.lean = .08, r.joy = 1
    }
  }
}
Object.assign(STAR.idle.pops, Object.fromEntries(Object.entries(STAR.moves).map(([k, m]) => [k, m.pops])))
Object.assign(STAR.idle.len, Object.fromEntries(Object.entries(STAR.moves).map(([k, m]) => [k, m.len])))
STAR.idle.both.push(...Object.keys(STAR.moves))
STAR.idle.solo.push(...Object.keys(STAR.moves).filter(k => STAR.moves[k].solo))
