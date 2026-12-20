STAR.skills = [
  {n: ["النصل", "Blade"], rgb: "255,196,120", l: [
    ["edge", ["حد أمضى", "Keener Edge"], ["كل ضربة تصير أقوى بالنص", "Every strike hits half again as hard"]],
    ["long", ["ضربة أبعد", "Longer Cut"], ["توصل ضربتك لمسافة أبعد", "Your strikes land from further away"]],
    ["heavy", ["الضربة الثالثة", "The Third Strike"], ["ثالث ضربة ورا بعض تكسر الوحش وترميه بعيد", "The third strike in a row breaks a beast and throws it back"]],
    ["wave", ["موجة الرمل", "Sand Wave"], ["الضربة الثالثة تطلّع موجة رمل تمشي قدامك", "The third strike sends a wave of sand ahead of you"]],
    ["fury", ["حماس المعركة", "Battle Fury"], ["كل ما هزمت وحش، ضربتك الجاية بضعف القوة", "Each beast you defeat doubles your next strike"]],
    ["storm", ["دوّامة السيف", "Whirling Blade"], ["الضربة الثالثة تضرب اللي قدامك واللي وراك", "The third strike hits in front of you and behind you"]]
  ]},
  {n: ["النور", "Light"], rgb: "170,200,255", l: [
    ["glean", ["نور أكثر", "More Light"], ["كل ضربة تجمع لك نور أكثر بالنص", "Each strike gathers half again as much light"]],
    ["mend", ["علاج أسرع", "Swift Mending"], ["تتعالج رهف بنص الوقت", "Rahaf heals in half the time"]],
    ["heart", ["قلب زيادة", "One More Heart"], ["يزيد لك قلب دايم", "You gain one heart for good"]],
    ["ward", ["درع النور", "Ward of Light"], ["يصد عنك ضربة وحدة، ويرجع بعد نص دقيقة", "It stops one blow, then returns after half a minute"]],
    ["soul", ["نور الصيد", "Hunter's Light"], ["كل ثمان وحوش تهزمها يرجع لك قلب", "Every eight beasts you defeat give back a heart"]],
    ["again", ["قومة ثانية", "Second Wind"], ["إذا خلصت قلوبك تقوم بنصها، مرة وحدة بين كل نار ونار", "When your hearts run out you rise with half of them, once between fires"]]
  ]},
  {n: ["الخطوة", "Step"], rgb: "160,230,205", l: [
    ["swift", ["خطوة خفيفة", "Light Feet"], ["تركض رهف أسرع", "Rahaf runs faster"]],
    ["twice", ["نطة ثانية", "Second Jump"], ["تنط مرة ثانية وهي في الهوا", "Jump once more while in the air"]],
    ["quick", ["اندفاع أقرب", "Quicker Dash"], ["يرجع لك الاندفاع بنص الوقت", "Your dash returns in half the time"]],
    ["pierce", ["اندفاع قاطع", "Cutting Dash"], ["تمر بين الوحوش وإنت تندفع، وتقطعهم بدون ما تتأذى", "Dash through beasts and cut them without being hurt"]],
    ["glide", ["عباية الريح", "Wind Cloak"], ["خلك ضاغط على النط وإنت نازل، وتنزل رهف على مهلها", "Hold jump while falling and Rahaf drifts down slowly"]],
    ["air", ["اندفاعتين في الهوا", "Twin Air Dash"], ["تندفع مرتين قبل لا تلمس الأرض", "Dash twice before you touch the ground"]]
  ]},
  {n: ["الرفقة", "Bond"], rgb: "255,176,208", l: [
    ["shine", ["شرارة نجم", "Najm's Spark"], ["نجم يرمي شرارة على أقرب وحش كل ست ثواني", "Najm throws a spark at the nearest beast every six seconds"]],
    ["luck", ["رزق الطريق", "Road's Fortune"], ["كل وحش يعطيك نقطة زيادة", "Every beast gives one more point"]],
    ["guard", ["أمانة نجم", "Najm's Keeping"], ["إذا متّ، نجم يحفظ لك نص النقاط اللي بتروح", "When you fall, Najm saves half of the points you would lose"]],
    ["burst", ["نور العلاج", "Healing Burst"], ["كل ما تعالجت طلعت موجة نور تضرب الوحوش القريبة", "Each time you heal, a burst of light strikes nearby beasts"]],
    ["twin", ["شرارة أسرع", "Quicker Spark"], ["نجم يرمي شرارته كل ثلاث ثواني", "Najm throws his spark every three seconds"]],
    ["bond", ["آخر نور", "Last Light"], ["إذا ما بقى لك إلا قلب واحد، ضربتك تصير بضعفين", "With a single heart left, your strikes hit twice as hard"]]
  ]}
]
STAR.cost = [8, 18, 32, 50, 72, 100]
STAR.worth = {c: 1, f: 1, j: 2, s: 2, w: 2, v: 2, g: 3, h: 2, z: 2, boss: 15}

STAR.points = n => n === 1 ? "نقطة" : n === 2 ? "نقطتين" : n > 2 && n < 11 ? n + " نقاط" : n + " نقطة"

STAR.chain = ch => {
  const ids = []
  for (let id = STAR.first[ch] || "dunes"; id && STAR.rooms[id].ch === ch; id = STAR.rooms[id].r) ids.push(id)
  return ids
}

STAR.plot = (ch, w, h) => {
  const ids = STAR.chain(ch), gap = 10
  for (let s = 5; ; s -= .1) {
    const rows = [[]], lh = 15 * s + 34
    let x = 0
    for (const id of ids) {
      const rw = STAR.build(id).w
      if (x && (x + rw) * s > w) { rows.push([]); x = 0 }
      rows[rows.length - 1].push({id, x: x * s, w: rw * s})
      x += rw + gap
    }
    if (s > 1 && (rows.length * lh > h || rows.some(r => r[0].w > w))) continue
    const top = (h - rows.length * lh) / 2
    return {s, spots: rows.flatMap((r, i) => {
      const q = r[r.length - 1], off = (w - q.x - q.w) / 2
      return r.map(o => ({...o, x: o.x + off, y: top + i * lh + 26, h: 15 * s}))
    })}
  }
}

STAR.relief = id => {
  const R = STAR.build(id)
  if (R.relief) return R.relief
  const land = new Path2D, rim = new Path2D, plank = new Path2D, thorn = new Path2D
  for (let c = 0; c < R.w; c++) for (let r = 0; r < 15; r++) {
    const k = R.m[r][c]
    if (k === "#") land.rect(c, r, 1.05, 1.05)
    if (k === "#" && r && R.m[r - 1][c] !== "#") rim.rect(c, r, 1.05, .5)
    if (k === "=") plank.rect(c, r, 1.05, .45)
    if (k === "^") thorn.rect(c + .2, r + .2, .5, .8)
  }
  for (const [r, c, w] of R.mv || []) plank.rect(c, r, w, .45)
  for (const [r, a, z] of R.x || []) plank.rect(a, r, z - a + 1, .45)
  return R.relief = {land, rim, plank, thorn}
}

STAR.spark = (c, x, y, r, col) => {
  c.fillStyle = col
  c.beginPath()
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 - Math.PI / 2, d = i % 2 ? r * .36 : r
    c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d)
  }
  c.fill()
}

STAR.veil = (c, W, H) => {
  const g = c.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, "#060718")
  g.addColorStop(1, "#14102c")
  c.fillStyle = g
  c.fillRect(0, 0, W, H)
}

STAR.board = (c, q, k) => {
  const {W, H, S, t, L, rtl, glow} = k, n5 = STAR.skills.length, cw = Math.min(W - (W < H ? 12 : 100), 1300) / n5, left = (W - cw * n5) / 2, foot = H - 172, rise = Math.min(92, (foot - 186 - STAR.top(W, H)) / 5), bend = Math.min(1, cw / 200)
  STAR.veil(c, W, H)
  words(c, L("لوحة المهارات", "Skill Board"), W / 2, 62 + STAR.top(W, H), 28, "#f4e6c8", 700)
  words(c, L(S.pts ? `معك ${STAR.points(S.pts)}` : "ما معك نقاط، اهزم الوحوش تجمعها", S.pts ? `You have ${S.pts} points` : "No points yet, defeat beasts to earn them"), W / 2, 96 + STAR.top(W, H), 17, "#ffd9a0")
  q.spots = []
  STAR.skills.forEach((b, i) => {
    const mid = left + cw * ((rtl ? n5 - 1 - i : i) + .5), at = j => [mid + [-26, 24, -18, 14, -22, 18][j] * bend, foot - j * rise]
    for (let j = 1; j < b.l.length; j++) {
      const on = S.sk[b.l[j][0]]
      c.strokeStyle = `rgba(${b.rgb},${on ? .9 : .22})`
      c.lineWidth = on ? 2.5 : 1.5
      c.setLineDash(on ? [] : [3, 7])
      c.beginPath()
      c.moveTo(...at(j - 1))
      c.lineTo(...at(j))
      c.stroke()
      c.setLineDash([])
    }
    b.l.forEach(([id, n], j) => {
      const [x, y] = at(j), on = S.sk[id], open = !j || S.sk[b.l[j - 1][0]], hot = q.i === i && q.j === j
      q.spots.push({i, j, x, y})
      if (on) glow(c, x, y, 46, `rgba(${b.rgb},A)`, .5 + Math.sin(t * 2 + j) * .08)
      disc(c, x, y, 17, on ? `rgba(${b.rgb},.2)` : "#14132f")
      c.strokeStyle = `rgba(${b.rgb},${on ? 1 : open ? .75 : .25})`
      c.lineWidth = 1.5
      c.stroke()
      STAR.spark(c, x, y, on ? 13 : 8, `rgba(${b.rgb},${on ? 1 : open ? .7 : .25})`)
      if (hot) {
        c.strokeStyle = "#fff6e0"
        c.lineWidth = 2.5
        c.beginPath()
        c.arc(x, y, 23 + Math.sin(t * 4), 0, Math.PI * 2)
        c.stroke()
      }
      const wide = W > H, d = j % 2 ? 1 : -1
      if (!wide) {
        c.fillStyle = "rgba(11,10,36,.82)"
        c.fillRect(x - 36, y + 23, 72, 18)
      }
      words(c, L(...n), wide ? x + d * 32 : x, wide ? y : y + 32, wide ? 15 : 12, on || hot ? "#f4ecdc" : open ? "rgba(244,236,220,.75)" : "rgba(244,236,220,.42)", hot ? 700 : 600, wide ? d > 0 ? "left" : "right" : "center")
    })
    words(c, L(...b.n), mid, foot - rise * 5 - 38, W < H ? 16 : 19, `rgb(${b.rgb})`, 700)
  })
  const b = STAR.skills[q.i], [id, n, d] = b.l[q.j], price = STAR.cost[q.j], prior = q.j && !S.sk[b.l[q.j - 1][0]] && b.l[q.j - 1][1], bw = Math.min(W - 32, 640), y = H - 112
  box(c, (W - bw) / 2, y, bw, 92, 14, "rgba(8,8,26,.75)")
  words(c, L(...n), W / 2, y + 22, 20, `rgb(${b.rgb})`, 700)
  words(c, L(...d), W / 2, y + 46, W < 620 ? 14 : 16, "#f4ecdc")
  const [say, col] = S.sk[id] ? [["هالمهارة معك", "You have this skill"], "#9fe0c0"]
    : prior ? [["افتح أول " + prior[0], "Unlock " + prior[1] + " first"], "rgba(244,236,220,.6)"]
    : S.pts < price ? [[`سعرها ${STAR.points(price)}، وباقي لك ${STAR.points(price - S.pts)}`, `Costs ${price} points, you need ${price - S.pts} more`], "#ffb09a"]
    : [touchy() ? [`اضغط عليها مرة ثانية وافتحها مقابل ${STAR.points(price)}`, `Tap it again to unlock for ${price} points`] : [`اضغط Enter وافتحها مقابل ${STAR.points(price)}`, `Press Enter to unlock for ${price} points`], "#ffd9a0"]
  words(c, L(...say), W / 2, y + 72, 15, col, 700)
}

STAR.camps = (ch, S) => STAR.chain(ch).flatMap(id => STAR.build(id).things.filter(o => o.k === "B" && S.seen[id]?.[0] <= o.c && S.seen[id][1] >= o.c).map(o => ({id, c: o.c, r: o.r})))

STAR.top = (W, H) => W < H ? 56 : 0

STAR.chart = (c, q, k) => {
  const {W, H, S, p, t, L, rtl, glow, gone} = k, T = STAR.T, top = STAR.top(W, H), w = Math.min(W - 48, 1000), h = H - 214 - top, ox = (W - w) / 2, oy = 124 + top
  STAR.veil(c, W, H)
  for (const d of [-1, 1]) if (q.ch + (rtl ? -d : d) >= 0 && q.ch + (rtl ? -d : d) <= S.ch) {
    const x = W / 2 + d * Math.min(190, W / 2 - 24)
    poly(c, "#ffd9a0", x + d * 9, 62 + top, x - d * 5, 52 + top, x - d * 5, 72 + top)
  }
  if (!q.ch) return STAR.ledger(c, q, k)
  words(c, L(...STAR.ch[q.ch - 1].n), W / 2, 62 + top, 28, "#f4e6c8", 700)
  words(c, L(...STAR.nth[q.ch - 1]), W / 2, 94 + top, 16, "#ffd9a0")
  const {s, spots} = STAR.plot(q.ch, w, h)
  c.save()
  c.translate(ox, oy)
  spots.forEach((o, i) => {
    const n = spots[i + 1]
    if (!n || !S.seen[o.id]) return
    const a = [o.x + o.w, o.y + o.h * .7], b = [n.x, n.y + n.h * .7]
    c.strokeStyle = "rgba(255,217,160,.5)"
    c.lineWidth = 2
    c.setLineDash([2, 6])
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(...a)
    if (n.y === o.y) c.lineTo(...b)
    else {
      const m = o.y + o.h + 5
      c.lineTo(a[0] + 10, a[1])
      c.lineTo(a[0] + 10, m)
      c.lineTo(b[0] - 10, m)
      c.lineTo(b[0] - 10, b[1])
      c.lineTo(...b)
    }
    c.stroke()
    c.setLineDash([])
  })
  for (const o of spots) {
    const R = STAR.build(o.id), th = STAR.themes[R.theme || "desert"], seen = S.seen[o.id], here = S.room === o.id
    box(c, o.x, o.y, o.w, o.h, 6, seen ? th.sky?.[1] || "#101a30" : "rgba(255,255,255,.04)")
    if (!seen) {
      words(c, L("؟", "?"), o.x + o.w / 2, o.y + o.h / 2, 18, "rgba(244,236,220,.35)", 700)
      continue
    }
    const f = STAR.relief(o.id), [a, z] = seen
    c.save()
    c.beginPath()
    c.roundRect(o.x, o.y, o.w, o.h, 6)
    c.clip()
    c.beginPath()
    c.rect(o.x + a * s, o.y, (z - a + 1) * s, o.h)
    c.clip()
    c.translate(o.x, o.y)
    c.scale(s, s)
    c.fillStyle = th.earth[0]
    c.fill(f.land)
    c.fillStyle = th.top[1]
    c.fill(f.rim)
    c.fillStyle = "#d09a62"
    c.fill(f.plank)
    c.fillStyle = "#d8607a"
    c.fill(f.thorn)
    c.restore()
    c.fillStyle = "rgba(6,7,24,.72)"
    c.fillRect(o.x, o.y, a * s, o.h)
    c.fillRect(o.x + (z + 1) * s, o.y, Math.max(0, o.w - (z + 1) * s), o.h)
    c.strokeStyle = here ? "#ffd27a" : "rgba(244,236,220,.28)"
    c.lineWidth = here ? 2 : 1
    c.beginPath()
    c.roundRect(o.x, o.y, o.w, o.h, 6)
    c.stroke()
    words(c, L(...R.n), o.x + o.w / 2, o.y - 12, 14, here ? "#ffd27a" : "#e8e0d0", here ? 700 : 600)
    for (const q of R.things) if (q.c >= a && q.c <= z && (q.k === "B" || q.k === "Y")) STAR.pin(c, q.k, o.x + (q.c + .5) * s + (q.k === "Y" ? 6 : 0), o.y + (q.r - .4) * s, glow)
    for (const q of R.things) if (q.c >= a && q.c <= z) {
      if (q.k === "V" && S.q[q.id] !== 2) STAR.pin(c, "ask", o.x + (q.c + .5) * s, o.y + (q.r - .4) * s, glow)
      if (q.k === "I" && !(q.id === "star" ? S.q.star[o.id] : S.q[q.id]) && Object.entries(STAR.folk).some(([w, f]) => f.item === q.id && S.q[w] === 1)) STAR.pin(c, "seek", o.x + (q.c + .5) * s, o.y + (q.r - .2) * s, glow, t)
    }
    if (gone[o.id] === 0) STAR.pin(c, "boss", o.x + o.w / 2, o.y + o.h * .45, glow)
    const aim = q.trip && STAR.camps(q.ch, S)[q.n]
    if (aim?.id === o.id) {
      c.strokeStyle = "#fff6e0"
      c.lineWidth = 2
      c.beginPath()
      c.arc(o.x + (aim.c + .5) * s, o.y + (aim.r - .4) * s, 12 + Math.sin(t * 5) * 1.5, 0, Math.PI * 2)
      c.stroke()
    }
    if (here) STAR.pin(c, "me", o.x + p.x / T * s, o.y + (p.y / T - 1) * s, glow, t)
  }
  c.restore()
  const keys = [["me", ["رهف", "Rahaf"]], ["B", ["نار ترتاح عندها", "Resting fire"]], ["Y", ["لوحة المهارات", "Skill board"]], ["ask", ["أحد يحتاجك", "Someone needs you"]], ["seek", ["شي مطلوب", "Wanted item"]], ["boss", ["زعيم", "Boss"]]], step = Math.min(150, (W - 20) / 6)
  keys.forEach(([id, n], i) => {
    const x = W / 2 + ((rtl ? 5 - i : i) - 2.5) * step
    STAR.pin(c, id, x, H - 62, glow, t)
    words(c, L(...n), x, H - 40, W < 620 ? 10 : 13, "#e8e0d0")
  })
  words(c, q.trip ? STAR.camps(q.ch, S).length ? (touchy() ? L("اضغط على نار تختارها، واضغطها مرة ثانية تنتقل لها", "Tap a fire to pick it, then tap it again to travel") : L("اختر نار بالأسهم فوق وتحت، واضغط Enter تنتقل لها", "Pick a fire with up and down, then press Enter to travel")) : L("ما وصلت لأي نار في هالفصل", "You have not reached a fire in this chapter") : L("عشان تنتقل لمكان ثاني، افتح الخريطة وإنت عند نار", "To travel somewhere else, open the map beside a fire"), W / 2, H - 16, W < 620 ? 12 : 14, q.trip ? "#ffd9a0" : "rgba(244,236,220,.6)", 600)
}

STAR.pin = (c, id, x, y, glow, t = 0) => {
  if (id === "me") {
    glow(c, x, y, 20 + Math.sin(t * 5) * 4, "rgba(255,220,140,A)", .9)
    disc(c, x, y, 5, "#fff6e0")
    disc(c, x, y, 3.4, "#e8962c")
  } else if (id === "B") {
    glow(c, x, y, 13, "rgba(255,140,50,A)", .8)
    c.fillStyle = "#ffb04a"
    c.beginPath()
    c.moveTo(x - 4.5, y + 4)
    c.quadraticCurveTo(x - 5, y - 2, x, y - 8)
    c.quadraticCurveTo(x + 5, y - 2, x + 4.5, y + 4)
    c.fill()
  } else if (id === "ask") {
    glow(c, x, y, 13, "rgba(130,230,180,A)", .7)
    disc(c, x, y, 7, "#bdf0d4")
    words(c, "!", x, y + 1, 11, "#123326", 700)
  } else if (id === "seek") {
    glow(c, x, y, 12 + Math.sin(t * 4) * 3, "rgba(255,120,200,A)", .8)
    disc(c, x, y, 4.5, "#ff9fd4")
  } else if (id === "Y") {
    glow(c, x, y, 13, "rgba(170,200,255,A)", .7)
    STAR.spark(c, x, y, 7, "#dce8ff")
  } else {
    poly(c, "#e0526a", x, y - 8, x + 8, y, x, y + 8, x - 8, y)
    poly(c, "#1a0c1c", x, y - 3.5, x + 3.5, y, x, y + 3.5, x - 3.5, y)
  }
}

STAR.slab = (c, x, y, t, glow, S) => {
  glow(c, x, y - 60, 90, "rgba(170,200,255,A)", .26 + Math.sin(t * 1.4) * .05)
  box(c, x - 34, y - 8, 68, 8, 3, "#2b2a44")
  c.fillStyle = "#34335a"
  c.beginPath()
  c.moveTo(x - 27, y - 8)
  c.lineTo(x - 24, y - 88)
  c.quadraticCurveTo(x, y - 112, x + 24, y - 88)
  c.lineTo(x + 27, y - 8)
  c.fill()
  c.strokeStyle = "#6f74a8"
  c.lineWidth = 2
  c.stroke()
  STAR.skills.forEach((b, i) => {
    c.strokeStyle = `rgba(${b.rgb},.5)`
    c.lineWidth = 1
    c.beginPath()
    b.l.forEach((_, j) => c.lineTo(x + (i - 1.5) * 11 + (j % 2 ? 2 : -2), y - 22 - j * 12))
    c.stroke()
    b.l.forEach(([id], j) => STAR.spark(c, x + (i - 1.5) * 11 + (j % 2 ? 2 : -2), y - 22 - j * 12, S.sk[id] ? 4 : 2.4, `rgba(${b.rgb},${S.sk[id] ? 1 : .55})`))
  })
}
