const STAR = {
  T: 40,
  ch: [
    {n: ["النجمة اللي طاحت", "The Star That Fell"], sub: ["ليلة صافية، ونجمة ما رجعت لمكانها", "A clear night, and a star that never went back"]},
    {n: ["تحت الرمل", "Beneath the Sand"], sub: ["تحت البير، مدن نامت قبل لا تولد جدتي", "Below the well, cities that slept before Grandmother was born"]},
    {n: ["مدينة الملح", "The Salt City"], sub: ["ناس مسكوا نجمة مرة، وما فكّوها", "People who once caught a star, and never let it go"]},
    {n: ["الواحة اللي تنسى", "The Oasis That Forgets"], sub: ["موية حلوة، بس كل رشفة تاخذ ذكرى", "Sweet water, but every sip takes a memory"]},
    {n: ["ليل بلا قمر", "A Night Without a Moon"], sub: ["العاصفة تطفي كل نور، إلا اللي تحميه", "The storm puts out every light, except the one you guard"]},
    {n: ["سلم السما", "The Sky Ladder"], sub: ["آخر الطريق، وأصعب قرار", "The end of the road, and the hardest choice"]}
  ],
  nth: [["الفصل الأول", "Chapter One"], ["الفصل الثاني", "Chapter Two"], ["الفصل الثالث", "Chapter Three"], ["الفصل الرابع", "Chapter Four"], ["الفصل الخامس", "Chapter Five"], ["الفصل السادس", "Chapter Six"]],
  keys: {left: ["ArrowLeft", "KeyA"], right: ["ArrowRight", "KeyD"], up: ["ArrowUp", "KeyW"], down: ["ArrowDown", "KeyS"], jump: ["Space", "KeyZ"], atk: ["KeyX", "KeyJ"], heal: ["KeyC", "KeyK"], use: ["KeyE"], dash: ["ShiftLeft", "KeyL"], map: ["KeyM"], emote: ["KeyT"]},
  first: {2: "under", 3: "salt1", 4: "oasis1", 5: "storm1", 6: "peak1"},
  themes: {
    desert: {sky: ["#05061a", "#17143a", "#2e1f36"], dunes: ["#221b3c", "#1c1634", "#16112a"], earth: ["#3a2a3c", "#110b18"], top: ["#7a6048", "#c4a37a"], stars: 1, moon: 1},
    cave: {earth: ["#1d2538", "#070a12"], top: ["#34425e", "#7d93b8"]},
    salt: {sky: ["#0d0b1c", "#2a2440", "#4a3c55"], dunes: ["#3b3550", "#2f2a44", "#262238"], earth: ["#4a4458", "#1a1724"], top: ["#a9a3b8", "#f2eef8"], stars: .7, moon: 1},
    oasis: {sky: ["#03101a", "#0c2a35", "#1d3f3c"], dunes: ["#0f2d2a", "#0c2422", "#091c1a"], earth: ["#24302a", "#0a110e"], top: ["#3f6b4a", "#8fc49a"], stars: .8, moon: 1},
    storm: {sky: ["#0a0a0c", "#1d1b1f", "#2d2a28"], dunes: ["#2a2622", "#221f1c", "#1a1816"], earth: ["#2e2924", "#0d0b0a"], top: ["#6b5d4c", "#a8957a"], stars: 0, moon: 0, wind: 1},
    sky: {sky: ["#020314", "#101a44", "#3b4a8a"], dunes: ["#2b3566", "#222a52", "#1a2042"], earth: ["#3c4470", "#12142a"], top: ["#c9d3f0", "#ffffff"], stars: 1.4, moon: 0, snow: 1}
  },
  levels: [[["هادية", "Gentle"], ["قلوب أكثر وأعداء أبطأ، تناسب اللي يبي القصة", "More hearts and slower foes, for those here for the story"]], [["عادية", "Normal"], ["التجربة مثل ما انصممت", "The game as it was designed"]], [["صعبة", "Hard"], ["قلوب أقل وأعداء أسرع، ولها كؤوس خاصة", "Fewer hearts and faster foes, with trophies of its own"]], [["كابوس", "Nightmare"], ["ثلاث قلوب، ووحوش أقوى وأسرع، والموت يكلفك أكثر", "Three hearts, stronger and faster beasts, and a higher price for falling"]]],
  acts: [["left", ["المشي يسار", "Move left"], "للمشي يسار"], ["right", ["المشي يمين", "Move right"], "للمشي يمين"], ["up", ["فوق", "Up"], "لفوق"], ["down", ["تحت", "Down"], "لتحت"], ["jump", ["النط", "Jump"], "للنط"], ["atk", ["الضرب", "Strike"], "للضرب"], ["heal", ["العلاج", "Heal"], "للعلاج"], ["use", ["التفاعل", "Interact"], "للتفاعل"], ["dash", ["الاندفاع", "Dash"], "للاندفاع"], ["map", ["الخريطة", "Map"], "للخريطة"], ["emote", ["الحركة المفضلة", "Favorite move"], "للحركة المفضلة"]],
  bind: () => ({...STAR.keys, ...store.get("rahaf:keys", {})}),
  kname: c => ({Space: ["المسافة", "Space"], ArrowLeft: ["←", "←"], ArrowRight: ["→", "→"], ArrowUp: ["↑", "↑"], ArrowDown: ["↓", "↓"], Enter: ["Enter", "Enter"], ShiftLeft: ["Shift", "Shift"], ShiftRight: ["Shift", "Shift"], ControlLeft: ["Ctrl", "Ctrl"], Tab: ["Tab", "Tab"]})[c] || [c.replace(/^(Key|Digit|Numpad)/, ""), c.replace(/^(Key|Digit|Numpad)/, "")],
  capture(act) {
    removeEventListener("keydown", STAR.capFn, true)
    STAR.capFn = e => {
      e.preventDefault()
      e.stopImmediatePropagation()
      removeEventListener("keydown", STAR.capFn, true)
      if (e.code !== "Escape") {
        const all = store.get("rahaf:keys", {})
        for (const [a, l] of Object.entries(STAR.bind())) if (a !== act && l.includes(e.code)) all[a] = l.filter(x => x !== e.code)
        all[act] = [e.code]
        store.set("rahaf:keys", all)
      }
      menuCard(["keys"])
    }
    addEventListener("keydown", STAR.capFn, true)
  },
  rooms: {
    dunes: {ch: 1, n: ["كثبان المخيم", "The Camp Dunes"], r: "trail", wall: "l", g: [[0, 12], [6, 13], [22, 12], [27, 11], [33, 12], [40, 13], [48, 12], [54, 13]], p: [[9, 30, 33], [8, 44, 47]], o: [["S", 4], ["T", 1], ["P", 15], ["P", 51], ["R", 62]]},
    ridge: {ch: 1, n: ["حافة الظل", "The Shadow Ridge"], l: "trail", r: "gorge", g: [[0, 13], [12, -1], [18, 13], [26, 11], [34, -1], [40, 12], [50, 13], [60, 12]], p: [[10, 13, 16], [9, 35, 38], [8, 44, 47]], o: [["L", 1], ["c", 22], ["c", 44], ["f", 30, 7], ["f", 57, 7], ["B", 53], ["P", 7], ["R", 68]]},
    crater: {ch: 1, n: ["حفرة النجمة", "The Star Crater"], l: "gorge", wall: "r", g: [[0, 12], [9, 13], [33, 12]], p: [[9, 18, 21]], o: [["L", 1], ["N", 24], ["W", 42], ["P", 4]]},
    under: {ch: 2, theme: "cave", n: ["تحت البير", "Beneath the Well"], r: "veins", wall: "l", g: [[0, 12], [8, 13], [20, 12], [27, 13]], p: [[10, 12, 15], [9, 22, 24]], o: [["S", 3], ["K", 7], ["K", 18], ["K", 25], ["M", 31, null, "mural"], ["K", 35], ["R", 42]]},
    hall: {ch: 2, theme: "cave", n: ["القاعة الغارقة", "The Sunken Hall"], l: "veins", r: "roots", g: [[0, 13], [10, -1], [14, 13], [24, 12], [30, -1], [35, 12], [46, 13]], p: [[10, 16, 19], [9, 26, 28], [9, 40, 43]], o: [["L", 1], ["K", 8], ["c", 18], ["f", 28, 7], ["K", 33], ["c", 38], ["B", 44], ["D", 50], ["R", 58]]},
    deep: {ch: 2, theme: "cave", n: ["عرش الحارس", "The Warden's Throne"], l: "roots", wall: "r", g: [[0, 12], [6, -1], [14, 13]], p: [], o: [["L", 1], ["K", 20], ["K", 48], ["Q", 56, null, "ch2end"]]},
    salt1: {ch: 3, theme: "salt", n: ["بوابة الملح", "The Salt Gate"], r: "roofs", wall: "l", g: [[0, 12], [12, 13], [20, -1], [27, 13], [40, 12]], p: [[10, 14, 17], [9, 32, 35]], o: [["S", 3], ["Z", 6, null, "salt_in"], ["c", 16], ["f", 24, 7], ["c", 34], ["R", 52]]},
    salt2: {ch: 3, theme: "salt", n: ["سوق الملح", "The Salt Market"], l: "roofs", r: "mine", g: [[0, 12], [16, 13], [30, 12]], p: [[9, 18, 21]], o: [["L", 1], ["B", 8], ["Q", 24, null, "cage"], ["f", 36, 7], ["c", 40], ["R", 48]]},
    salt3: {ch: 3, theme: "salt", n: ["برج السجّان", "The Jailer's Tower"], l: "mine", wall: "r", g: [[0, 13]], p: [[11, 12, 15], [11, 28, 31]], o: [["L", 1], ["Q", 44, null, "ch3end"]]},
    oasis1: {ch: 4, theme: "oasis", n: ["طرف الواحة", "The Oasis Edge"], r: "grove", wall: "l", g: [[0, 12], [14, 13], [22, -1], [29, 13], [44, 12]], p: [[10, 16, 19], [9, 34, 37]], o: [["S", 3], ["Z", 5, null, "oasis_in"], ["P", 9], ["c", 18], ["f", 27, 7], ["P", 40], ["c", 46], ["R", 56]]},
    oasis2: {ch: 4, theme: "oasis", n: ["العين", "The Spring"], l: "grove", r: "glass", g: [[0, 13]], p: [], o: [["L", 1], ["P", 6], ["B", 12], ["Q", 26, null, "spring"], ["P", 34], ["f", 40, 7], ["R", 46]]},
    oasis3: {ch: 4, theme: "oasis", n: ["السراب", "The Mirage"], l: "glass", wall: "r", g: [[0, 13]], p: [[11, 12, 15], [11, 28, 31]], o: [["L", 1], ["P", 50], ["Q", 54, null, "ch4end"]]},
    storm1: {ch: 5, theme: "storm", n: ["الريح", "The Wind"], r: "gale", wall: "l", g: [[0, 12], [10, 13], [18, -1], [26, 12], [36, -1], [41, 13]], p: [[9, 28, 31]], o: [["S", 3], ["Z", 5, null, "storm_in"], ["f", 14, 7], ["c", 30], ["f", 44, 6], ["R", 54]]},
    storm2: {ch: 5, theme: "storm", n: ["الخيمة المهجورة", "The Abandoned Tent"], l: "gale", r: "dark", g: [[0, 13]], p: [], o: [["L", 1], ["T", 10], ["B", 14], ["Q", 20, null, "tent"], ["c", 32], ["f", 38, 7], ["R", 46]]},
    storm3: {ch: 5, theme: "storm", n: ["قلب العاصفة", "The Heart of the Storm"], l: "dark", wall: "r", g: [[0, 13]], p: [[11, 12, 15], [11, 28, 31]], o: [["L", 1], ["Q", 54, null, "ch5end"]]},
    peak1: {ch: 6, theme: "sky", n: ["سفح الجبل الأبيض", "Foot of the White Mountain"], r: "cliffs", wall: "l", g: [[0, 13], [12, 12], [20, 11], [28, -1], [35, 11], [44, 10]], p: [[8, 22, 25], [7, 38, 41]], o: [["S", 3], ["Z", 5, null, "peak_in"], ["f", 16, 6], ["c", 24], ["f", 40, 5], ["B", 48], ["R", 56]]},
    peak2: {ch: 6, theme: "sky", n: ["الدرج", "The Stairs"], l: "cliffs", r: "aurora", g: [[0, 10], [8, 11], [14, -1], [18, 10], [26, -1], [33, 9], [42, 10]], p: [[6, 20, 23], [5, 36, 39]], o: [["L", 1], ["f", 12, 5], ["c", 22], ["f", 30, 4], ["c", 44], ["R", 50]]},
    peak3: {ch: 6, theme: "sky", n: ["راس الجبل", "The Summit"], l: "gate", wall: "r", g: [[0, 10], [10, 9], [20, 8]], p: [], o: [["L", 1], ["Q", 36, null, "final"], ["E", 52]]}
  },
  scenes: [
    {sky: ["#04051a", "#1a1540", "#33213a"], d: ["#221b3c", "#1c1634", "#3a2a3c"], g: "#96b9ff", s: 1},
    {sky: ["#120b2a", "#5a2a4a", "#c9734f"], d: ["#43223a", "#331a2e", "#24121f"], g: "#ffbe8c", s: .35},
    {sky: ["#02040a", "#0a1a33", "#0f3a4e"], d: ["#0f2236", "#0b1a2b", "#12263a"], g: "#78dcff", s: .6}
  ],
  sky: Array.from({length: 420}, (_, i) => [(i * 0.6180339 % 1), (i * 0.7548777 % 1) * .82, .5 + (i * 0.5698403 % 1) * 1.8, i * 2.4]),
  cover(c, w, h, t, f) {
    if (STAR.trying && phase === "menu" && game?.item?.id === "rahaf") return STAR.stage(c, w, h, t, f)
    const k = h / 1080 * (w > h * 1.2 ? 1 : .8), PI = Math.PI, glow = (x, y, r, col, a) => {
      const q = c.createRadialGradient(x, y, 0, x, y, r)
      q.addColorStop(0, col + a + ")")
      q.addColorStop(1, col + "0)")
      c.save()
      c.globalCompositeOperation = "lighter"
      c.fillStyle = q
      c.fillRect(x - r, y - r, r * 2, r * 2)
      c.restore()
    }
    const n = Math.floor(t / 11), e = Math.min(1, Math.max(0, (t % 11 - 8.5) / 2.5)), m = e * e * (3 - 2 * e), A = STAR.scenes[n % 3], B = STAR.scenes[(n + 1) % 3]
    const mix = (x, y, a = 1) => "rgba(" + [1, 3, 5].map(i => Math.round(parseInt(x.slice(i, i + 2), 16) * (1 - m) + parseInt(y.slice(i, i + 2), 16) * m)) + "," + a + ")", gl = mix(A.g, B.g).slice(0, -2)
    c.save()
    c.beginPath()
    c.rect(0, 0, w, h)
    c.clip()
    c.save()
    c.translate(w / 2, h / 2)
    c.scale(1.04, 1.04)
    c.translate(-w / 2 + Math.sin(t * .15) * 16 * k, -h / 2 + Math.cos(t * .11) * 9 * k)
    let q = c.createLinearGradient(0, 0, 0, h)
    q.addColorStop(0, mix(A.sky[0], B.sky[0]))
    q.addColorStop(.6, mix(A.sky[1], B.sky[1]))
    q.addColorStop(1, mix(A.sky[2], B.sky[2]))
    c.fillStyle = q
    c.fillRect(-w, -h, w * 3, h * 3)
    c.fillStyle = "#f2eaff"
    for (const [x, y, r, ph] of STAR.sky) {
      c.globalAlpha = (.25 + .55 * (.5 + .5 * Math.sin(t * 1.4 + ph))) * (A.s * (1 - m) + B.s * m)
      c.beginPath()
      c.arc(x * w, y * h, r * Math.max(1, k), 0, PI * 2)
      c.fill()
    }
    c.globalAlpha = 1
    const u = t === 1 ? .75 : (t % 7) / 1.3
    if (u < 1) {
      const x0 = w * (.95 - u * .4), y0 = h * (.04 + u * .3), tl = c.createLinearGradient(x0, y0, x0 + 520 * k, y0 - 280 * k)
      tl.addColorStop(0, `rgba(225,238,255,${.9 * Math.min(1, (1 - u) * 4)})`)
      tl.addColorStop(1, "rgba(225,238,255,0)")
      c.strokeStyle = tl
      c.lineWidth = 5 * k
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(x0, y0)
      c.lineTo(x0 + 520 * k, y0 - 280 * k)
      c.stroke()
      glow(x0, y0, 40 * k, "rgba(210,228,255,", .8)
    }
    const dune = (base, amp, col, seed, v) => {
      c.fillStyle = col
      c.beginPath()
      c.moveTo(0, h)
      for (let x = 0; x <= w + 16; x += 16) {
        const X = x / k + t * v
        c.lineTo(x, base + (Math.sin(X * .0016 + seed) * amp + Math.sin(X * .005 + seed * 2) * amp * .3) * k)
      }
      c.lineTo(w, h)
      c.fill()
    }
    dune(h * .65, 50, mix(A.d[0], B.d[0]), 1, 4)
    dune(h * .73, 44, mix(A.d[1], B.d[1]), 3, 8)
    const pose = m < .5 ? n % 3 : (n + 1) % 3, ca = Math.abs(1 - 2 * m), lift = (1 - ca) * 18 * k
    const P = [
      {rx: f - 130 * k, nx: f + 150 * k, ny: h * .7 + Math.sin(t * 1.3) * 10 * k, ns: 5, r: {t, face: 1}, n: {t, float: 1, reach: 1, face: -1, fade: .1}},
      {rx: f - 40 * k, nx: f + 250 * k, ny: h * .86, ns: 5, r: {t: t * .45, run: 1, face: 1}, n: {t, walk: 1, face: 1, fade: .1}},
      {rx: f - 70 * k, nx: f + 90 * k, ny: h * .42 + Math.sin(t * .9) * 16 * k, ns: 3.4, r: {t, heal: .8, face: 1}, n: {t, float: 1, reach: 1, face: -1, fade: .45}}
    ][pose], nx = P.nx, ny = P.ny - lift
    c.globalAlpha = ca
    glow(nx - 40 * k, ny - 200 * k * P.ns / 5, 640 * k * P.ns / 5, gl, .38 + Math.sin(t * 1.3) * .04)
    c.globalAlpha = 1
    dune(h * .83, 30, mix(A.d[2], B.d[2]), 5, 0)
    const main = c
    if (ca < 1) {
      const L = STAR.lay ||= document.createElement("canvas")
      if (L.width !== c.canvas.width || L.height !== c.canvas.height) Object.assign(L, {width: c.canvas.width, height: c.canvas.height})
      c = L.getContext("2d")
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.clearRect(0, 0, L.width, L.height)
      c.setTransform(main.getTransform())
    }
    for (let i = 0; i < 14; i++) {
      const p = (t * .18 + i / 14) % 1, x = nx - 40 * k + Math.sin(i * 7.3 + t * .6) * 130 * k, y = ny - 120 * k - p * 360 * k
      c.globalAlpha = Math.sin(p * PI) * .9
      c.fillStyle = "#dfe9ff"
      c.beginPath()
      c.arc(x, y, (1.5 + i % 3) * k, 0, PI * 2)
      c.fill()
    }
    c.globalAlpha = 1
    c.save()
    c.translate(P.rx, h * .86 - lift)
    c.scale(5.4 * k, 5.4 * k)
    RAHAF.draw(c, P.r)
    c.restore()
    c.save()
    c.translate(nx, ny)
    c.scale(P.ns * k, P.ns * k)
    NAJM.draw(c, P.n)
    c.restore()
    if (c !== main) {
      c = main
      c.save()
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.globalAlpha = ca
      c.drawImage(STAR.lay, 0, 0)
      c.restore()
    }
    c.restore()
    c.restore()
    const v = c.createRadialGradient(w / 2, h / 2, h * .4, w / 2, h / 2, Math.max(w, h) * .62)
    v.addColorStop(0, "rgba(0,0,0,0)")
    v.addColorStop(1, "rgba(0,0,0,.6)")
    c.fillStyle = v
    c.fillRect(0, 0, w, h)
  },
  build(id) {
    const R = STAR.rooms[id]
    if (R.m) return R
    if (R.way) STAR.pave(R)
    STAR.dress(id, R)
    const w = Math.max(...R.o.map(o => o[1])) + 2, m = Array.from({length: 15}, () => Array(w).fill("."))
    R.g.forEach(([c0, top], i) => {
      const c1 = i + 1 < R.g.length ? R.g[i + 1][0] : w
      for (let c = c0; c < c1; c++) {
        if (top < 0) m[14][c] = "^"
        else for (let r = top + 1; r < 15; r++) m[r][c] = "#"
      }
    })
    for (const [r, c0, c1] of R.p) for (let c = c0; c <= c1; c++) m[r][c] = "="
    const top = c => { for (let r = 0; r < 15; r++) if (m[r][c] === "#") return r; return 15 }
    R.things = R.o.map(([k, c, r, id]) => ({k, c, r: r ?? (STAR.foes[k]?.air ? Math.max(3, top(c) - 4) : top(c) - 1), id}))
    if (R.wall?.includes("l")) for (let r = 0; r < 15; r++) m[r][0] = "#"
    if (R.wall?.includes("r")) for (let r = 0; r < 15; r++) m[r][w - 1] = "#"
    Object.assign(R, {m, w})
    return R
  }
}

GAMES.rahaf = ({view, award, opt = {}, load, save, L, raw, ctl}) => {
  const T = STAR.T, G = 2300, JUMP = 900, RUN = 290, PI = Math.PI, set = store.get("rahaf:set", {shake: 1, speed: 1, hints: 1})
  const slot = opt.slot || 1
  const kept = load("slot" + slot), S = structuredClone(opt.ready ? STAR.ready(opt.diff) : opt.plus && kept ? STAR.again(kept, opt.diff) : !opt.fresh && kept || STAR.fresh(opt.diff ?? 1)), lap = Math.min(4, S.loop || 0), duel = STAR.trials.find(q => q.id === opt.trial)
  S.ch ||= 1
  STAR.reopen(S)
  if (opt.dlc) Object.assign(S, {room: "peak3", bench: null, trips: 1, away: 1})
  if (opt.ready) S.trips = 1
  if (STAR.rooms[S.room].ch < S.ch && !S.away) Object.assign(S, {room: STAR.first[S.ch], bench: null})
  const D = [{hp: 7, sp: .8, thorn: 1, hard: 1, fee: 1}, {hp: 5, sp: 1, thorn: 1, hard: 1, fee: 2}, {hp: 4, sp: 1.25, thorn: 2, hard: 1, fee: 3}, {hp: 3, sp: 1.4, thorn: 2, hard: 1.4, fee: 5}][S.diff]
  S.sk ||= {}
  if (duel?.id === "one") S.sk = {}
  S.pts ??= (S.ch - 1) * 40
  if (!S.seen) {
    S.seen = {}
    for (let i = 1; i <= S.ch; i++) for (const id of STAR.chain(i)) {
      if (id === S.room) break
      S.seen[id] = [0, STAR.build(id).w - 1]
    }
  }
  S.q ||= {}
  S.q.star ||= {}
  if (S.sk.heart) D.hp++
  D.hp += Object.keys(S.gift || {}).length
  if (S.q.salem === 2) D.hp++
  STAR.trying = null
  if (S.q.noura === 2 && !S.q.worn) S.q.worn = 1, STAR.wear.put("r", "scarf", "red")
  STAR.wear.fit()
  if (duel) Object.assign(S, {bench: null, light: 0, hp: 0})
  if (duel?.id === "one") D.hp = 1
  S.hp ||= D.hp
  if (S.ch > 2 || duel) S.f.dash = 1
  if (S.ch > 3) S.f.climb = 1
  const g = {score: ""}, fx = sparks(), sky = seeded(9), stars = Array.from({length: 240}, () => [sky(), sky() * .75, sky() * 1.6 + .3, sky() * 6])
  let A = null, cam = null, room, foes = [], p, t = 0, shake = 0, fade = 1, fadeTo = null, banner = null, talk = null, picked = 0, end = 0, hurtCount = 0, prev = {}, najm = null, boss = null, balls = [], cue = 0, chap = null, streak = -1, flash = 0, step = 0, safe = null, lock = 0, healT = 0, plats = [], strikes = [], gust = 0, stop = 0, combo = 0, calmAt = 0, wardAt = 0, idle = 0, rest = null, cuts = [], bits = [], gems = [], waves = [], panel = null, held = 0, tell = 0, got = 0, cine = null, roll = null
  loadSounds().then(() => { A = speakers() })
  const play = (n, o = {}) => A?.play(n, {dry: true, ...o})
  let demo = 0, rested = 0, trial = null, owe = 0, spark = 0, ult = null
  const keep = () => {
    if (demo || duel) return
    save("slot" + slot, S)
    for (const i of STAR.wear.earn([S])) toast(icon("user"), L(...i.n), L("انفتحت لك، وتلقاها في التخصيص من قائمة اللعبة", "Unlocked, find it under Customize in the game menu"))
  }
  const swish = (k = 1) => {
    if (!A) return
    const n = A.play("noise", {vol: 0, dry: true}), t0 = sound().currentTime
    n.f.frequency.setValueAtTime(3400 * k, t0)
    n.f.frequency.exponentialRampToValueAtTime(600, t0 + .15)
    n.g.gain.setValueAtTime(.0001, t0)
    n.g.gain.linearRampToValueAtTime(.07 / k, t0 + .025)
    n.g.gain.exponentialRampToValueAtTime(.0001, t0 + .17)
    setTimeout(() => n.stop(.01), 220)
  }
  const ting = (f, v, at = 0) => {
    A?.tone(f, .4, v, "sine", f * .99, at)
    A?.tone(f * 1.5, .25, v * .4, "sine", f * 1.49, at)
  }
  const smack = big => {
    if (!A) return
    const n = A.play("noise", {vol: 0, dry: true}), t0 = sound().currentTime
    n.f.frequency.setValueAtTime(big ? 1500 : 1100, t0)
    n.f.frequency.exponentialRampToValueAtTime(180, t0 + .09)
    n.g.gain.setValueAtTime(big ? .34 : .22, t0)
    n.g.gain.exponentialRampToValueAtTime(.0001, t0 + (big ? .15 : .1))
    setTimeout(() => n.stop(.01), 200)
    A.tone(big ? 130 : 170, big ? .18 : .11, big ? .2 : .12, "sine", 55)
    play("cloth", {vol: big ? .3 : .18, rate: .75 + Math.random() * .1})
  }
  const thud = v => A?.tone(160, .12, v, "sine", 80)
  let vox = null, said = null
  const hush = () => {
    if (!said) return
    const a = sound()
    said.gain.setTargetAtTime(0, a.currentTime, .03)
    said = null
  }
  const speak = ([who, ar, en]) => {
    hush()
    const text = L(ar, en)
    if (!who || !text || !conf.sfx) return
    const a = sound()
    vox ||= Promise.all(Object.entries(RVOX).map(async ([k, l]) => [k, await Promise.all(l.map(async ([b, d]) => [await a.decodeAudioData(Uint8Array.from(atob(b), q => q.charCodeAt(0)).buffer), d]))])).then(Object.fromEntries)
    vox.then(V => {
      if (!V[who]) return
      if ((talk?.cur?.[1] ?? cine?.line ?? rest?.line) !== ar) return
      const g = a.createGain(), set = V[who], ask = /[؟?]$/.test(text), n = Math.max(2, Math.min(5, Math.round(text.length / 11)))
      g.gain.value = conf.voice / 10 * (who === "r" ? .5 : .55)
      g.connect(master)
      said = g
      let at = a.currentTime + .03, last = -1
      for (let i = 0; i < n; i++) {
        let j = Math.floor(Math.random() * set.length)
        if (j === last) j = (j + 1) % set.length
        last = j
        const [buf, d] = set[j], src = a.createBufferSource(), rate = (who === "r" ? .97 : .97) + Math.random() * .07 + (i === n - 1 ? ask ? .07 : -.05 : 0)
        src.buffer = buf
        src.playbackRate.value = rate
        src.connect(g)
        src.start(at)
        at += d / rate + (who === "r" ? .025 : .05)
      }
    })
  }
  const tile = (c, r) => {
    if (r < 0) return "."
    if (r > 14) return "#"
    if (c < 0) return room.l ? room.m[r][0] : "#"
    if (c >= room.w) return room.r ? room.m[r][room.w - 1] : "#"
    return room.m[r][c]
  }
  const solid = (c, r) => tile(c, r) === "#"
  const prey = e => !e.dead && e.st !== "under", pace = () => D.sp * (1 + lap * .06) * (room.ch > 6 ? 1.12 : 1)
  const beast = o => ({k: o.k, ...STAR.foes[o.k], sp: STAR.den.homes[room.theme || "desert"][o.k], hp: Math.round(STAR.foes[o.k].hp * D.hard * (1 + lap * .25) * (room.ch > 6 ? 1.5 : 1)), x: o.c * T + T / 2, y: (o.r + 1) * T, y0: (o.r + 1) * T, x0: o.c * T, vx: 70 * D.sp, vy: 0, hit: 0, t: Math.random() * 6, dead: 0, st: STAR.foes[o.k].st || "walk", cd: 1 + Math.random(), q: 0, dir: 1})
  const enter = (id, from) => {
    S.room = id
    rest = null
    idle = 0
    S.away = STAR.rooms[id].ch < S.ch ? 1 : 0
    tune("rahaf" + STAR.rooms[id].ch)
    S.pts += gems.length
    gems = []
    cuts = []
    bits = []
    waves = []
    room = STAR.build(id)
    cam = ult = null
    cue = 0
    foes = room.things.filter(o => STAR.foes[o.k]).map(beast)
    plats = (room.mv || []).map(([r, c, w, dx, dy, per]) => ({x: c * T, y: r * T, x0: c * T, y0: r * T, w: w * T, dx: dx * T, dy: dy * T, per, t: 0})).concat((room.x || []).map(([r, a, z]) => ({x: a * T, y: r * T, w: (z - a + 1) * T, crumb: 1, fall: 0})))
    balls = []
    strikes = []
    boss = null
    gust = 0
    const s = room.things.find(o => o.k === from) || room.things.find(o => o.k === "S" || o.k === "L"), [x, y] = from === "bench" ? [S.bench.x, S.bench.y] : [s.c * T + T / 2, (s.r + 1) * T]
    p = {x, y, vx: 0, vy: 0, w: 22, h: 62, face: from === "R" ? -1 : 1, ground: 0, coy: 0, buf: 0, atk: 0, cd: 0, dir: "f", inv: 0, hits: new Set(), heal: 0}
    safe = [x, y]
    if (najm) Object.assign(najm, {x: x - 50, y: y - 60})
    banner = {text: room.n, t: 0}
    fade = 1
  }
  const say = (lines, then) => talk = {q: [...lines], cur: null, n: 0, pick: 0, next() {
    this.cur = this.q.shift() || null
    this.n = this.pick = 0
    this.cur ? speak(this.cur) : hush()
    if (!this.cur) {
      talk = null
      lock = .25
      then?.()
    }
  }}
  const R_ = (ar, en) => ["r", ar, en], N_ = (ar, en) => ["n", ar, en], X_ = (ar, en) => ["", ar, en]
  const kn = a => touchy() ? STAR.tname[a][L(0, 1)] : STAR.kname(STAR.bind()[a][0])[L(0, 1)]
  const touch = STAR.touch(raw, L)
  const chapter = (i, mid) => {
    if (i > 1 && S.trips === 0 && S.diff) award(16)
    S.trips = 0
    S.ch = i
    if (i > 1) Object.assign(S, {bench: null, hp: D.hp})
    chap = {i, t: 0, mid}
    hush()
    keep()
  }
  const FLOOR = 14 * T
  const reach = () => {
    const f = p.face, far = S.sk.long ? 18 : 0
    return p.dir === "u" ? rect(p.x - 34, p.y - 130 - far, p.x + 34, p.y - 50) : p.dir === "d" ? rect(p.x - 32, p.y - 10, p.x + 32, p.y + 60 + far) : S.sk.storm && p.n === 2 ? rect(p.x - 72 - far, p.y - 74, p.x + 72 + far, p.y - 4) : rect(Math.min(p.x - f * 4, p.x + f * (68 + far)), p.y - 70, Math.max(p.x - f * 4, p.x + f * (68 + far)), p.y - 6)
  }
  const live = () => p.atk > 0 && 1 - p.atk / p.len > .2 && 1 - p.atk / p.len < .62
  const power = () => (S.sk.edge ? 1.5 : 1) * (p.fury ? 2 : 1) * (S.sk.bond && S.hp === 1 ? 2 : 1) * (p.dir === "f" && p.n === 2 ? S.sk.heavy ? 2.5 : 1.5 : 1)
  const blow = (x, y, dir, big, col) => {
    stop = ult ? 0 : big ? .11 : .055
    shake = Math.max(shake, big ? .3 : .12)
    if (!ult) {
      S.light = Math.min(99, S.light + (S.sk.glean ? 1.5 : 1) * 11)
      feed(S.sk.charge ? 8.4 : 5.6)
    }
    smack(big)
    cuts.push({x, y, t: 0, a: p.dir === "f" ? [.5, -.6, .9][p.n] * dir : Math.PI / 2 + .3, r: big ? 62 : 44})
    for (let i = 0; i < (big ? 16 : 9); i++) bits.push({x, y, vx: dir * (90 + Math.random() * 330), vy: -60 - Math.random() * 260, r: 1.5 + Math.random() * 3, l: .5 + Math.random() * .5, col: i % 3 ? col : "#e8dcc4", a: Math.random() * 6})
  }
  const drop = (x, y, n) => {
    if (!trial) for (let i = 0; i < n; i++) gems.push({x, y, vx: (Math.random() - .5) * 260, vy: -160 - Math.random() * 180, t: -.1 * Math.random()})
  }
  const feed = n => {
    if (!najm || duel?.id === "one" || S.nur >= 100) return
    S.nur = Math.min(100, (S.nur || 0) + n)
    if (S.nur < 100) return
    ;[988, 1318, 1976].forEach((q, i) => ting(q, .03, .08 * i))
    if (!S.f.ult) banner = {text: [`نور نجم جاهز، ${touchy() ? "اضغط زر النور" : "اضغط " + kn("ult")}`, `Najm's light is ready, ${touchy() ? "tap Light" : "press " + kn("ult")}`], t: 0}
    S.f.ult = 1
  }
  const cast = () => {
    const far = e => Math.hypot(e.x - p.x, e.y - p.y), side = e => (e.x - p.x) * p.face > 0 ? 0 : 1e4, e = boss && boss.st !== "die" ? boss : foes.filter(e => prey(e) && far(e) < 620).sort((a, b) => far(a) + side(a) - far(b) - side(b))[0]
    if (e) p.face = Math.sign(e.x - p.x) || p.face
    S.nur = 0
    banner = null
    ult = {t: 0, face: p.face, a: 0, tick: 0, sk: S.sk, len: STAR.ult.len(S.sk), rank: STAR.skills.at(-1).l.filter(([k]) => S.sk[k]).length, e}
    Object.assign(p, {vx: 0, vy: 0, atk: 0, dash: 0, heal: 0, inv: 0, cling: 0})
    rest = null
    idle = healT = 0
    if (S.sk.mercy) S.hp = Math.min(D.hp, S.hp + 2)
    play("cloth", {vol: .35, rate: .7})
    A?.tone(196, 1, .05, "sine", 784)
    A?.tone(294, 1, .03, "triangle", 1176)
  }
  const blaze = dt => {
    const was = ult.t, W = STAR.ult.wind, u = ult, foe = e => ({x: e.x, y: e.y - (e.h || e.M.h) / 2})
    u.t += dt
    if (u.t < W) {
      if (u.e && Math.abs(u.e.x - p.x) > 12) u.face = p.face = Math.sign(u.e.x - p.x)
      return u.a = u.e ? STAR.ult.aim(u, p, foe(u.e)) : 0
    }
    if (was < W) {
      flash = .55
      shake = .45
      play("boom", {vol: .45, rate: 1.25})
      A?.tone(1568, u.len, .022, "sine", 1480)
      A?.tone(98, u.len, .06, "sawtooth", 82)
    }
    if (u.t < W + u.len) {
      shake = Math.max(shake, .14)
      if (u.e?.dead || u.e?.st === "die") u.e = foes.find(e => prey(e) && (e.x - p.x) * u.face > 0 && Math.abs(e.x - p.x) < 620)
      if (u.e) u.a += Math.max(-dt * 1.3, Math.min(dt * 1.3, STAR.ult.aim(u, p, foe(u.e)) - u.a))
      const half = STAR.ult.wide(S.sk), n = STAR.ult.hit(S.sk)
      balls = balls.filter(q => q.hook || !STAR.ult.inside(u, p, {x0: q.x - 8, x1: q.x + 8, y0: q.y - 8, y1: q.y + 8}, half))
      if ((u.tick -= dt) > 0) return
      u.tick = .15
      for (const e of foes) if (prey(e) && STAR.ult.inside(u, p, body(e), half)) strikeFoe(e, n, u.face)
      if (boss && boss.st !== "die" && boss.M.open(boss) && STAR.ult.inside(u, p, bulk(boss), half)) wound(boss, n)
    } else if (was < W + u.len && S.sk.nova) {
      flash = .6
      shake = .5
      play("boom", {vol: .4, rate: 1.6})
      balls = balls.filter(q => q.hook)
      for (const e of foes) if (prey(e) && Math.hypot(e.x - p.x, e.y - p.y) < 420) strikeFoe(e, 3, Math.sign(e.x - p.x) || 1, 1)
      if (boss && boss.st !== "die" && boss.M.open(boss) && Math.hypot(boss.x - p.x, boss.y - p.y) < 480) wound(boss, 3)
    }
    if (u.t > W + u.len + .6) ult = null, p.inv = Math.max(p.inv, 1)
  }
  const bulk = b => rect(b.x - b.M.w / 2, b.y - b.M.h, b.x + b.M.w / 2, b.y)
  const wound = (b, n) => {
    b.hp -= n
    b.hit = .12
    blow(b.x, b.y - b.M.h / 2, p.x < b.x ? 1 : -1, 0, "#8f9ac8")
    crack(b)
  }
  const crack = b => {
    if (b.hp <= 0) {
      Object.assign(b, {st: "die", t: 0})
      balls = []
      strikes = []
      gust = 0
      shake = .6
      flash = .7
      ;[660, 880, 1175, 1568].forEach((q, i) => ting(q, .035, .09 * i))
    } else if (!b.rage && b.hp <= b.max / 2) {
      b.rage = 1
      shake = .6
      flash = .5
      thud(.16)
      A?.tone(150, .8, .06, "triangle", 70)
    }
  }
  const strikeFoe = (e, n, dir, big) => {
    e.hp -= n
    e.hit = big ? .42 : .24
    e.flash = .01
    e.vx = dir * (big ? 400 : 230) * (e.heavy ? .15 : 1)
    if (e.air) e.vy = p.dir === "d" ? 200 : -130
    else if (big && e.ground && !e.heavy) e.vy = -240
    e.push = dir
    if (big && !e.heavy) Object.assign(e, {st: "walk", q: 0, cd: Math.max(e.cd, .9)})
    blow(e.x, e.y - e.h / 2, dir, big, STAR.den.skin(e.sp))
    if (e.hp > 0) return
    if (!trial) S.kin = {...S.kin, [e.k]: (S.kin?.[e.k] || 0) + 1}
    Object.assign(e, {dead: 1, gone: 0, flash: 0, vx: dir * (big ? 420 : 280), vy: big ? -380 : -280})
    stop = .1
    ;[880, 1175].forEach((q, i) => ting(q, .018, .05 + .07 * i))
    fx.add(e.x, e.y - e.h / 2, 18, STAR.den.skin(e.sp), 180, .6, 4)
    drop(e.x, e.y - e.h / 2, STAR.worth[e.k] + (S.sk.luck ? 1 : 0))
    if (S.sk.fury) p.fury = 1
    if (S.sk.soul && (S.kills = (S.kills || 0) + 1) % 8 === 0 && S.hp < D.hp) {
      S.hp++
      fx.add(p.x, p.y - 40, 20, "#ffd0e0", 150, .8, 3)
      play("bell", {vol: .3, rate: 1.5})
    }
  }
  const kit = {
    T, G, FLOOR, fx, L,
    get sp() { return pace() },
    get wide() { return room.w * T },
    burst: e => {
      Object.assign(e, {dead: 1, gone: 2})
      shake = Math.max(shake, .35)
      play("boom", {vol: .3, rate: 1.5})
      fx.add(e.x, e.y - 14, 46, "#ff9a4a", 380, .7, 5)
      fx.add(e.x, e.y - 14, 20, "#fff0b0", 240, .4, 3)
      drop(e.x, e.y - 20, STAR.worth.x)
      if (Math.hypot(e.x - p.x, e.y - p.y) < 104) hurt(1, e.x)
    },
    get p() { return p },
    get t() { return t },
    shot: o => { const q = {g: G * .7, r: 11, life: 6, col: "#a8875c", ...o}; balls.push(q); return q },
    strike: o => strikes.push({y: FLOOR, t: -o.warn, ...o}),
    wave: (x, v, col, k = 1) => kit.shot({x, y: FLOOR - 16 * k, vx: v, vy: 0, g: 0, life: 4, r: 16 * k, wave: 1, col}),
    go: (st, o) => Object.assign(boss, {st, t: 0, ...o}),
    jolt: v => shake = Math.max(shake, v),
    push: v => gust = v,
    hb: () => live() ? reach() : null,
    tone: (...a) => A?.tone(...a),
    thud: v => thud(v), ting: (...a) => ting(...a), swish: () => swish(),
    move: (...a) => move(...a), solid: (...a) => solid(...a), tile: (...a) => tile(...a), rect: (...a) => rect(...a), overlap: (...a) => overlap(...a), glow: (...a) => glow(...a), rows: (...a) => rows(...a), backdrop: (...a) => backdrop(...a),
    eyes: (c, x, y, gap, r, rgb) => {
      for (const s of gap ? [-1, 1] : [0]) {
        glow(c, x + s * gap, y, r * 4.4, "rgba(" + rgb + ",A)", .8)
        disc(c, x + s * gap, y, r, "rgb(" + rgb + ")")
        disc(c, x + s * gap, y, r * .45, "#fff6e0")
      }
    }
  }
  const wakeBoss = bd => {
    const M = STAR.boss[bd.kind], lo = bd.min * T + 40, hi = (bd.max ?? room.w - 2) * T - 20, hp = Math.round(M.hp * [.7, 1, 1.3, 1.6][S.diff] * (1 + lap * .2))
    boss = {x: Math.max(lo, Math.min(hi, p.x + 300)), vx: 0, vy: 0, t: 0, n: -1, hit: 0, hp, max: hp, lo, hi, bd, M}
    boss.clean = hurtCount
    M.start(boss)
    banner = {text: bd.n, t: 0}
  }
  const bossStep = dt => {
    const b = boss, M = b.M
    b.t += dt
    b.hit -= dt
    if (b.st === "die") {
      if ((b.dust = (b.dust || 0) - dt) <= 0) { b.dust = .05; fx.add(b.x + (Math.random() - .5) * 100, b.y - 40 - Math.random() * 70, 4, "#cfd8ff", 180, .8, 4) }
      if (b.t > 1.8) {
        const bd = b.bd
        boss = null
        S.f[bd.flag] = 1
        S.falls = 0
        S.light = 99
        drop(b.x, b.y - 60, STAR.worth[bd.kind] || STAR.worth.boss)
        if (!duel && /^b_(glass|fire)$/.test(bd.flag) && !S.gift?.[bd.flag]) {
          S.gift = {...S.gift, [bd.flag]: 1}
          S.hp = ++D.hp
          banner = {text: ["زاد لرهف قلب دايم", "Rahaf gains one heart for good"], t: -1}
        }
        if (bd.aw != null) award(bd.aw)
        if (S.diff && b.clean === hurtCount) award(15)
        if (S.diff === 3) award(18)
        keep()
        duel || say(bd.after)
      }
      return
    }
    M.step(b, dt, kit)
    b.x = Math.max(b.lo - 60, Math.min(b.hi + 60, b.x))
    const area = rect(b.x - M.w / 2, b.y - M.h, b.x + M.w / 2, b.y)
    const sword = live() && !p.hits.has(b) && overlap(reach(), area), gale = waves.find(q => !q.hits.has(b) && overlap(q, area)), rip = S.sk.pierce && p.dash > 0 && !p.rip.has(b) && overlap(body(p), area)
    if (M.open(b) && (sword || gale || rip)) {
      const dir = p.x < b.x ? 1 : -1, big = sword && p.dir === "f" && p.n === 2
      if (sword) p.hits.add(b)
      else if (gale) gale.hits.add(b)
      else p.rip.add(b)
      b.hp -= (/^(down|stuck|land|rest|tired|stunned)$/.test(b.st) ? 2 : 1) * (sword ? power() : 1)
      if (sword) p.fury = 0
      b.hit = .12
      blow(sword ? Math.max(area.x0 + 14, Math.min(area.x1 - 14, p.x + p.face * 50)) : b.x, Math.max(area.y0 + 12, Math.min(area.y1 - 12, p.y - 40)), dir, big, "#8f9ac8")
      if (sword && p.dir === "d") { p.vy = -JUMP * .85; p.atk = Math.min(p.atk, p.len * .37); p.dashed = 0; p.air2 = 0 }
      else if (sword && p.dir === "f") p.vx -= p.face * 200
      crack(b)
      if (b.st === "die") return
    }
    if (M.touch(b) && overlap(body(p), rect(area.x0 + 10, area.y0 + 10, area.x1 - 10, area.y1))) hurt(1, b.x)
  }
  const goto = (n, intro) => chapter(n, () => { enter(STAR.first[n], "S"); banner = null; intro && say(intro) })
  const BOSS = {
    crater: {n: ["ظل الكثيب", "Shade of the Dune"], kind: "worm", flag: "boss", need: "met", at: 0, min: 10, nx: 19.5, max: 32, aw: 3,
      cue: [N_("رهف، فيه شي يتحرك تحت الرمل", "Rahaf, something is moving under the sand"), R_("وراي يا نجم، لا تقرّب", "Stay behind me, Najm, do not come close")],
      after: [N_("كان يبي نوري، صح؟", "It wanted my light, didn't it?"), R_("ما راح أخلي أحد ياخذه منك", "I will not let anyone take it from you"), N_("نوري مو لي بس، هو للسما", "My light is not only mine, it belongs to the sky"), R_("أجل خلنا نرجعه لها، البير قريب", "Then let us take it back to her, the well is close")]},
    deep: {n: ["حارس البير", "Warden of the Well"], kind: "mask", flag: "b_deep", at: 16, min: 16,
      cue: [X_("الأرض ترجف، والكريستال يطفي واحد ورا الثاني", "The ground shakes, and the crystals go dark one by one"), N_("هذا الحارس، يحرس الطريق من مئات السنين", "This is the warden, it has guarded the road for hundreds of years"), R_("وبيخلينا نمر، غصب عنه", "And it will let us pass, like it or not")],
      after: [N_("الطريق فوق، أحس فيه هوا", "The road goes up, I can feel the air"), R_("يلا، قبل لا يصحى غيره", "Come on, before another one wakes")]},
    salt3: {n: ["سجّان الملح", "The Salt Jailer"], kind: "jailer", flag: "b_salt", at: 4, min: 4,
      cue: [X_("من تحت الملح يطلع جسم أبيض طويل", "A long white body rises from beneath the salt"), N_("هذا اللي يحبس النجوم", "This is the one who cages the stars"), R_("ما راح تحبس هذي النجمة", "You will not cage this star")],
      after: [N_("تعبت يا رهف، نوري صار أخف", "I am tired, Rahaf, my light is fainter"), R_("اتكي علي، باقي شوي", "Lean on me, it is not much further")]},
    oasis3: {n: ["السراب", "The Mirage"], kind: "mirage", flag: "b_oasis", at: 4, min: 4,
      cue: [X_("الموية تتموج، ويطلع منها شي يشبه الرمل والموج", "The water ripples, and something like sand and waves rises from it"), R_("هذا مو حقيقي، صح؟", "This is not real, is it?"), N_("حقيقي بما يكفي إنه يأذيك", "Real enough to hurt you")],
      after: [N_("صرت أشوف من خلالي يا رهف", "I can see through myself now, Rahaf"), R_("لا تقول كذا", "Do not say that"), N_("بس صدق، يدي صارت شفافة", "But it is true, my hand is see-through")]},
    storm3: {n: ["قلب العاصفة", "Heart of the Storm"], kind: "storm", flag: "b_storm", at: 4, min: 4,
      cue: [X_("الريح تلف حول نفسها، وفي نصها عيون تلمع", "The wind spins around itself, and eyes shine at its center"), N_("هي اللي تطفي النجوم", "It is the one that puts out the stars"), R_("مو الليلة", "Not tonight")],
      after: [X_("هدت الريح، وبان الجبل الأبيض قدامهم", "The wind falls quiet, and the White Mountain appears before them"), N_("هناك، أشوف أهلي", "There, I can see my family")]},
    gate: {n: ["آكل النجوم", "The Star Eater"], kind: "eater", flag: "b_gate", at: 3, min: 3, aw: 8,
      cue: [X_("ظلام كبير ينزل من السما، وبين ريشه نجوم ما لها صوت", "A great darkness comes down from the sky, with silent stars caught in its feathers"), N_("هو اللي طيّحني يا رهف", "It is the one that made me fall, Rahaf"), R_("أجل هذي آخر نجمة يحاول ياخذها", "Then this is the last star it will ever try to take")],
      after: [X_("انفتح ريشه، وطارت منه كل النجوم اللي بلعها", "Its feathers open, and every star it swallowed flies free"), N_("شوفي السما يا رهف، رجعت كلها", "Look at the sky, Rahaf, they are all back"), R_("باقي إنت", "All but you")]}
  }
  Object.assign(BOSS, STAR.lords(R_, N_, X_))
  const ENDS = {south: ["نهاية الأراضي الثلاث", "The Three Lands Ending"], send: ["نهاية الذكرى", "The Memory Ending"], rise: ["نهاية السما", "The Sky Ending"], stay: ["نهاية النجمة اللي بقت", "The Star That Stayed"]}
  const finale = (k, lines, aw) => {
    tune({stay: "rahaf1", send: "rahafbye"}[k] || "rahafend")
    say(lines, () => {
      S.f.done = k
      keep()
      cine = {k, aw, t: 0, x: p.x, y: p.y, nx: najm.x, ny: najm.y}
      p.face = 1
    })
  }
  const STORY = {
    mural: () => say([R_("فيه كتابة قديمة على الجدار", "There is old writing on the wall"), X_("«النجمة اللي تطيح، ترجع من راس الجبل الأبيض في ليلة ما فيها قمر»", "\u00abA star that falls returns from the top of the White Mountain, on a night without a moon\u00bb"), N_("الجبل الأبيض؟ شفته من فوق، بعيد مرة", "The White Mountain? I saw it from above, it is very far"), R_("بعيد أو قريب، بنوصله", "Far or near, we will reach it")]),
    ch2end: () => say([X_("فوق الدرج القديم نور أبيض، وريحة ملح", "Above the old stairs, a white light and the smell of salt"), N_("أحس بنجمة ثانية قريبة", "I can feel another star nearby")], () => goto(3)),
    salt_in: () => say([X_("مدينة بيضا كلها ملح، والريح فيها تصفّر", "A white city made of salt, the wind whistling through it"), N_("أحس بنجمة ثانية هنا، تبكي", "I can feel another star here, crying"), R_("نجمة ثانية؟ وين؟", "Another star? Where?"), N_("في السوق، محبوسة", "In the market, locked away")]),
    cage: () => say([X_("في نص السوق قفص من ملح، وداخله نجمة صغيرة نورها يرجف", "In the middle of the market is a cage of salt, and inside a small star with a trembling light"), R_("مين حبسك هنا؟", "Who locked you in here?"), N_("إذا كسرتيه، بيدري السجّان", "If you break it, the jailer will know"), ["r", "", "", [["أكسر القفص", "Break the cage", 1], ["أخليها، ما عندنا وقت", "Leave it, we have no time", 0]]]], () => picked
      ? (S.f.freed = 1, say([X_("انكسر الملح، وطارت النجمة الصغيرة للسما", "The salt cracks, and the little star flies up to the sky"), N_("شفتي؟ رجعت لأهلها", "Did you see? She went back to her family"), R_("وبترجع إنت بعد، أوعدك", "And you will go back too, I promise")], keep))
      : say([N_("معليش يا صغيرة، بنرجع لك", "Forgive us, little one, we will come back for you"), R_("سامحيني", "Forgive me")], keep)),
    ch3end: () => say([X_("ورا البرج طريق أخضر، وريحة موية", "Behind the tower, a green road and the smell of water"), N_("موية؟ بالصحرا؟", "Water? In the desert?"), R_("جدتي كانت تحكي عن واحة تنسّي اللي يشرب منها", "Grandmother told of an oasis that makes you forget")], () => goto(4)),
    oasis_in: () => say([X_("نخل وموية وهوا بارد، كأن الصحرا نست إنها صحرا", "Palms, water and cool air, as if the desert forgot it was a desert"), R_("عطشانة مرة", "I am so thirsty"), N_("انتبهي، أحس المكان هذا غريب", "Be careful, this place feels strange")]),
    spring: () => say([X_("عين موية صافية، وعلى الحجر مكتوب «اشرب وارتاح، وانسَ»", "A clear spring, and on the stone is written \u00abDrink and rest, and forget\u00bb"), R_("حلقي ناشف يا نجم", "My throat is so dry, Najm"), N_("إذا شربتي بتنسين شي، أحس فيها", "If you drink, you will forget something, I can feel it"), ["r", "", "", [["أشرب", "Drink", 0], ["ما أشرب", "Do not drink", 1]]]], () => picked
      ? (S.f.remember = 1, say([R_("بصبر، أبي أتذكر كل شي، حتى العطش", "I will wait, I want to remember everything, even the thirst"), N_("وأنا بتذكرك دايم", "And I will always remember you")], keep))
      : say([X_("شربت رهف، وراح منها صوت أغنية أمها", "Rahaf drinks, and the sound of her mother's song slips away"), R_("كانت فيه أغنية، صح؟ أمي كانت تغنيها", "There was a song, wasn't there? Mother used to sing it"), N_("بغنيها لك أنا، سمعتها من فوق كل ليلة", "I will sing it for you, I heard it from above every night")], keep)),
    ch4end: () => say([X_("ورا الواحة غيم أسود يقرّب", "Beyond the oasis, black clouds draw near"), R_("عاصفة", "A storm"), N_("إذا جت العاصفة وأنا كذا، يمكن أنطفي", "If the storm comes while I am like this, I might go out")], () => goto(5)),
    storm_in: () => say([X_("الريح تشيل الرمل وتضرب فيه الوجه", "The wind lifts the sand and throws it in their faces"), R_("تمسّك فيني يا نجم، ولا تفلتني", "Hold on to me, Najm, and do not let go"), X_("نزل نجم على الأرض، ولف يده حولها من ورى", "Najm comes down to the ground and wraps his arm around her from behind"), N_("مسكتك، وما بفلتك", "I have you, and I will not let go")]),
    tent: () => say([X_("خيمة قديمة مهجورة، وفيها فانوس بدون نار", "An old abandoned tent, with a lantern that has no flame"), N_("رهف، أنا بردان", "Rahaf, I am cold"), ["r", "", "", [["أعطيه نور فانوسي", "Give him my lantern's light", 1], ["أخليه للطريق", "Keep it for the road", 0]]]], () => picked
      ? (S.f.guard = 1, say([X_("حطت رهف الفانوس في يدين نجم، ورجع له شوي من نوره", "Rahaf places the lantern in Najm's hands, and some of his light returns"), N_("دفيت", "I am warm"), R_("والطريق؟", "And the road?"), N_("بضويه لك أنا", "I will light it for you")], keep))
      : say([R_("نحتاجه للطريق يا نجم، اصبر", "We need it for the road, Najm, hold on"), N_("صابر", "I am holding on")], keep)),
    ch5end: () => say([X_("الليلة ما فيها قمر", "There is no moon tonight"), R_("مثل ما كان مكتوب على الجدار", "Just as it was written on the wall")], () => goto(6)),
    peak_in: () => say([X_("الثلج بارد تحت رجولها، والنجوم قريبة كأنها تسمع", "The snow is cold beneath her feet, and the stars are close, as if listening"), N_("كل ما طلعنا، صرت أخف", "The higher we climb, the lighter I become"), R_("أجل تمسّك فيني زين، باقي الدرج", "Then hold on to me tight, only the stairs are left"), N_("ماسك فيك", "I am holding you")]),
    final: () => say([X_("راس الجبل، والسما قريبة لدرجة إن نجم يقدر يلمسها", "The summit, and the sky so close that Najm could touch it"), N_("أسمع أهلي يا رهف، ينادوني", "I can hear my family, Rahaf, they are calling me"), R_("يعني خلاص؟", "So this is it?"), N_("إذا بقيت بطفى، وإذا رحت ما بشوفك", "If I stay I will go out, and if I go I will not see you"), N_("بس القرار لك، إنتي اللي لقيتيني", "But the choice is yours, you are the one who found me"),
      ["r", "", "", [["أرجّعه للسما", "Send him back to the sky", "send"], ["أطلع معه", "Rise with him", "rise"]].concat(S.f.freed && S.f.remember && S.f.guard ? [["أخليه يبقى", "Let him stay", "stay"]] : [])]], () => ({
      send: () => finale("send", [R_("روح يا نجم، أهلك ينتظرونك", "Go, Najm, your family is waiting"), N_("ليه صوتك يرجف؟", "Why is your voice shaking?"), R_("من البرد", "It is the cold"), N_("إنتي ما تعرفين تكذبين يا رهف", "You never learned how to lie, Rahaf"), R_("طيب، خايفة، أول مرة أسوي الصح ويوجعني كذا", "Fine, I am scared. Doing the right thing has never hurt like this"), N_("أقدر أبقى معك لو ليلة وحدة", "I could stay with you, even for one night"), R_("وتنطفي قدام عيني؟ أفقدك وإنت تلمع، ولا أشوفك تنطفي", "And go out before my eyes? I would rather lose you shining than watch you fade"), N_("ومين بيمشي معك وإنتي راجعة؟", "And who will walk with you on the way back?"), R_("فانوسي، وضحكتك اللي حفظتها", "My lantern, and the laugh of yours I know by heart"), N_("قبل لا أروح يا رهف، تعالي", "Before I go, Rahaf, come here")], 5),
      rise: () => finale("rise", [R_("ما بخليك تروح لحالك", "I will not let you go alone"), N_("وأمك؟", "And your mother?"), R_("بتطالع السما وتشوفنا، نجمتين جنب بعض", "She will look at the sky and see us, two stars side by side"), N_("أجل تعالي", "Then come here")], 6),
      stay: () => finale("stay", [N_("رهف، أحس بشي غريب", "Rahaf, I feel something strange"), X_("النجمة اللي فكّتها رهف، والذكرى اللي ما نستها، والنور اللي عطته، كلها رجعت لنجم", "The star Rahaf freed, the memory she kept, and the light she gave, all returned to Najm"), N_("نوري ما عاد يخف", "My light is not fading anymore"), R_("يعني بتبقى؟", "So you will stay?"), N_("ببقى، وكل ليلة نطلع نسلّم على أهلي", "I will stay, and every night we will go up to greet my family")], 7)
    })[picked]())
  }
  Object.assign(STORY, STAR.south({say, goto, R: R_, N: N_, X: X_, close: () => {
    S.ends = {...S.ends, south: 1}
    award(26)
    if (S.diff > 1) award(27)
    keep()
    tune("rahafend")
    fadeTo = () => { end = "south"; rested = 0 }
  }}))
  const onward = () => {
    end = 0
    STAR.reopen(S)
    Object.assign(S, {bench: null, hp: D.hp})
    enter("peak3", "L")
    banner = {text: ["رجعت رهف لليلة اللي قبل القرار", "Rahaf is back on the night before the choice"], t: -1}
    keep()
  }
  const meet = () => say([
    R_("يا ولد، تسمعني؟", "Hey, can you hear me?"),
    N_("وين السما؟ كانت فوقي قبل شوي", "Where is the sky? It was above me a moment ago"),
    R_("السما مكانها، إنت اللي طحت منها", "The sky is where it was. You are the one who fell"),
    N_("كنت فوق مع أهلي، وبعدين صار كل شي بارد", "I was up there with my family, then everything turned cold"),
    R_("إنت طحت مع النجمة؟", "Did you fall with the star?"),
    N_("أنا النجمة نفسها", "I am the star"),
    ["r", "", "", [["تعال معي، البرد هنا يقص", "Come with me, the cold here cuts", 0], ["وش اسمك؟", "What is your name?", 1]]]
  ], () => {
    say([picked ? N_("ما عندي اسم، هناك فوق ما نحتاج أسامي", "I have no name. Up there we need none") : N_("بجي معك، بس وش أقول إذا أحد سألني عن اسمي؟ ما عندي اسم", "I will come with you, but what do I say if someone asks my name? I have none"), R_("دامك طحت من النجوم، بسمّيك نجم", "Since you fell from the stars, I will call you Najm"), N_("نجم؟ عجبني", "Najm? I like it"), N_("بس نوري يخف، أحس إنه يطلع مني شوي شوي", "But my light is fading, I can feel it leaving me little by little"), R_("بنلقى طريق نرجّعك فيه، أوعدك", "We will find a way to send you back. I promise you")], () => {
      S.f.met = 1
      najm = {x: p.x - 50, y: p.y - 60}
      award(1)
      if (!hurtCount) award(2)
      keep()
    })
  })
  const things = k => room.things.filter(o => o.k === k)
  const took = o => o.id === "star" ? S.q.star[S.room] : S.q[o.id]
  const near = (o, d = 70) => Math.abs(o.c * T + T / 2 - p.x) < d && Math.abs((o.r + 1) * T - p.y) < 90
  const tent = () => S.room === "dunes" && S.ch > 1 && near({c: 2, r: 12}, 80)
  const has = who => who === "hessa" ? STAR.tally(S) === 6 : S.q[STAR.folk[who].item]
  const chat = who => {
    const d = STAR.talk[who], st = S.q[who]
    if (st === 2) return say(d.after)
    if (!has(who)) return say(st ? d.wait : d.ask, () => {
      if (!st) banner = {text: ["طلب جديد، تلقاه في الخريطة", "A new request, see it on the map"], t: 0}
      S.q[who] = 1
      keep()
    })
    say(st ? d.done : [...d.ask.slice(0, -1), ...d.done], () => {
      S.q[who] = 2
      if (who === "salem") S.hp = ++D.hp
      if (who === "noura") { STAR.wear.put("r", "scarf", "red"); S.q.worn = 1; drop(p.x, p.y - 70, 20) }
      if (who === "hamad") drop(p.x, p.y - 70, 30)
      keep()
      play("bell", {vol: .5, rate: 1.1})
      fx.add(p.x, p.y - 40, 40, "#ffd27a", 220, 1, 3)
      banner = {text: STAR.folk[who].gives, t: 0}
      if (Object.keys(STAR.folk).every(k => S.q[k] === 2)) award(9)
    })
  }
  const shown = o => o.id !== "south" || S.ends && S.ch < 7
  const interact = () => {
    const b = things("B").find(o => near(o))
    if (b) {
      S.bench = {room: S.room, x: b.c * T + T / 2, y: (b.r + 1) * T}
      S.hp = D.hp
      S.used = 0
      S.fires = {...S.fires, [S.room]: 1}
      keep()
      play("bell", {vol: .5, rate: .8})
      fx.add(S.bench.x, S.bench.y - 20, 30, "#ffc27a", 140, 1, 3)
      banner = {text: ["ارتاحت رهف، وانحفظت رحلتها", "Rahaf rests, and her journey is saved"], t: 0}
      return 1
    }
    if (things("N").some(o => near(o, 110)) && !S.f.met) return meet(), 1
    if (things("Y").some(o => near(o, 55))) return open("board"), 1
    const bd = BOSS[S.room], q = room.things.find(o => (o.k === "Q" || o.k === "M") && near(o, 90) && shown(o) && !S.f["q_" + o.id] && !(bd && !S.f[bd.flag]))
    if (q && room.ch < S.ch && /^ch\d/.test(q.id)) return fadeTo = () => enter(STAR.first[room.ch + 1], "S"), 1
    if (q) {
      if (!/end$|final/.test(q.id)) S.f["q_" + q.id] = 1
      STORY[q.id]()
      return 1
    }
    const gift = things("D").find(o => near(o, 80) && !S.f[o.id || "dash"])
    if (gift) {
      S.f[gift.id || "dash"] = 1
      keep()
      play("bell", {vol: .5, rate: 1.2})
      gift.id
        ? say([X_("مخلب قديم من ملح، ما انكسر من مئات السنين", "An old claw of salt, unbroken for hundreds of years"), N_("أهل المدينة كانوا يطلعون فيه الجدران", "The people of the city used it to climb the walls")], () => banner = {text: ["امسك الجدار، واضغط " + kn("jump") + " عشان تطلع", "Hold the wall and press " + kn("jump") + " to climb"], t: -1})
        : say([X_("ريشة من نور على حجر قديم", "A feather of light on an old stone"), N_("هذي من جناح نجمة، بتخليك أسرع من الريح", "This is from a star's wing, it will make you faster than the wind")], () => banner = {text: ["تعلمت رهف الاندفاع، اضغط " + kn("dash"), "Rahaf learned to dash, press " + kn("dash")], t: 0})
      return 1
    }
    const soul = things("V").find(o => near(o, 60))
    if (soul) return chat(soul.id), 1
    if (things("H").some(o => near(o, 60))) {
      const n = S.q.spat ? 0 : S.q.pets || 0
      say(STAR.humps[n], () => {
        if (S.q.spat) return
        S.q.pets = n + 1
        if (n === 4) { S.q.spat = 1; drop(p.x, p.y - 60, 10) }
        keep()
      })
      return 1
    }
    if (!S.q.dug && things("G").some(o => near(o, 60))) {
      S.q.dug = 1
      keep()
      play("sand2", {vol: .5, rate: .6})
      fx.add(p.x, p.y - 4, 40, "#a8875c", 240, .9, 4)
      say(STAR.buried, () => { drop(p.x, p.y - 60, 40); award(10) })
      return 1
    }
    if (tent()) {
      S.hp = D.hp
      say(STAR.mother, keep)
      return 1
    }
    if (things("W").some(o => near(o, 90))) {
      if (S.ch > 1) return fadeTo = () => enter("under", "S"), 1
      if (!S.f.met) say([R_("بير جدتي القديم، تقول إنه يوصل لتحت الأرض كلها", "Grandmother's old well. She says it reaches under the whole earth")])
      else if (S.f.boss) say([N_("أحس السما تناديني من تحت، غريب صح؟", "I can feel the sky calling from below. Strange, right?"), R_("جدتي تقول كل الطرق القديمة تبدأ من البير", "Grandmother says every old road begins at the well"), N_("إذا نزلنا يمكن ما نرجع الليلة", "If we go down, we may not be back tonight"), R_("أمي بتصحى وتلقى فراشي فاضي", "Mother will wake up and find my bed empty"), R_("بس أمي تعرفني، دايم أرجع", "But Mother knows me, I always come back"), X_("ونزلت رهف مع الحبل القديم، ونجم يضوي لها الطريق", "And Rahaf climbed down the old rope, with Najm lighting the way")], () => {
        award(4)
        chapter(2, () => {
          enter("under", "S")
          banner = null
          say([X_("تحت البير، هوا بارد وريحة مطر قديم", "Below the well, cold air and the smell of old rain"), N_("الحجر هنا يلمع، كأنه يتذكر النجوم", "The stone here shines, as if it remembers the stars"), R_("جدتي قالت إن تحت الرمل مدن نامت قبل لا تولد هي", "Grandmother said cities sleep under the sand, older than she is")])
        })
      })
      return 1
    }
  }
  if (S.f.met) najm = {x: 0, y: 0}
  duel || enter(S.room, S.bench?.room === S.room ? "bench" : "S")
  if (opt.dlc || opt.ready) {
    banner = null
    S.f.q_south = 1
    STORY.south()
  }
  if (!S.f.intro) {
    banner = null
    chapter(1, () => say([X_("الصحرا، ليلة صافية وما فيها غيم", "The desert, on a clear night without a single cloud"), R_("أمي نامت والنار للحين تولّع، بطلع أشوف النجوم شوي", "Mother is asleep and the fire still burns, so I will go look at the stars for a while")], () => { S.f.intro = 1; keep() }))
  }

  const rect = (x0, y0, x1, y1) => ({x0, y0, x1, y1})
  const overlap = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0
  const body = o => rect(o.x - o.w / 2, o.y - o.h, o.x + o.w / 2, o.y)
  const move = (o, dt) => {
    const w = o.w / 2, h = o.h
    o.wall = 0
    o.x += o.vx * dt
    for (let r = Math.floor((o.y - h + 1) / T); r <= Math.floor((o.y - 1) / T); r++) {
      if (o.vx > 0 && solid(Math.floor((o.x + w) / T), r)) { o.x = Math.floor((o.x + w) / T) * T - w - .01; o.vx = 0; o.wall = 1 }
      if (o.vx < 0 && solid(Math.floor((o.x - w) / T), r)) { o.x = (Math.floor((o.x - w) / T) + 1) * T + w + .01; o.vx = 0; o.wall = 1 }
    }
    const before = o.y
    o.y += o.vy * dt
    o.ground = 0
    for (let c = Math.floor((o.x - w + 1) / T); c <= Math.floor((o.x + w - 1) / T); c++) {
      const r = Math.floor(o.y / T)
      if (o.vy >= 0 && (solid(c, r) || tile(c, r) === "=" && before <= r * T + 1 && !o.drop)) { o.y = r * T; o.vy = 0; o.ground = 1 }
      const rt = Math.floor((o.y - h) / T)
      if (o.vy < 0 && solid(c, rt)) { o.y = (rt + 1) * T + h; o.vy = 0 }
    }
  }
  const hurt = (n, from) => {
    if (p.inv > 0 || ult || end || cine || S.sk.pierce && p.dash > 0) return
    if (S.sk.ward && t > wardAt) {
      wardAt = t + 30
      p.inv = 1.2
      stop = .08
      ting(1320, .05)
      return fx.add(p.x, p.y - 34, 34, "#cfe0ff", 260, .6, 3)
    }
    stop = .09
    S.hp -= n
    hurtCount++
    p.inv = 1.2
    p.vx = (p.x < from ? -1 : 1) * 340
    p.vy = -420
    shake = .35
    thud(.12)
    A?.tone(220, .3, .03, "triangle", 150)
    fx.add(p.x, p.y - 40, 16, "#ff9a7a", 180, .5, 3)
    if (S.hp > 0) return
    if (S.sk.again && !S.used) {
      Object.assign(S, {used: 1, hp: Math.ceil(D.hp / 2)})
      p.inv = 2.4
      flash = .6
      fx.add(p.x, p.y - 40, 50, "#ffe7b0", 300, 1, 4)
      play("bell", {vol: .5, rate: .7})
      return banner = {text: ["قامت رهف مرة ثانية", "Rahaf rises once more"], t: 0}
    }
    if (trial) return over(0)
    S.hp = D.hp
    S.light = S.used = S.nur = 0
    S.trips = (S.trips || 0) + 1
    S.falls = Math.min(10, (S.falls || 0) + 1)
    S.pts += gems.length
    gems = []
    const toll = Math.min(S.pts, Math.ceil(D.fee * S.falls * (S.sk.guard ? .5 : 1)))
    boss = null
    S.pts -= toll
    owe = toll
    keep()
    fadeTo = () => {
      enter(S.bench?.room || S.room, S.bench ? "bench" : "S")
      if (toll) banner = {text: [`راحت منك ${STAR.points(toll)}، وكل موتة تكلفك أكثر`, `You lost ${toll === 1 ? "1 point" : toll + " points"}, and each fall costs more`], t: 0}
    }
  }

  const open = k => {
    panel = {k, i: 0, j: 0, ch: room.ch, n: 0, trip: !boss && things("B").some(o => near(o, 90))}
    if (panel.trip) panel.n = Math.max(0, STAR.camps(room.ch, S).findIndex(o => o.id === S.room && Math.abs(o.c * T - p.x) < 130))
    if (k === "board") {
      const i = STAR.skills.findIndex(b => b.l.some(([id]) => !S.sk[id]))
      if (i >= 0) Object.assign(panel, {i, j: STAR.skills[i].l.findIndex(([id]) => !S.sk[id])})
    }
    held = 1
    play("page", {vol: .3, rate: 1.1})
  }
  const shut = () => {
    panel = null
    lock = .25
    play("page", {vol: .2, rate: .9})
  }
  const buy = () => {
    const l = STAR.skills[panel.i].l, id = l[panel.j][0], cost = STAR.cost[panel.j]
    if (S.sk[id]) return
    if (S.pts < cost || panel.j && !S.sk[l[panel.j - 1][0]]) return beepLow()
    S.pts -= cost
    S.sk[id] = 1
    if (id === "heart") S.hp = ++D.hp
    if (STAR.skills.every(b => b.l.every(([k]) => S.sk[k]))) award(17)
    keep()
    play("bell", {vol: .5, rate: 1.1})
    ;[660, 990, 1320].forEach((q, i) => ting(q, .025, .08 * i))
  }
  const beepLow = () => A?.tone(200, .16, .06, "sine", 150)
  const afford = () => STAR.skills.some(b => { const j = b.l.findIndex(([id]) => !S.sk[id]); return j >= 0 && S.pts >= STAR.cost[j] })
  const travel = () => {
    const to = panel.trip && panel.ch && STAR.camps(panel.ch, S)[panel.n]
    shut()
    if (!to) return
    S.bench = {room: to.id, x: to.c * T + T / 2, y: (to.r + 1) * T}
    play("bell", {vol: .4, rate: .9})
    fadeTo = () => { enter(to.id, "bench"); keep() }
  }
  const over = won => {
    if (trial.over) return
    Object.assign(trial, {over: .01, won})
    if (!won) return
    const real = load("slot" + slot), had = real.trial?.[duel.id]
    real.pts = (real.pts || 0) + (trial.paid = had ? Math.ceil(duel.pay / 5) : duel.pay)
    real.trial = {...real.trial, [duel.id]: {t: Math.min(trial.t, had?.t ?? 1e9), d: Math.max(S.diff, had?.d ?? 0)}}
    save("slot" + slot, real)
    play("bell", {vol: .5, rate: 1.2})
    award(duel.cup)
    if (STAR.trials.every(q => q.dlc || real.trial[q.id]?.d > 1)) award(21)
  }
  const ground = c => { for (let r = 3; r < 15; r++) if (solid(c, r)) return r; return 13 }
  const round = () => {
    const l = duel.l?.[trial.n]
    if (duel.rush) {
      enter(l, "L")
      const bd = BOSS[l], c = Math.max(bd.at, bd.min) + 3
      S.f[bd.flag] = 0
      cue = 1
      Object.assign(p, {x: c * T, y: ground(c) * T})
      if (najm) Object.assign(najm, {x: p.x - 40, y: p.y - 40})
      wakeBoss(bd)
    } else if (l) for (const k of l) {
      let c
      do c = 2 + Math.floor(Math.random() * (room.w - 4)); while (Math.abs(c * T - p.x) < 240)
      const e = beast({k, c, r: STAR.foes[k].air ? 7 : ground(c) - 1})
      foes.push(e)
      fx.add(e.x, e.y - 20, 24, STAR.den.skin(e.sp), 160, .8, 4)
    }
  }
  const rally = () => {
    Object.assign(S, {hp: D.hp, light: 0, used: 0, nur: 0})
    ult = null
    trial = {q: duel, n: 0, t: 0, gap: 0}
    waves = []
    if (duel.room) enter(duel.room, duel.room === "arena" ? "S" : "L")
    round()
  }
  const contest = dt => {
    trial.t += dt
    if (duel.limit) return p.x > (room.w - 3) * T ? over(1) : trial.t > duel.limit && over(0)
    if (boss || foes.some(e => !e.dead)) return
    if ((trial.gap += dt) < 1.4) return
    trial.gap = 0
    if (trial.n === duel.l.length - 1) return over(1)
    trial.n++
    if (duel.rush) S.hp = Math.min(D.hp, S.hp + 2)
    duel.rush ? fadeTo = round : round()
  }
  g.back = () => panel && (shut(), 1)
  g.tap = (x, y) => {
    if (talk?.spots?.length) {
      const i = talk.spots.findIndex(q => Math.abs(q - y) < 20)
      if (i < 0) return
      talk.pick = i
    }
    if (!panel) return g.act()
    if (panel.k === "map") {
      const top = STAR.top(view.W, view.H)
      if (y < 110 + top) return g.dir(x < view.W / 2 ? -1 : 1, 0)
      if (!panel.ch) return
      const w = Math.min(view.W - 48, 1000), {s, spots} = STAR.plot(panel.ch, w, view.H - 214 - top), far = STAR.camps(panel.ch, S).map(b => {
        const o = spots.find(o => o.id === b.id)
        return Math.hypot((view.W - w) / 2 + o.x + (b.c + .5) * s - x, 124 + top + o.y + (b.r - .4) * s - y)
      }), n = far.indexOf(Math.min(...far))
      if (n < 0 || far[n] > 60) return
      return n === panel.n ? travel() : panel.n = n
    }
    const o = panel.spots?.find(o => Math.hypot(o.x - x, o.y - y) < 30)
    if (!o) return
    if (o.i === panel.i && o.j === panel.j) return buy()
    Object.assign(panel, {i: o.i, j: o.j})
  }
  g.act = () => {
    if (end) return rested > 1 && !demo && !fadeTo && (fadeTo = onward)
    if (trial?.over) return trial.over > .7 && (fadeTo = rally)
    if (panel) return panel.k === "board" ? buy() : travel()
    if (chap) return chap.t > 1.6 && (chap.t = Math.max(chap.t, 5.7))
    if (roll) return roll.t > 1.2 && (roll.t = Math.max(roll.t, STAR.roll.len(roll.k)[roll.i] - .8))
    if (!talk) return
    const cur = talk.cur
    if (cur && talk.n < L(cur[1], cur[2]).length) return talk.n = 1e4
    if (cur?.[3]) picked = cur[3][talk.pick][2]
    talk.next()
  }
  g.dir = (x, y) => {
    if (panel) {
      const to = L(-x, x)
      if (panel.k === "map") {
        const n = STAR.camps(panel.ch || 1, S).length, ch = Math.max(0, Math.min(S.ch, panel.ch + to))
        if (x && ch !== panel.ch) Object.assign(panel, {ch, n: 0})
        if (y && n) panel.n = (panel.n + y + n) % n
        return
      }
      panel.i = (panel.i + to + STAR.skills.length) % STAR.skills.length
      panel.j = Math.max(0, Math.min(STAR.cost.length - 1, panel.j - y))
      return
    }
    if (talk?.cur?.[3] && y) talk.pick = (talk.pick + y + talk.cur[3].length) % talk.cur[3].length
  }
  g.close = () => { touch(false); hush(); keep() }
  g.hush = hush
  g.demo = () => {
    if (cine || roll || fadeTo) return
    keep()
    demo = 1
    hush()
    talk = chap = boss = panel = null
    end = 0
    Object.assign(S, {ch: 6, room: "peak3", bench: null, hp: 5})
    S.f = {...S.f, intro: 1, fell: 1, met: 1, q_peak_in: 1, b_gate: 1, done: 0}
    najm = {x: 0, y: 0}
    enter("peak3", "S")
    banner = null
    Object.assign(p, {x: 1460, y: 360, vx: 0, vy: 0})
    Object.assign(najm, {x: 1400, y: 320})
    finale("send", [R_("مع السلامة يا نجم", "Goodbye, Najm")], null)
  }
  g.peek = () => ({idling: k => { idle = 9; rest = {...(typeof k === "string" ? {k, len: STAR.idle.len[k]} : STAR.idle.chat(STAR.chats[k])), t: 0, d: rest?.d || p.face, near: !najm, side: -.44, st: rest?.st} }, rest, ult, feed, trial, over, hurt, panel, open, shut, gems, waves, stop, live, S, p, room: S.room, talk, foes, najm, end, boss, chap, cine, roll, plats, balls, strikes, cam, fading: !!fadeTo, warp: (x, y) => Object.assign(p, {x, y, vx: 0, vy: 0})})

  const grip = () => najm && !rest && !boss && !cine && !S.f.done && (room.ch === 5 ? S.f.q_storm_in : room.ch === 6 && S.f.q_peak_in)
  const escort = dt => {
    if (!najm) return
    if (ult) {
      const r = Math.min(1, dt * 9), back = 18
      najm.x += (p.x - ult.face * back - najm.x) * r
      najm.y += (p.y - 17 + Math.sin(t * 3) * 1.5 - najm.y) * r
      najm.low = najm.grip = 0
      return
    }
    if (grip()) {
      najm.grip = Math.min(1, (najm.grip || 0) + dt * 1.3)
      const r = najm.grip >= 1 ? 1 : Math.min(1, dt * 7)
      najm.x += (p.x - p.face * 11 - najm.x) * r
      najm.y += (p.y - najm.y) * r
      return
    }
    najm.grip = 0
    const still = p.ground && Math.abs(p.vx) < 40 && solid(Math.floor(najm.x / T), Math.floor(p.y / T)) && !solid(Math.floor(najm.x / T), Math.floor((p.y - 8) / T)), at = rest && (rest.near ? STAR.idle.pose(rest).n : {x: STAR.idle.pose({...rest, t: .4}).n.x})
    const tx = boss ? (boss.bd.nx ?? boss.bd.at + 3) * T : at ? p.x + at.x * rest.d : talk ? p.x + (Math.sign(najm.x - p.x) || -p.face) * 38 : p.x - p.face * 34, ty = boss ? 330 : at ? p.y : still ? p.y : p.y - 14 + Math.sin(t * 2.4) * 4, go = Math.min(1, dt * (boss ? 3 : 12)), was = najm.x
    najm.x += rest ? Math.sign(tx - najm.x) * Math.min(Math.abs(tx - najm.x), dt * 170) : (tx - najm.x) * go
    najm.y += (ty - najm.y) * go
    najm.low = !boss && (still || rest)
    najm.pace = dt ? (najm.x - was) / dt : 0
    if (rest) rest.near ||= Math.abs(tx - najm.x) < 3
  }
  g.step = dt => {
    t += dt
    S.time += dt
    fx.step(dt)
    shake = Math.max(0, shake - dt)
    flash = Math.max(0, flash - dt * 1.6)
    lock = Math.max(0, lock - dt)
    if (banner) banner.t += dt
    if (chap) {
      chap.t += dt
      if (chap.t >= .8 && chap.mid) {
        const m = chap.mid
        chap.mid = null
        tune("rahaf" + chap.i)
        m()
      }
      if (chap.t >= 6.7) chap = null
      return
    }
    if (fadeTo) {
      fade = Math.min(1, fade + dt * 3)
      if (fade >= 1) { const f = fadeTo; fadeTo = null; f() }
      return
    }
    fade = Math.max(0, fade - dt * 2.5)
    if (cine) {
      const K = STAR.cine[cine.k]
      cine.t += dt
      const ln = K.lines.find(l => cine.t > l[0] && cine.t < l[1])
      if (ln?.[3] !== cine.line) { cine.line = ln?.[3]; ln ? speak(ln.slice(2)) : hush() }
      const P = STAR.cine.pose(cine)
      Z = P.zoom
      const vw = view.W / Z, vh = view.H / Z, k = (Z - 1.5) / 1.6
      cam = {x: cine.x + 8 - vw / 2, y: cine.y - vh * (.62 + k * .1) - Math.min(P.up, 420) * .12}
      if (cine.t < K.len) return
      hush()
      demo || award(cine.aw)
      if (!demo && S.loop) award(22)
      if (!demo && ["send", "rise", "stay"].every(k => k === cine.k || S.ends?.[k])) award(23)
      if (!demo && S.diff > 1) award(19)
      if (!demo && S.diff > 2) award(20)
      roll = {k: cine.k, i: 0, t: 0}
      cine = null
      return
    }
    if (roll) {
      roll.t += dt
      const len = STAR.roll.len(roll.k)
      if (roll.t < len[roll.i]) return
      roll.t = 0
      if (++roll.i < len.length) return
      end = roll.k
      rested = 0
      roll = null
      fadeTune(6)
      Z = 1.5
      cam = null
      return
    }
    Z += ((ult ? ult.t < STAR.ult.wind ? 4.2 : 1.35 : boss ? 1.22 : rest ? 1.95 : 1.5) - Z) * Math.min(1, dt * (ult ? 5 : 1.6))
    if (talk) {
      ult = null
      const who = talk.cur?.[0], mate = STAR.folk[who] ? things("V").find(o => near(o, 160)) : null
      if (p.ground && !grip() && !cue) p.face = (mate ? Math.sign(mate.c * T + T / 2 - p.x) : najm && who && talk.mate !== 1 ? Math.sign(najm.x - p.x) : 0) || p.face
      if (mate) talk.mate = 1
      escort(dt)
      if (!talk.cur) talk.next()
      if (talk) talk.n += dt * [26, 42, 70][set.speed]
      return
    }
    if (end) return rested += dt
    if (trial?.over) return trial.over += dt
    if (panel) {
      const kb = STAR.bind(), pad = [...navigator.getGamepads?.() || []].find(Boolean), now = [...kb.map, ...kb.use, "t:map", "t:use"].some(x => raw[x]) || pad?.buttons[1]?.pressed || pad?.buttons[6]?.pressed
      if (now && !held) shut()
      held = now
      return
    }
    if (ult) {
      blaze(dt)
      if (ult?.t < STAR.ult.wind) {
        escort(dt)
        return follow(dt)
      }
    }
    if (stop > 0) {
      stop -= dt
      dt *= .06
    }
    if (streak >= 0) {
      streak += dt
      if (streak > 1.4 && !S.f.fell) {
        S.f.fell = 1
        flash = 1
        shake = .5
        play("boom", {vol: .5, rate: .7})
        award(0)
        say([R_("يمه! نجمة طاحت ورا الجبل", "Oh! A star just fell behind the ridge"), R_("لازم أشوف وين طاحت", "I have to see where it landed")], keep)
      }
      if (streak > 3) streak = -1
    }
    const kb = STAR.bind(), k = a => !ult && (!!raw["t:" + a] || kb[a].some(x => raw[x])), pad = [...navigator.getGamepads?.() || []].find(Boolean), pb_ = i => !ult && pad?.buttons[i]?.pressed, ax = !ult && Math.abs(pad?.axes[0] || 0) > .3 ? pad.axes[0] : 0, ay = pad?.axes[1] || 0
    const c = {x: Math.max(-1, Math.min(1, k("right") - k("left") + ax + (pb_(15) ? 1 : 0) - (pb_(14) ? 1 : 0)))}
    const dash = k("dash") || pb_(5), jump = k("jump") || pb_(0), atk = k("atk") || pb_(2), up = k("up") || pb_(12) || ay < -.6, down = k("down") || pb_(13) || ay > .6, use = k("use") || pb_(3) || kb.up.some(x => raw[x]), heal = k("heal") || pb_(1)
    const map = k("map") || pb_(6), nur = k("ult") || pb_(7), act = k("emote") || pb_(4)
    if (nur && !prev.ult && S.nur >= 100 && najm) cast()
    const calm = p.ground && !boss && !(c.x || dash || jump || atk || up || down || use || heal || map || ult) && solid(Math.floor(p.x / T), Math.floor(p.y / T)) && !foes.some(e => !e.dead && Math.abs(e.x - p.x) < 260 && Math.abs(e.y - p.y) < 200)
    idle = calm ? idle + dt : 0
    if (!calm || trial) {
      if (rest?.line) hush()
      rest = null
    }
    else if (idle > 5 && (!rest || rest.t > rest.len)) {
      const open = d => [1, 2].every(i => solid(Math.floor((p.x + d * i * 34) / T), Math.floor(p.y / T)) && !solid(Math.floor((p.x + d * i * 34) / T), Math.floor((p.y - 8) / T)))
      const d = rest?.d ?? (open(p.face) || !open(-p.face) ? p.face : -p.face)
      rest = {...STAR.idle.next(S, !!najm, rest?.k), t: 0, d, near: !najm, st: rest?.st, side: najm ? (p.x > najm.x ? 1 : -1) * d * .44 : 0}
      p.face = d
    }
    if (act && !prev.act && !trial) {
      const mv = STAR.wear.on().m.move, k = najm || STAR.idle.solo.includes(mv) ? mv : "dance"
      if (calm) {
        rest = {k, len: STAR.idle.len[k], t: 0, d: p.face, near: !najm, st: rest?.st, side: najm ? (p.x > najm.x ? 1 : -1) * p.face * .44 : 0}
        idle = 0
      } else beepLow()
    }
    if (rest?.near) {
      rest.t += dt
      const l = STAR.idle.line(rest)?.l
      if (rest.line !== l?.[1]) {
        rest.line = l?.[1]
        l ? speak(l) : hush()
      }
    }
    if (lock > 0) prev = {jump: 1, atk: 1, use: 1, dash: 1, map: 1, act: 1}
    if (map && !prev.map && !trial) return open("map"), prev = {jump, atk, use, dash, map, act, ult: nur}
    if (use && !prev.use && p.ground && !trial && interact()) return prev = {jump, atk, use, dash, map, act, ult: nur}
    if (p.ground) p.dashed = p.air2 = 0
    if (dash && !prev.dash && S.f.dash && (p.dashed || 0) < (S.sk.air ? 2 : 1) && !(p.dcd > 0)) {
      p.dash = .17
      p.dcd = S.sk.quick ? .25 : .5
      p.rip = new Set()
      p.dashed = p.ground ? 0 : (p.dashed || 0) + 1
      swish()
      fx.add(p.x, p.y - 30, 10, "#cfe0ff", 120, .4, 3)
    }
    p.dcd -= dt
    p.heal = 0
    if (heal && p.ground && S.light >= 33 && S.hp < D.hp) {
      healT += dt * (S.sk.mend ? 2 : 1)
      p.heal = Math.min(1, healT)
      if (healT >= 1) {
        healT = 0
        S.hp++
        S.light -= 33
        play("bell", {vol: .35, rate: 1.3})
        fx.add(p.x, p.y - 40, 24, "#cfe2ff", 150, .8, 3)
        if (S.sk.burst) {
          fx.add(p.x, p.y - 30, 60, "#ffd0e0", 420, .6, 4)
          balls = balls.filter(q => q.hook || Math.hypot(q.x - p.x, q.y - p.y + 30) > 170)
          for (const e of foes) if (prey(e) && Math.hypot(e.x - p.x, e.y - p.y) < 170) strikeFoe(e, 2, Math.sign(e.x - p.x) || 1, 1)
        }
      }
    } else healT = 0
    if (p.dash > 0) { p.dash -= dt; p.vx = p.face * 760; p.vy = 0 }
    else if (p.kick > 0) p.kick -= dt
    else p.vx += ((p.heal ? 0 : c.x * RUN * (S.sk.swift ? 1.15 : 1) * (p.atk > 0 && p.ground ? .6 : 1)) - p.vx) * Math.min(1, dt * (p.ground ? 16 : 9))
    const row = Math.floor((p.y - 20) / T), side = !p.ground && S.f.climb && c.x && solid(Math.floor((p.x + Math.sign(c.x) * 15) / T), row) ? Math.sign(c.x) : 0
    p.cling = side && p.vy > -60 ? side : 0
    if (c.x && !(p.atk > 0)) p.face = Math.sign(c.x)
    p.coy = p.ground ? .1 : p.coy - dt
    p.buf = jump && !prev.jump ? .12 : p.buf - dt
    if (p.buf > 0 && p.coy > 0 && !p.heal) {
      p.vy = -JUMP
      p.coy = p.buf = 0
      play("cloth", {vol: .3, rate: 1.2})
    }
    if (p.buf > 0 && side && p.coy <= 0) {
      Object.assign(p, {vy: -JUMP, vx: -side * 320, kick: .15, buf: 0, dashed: 0, dash: 0})
      play("cloth", {vol: .3, rate: 1.3})
      fx.add(p.x + side * 12, p.y - 20, 6, "#e6e1f0", 80, .4, 2)
    }
    if (p.buf > 0 && S.sk.twice && !side && !p.ground && p.coy <= 0 && !p.air2 && !(p.dash > 0)) {
      Object.assign(p, {vy: -JUMP * .92, air2: 1, buf: 0, boost: 0})
      play("cloth", {vol: .3, rate: 1.5})
      fx.add(p.x, p.y - 4, 14, "#bfeee0", 130, .45, 3)
    }
    if (p.vy >= 0) p.boost = 0
    if (ult) p.vy = 0
    else if (!(p.dash > 0)) p.vy = Math.min(p.vy + G * dt * (p.vy < 0 && !jump && !p.boost ? 2.4 : 1), p.cling ? 110 : S.sk.glide && jump && !down && p.vy >= 0 ? 170 : 1100)
    for (const o of room.things) {
      const ox = o.c * T + T / 2, oy = (o.r + 1) * T
      if (o.k === "U" && p.vy >= 0 && Math.abs(p.x - ox) < 28 && p.y > oy - 12 && p.y <= oy + 1) {
        Object.assign(p, {vy: -1340, boost: 1, dashed: 0, coy: 0})
        o.hit = t
        play("cloth", {vol: .4, rate: .8})
        fx.add(ox, oy - 8, 12, "#ffd27a", 140, .5, 3)
      }
      if (o.k === "A" && Math.abs(p.x - ox) < 54 && p.y > 170) Object.assign(p, {vy: Math.max(-430, p.vy - 5200 * dt), boost: 1, dashed: 0})
    }
    p.drop = down && jump
    const was = p.ground, on = p.on
    p.on = null
    for (const q of plats) {
      const ox = q.x, oy = q.y
      if (q.crumb) {
        if (on === q && !q.fall) { q.fall = .001; play("sand1", {vol: .25, rate: .7}) }
        if (q.fall && (q.fall += dt) > 2.8) q.fall = 0
        q.off = q.fall > .6
      } else {
        q.t += dt
        const u = .5 - .5 * Math.cos(q.t * PI * 2 / q.per)
        q.x = q.x0 + q.dx * u
        q.y = q.y0 + q.dy * u
      }
      if (on === q) { p.x += q.x - ox; p.y += q.y - oy }
    }
    const from = p.y
    move(p, dt)
    if (p.vy >= 0 && !p.drop) for (const q of plats) if (!q.off && from <= q.y + 6 && p.y >= q.y && p.x > q.x - 8 && p.x < q.x + q.w + 8) Object.assign(p, {y: q.y, vy: 0, ground: 1, on: q})
    const sand = v => play("sand" + (1 + Math.floor(Math.random() * 4)), {vol: v, rate: .9 + Math.random() * .2})
    if (p.ground && !was) { sand(.4); fx.add(p.x, p.y, 6, "#a8875c", 60, .4, 2) }
    if (p.ground && Math.abs(p.vx) > 60 && (step -= dt) <= 0) { step = .27; sand(.22) }
    if (p.ground && solid(Math.floor(p.x / T), Math.floor(p.y / T)) && !foes.some(e => !e.dead && Math.abs(e.x - p.x) < 90)) safe = [p.x, p.y]
    p.inv -= dt
    p.cd -= dt
    p.atk -= dt
    p.want = atk && !prev.atk ? .2 : (p.want || 0) - dt
    if (p.want > 0 && p.cd <= 0) {
      p.dir = up ? "u" : down && !p.ground ? "d" : "f"
      p.n = p.dir === "f" && t < calmAt ? (p.n + 1) % 3 : 0
      p.atk = p.len = p.n === 2 ? .42 : .28
      p.cd = p.n === 2 ? .5 : .3
      p.want = 0
      p.waved = 0
      calmAt = t + p.cd + .3
      p.hits.clear()
      if (c.x) p.face = Math.sign(c.x)
      if (p.dir === "f") p.vx += p.face * (p.n === 2 ? 340 : 170)
      swish([1, 1.2, .7][p.n])
    }
    if (S.sk.wave && p.dir === "f" && p.n === 2 && live() && !p.waved) {
      p.waved = 1
      waves.push({x: p.x + p.face * 40, y: p.y, f: p.face, l: .7, hits: new Set()})
      if (p.ground) fx.add(p.x + p.face * 40, p.y - 4, 12, "#d9b07a", 160, .5, 3)
    }
    spark -= dt
    if (S.sk.shine && najm && spark <= 0) {
      const far = e => Math.hypot(e.x - p.x, e.y - p.y), e = boss ? boss.st !== "die" && boss.M.open(boss) && boss : foes.filter(e => prey(e) && far(e) < 420).sort((a, b) => far(a) - far(b))[0]
      if (e) {
        spark = S.sk.twin ? 3 : 6
        waves.push({x: najm.x, y: najm.y - 30, home: e, f: Math.sign(e.x - najm.x) || 1, l: 1.6, hits: new Set()})
        ting(1760, .02)
      }
    }
    waves = waves.filter(q => {
      q.l -= dt
      if (q.home) {
        const e = q.home, dx = e.x - q.x, dy = e.y - (e.h || e.M.h) / 2 - q.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d, 520 * dt)
        q.x += dx / d * v
        q.y += dy / d * v
        Object.assign(q, {x0: q.x - 9, x1: q.x + 9, y0: q.y - 9, y1: q.y + 9})
        if (Math.random() < dt * 50) fx.add(q.x, q.y, 1, "#cfe0ff", 40, .5, 3)
        for (const e of foes) if (prey(e) && !q.hits.size && overlap(q, body(e))) { q.hits.add(e); strikeFoe(e, 1, q.f) }
        return q.l > 0 && !q.hits.size && !e.dead
      }
      q.x += q.f * 560 * dt
      Object.assign(q, {x0: q.x - 24, x1: q.x + 24, y0: q.y - 64, y1: q.y - 2})
      if (Math.random() < dt * 60) fx.add(q.x, q.y - 4, 1, "#d9b07a", 90, .5, 3)
      for (const e of foes) if (prey(e) && !q.hits.has(e) && overlap(q, body(e))) { q.hits.add(e); strikeFoe(e, 1, q.f) }
      return q.l > 0 && !solid(Math.floor(q.x / T), Math.floor((q.y - 30) / T))
    })
    if (S.sk.pierce && p.dash > 0) for (const e of foes) if (prey(e) && !p.rip.has(e) && overlap(body(p), body(e))) {
      p.rip.add(e)
      strikeFoe(e, S.sk.edge ? 1.5 : 1, p.face)
    }
    if (live()) {
      const f = p.face, hb = reach()
      for (const e of foes) {
        if (!prey(e) || p.hits.has(e) || !overlap(hb, body(e))) continue
        p.hits.add(e)
        const n = power()
        p.fury = 0
        strikeFoe(e, n, p.dir === "f" && !(S.sk.storm && p.n === 2) ? f : e.x < p.x ? -1 : 1, p.dir === "f" && p.n === 2)
        if (p.dir === "d") { p.vy = -JUMP * .85; p.atk = Math.min(p.atk, p.len * .37); p.dashed = p.air2 = 0 }
        else if (p.dir === "f") p.vx -= f * 130
      }
      if (p.dir === "d" && !p.hits.has("thorn")) for (let cc = Math.floor(hb.x0 / T); cc <= Math.floor(hb.x1 / T); cc++) if (tile(cc, Math.floor(hb.y1 / T)) === "^") {
        p.hits.add("thorn")
        p.vy = -JUMP * .85
        ting(1500, .025)
        break
      }
    }
    const pb = body(p)
    if (p.y > 14 * T + 10) for (let cc = Math.floor(pb.x0 / T); cc <= Math.floor(pb.x1 / T); cc++) if (tile(cc, 14) === "^") {
      hurt(D.thorn, p.x)
      if (!fadeTo) fadeTo = () => { Object.assign(p, {x: safe[0], y: safe[1], vx: 0, vy: 0}); if (najm) Object.assign(najm, {x: safe[0] - 50, y: safe[1] - 60}) }
      break
    }
    for (const e of foes) {
      if (e.dead) {
        if (!((e.gone += dt) < 1.2)) continue
        const v = e.vy = Math.min(e.vy + G * .7 * dt, 900)
        move(e, dt)
        if (e.ground) {
          e.vx *= Math.max(0, 1 - dt * 7)
          if (v > 260) { e.vy = -v * .25; fx.add(e.x, e.y, 5, "#a8875c", 70, .4, 2) }
        }
        continue
      }
      e.t += dt
      e.hit -= dt
      e.flash -= dt
      if (e.hit > 0) e.vx *= Math.max(0, 1 - dt * 4)
      if (Math.abs(e.x - p.x) < 1100) STAR.think(e, dt, kit)
      if (prey(e) && overlap(pb, body(e))) hurt(1, e.x)
    }
    cuts = cuts.filter(q => (q.t += dt) < .16)
    bits = bits.filter(q => {
      q.vy += 1300 * dt
      q.x += q.vx * dt
      q.y += q.vy * dt
      if (q.vy > 0 && solid(Math.floor(q.x / T), Math.floor(q.y / T))) { q.y = Math.floor(q.y / T) * T - 1; q.vy *= -.3; q.vx *= .5 }
      return (q.l -= dt) > 0
    })
    const rich = afford()
    if (S.q.hessa === 2) S.light = Math.min(99, S.light + dt * 1.6)
    for (const o of things("I")) if (!took(o) && near(o, 34)) {
      if (o.id === "star") S.q.star[S.room] = 1
      else S.q[o.id] = 1
      const n = STAR.tally(S)
      banner = {text: o.id === "star" ? [`نجمة صغيرة، معك ${n} من 6`, `A little star, you have ${n} of 6`] : STAR.found[o.id], t: 0}
      fx.add(p.x, p.y - 40, 30, "#ffe7b0", 200, .9, 3)
      play("bell", {vol: .45, rate: 1.4})
      keep()
    }
    gems = gems.filter(q => {
      q.t += dt
      const dx = p.x - q.x, dy = p.y - 36 - q.y, d = Math.hypot(dx, dy) || 1
      if (q.t < .45) { q.vy += 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; return true }
      const v = Math.min(d, (320 + q.t * 700) * dt)
      q.x += dx / d * v
      q.y += dy / d * v
      if (d > 18) return true
      S.pts++
      got = .4
      ting(1250 + Math.random() * 250, .016)
    })
    got -= dt
    if (owe > 0 && Math.floor(owe) !== Math.floor(owe = Math.max(0, owe - dt * Math.max(5, owe)))) A?.tone(420, .07, .03, "sine", 300)
    if (!rich && afford()) tell = 1
    if (tell && !trial && !(banner?.t < 3.2)) tell = 0, banner = {text: ["معك نقاط تكفي لمهارة، روح للوحة", "You have enough points for a skill, find a board"], t: 0}
    const tc = Math.floor(p.x / T), sight = Math.ceil(view.W / Z / T / 2), seen = S.seen[S.room] ||= [tc, tc]
    seen[0] = Math.max(0, Math.min(seen[0], tc - sight))
    seen[1] = Math.min(room.w - 1, Math.max(seen[1], tc + sight))
    const bd = BOSS[S.room]
    if (bd && !trial && !S.f[bd.flag] && !boss && !cue && (!bd.need || S.f[bd.need]) && p.x > bd.at * T) {
      cue = 1
      shake = .6
      thud(.12)
      say(bd.cue, () => wakeBoss(bd))
    }
    if (trial) contest(dt)
    else for (const z of things("Z")) if (!S.f["q_" + z.id] && Math.abs(p.x - z.c * T) < 60) {
      S.f["q_" + z.id] = 1
      STORY[z.id]()
      break
    }
    if (boss) {
      bossStep(dt)
      if (gust && boss) p.x += gust * dt
      gust = 0
      const lo = Math.max(30, (boss?.bd.at || 0) * T), hi = room.w * T - 30
      if (p.x < lo) { p.x = lo; p.vx = 0 }
      if (boss && p.x > hi) { p.x = hi; p.vx = 0 }
    }
    const cutter = live() ? reach() : null
    balls = balls.filter(q => {
      q.life -= dt
      if (q.home) {
        const dx = p.x - q.x, dy = p.y - 36 - q.y, d = Math.hypot(dx, dy) || 1
        q.vx += (dx / d * q.home - q.vx) * dt * 1.6
        q.vy += (dy / d * q.home - q.vy) * dt * 1.6
      }
      q.vx += (q.ax || 0) * dt
      q.vy += q.g * dt
      q.x += q.vx * dt
      q.y += q.vy * dt
      const z = rect(q.x - q.r, q.y - q.r, q.x + q.r, q.y + q.r), pop = () => { fx.add(q.x, q.y, 8, q.col, 130, .5, 3); return false }
      if (overlap(body(p), z)) { hurt(1, q.x); if (!q.hook && !q.wave) return pop() }
      if (cutter && !q.solid && !q.wave && overlap(cutter, z)) { ting(1500, .02); return pop() }
      if (q.wave ? boss && (q.x < boss.lo - 80 || q.x > boss.hi + 80) : !q.hook && solid(Math.floor(q.x / T), Math.floor(q.y / T))) return pop()
      return q.life > 0
    })
    strikes = strikes.filter(q => {
      q.t += dt
      if (q.t >= 0 && !q.on) {
        q.on = 1
        shake = Math.max(shake, .2)
        q.kind === "bolt" ? play("boom", {vol: .12, rate: 1.6}) : q.kind === "beam" ? A?.tone(880, .5, .04, "triangle", 440) : thud(.08)
      }
      if (q.t >= 0 && q.t < q.d && overlap(body(p), rect(q.x - q.w / 2 + 7, q.y - q.h, q.x + q.w / 2 - 7, q.y))) hurt(1, q.x)
      return q.t < q.d + .25
    })
    escort(dt)
    follow(dt)
    if (S.room === "dunes" && !S.f.fell && streak < 0 && p.x > 24 * T) streak = 0
    if (trial) p.x = Math.max(12, Math.min(room.w * T - 12, p.x))
    if (p.x < 0 && room.l && !boss) fadeTo = () => enter(room.l, "R")
    if (p.x > room.w * T && room.r && !boss) fadeTo = () => enter(room.r, "L")
    if (p.x < 12 && !room.l) p.x = 12
    if (p.x > room.w * T - 12 && !room.r) p.x = room.w * T - 12
    prev = {jump, atk, use, dash, map, act, ult: nur}
  }

  let Z = 1.5
  const follow = dt => {
    const vw = view.W / Z, vh = view.H / Z, tx = Math.max(0, Math.min(room.w * T - vw, p.x + p.face * (ult ? ult.t < STAR.ult.wind ? 4 : 110 : 40) - vw / 2)), ty = vh >= 600 ? 600 - vh + (touchy() ? vh * .24 : 0) : Math.max(0, Math.min(680 - vh, p.y - vh * (ult ? ult.t < STAR.ult.wind ? .7 : .7 : boss ? .78 : .62)))
    if (!cam || dt > 1) return cam = {x: tx, y: ty}
    cam.x += (tx - cam.x) * Math.min(1, dt * (ult ? 8 : 5))
    cam.y += (ty - cam.y) * Math.min(1, dt * (ult ? 8 : 4))
  }
  const glow = (c, x, y, r, col, a) => {
    const q = c.createRadialGradient(x, y, 0, x, y, r)
    q.addColorStop(0, col.replace("A", a))
    q.addColorStop(1, col.replace("A", 0))
    c.save()
    c.globalCompositeOperation = "lighter"
    c.fillStyle = q
    c.fillRect(x - r, y - r, r * 2, r * 2)
    c.restore()
  }
  const dune = (c, W, H, cam, par, base, amp, col, seed) => {
    c.fillStyle = col
    c.beginPath()
    c.moveTo(0, H)
    for (let x = 0; x <= W + 20; x += 20) {
      const wx = x + cam * par
      c.lineTo(x, base + Math.sin(wx * .004 + seed) * amp + Math.sin(wx * .011 + seed * 2) * amp * .35)
    }
    c.lineTo(W, H)
    c.fill()
  }
  const palm = (c, x, y) => {
    c.save()
    c.translate(x, y)
    c.strokeStyle = c.fillStyle = "#0b0a18"
    c.lineWidth = 7
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(0, 0)
    c.quadraticCurveTo(10, -80, -6, -170)
    c.stroke()
    for (let i = 0; i < 7; i++) {
      const a = -PI / 2 + (i - 3) * .55 + Math.sin(t * .8 + i) * .04, ca = Math.cos(a), sa = Math.sin(a)
      c.beginPath()
      c.moveTo(-6, -170)
      c.quadraticCurveTo(-6 + ca * 50, -190 + sa * 50, -6 + ca * 95, -140 + sa * 95)
      c.quadraticCurveTo(-6 + ca * 46, -176 + sa * 46, -6, -166)
      c.fill()
    }
    c.restore()
  }
  const portrait = (c, who, x, y, r) => {
    c.save()
    c.beginPath()
    c.arc(x, y, r, 0, PI * 2)
    const bg = c.createLinearGradient(0, y - r, 0, y + r)
    bg.addColorStop(0, who === "n" ? "#2b3a7a" : "#4a2f52")
    bg.addColorStop(1, "#0c0a1e")
    c.fillStyle = bg
    c.fill()
    c.clip()
    const s = r / 22
    const [hx, hy] = STAR.folk[who]?.head || [9, 80]
    c.translate(x - hx * s, y + hy * s)
    c.scale(s, s)
    STAR.folk[who] ? STAR.person(c, who, t) : who === "n" ? NAJM.draw(c, {t}) : RAHAF.draw(c, {t})
    c.restore()
  }
  const tiles = (c, c0, c1) => {
    const th = STAR.themes[room.theme || "desert"], earth = c.createLinearGradient(0, 380, 0, 600)
    earth.addColorStop(0, th.earth[0])
    earth.addColorStop(1, th.earth[1])
    for (let r = 0; r < 17; r++) for (let cc = c0; cc <= c1; cc++) {
      const k = tile(cc, r), x = cc * T, y = r * T
      if (k === "#") {
        c.fillStyle = earth
        c.fillRect(x, y, T + .5, T + .5)
        if (r < 15 && tile(cc, r - 1) !== "#") {
          c.fillStyle = th.top[0]
          c.fillRect(x, y, T + .5, 7)
          c.fillStyle = th.top[1]
          c.fillRect(x, y, T + .5, 2.5)
          c.fillStyle = "rgba(0,0,0,.25)"
          c.fillRect(x, y + 7, T + .5, 6)
        }
      } else if (k === "=") {
        box(c, x - 1, y, T + 2, 9, 3, "#5a3d28")
        c.fillStyle = "#7d5a3c"
        c.fillRect(x, y, T, 2.5)
      } else if (k === "^" && th.lava) {
        const wave = q => y + 12 + Math.sin(q * .05 + t * 2) * 3, g = c.createLinearGradient(0, y + 8, 0, y + 80)
        g.addColorStop(0, "#fff0a0")
        g.addColorStop(.12, "#ffa030")
        g.addColorStop(.5, "#c8380e")
        g.addColorStop(1, "#4a0c08")
        c.fillStyle = g
        c.beginPath()
        c.moveTo(x, y + 80)
        for (let i = 0; i <= 4; i++) c.lineTo(x + i * 10.15, wave(x + i * 10))
        c.lineTo(x + T + .6, y + 80)
        c.fill()
        if (cc % 2) glow(c, x + 20, y + 10, 90, "rgba(255,120,40,A)", .22)
        const u = (t * .6 + cc * .37) % 1
        disc(c, x + 8 + cc * 13 % 24, wave(x) + 6 - u * 10, 5 * Math.sin(u * PI), "#ffd27a")
      } else if (k === "^" && th.spike) {
        for (let i = 0; i < 4; i++) {
          const h = 32 + Math.sin(i * 3 + cc * 1.7) * 8, a = x + i * 10 - 1, m = a + 6 + Math.sin(i * 5 + cc) * 3
          poly(c, th.spike[0], a, y + 42, m, y + 42 - h, a + 12, y + 42)
          poly(c, th.spike[1], a + 3, y + 42, m, y + 42 - h, a + 8, y + 42)
          c.strokeStyle = th.spike[2]
          c.lineWidth = 1
          c.beginPath()
          c.moveTo(m, y + 42 - h)
          c.lineTo(a + 5, y + 36)
          c.stroke()
        }
      } else if (k === "^") {
        c.fillStyle = "#0c0814"
        c.fillRect(x, y + 20, T + .5, 20)
        c.fillStyle = "#2a1630"
        for (let i = 0; i < 4; i++) {
          c.beginPath()
          c.moveTo(x + i * 10, y + 22)
          c.lineTo(x + i * 10 + 5, y - 2 + Math.sin(i * 3 + cc) * 4)
          c.lineTo(x + i * 10 + 10, y + 22)
          c.fill()
        }
      }
    }
  }
  const props = c => {
    for (const o of room.things) {
      const x = o.c * T + T / 2, y = (o.r + 1) * T
      if (o.k === "P") palm(c, x, y + 4)
      if (o.k === "K") {
        glow(c, x, y - 24, 90, "rgba(110,210,255,A)", .28 + Math.sin(t * 1.6 + o.c) * .06)
        for (const [dx, h, a, col] of [[-12, 34, -.3, "#4fb4e0"], [0, 52, 0, "#8fe2ff"], [11, 28, .35, "#5ec6ee"]]) {
          c.save()
          c.translate(x + dx, y)
          c.rotate(a)
          c.fillStyle = col
          c.beginPath()
          c.moveTo(-6, 0)
          c.lineTo(-4, -h * .8)
          c.lineTo(0, -h)
          c.lineTo(4, -h * .8)
          c.lineTo(6, 0)
          c.fill()
          c.fillStyle = "rgba(255,255,255,.5)"
          c.fillRect(-1.5, -h * .78, 2, h * .6)
          c.restore()
        }
      }
      if (o.k === "J") STAR.prop(c, room.theme, x, y, t, glow, o.c)
      if (o.k === "Q" && !cine && shown(o)) {
        const done = S.f["q_" + o.id]
        if (o.id === "cage") {
          if (!S.f.freed) glow(c, x, y - 60, 90, "rgba(255,230,160,A)", .4 + Math.sin(t * 3) * .1)
          if (!S.f.freed) disc(c, x, y - 60 + Math.sin(t * 2) * 4, 7, "#fff3cf")
          c.strokeStyle = done && S.f.freed ? "rgba(230,225,240,.35)" : "#e6e1f0"
          c.lineWidth = 4
          for (let i = -2; i <= 2; i++) {
            c.beginPath()
            c.moveTo(x + i * 14, y)
            c.lineTo(x + i * 14, y - 120)
            c.stroke()
          }
          box(c, x - 40, y - 128, 80, 10, 4, "#e6e1f0")
        } else if (o.id === "spring") {
          glow(c, x, y - 10, 140, "rgba(120,220,210,A)", .3)
          c.fillStyle = "#1d6f78"
          c.beginPath()
          c.ellipse(x, y - 2, 110, 14, 0, 0, PI * 2)
          c.fill()
          c.fillStyle = "rgba(200,255,250,.35)"
          c.fillRect(x - 60 + Math.sin(t) * 20, y - 6, 40, 2)
        } else if (!done) {
          glow(c, x, y - 80, 120, "rgba(255,230,180,A)", .35 + Math.sin(t * 1.5) * .08)
          c.fillStyle = "rgba(255,240,210,.18)"
          c.fillRect(x - 14, y - 200, 28, 200)
          c.save()
          c.translate(x, y - 90 + Math.sin(t * 2) * 6)
          c.rotate(PI / 4 + t * .5)
          c.fillStyle = "#ffe7b0"
          c.fillRect(-7, -7, 14, 14)
          c.restore()
        }
        const tip = {cage: ["تقرّب من القفص", "to approach the cage"], spring: ["تشوف العين", "to look at the spring"], tent: ["تدخل الخيمة", "to enter the tent"], final: ["تطالع السما", "to look at the sky"], south: ["تطالع الأراضي الثلاث", "to look at the Three Lands"]}[o.id] || ["تكمل الطريق", "to go on"]
        if (!done && near(o, 90) && !talk && !end && !boss) words(c, L(kn("use") + " " + tip[0], kn("use") + " " + tip[1]), x, y - 230, 15, "#ffd9a0")
      }
      if (o.k === "U") {
        const u = Math.max(0, 1 - (t - (o.hit ?? -9)) * 3), h = 12 + Math.sin(u * PI * 3) * 8 * u
        glow(c, x, y - 8, 50, "rgba(255,200,110,A)", .3 + u * .4)
        c.strokeStyle = "#a87a3a"
        c.lineWidth = 3
        c.beginPath()
        for (let i = 0; i <= 12; i++) c.lineTo(x + (i % 2 ? 12 : -12), y - h * i / 12)
        c.stroke()
        box(c, x - 24, y - h - 6, 48, 8, 4, "#e8b64c")
        c.fillStyle = "#fff0c0"
        c.fillRect(x - 20, y - h - 5, 40, 2)
      }
      if (o.k === "A") {
        const w = c.createLinearGradient(x - 54, 0, x + 54, 0)
        w.addColorStop(0, "rgba(220,225,240,0)")
        w.addColorStop(.5, "rgba(220,225,240,.13)")
        w.addColorStop(1, "rgba(220,225,240,0)")
        c.fillStyle = w
        c.fillRect(x - 54, 110, 108, 600 - 110)
        c.strokeStyle = "rgba(235,238,250,.5)"
        c.lineWidth = 2
        c.lineCap = "round"
        for (let i = 0; i < 9; i++) {
          const u = (t * .9 + i * .37) % 1, xx = x - 40 + (i * 31) % 80, yy = 600 - u * 480
          c.globalAlpha = Math.sin(u * PI)
          c.beginPath()
          c.moveTo(xx, yy)
          c.quadraticCurveTo(xx + Math.sin(t * 3 + i) * 8, yy - 22, xx, yy - 44)
          c.stroke()
        }
        c.globalAlpha = 1
      }
      if (o.k === "D" && o.id === "climb" && !S.f.climb) {
        glow(c, x, y - 50, 90, "rgba(240,235,255,A)", .45)
        c.save()
        c.translate(x, y - 50 + Math.sin(t * 2) * 6)
        c.strokeStyle = "#f2eef8"
        c.lineCap = "round"
        for (const a of [-.5, 0, .5]) {
          c.save()
          c.rotate(a)
          c.lineWidth = 5
          c.beginPath()
          c.moveTo(0, 10)
          c.quadraticCurveTo(-9, -10, 5, -24)
          c.stroke()
          c.restore()
        }
        box(c, -12, 8, 24, 9, 4, "#8c84a2")
        c.restore()
        if (near(o, 80) && !talk) words(c, L(kn("use") + " تاخذ المخلب", kn("use") + " to take the claw"), x, y - 110, 15, "#ffd9a0")
      }
      if (o.k === "D" && !o.id && !S.f.dash) {
        glow(c, x, y - 50, 90, "rgba(200,225,255,A)", .5)
        c.save()
        c.translate(x, y - 50 + Math.sin(t * 2) * 6)
        c.rotate(-.5 + Math.sin(t) * .15)
        c.fillStyle = "#eef4ff"
        c.beginPath()
        c.ellipse(0, 0, 7, 24, 0, 0, PI * 2)
        c.fill()
        c.strokeStyle = "#9fc0ff"
        c.lineWidth = 2
        c.beginPath()
        c.moveTo(0, 24)
        c.lineTo(0, -22)
        c.stroke()
        c.restore()
        if (near(o, 80) && !talk) words(c, L(kn("use") + " تاخذ الريشة", kn("use") + " to take the feather"), x, y - 110, 15, "#ffd9a0")
      }
      if (o.k === "M") {
        box(c, x - 50, y - 130, 100, 130, 8, "#232b40")
        c.strokeStyle = "#3a4660"
        c.lineWidth = 3
        c.strokeRect(x - 42, y - 122, 84, 114)
        const a = .45 + Math.sin(t * 1.2) * .15
        c.strokeStyle = `rgba(255,214,140,${a})`
        c.lineWidth = 2
        for (const [sx, sy, rr] of [[0, -96, 9], [-22, -64, 5], [20, -58, 6], [0, -34, 4]]) {
          c.beginPath()
          for (let i = 0; i < 10; i++) {
            const q = i * PI / 5 - PI / 2, d = i % 2 ? rr * .45 : rr
            c.lineTo(x + sx + Math.cos(q) * d, y + sy + Math.sin(q) * d)
          }
          c.closePath()
          c.stroke()
        }
        glow(c, x, y - 70, 80, "rgba(255,200,120,A)", a * .25)
        if (near(o, 90) && !talk && !end && !S.f.q_mural) words(c, L(`${kn("use")} تقرا الكتابة`, `${kn("use")} to read`), x, y - 150, 15, "#ffd9a0")
      }
      if (o.k === "T") {
        c.fillStyle = "#0d0a16"
        c.beginPath()
        c.moveTo(x - 40, y)
        c.lineTo(x - 30, y - 70)
        c.quadraticCurveTo(x + 40, y - 96, x + 110, y - 70)
        c.lineTo(x + 120, y)
        c.fill()
        glow(c, x + 40, y - 20, 70, "rgba(255,150,60,A)", .35 + Math.sin(t * 9) * .04)
        box(c, x + 26, y - 44, 28, 44, 4, "#3a1d10")
      }
      if (o.k === "V") {
        const st = S.q[o.id], f = STAR.folk[o.id]
        c.save()
        c.translate(x, y)
        c.scale(p.x < x ? -.5 : .5, .5)
        STAR.person(c, o.id, t)
        c.restore()
        if (st !== 2 && (!st || has(o.id))) words(c, st ? "؟" : "!", x, y - 82 + Math.sin(t * 3) * 3, 24, st ? "#ffd27a" : "#9fe8c4", 700)
        if (near(o, 60) && !talk && !end) words(c, L(`${kn("use")} تكلم ${f.n[0]}`, `${kn("use")} to talk to ${f.n[1]}`), x, y - 112, 15, "#ffd9a0")
      }
      if (o.k === "H") {
        STAR.naga(c, x, y, t, S.q.salem === 2)
        if (near(o, 60) && !talk) words(c, L(`${kn("use")} تمسح على الناقة`, `${kn("use")} to pet the camel`), x, y - 128, 15, "#ffd9a0")
      }
      if (o.k === "I" && !took(o)) STAR.relic(c, o.id, x, y - 30 + Math.sin(t * 2.2) * 5, t, glow)
      if (o.k === "G" && !S.q.dug) {
        glow(c, x, y - 4, 26, "rgba(255,226,150,A)", Math.max(0, Math.sin(t * 1.3)) ** 6 * .8)
        if (S.q.hamad === 2 && near(o, 60) && !talk) words(c, L(`${kn("use")} تحفر`, `${kn("use")} to dig`), x, y - 110, 15, "#ffd9a0")
      }
      if (o.k === "T" && tent() && !talk) words(c, L(`${kn("use")} تدخل الخيمة`, `${kn("use")} to enter the tent`), x + 40, y - 120, 15, "#ffd9a0")
      if (o.k === "Y") {
        STAR.slab(c, x, y, t, glow, S)
        if (near(o, 55) && !talk && !end) words(c, L(`${kn("use")} تفتح لوحة المهارات`, `${kn("use")} to open the skill board`), x, y - 126, 15, "#ffd9a0")
      }
      if (o.k === "B") {
        box(c, x - 34, y - 6, 68, 6, 3, "#7d1d24")
        c.fillStyle = "#efe3c8"
        for (let i = -30; i < 30; i += 8) c.fillRect(x + i, y - 4.5, 4, 2)
        glow(c, x, y - 18, 110, "rgba(255,150,60,A)", .4 + Math.sin(t * 11) * .05)
        for (let i = 0; i < 3; i++) {
          const hgt = 22 - i * 6 + Math.sin(t * 13 + i) * 3
          c.fillStyle = ["#ff7a2a", "#ffb84a", "#fff0b0"][i]
          c.beginPath()
          c.moveTo(x - 9 + i * 3, y - 6)
          c.quadraticCurveTo(x, y - 6 - hgt * 1.4, x + 9 - i * 3, y - 6)
          c.fill()
        }
        if (near(o) && !talk && !end) words(c, L(`${kn("use")} ترتاح، ${kn("map")} تنتقل`, `${kn("use")} to rest, ${kn("map")} to travel`), x, y - 70, 15, "#ffd9a0")
      }
      if (o.k === "W") {
        box(c, x - 30, y - 34, 60, 34, 6, "#3b3140")
        c.fillStyle = "#06040c"
        c.fillRect(x - 24, y - 34, 48, 6)
        c.strokeStyle = "#5a3d28"
        c.lineWidth = 5
        c.beginPath()
        c.moveTo(x - 26, y - 30)
        c.lineTo(x - 22, y - 92)
        c.lineTo(x + 22, y - 92)
        c.lineTo(x + 26, y - 30)
        c.stroke()
        if (near(o, 90) && !talk && !end) words(c, L(`${kn("use")} تشوف البير`, `${kn("use")} to look in the well`), x, y - 110, 15, "#ffd9a0")
      }
      if (o.k === "N" && !S.f.met) {
        glow(c, x, y - 10, 200, "rgba(170,200,255,A)", .45 + Math.sin(t * 2) * .08)
        c.save()
        c.translate(x + 30, y - 2)
        c.rotate(-PI / 2)
        c.scale(.46, .46)
        NAJM.draw(c, {t: 0, fade: .2})
        c.restore()
        if (near(o, 110) && !talk && !end) words(c, L(`${kn("use")} تقرّب منه`, `${kn("use")} to go to him`), x, y - 90, 15, "#cfe0ff")
      }
    }
  }
  const enemies = c => {
    for (const e of foes) {
      if (e.dead && !(e.gone < 1.2)) continue
      const k = Math.max(0, Math.min(1, e.hit / .24))
      c.save()
      if (e.dead) {
        c.globalAlpha = Math.min(1, (1.2 - e.gone) * 2)
        c.translate(e.x, e.y - e.h / 3)
        c.rotate(e.push * Math.min(1.5, e.gone * 6))
        c.translate(-e.x, -e.y + e.h / 3)
      } else if (k) {
        c.translate(e.x, e.y)
        c.rotate(e.push * .24 * k)
        c.scale(1 - .12 * k, 1 + .06 * k)
        c.translate(-e.x, -e.y)
      }
      c.translate(e.x, e.y)
      STAR.den.draw(c, e, kit, room.theme)
      c.restore()
    }
  }
  const drawBoss = c => {
    c.save()
    if (boss.st === "die") c.globalAlpha = Math.max(0, 1 - boss.t / 1.8)
    boss.M.draw(c, boss, kit)
    c.restore()
  }
  const ledges = c => {
    for (const q of plats) {
      if (q.off) continue
      const j = q.fall ? Math.sin(t * 60) * 2 : 0
      if (q.crumb) {
        box(c, q.x + j, q.y, q.w, 13, 3, "#6b5a4c")
        c.fillStyle = "#a08a70"
        c.fillRect(q.x + j, q.y, q.w, 3)
        c.strokeStyle = "rgba(0,0,0,.45)"
        c.lineWidth = 1.5
        c.beginPath()
        for (let x = 14; x < q.w; x += 24) { c.moveTo(q.x + j + x, q.y + 1); c.lineTo(q.x + j + x + 6, q.y + 7); c.lineTo(q.x + j + x + 2, q.y + 13) }
        c.stroke()
      } else {
        glow(c, q.x + q.w / 2, q.y + 10, q.w * .6, "rgba(255,200,110,A)", .22)
        box(c, q.x, q.y, q.w, 12, 5, "#3a3150")
        c.fillStyle = "#e8b64c"
        c.fillRect(q.x + 3, q.y, q.w - 6, 3)
        for (const x of [12, q.w - 12]) disc(c, q.x + x, q.y + 13, 4, "#ffd27a")
      }
    }
  }
  const threats = c => {
    for (const q of strikes) {
      const on = q.t >= 0, a = on ? Math.max(0, 1 - Math.max(0, q.t - q.d) * 4) : .16 + .12 * Math.sin(t * 22), x0 = q.x - q.w / 2, u = on ? Math.min(1, q.t / .08) : 0
      c.save()
      c.globalAlpha = a
      if (!on) {
        c.fillStyle = STAR.tints[q.kind]
        q.kind === "beam" ? c.fillRect(x0, q.y - q.h * .6, q.w, q.h * .25) : c.fillRect(x0, q.y - q.h, q.w, q.h)
        if (q.kind !== "beam") { c.globalAlpha = .8; c.fillRect(x0, q.y - 3, q.w, 4) }
      } else if (STAR.hits[q.kind]) STAR.hits[q.kind](c, q, u, t, glow)
      else if (q.kind === "crystal") {
        glow(c, q.x, q.y - 50, 90, "rgba(110,210,255,A)", .5)
        for (const [d, h, col] of [[-14, .7, "#4fb4e0"], [14, .62, "#5ec6ee"], [0, 1, "#b5efff"]]) poly(c, col, q.x + d - 11, q.y, q.x + d - 7, q.y - q.h * h * u * .8, q.x + d, q.y - q.h * h * u, q.x + d + 7, q.y - q.h * h * u * .8, q.x + d + 11, q.y)
      } else if (q.kind === "cage") {
        const y = q.y - 130 - (1 - u) * 260
        c.fillStyle = "#e6e1f0"
        for (let i = 0; i < 6; i++) c.fillRect(x0 + i * (q.w - 5) / 5, y, 5, 130)
        box(c, x0 - 5, y - 8, q.w + 10, 13, 4, "#f2eef8")
        c.fillRect(q.x - 2, y - 300, 4, 300)
      } else if (q.kind === "bolt") {
        glow(c, q.x, q.y - 40, 130, "rgba(255,235,170,A)", .7)
        c.lineJoin = "round"
        for (const [w, col] of [[13, "rgba(255,214,120,.55)"], [5, "#fffbe8"]]) {
          c.strokeStyle = col
          c.lineWidth = w
          c.beginPath()
          for (let i = 0; i <= 8; i++) c.lineTo(q.x + (i % 2 ? 1 : -1) * (i && i < 8 ? 15 : 0), q.y - q.h * (1 - i / 8))
          c.stroke()
        }
      } else {
        c.globalCompositeOperation = "lighter"
        for (const [h, col] of [[1, "rgba(255,120,60,.35)"], [.6, "rgba(255,190,110,.6)"], [.25, "#fff4d8"]]) { c.fillStyle = col; c.fillRect(x0, q.y - q.h / 2 - q.h * h / 2, q.w, q.h * h) }
      }
      c.restore()
    }
    for (const q of balls) {
      if (q.lit) glow(c, q.x, q.y, q.r * 3.2, "rgba(200,225,255,A)", .45)
      if (q.wave) {
        const s = Math.sign(q.vx), h = q.r * 2.5
        c.fillStyle = q.col
        c.beginPath()
        c.moveTo(q.x - s * q.r * 2.4, FLOOR)
        c.quadraticCurveTo(q.x - s * q.r * .4, FLOOR - h * .4, q.x + s * q.r * .2, FLOOR - h)
        c.quadraticCurveTo(q.x + s * q.r * 1.5, FLOOR - h * .9, q.x + s * q.r * 1.1, FLOOR - h * .45)
        c.quadraticCurveTo(q.x + s * q.r * .4, FLOOR - h * .4, q.x + s * q.r, FLOOR)
        c.fill()
      } else if (q.feather || q.shard) {
        c.save()
        c.translate(q.x, q.y)
        c.rotate(Math.atan2(q.vy, q.vx))
        poly(c, q.col, -q.r * 2, -q.r * .5, q.r * .8, -q.r * .5, q.r * 2, 0, q.r * .8, q.r * .5, -q.r * 2, q.r * .5)
        c.restore()
      } else {
        disc(c, q.x, q.y, q.r, q.col)
        disc(c, q.x - q.r * .3, q.y - q.r * .3, q.r * .35, "rgba(255,255,255,.55)")
      }
    }
  }
  const hud = (c, W, rtl) => {
    for (let i = 0; i < D.hp; i++) {
      const x = rtl ? W - 40 - i * 30 : 40 + i * 30, on = i < S.hp
      c.save()
      c.translate(x, 112)
      c.rotate(PI / 4)
      c.fillStyle = on ? "#ffd27a" : "rgba(255,255,255,.12)"
      c.fillRect(-8, -8, 16, 16)
      c.restore()
      if (on) glow(c, x, 112, 22, "rgba(255,170,80,A)", .35)
    }
    const ox = rtl ? W - 52 : 52
    c.lineWidth = 3
    c.strokeStyle = "rgba(255,255,255,.2)"
    c.beginPath()
    c.arc(ox, 156, 16, 0, PI * 2)
    c.stroke()
    c.strokeStyle = "#cfe0ff"
    c.beginPath()
    c.arc(ox, 156, 16, -PI / 2, -PI / 2 + PI * 2 * S.light / 99)
    c.stroke()
    words(c, L("نور", "Light"), ox + (rtl ? -44 : 44), 158, 14, "rgba(207,224,255,.8)")
    if (najm && duel?.id !== "one") STAR.ult.meter(c, ox + (rtl ? -104 : 104), 156, S.nur || 0, t, glow, kn("ult"))
    if (trial) return
    STAR.spark(c, ox, 198, 11 + Math.max(0, got) * 10, owe > 0 ? "#ff8f7a" : "#ffd27a")
    words(c, `${S.pts + Math.ceil(owe)}`, ox + (rtl ? -24 : 24), 199, 17, "#f4e6c8", 700, rtl ? "right" : "left")
  }
  const dialog = (c, W, H, rtl) => {
    const cur = talk.cur, who = cur[0], text = L(cur[1], cur[2]), pw = Math.min(W - 40, 860), pic = who ? 52 : 0, lines = rows(c, text, 22, pw - pic * 2 - 70), asks = cur[3] && talk.n >= text.length ? cur[3] : [], ph = Math.max(who ? 136 : 84, lines.length * 36 + (who ? 96 : 60)) + asks.length * 40, x = (W - pw) / 2, y = H - ph - 30
    box(c, x, y, pw, ph, 22, "rgba(8,8,26,.9)")
    c.strokeStyle = who === "n" ? "rgba(160,190,255,.45)" : who === "r" ? "rgba(255,190,110,.4)" : "rgba(255,255,255,.15)"
    c.lineWidth = 1.5
    c.beginPath()
    c.roundRect(x, y, pw, ph, 22)
    c.stroke()
    const tx = who ? rtl ? x + pw - pic * 2 - 36 : x + pic * 2 + 36 : W / 2, ty = y + (who ? 78 : 44)
    c.save()
    c.direction = rtl ? "rtl" : "ltr"
    c.textBaseline = "middle"
    c.textAlign = who ? rtl ? "right" : "left" : "center"
    if (who) {
      portrait(c, who, rtl ? x + pw - pic - 18 : x + pic + 18, y + 18 + pic, pic)
      c.font = "700 20px Plex, sans-serif"
      c.fillStyle = STAR.folk[who]?.chat || (who === "n" ? "#a9c6ff" : "#e7a94a")
      c.fillText(STAR.folk[who] ? L(...STAR.folk[who].n) : who === "n" ? L("نجم", "Najm") : L("رهف", "Rahaf"), tx, y + 38)
    }
    c.font = "600 22px Plex, sans-serif"
    c.fillStyle = "#f4ecdc"
    let left = Math.floor(talk.n)
    lines.forEach((ln, i) => {
      c.fillText(ln.slice(0, Math.max(0, left)), tx, ty + i * 36)
      left -= ln.length + 1
    })
    talk.spots = asks.map((_, i) => ty + lines.length * 36 + 8 + i * 40)
    asks.forEach((a, i) => {
      c.fillStyle = i === talk.pick ? "#ffd27a" : "rgba(244,236,220,.55)"
      c.fillText((i === talk.pick ? "◂ " : "   ") + L(a[0], a[1]), tx, ty + lines.length * 36 + 8 + i * 40)
    })
    c.restore()
  }

  const cavern = (c, W, H, camX) => {
    const q = c.createLinearGradient(0, 0, 0, H)
    q.addColorStop(0, "#03050b")
    q.addColorStop(.6, "#0b1222")
    q.addColorStop(1, "#111a2c")
    c.fillStyle = q
    c.fillRect(0, 0, W, H)
    for (const [par, col, n] of [[.2, "#0c1324", 7], [.45, "#09101d", 9]]) {
      c.fillStyle = col
      for (let i = 0; i < n + 2; i++) {
        const span = W / n * 1.6, x = ((i * span - camX * par) % (span * (n + 2)) + span * (n + 2)) % (span * (n + 2)) - span, h = H * (.18 + ((i * 37) % 10) / 40)
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x + span * .5, h)
        c.lineTo(x + span, 0)
        c.fill()
      }
    }
    for (let i = 0; i < 40; i++) {
      const x = ((i * 97.3 - camX * .1 + t * 6) % W + W) % W, y = H * ((i * 0.618) % 1), a = .25 + .25 * Math.sin(t * 1.3 + i)
      c.globalAlpha = a
      disc(c, x, y, 1.4, "#9fdcff")
    }
    c.globalAlpha = 1
  }
  const chapCard = (c, W, H) => {
    const u = chap.t, a = u < .8 ? u / .8 : u > 5.7 ? Math.max(0, 6.7 - u) : 1, ta = Math.max(0, Math.min(1, (u - 1) / .9, (5.5 - u) / .8)), ch = STAR.ch[chap.i - 1]
    c.fillStyle = `rgba(3,4,12,${a})`
    c.fillRect(0, 0, W, H)
    if (ta <= 0) return
    c.globalAlpha = ta * .7
    for (const [x, y, rr, ph] of stars) disc(c, ((x * W + t * 8) % W), y * H * 1.2, rr, "#e9e4ff")
    c.globalAlpha = ta
    const dy = (1 - ta) * 14
    words(c, L(...STAR.nth[chap.i - 1]), W / 2, H * .4 + dy, 20, "#e8b64c", 600)
    words(c, L(...ch.n), W / 2, H * .5 + dy, 58, "#f6efe0", 700)
    c.fillStyle = "rgba(232,182,76,.6)"
    c.fillRect(W / 2 - 60 * ta, H * .57 + dy, 120 * ta, 1.5)
    words(c, L(...ch.sub), W / 2, H * .63 + dy, 20, "rgba(244,236,220,.78)")
    c.globalAlpha = 1
  }

  const backdrop = (c, W, H, camX, camY, th, cave) => {
    const q = c.createLinearGradient(0, 0, 0, H)
    q.addColorStop(0, th.sky?.[0] || "#05061a")
    q.addColorStop(.55, th.sky?.[1] || "#17143a")
    q.addColorStop(1, th.sky?.[2] || "#2e1f36")
    c.fillStyle = q
    c.fillRect(0, 0, W, H)
    if (cave) cavern(c, W, H, camX)
    else {
    for (const [a, b, r, ph] of stars) {
      c.globalAlpha = Math.min(1, (.35 + .35 * Math.sin(t * 1.3 + ph)) * th.stars)
      disc(c, ((a * W * 1.4 - camX * .03) % (W * 1.4) + W * 1.4) % (W * 1.4), b * H, r, "#f2eaff")
    }
    c.globalAlpha = 1
    if (th.moon) {
      glow(c, W * .78, H * .16, 140, "rgba(255,240,210,A)", .16)
      disc(c, W * .78, H * .16, 30, "#f6ecd2")
      disc(c, W * .78 + 10, H * .16 - 6, 27, th.sky[1])
    }
    if (streak >= 0 && streak < 1.6) {
      const u = streak / 1.4, x0 = W * .15 + u * W * .6, y0 = H * .08 + u * H * .32, tl = c.createLinearGradient(x0, y0, x0 - 260, y0 - 140)
      tl.addColorStop(0, "rgba(220,235,255,.95)")
      tl.addColorStop(1, "rgba(220,235,255,0)")
      c.strokeStyle = tl
      c.lineWidth = 5
      c.lineCap = "round"
      c.beginPath()
      c.moveTo(x0, y0)
      c.lineTo(x0 - 260, y0 - 140)
      c.stroke()
      glow(c, x0, y0, 60, "rgba(200,220,255,A)", .9)
    }
    if (th.mote) STAR.scape(c, W, H, camX, camY, t, room.theme, glow)
    dune(c, W, H, camX, .12, H * .5 - camY * .2, th.snow ? 90 : 34, th.dunes[0], 1)
    dune(c, W, H, camX, .25, H * .6 - camY * .35, th.snow ? 60 : 30, th.dunes[1], 3)
    dune(c, W, H, camX, .45, H * .7 - camY * .5, 24, th.dunes[2], 5)
    }
  }
  g.draw = c => {
    touch(!(talk || chap || cine || roll || end || panel || fadeTo), S.f.dash, najm && S.nur >= 100 && !ult, p.ground && Math.abs(p.vx) < 20 && !boss && !trial && !foes.some(e => !e.dead && Math.abs(e.x - p.x) < 260))
    if (!cam) follow(9)
    const W = view.W, H = view.H, rtl = L(1, 0), sh = set.shake && shake ? (Math.random() - .5) * 14 * shake : 0, th = STAR.themes[room.theme || "desert"]
    if (roll) return STAR.roll.draw(c, roll, W, H, t, {...kit, backdrop, title: ENDS[roll.k]})
    const camX = cam.x
    backdrop(c, W, H, camX, cam.y, th, room.theme === "cave")
    c.save()
    c.translate(sh, sh)
    c.scale(Z, Z)
    c.translate(-camX, -cam.y)
    props(c)
    tiles(c, Math.floor(camX / T) - 1, Math.ceil((camX + W / Z) / T) + 1)
    enemies(c)
    ledges(c)
    if (boss) drawBoss(c)
    threats(c)
    const dim = S.f.done === "stay" ? 0 : room.ch > 6 ? .3 : Math.min(.7, .1 + (S.ch - 1) * .12), moving = p.ground && Math.abs(p.vx) > 40 ? 1 : 0
    if (cine) STAR.cine.actors(c, cine, t, kit)
    const duo = rest && !cine && !talk && !panel, star = ult && najm && !cine
    if (star) {
      const u = STAR.ult.pose(ult)
      STAR.ult.veil(c, ult, camX - 40, cam.y - 40, W / Z + 80, H / Z + 80)
      enemies(c)
      if (boss) drawBoss(c)
      STAR.ult.halo(c, ult, najm.x, najm.y - 50, kit)
      for (const [o, s, D3, v] of [[najm, .46, NAJM, u.n], [p, .48, RAHAF, u.r]]) {
        c.save()
        c.translate(o.x, o.y)
        c.scale(s, s)
        D3.draw(c, {t, ...STAR.idle.view(v, ult.face), float: o === najm ? 1 : 0, fade: 0})
        c.restore()
      }
      STAR.ult.draw(c, ult, p, kit)
    }
    if (duo) STAR.idle.draw(c, rest, p, najm, t, dim, kit)
    if (najm && !cine && !najm.grip && !duo && !star) {
      glow(c, najm.x, najm.y - 40, 160, "rgba(160,190,255,A)", .25)
      c.save()
      c.translate(najm.x, najm.y)
      c.scale(.46, .46)
      NAJM.draw(c, {t, float: najm.low ? 0 : 1, walk: najm.low && Math.abs(najm.pace) > 30 ? 1 : 0, face: p.x > najm.x ? 1 : -1, fade: dim})
      c.restore()
    }
    if (!cine && !duo && !star && !(p.inv > 0 && Math.floor(t * 18) % 2)) {
      c.save()
      c.translate(p.x, p.y)
      c.scale(.48, .48)
      RAHAF.draw(c, {t, run: moving, air: p.ground ? 0 : p.vy < 0 ? -1 : 1, slash: p.atk > 0 ? 1 - p.atk / p.len : -1, combo: p.n, aim: p.dir, long: S.sk.long, heal: p.heal, face: p.face})
      c.restore()
      if (S.sk.ward && t > wardAt) {
        c.strokeStyle = `rgba(190,215,255,${.22 + Math.sin(t * 2.4) * .08})`
        c.lineWidth = 1.5
        c.beginPath()
        c.ellipse(p.x, p.y - 32, 28, 42, 0, 0, PI * 2)
        c.stroke()
      }
    }
    if (najm?.grip && !cine && !duo && !star) {
      glow(c, najm.x, najm.y - 40, 130, "rgba(160,190,255,A)", .22)
      c.save()
      c.translate(najm.x, najm.y)
      c.scale(.48, .48)
      NAJM.draw(c, {t, hug: najm.grip > .55 ? 1 : 0, reach: najm.grip > .55 ? 0 : 1, walk: moving, float: p.ground ? 0 : 1, face: p.face, fade: dim * .6})
      c.restore()
    }
    fx.draw(c)
    if (p.fury) glow(c, p.x, p.y - 34, 54, "rgba(255,170,90,A)", .3 + Math.sin(t * 12) * .08)
    if (S.sk.storm && live() && p.dir === "f" && p.n === 2) {
      const u = (1 - p.atk / p.len - .2) / .42
      c.strokeStyle = `rgba(255,238,205,${.7 * (1 - u)})`
      c.lineWidth = 9 * (1 - u) + 1
      c.beginPath()
      c.ellipse(p.x, p.y - 36, 74, 30, 0, p.face * u * 4, p.face * u * 4 + 4.2)
      c.stroke()
    }
    for (const q of waves) {
      if (q.home) {
        glow(c, q.x, q.y, 26, "rgba(200,220,255,A)", .7)
        STAR.spark(c, q.x, q.y, 9, "#f2f7ff")
        continue
      }
      const a = Math.min(1, q.l * 3)
      c.save()
      c.translate(q.x, q.y)
      c.scale(q.f, 1)
      const s = c.createLinearGradient(-34, 0, 20, 0)
      s.addColorStop(0, "rgba(217,176,122,0)")
      s.addColorStop(1, `rgba(255,226,170,${.85 * a})`)
      c.fillStyle = s
      c.beginPath()
      c.moveTo(-34, 0)
      c.quadraticCurveTo(2, -14, 4, -62)
      c.quadraticCurveTo(34, -26, 18, 0)
      c.fill()
      c.restore()
    }
    for (const q of bits) {
      c.save()
      c.globalAlpha = Math.min(1, q.l * 3)
      c.translate(q.x, q.y)
      c.rotate(q.a + q.x * .05)
      c.fillStyle = q.col
      c.fillRect(-q.r, -q.r * .5, q.r * 2, q.r)
      c.restore()
    }
    for (const q of cuts) {
      const u = q.t / .16, r = q.r * (.5 + u * .7), w = 5 * (1 - u)
      c.save()
      c.translate(q.x, q.y)
      c.rotate(q.a)
      c.globalCompositeOperation = "lighter"
      c.fillStyle = `rgba(255,248,230,${1 - u * .5})`
      c.beginPath()
      c.moveTo(-r, 0)
      c.quadraticCurveTo(0, -w, r, 0)
      c.quadraticCurveTo(0, w, -r, 0)
      c.fill()
      c.restore()
    }
    for (const q of gems) {
      glow(c, q.x, q.y, 14, "rgba(255,214,130,A)", .6)
      STAR.spark(c, q.x, q.y, 6, "#fff0c4")
    }
    c.restore()
    const vg = c.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95)
    vg.addColorStop(0, "rgba(0,0,0,0)")
    vg.addColorStop(1, "rgba(0,0,0,.55)")
    c.fillStyle = vg
    c.fillRect(0, 0, W, H)
    if (th.mote) STAR.motes(c, W, H, camX, t, th)
    if (boss?.dim > .01) {
      const x = (p.x - camX) * Z, y = (p.y - 40 - cam.y) * Z, q = c.createRadialGradient(x, y, 50 * Z, x, y, 230 * Z)
      q.addColorStop(0, "rgba(1,6,12,0)")
      q.addColorStop(1, `rgba(1,6,12,${.95 * boss.dim})`)
      c.fillStyle = q
      c.fillRect(0, 0, W, H)
      const bx = (boss.x + boss.dir * 124 - camX) * Z, by = (boss.y - 148 - cam.y) * Z
      glow(c, bx, by, 110, "rgba(150,255,235,A)", .8 * boss.dim)
      for (const i of [0, 1]) glow(c, (boss.x + boss.dir * (44 + i * 8) - camX) * Z, (boss.y - 96 - cam.y) * Z, 26, "rgba(255,90,90,A)", .9 * boss.dim)
    }
    if (th.wind || th.snow) {
      c.fillStyle = th.wind ? "rgba(200,180,150,.35)" : "rgba(240,245,255,.8)"
      for (let i = 0; i < 90; i++) {
        const a = i * 0.618 % 1, b = i * 0.7548 % 1
        if (th.wind) c.fillRect(((a * W - t * (500 + b * 400) - camX * .5) % W + W) % W, b * H, 30 + b * 40, 1.5)
        else disc(c, ((a * W + Math.sin(t + i) * 20 - camX * .2) % W + W) % W, ((b * H + t * (30 + a * 40)) % H), 1.5 + b * 1.5, "#f0f5ff")
      }
    }
    if (flash) {
      c.fillStyle = `rgba(220,232,255,${flash * .6})`
      c.fillRect(0, 0, W, H)
    }
    if (cine) {
      const P = STAR.cine.pose(cine), bar = H * .09 * STAR.smooth(cine.t, 0, 1.5), ln = STAR.cine[cine.k].lines.find(l => l[3] === cine.line)
      if (P.stars) for (const [x, y, r] of cine.k === "rise" ? [[.47, .24, 5], [.53, .2, 6]] : [[.5, .22, 7]]) {
        glow(c, W * x, H * y, 90 * P.stars, "rgba(200,220,255,A)", .7)
        for (const [a, b] of [[r * 4, .8], [.8, r * 4]]) poly(c, `rgba(245,249,255,${P.stars})`, W * x - a, H * y, W * x, H * y - b, W * x + a, H * y, W * x, H * y + b)
      }
      c.fillStyle = "#000"
      c.fillRect(0, 0, W, bar)
      c.fillRect(0, H - bar, W, bar)
      if (ln) {
        c.globalAlpha = Math.max(0, Math.min(1, (cine.t - ln[0]) * 2, (ln[1] - cine.t) * 2))
        c.save()
        c.shadowColor = "#000"
        c.shadowBlur = 12
        rows(c, L(ln[3], ln[4]), 22, W * .8).forEach((x, i) => words(c, x, W / 2, H * .82 + i * 32, 22, ln[2] === "n" ? "#cfe0ff" : ln[2] === "r" ? "#ffd9a0" : "#f4ecdc", 600))
        c.restore()
        c.globalAlpha = 1
      }
    } else hud(c, W, rtl)
    if (boss && boss.st !== "die") {
      const bw = Math.min(520, W * .5), bx = (W - bw) / 2, by = H - 44
      words(c, L(...boss.bd.n), W / 2, by - 18, 16, "#f4e6c8", 700)
      box(c, bx, by, bw, 6, 3, "rgba(255,255,255,.15)")
      box(c, rtl ? bx + bw * (1 - boss.hp / boss.max) : bx, by, bw * boss.hp / boss.max, 6, 3, "#e8b64c")
    }
    if (banner && banner.t < 3.2) {
      c.globalAlpha = Math.max(0, Math.min(1, banner.t * 2, (3.2 - banner.t) * 1.5))
      words(c, L(...banner.text), W / 2, H * (trial ? .36 : .22), 30, "#f4e6c8", 700)
      c.globalAlpha = 1
    }
    if (panel) {
      const q = {W, H, S, p, t, L, rtl, glow, kn, gone: Object.fromEntries(Object.entries(BOSS).map(([id, b]) => [id, S.f[b.flag] || 0]))}
      panel.k === "map" ? STAR.chart(c, panel, q) : STAR.board(c, panel, q)
    }
    if (set.hints && !S.f.fell && !talk && !chap && !panel && S.room === "dunes") words(c, touchy() ? L("حرّك إصبعك يسار الشاشة تمشي، والأزرار على اليمين", "Slide on the left to walk, buttons are on the right") : L(`${kn("left")} ${kn("right")} للمشي، ${kn("jump")} للنط، ${kn("atk")} للضرب، ${kn("heal")} للعلاج، ${kn("use")} للتفاعل، ${kn("map")} للخريطة`, `${kn("left")} ${kn("right")} to move, ${kn("jump")} to jump, ${kn("atk")} to strike, ${kn("heal")} to heal, ${kn("use")} to interact, ${kn("map")} for the map`), W / 2, W < H ? H * .34 : H - 36, 16, "rgba(244,230,200,.6)")
    if (talk?.cur) dialog(c, W, H, rtl)
    if (trial) STAR.score(c, trial, W, H, L)
    if (end && !roll) {
      c.fillStyle = "rgba(4,4,16,.95)"
      c.fillRect(0, 0, W, H)
      words(c, L("النهاية", "The End"), W / 2, H * .36, 20, "#e8b64c", 600)
      words(c, L(...ENDS[end]), W / 2, H * .45, 44, "#f4e6c8", 700)
      words(c, L("شكرًا إنك مشيت الطريق مع رهف ونجم", "Thank you for walking the road with Rahaf and Najm"), W / 2, H * .55, 20, "rgba(244,230,200,.75)")
      if (end === "south") words(c, L("ثلاث نجوم رجعت لمكانها، وباقي قرار رهف ونجم", "Three stars are home again, and Rahaf and Najm still have a choice to make"), W / 2, H * .62, 16, "rgba(244,230,200,.6)")
      else if (end !== "stay" && !S.ends?.stay) words(c, L("فيه نهاية ثالثة، وتنفتح بقراراتك في الطريق", "There is a third ending, opened by your choices along the road"), W / 2, H * .62, 16, "rgba(244,230,200,.5)")
      if (!demo && rested > 1) {
        const lines = [touchy() ? ["اضغط الشاشة وكمّل اللعب بكل مهاراتك ونقاطك", "Tap to keep playing with all your skills and points"] : ["اضغط Enter وكمّل اللعب بكل مهاراتك ونقاطك", "Press Enter to keep playing with all your skills and points"], ["وفي قائمة الحفظ رحلة جديدة أصعب، ومعك كل اللي جمعته", "A harder new journey waits in the save menu, and you keep everything you earned"]]
        c.globalAlpha = Math.min(1, rested - 1)
        lines.forEach((l, i) => rows(c, L(...l), 18 - i * 2, W - 40).forEach((q, j) => words(c, q, W / 2, H * (.74 + i * .08) + j * 26, 18 - i * 2, i ? "rgba(244,230,200,.6)" : "#ffd27a", 600)))
        c.globalAlpha = 1
      }
    }
    if (fade > 0) {
      c.fillStyle = `rgba(0,0,0,${fade})`
      c.fillRect(0, 0, W, H)
    }
    if (chap) chapCard(c, W, H)
  }
  if (duel) rally()
  return g
}
MENU.rahaf = (path, {load}) => {
  if (path[0] !== "keys" || !path[1]) removeEventListener("keydown", STAR.capFn, true)
  STAR.trying = null
  if (path[0] === "w") return STAR.wardrobe(path, load)
  STAR.wear.fit()
  if (path[0] === "keys") {
    if (path[1] === "reset") {
      store.set("rahaf:keys", {})
      return MENU.rahaf(["keys"], {load})
    }
    const kb = STAR.bind(), a = STAR.acts.find(x => x[0] === path[1])
    if (a) {
      STAR.capture(a[0])
      return {look: "main", text: [`اضغط الزر اللي تبيه ${a[2]}`, `Press the key you want for ${a[1][1]}`], picks: [{label: ["إلغاء", "Cancel"], go: ["keys"]}]}
    }
    return {look: "main", text: ["الأزرار", "Controls"], picks: STAR.acts.map(([id, n]) => ({label: n, sub: [kb[id].map(c => STAR.kname(c)[0]).join("، "), kb[id].map(c => STAR.kname(c)[1]).join(", ")], go: ["keys", id]})).concat({label: ["رجّع الأزرار الأصلية", "Restore defaults"], go: ["keys", "reset"]}, {label: ["رجوع", "Back"], go: ["set"]})}
  }
  const set = store.get("rahaf:set", {shake: 1, speed: 1, hints: 1}), back = {label: ["رجوع", "Back"], go: ["main"]}
  if (path[0] === "set") {
    if (path[1]) store.set("rahaf:set", Object.assign(set, {[path[1]]: path[2]}))
    const on = (v, f) => v ? [f ? "شغالة" : "شغال", "On"] : [f ? "طافية" : "طافي", "Off"]
    return {look: "main", text: ["الإعدادات", "Settings"], picks: [
      {label: ["اهتزاز الشاشة", "Screen shake"], sub: on(set.shake), go: ["set", "shake", set.shake ? 0 : 1]},
      {label: ["سرعة الكلام", "Text speed"], sub: [["بطيئة", "Slow"], ["عادية", "Normal"], ["سريعة", "Fast"]][set.speed], go: ["set", "speed", (set.speed + 1) % 3]},
      {label: ["تلميحات الأزرار", "Control hints"], sub: on(set.hints, 1), go: ["set", "hints", set.hints ? 0 : 1]},
      {label: ["الأزرار", "Controls"], sub: ["غيّر أزرار اللعب", "Change the game keys"], go: ["keys"]},
      back
    ]}
  }
  if (path[0] === "d" || path[0] === "p") {
    const plus = path[0] === "p", ready = path[2] === "south"
    return {look: "main", text: plus ? ["رحلة جديدة بنفس مهاراتك ونقاطك، والوحوش أقوى", "A new journey with the same skills and points, against stronger beasts"] : ready ? ["الأراضي الثلاث أصعب من القصة، اختر الصعوبة", "The Three Lands are harder than the story, pick a difficulty"] : ["اختر الصعوبة", "Pick a difficulty"], picks: STAR.levels.map(([label, sub], diff) => ({label, sub, opt: {slot: path[1], diff, ...plus ? {plus: 1} : {fresh: 1, ...ready && {ready: 1}}}})).concat(plus || ready ? [] : {label: ["ابدأ من الأراضي الثلاث", "Start at the Three Lands"], sub: ["توسعة بعد القصة، تبدأ فيها بنقاط تفتح مهاراتك", "The expansion after the story, with points to spend on skills"], go: ["d", path[1], "south"]}, back)}
  }
  if (path[0] === "s") {
    if (!load("slot" + path[1])) return MENU.rahaf(["d", path[1]], {load})
    if (path[2]) return {look: "main", text: ["التحديات", "Challenges"], picks: STAR.challenge(path[1], load("slot" + path[1])).concat({label: ["رجوع", "Back"], go: ["s", path[1]]})}
    const s = load("slot" + path[1]), won = Object.keys(s.trial || {}).length, over = s.f.done || s.ends && s.f.b_gate
    return {look: "main", text: [`الحفظ ${path[1]}`, `Save ${path[1]}`], picks: [{label: ["كمّل", "Continue"], opt: {slot: path[1]}}].concat(over && s.ch < 7 ? {label: ["الأراضي الثلاث", "The Three Lands"], sub: ["توسعة بمناطق ووحوش جديدة، وأصعب من القصة", "An expansion with new lands and beasts, harder than the story"], opt: {slot: path[1], dlc: 1}} : [], over ? {label: ["رحلة جديدة", "New journey"], sub: ["القصة من أولها بنفس مهاراتك ونقاطك، والوحوش أقوى", "The story from the start with your skills and points, against stronger beasts"], go: ["p", path[1]]} : [], {label: ["التحديات", "Challenges"], sub: [`خلصت ${won} من ${STAR.trials.length}`, `${won} of ${STAR.trials.length} done`], go: ["s", path[1], 1]}, {label: ["ابدأ من جديد", "Start over"], sub: ["ينمسح هالحفظ", "This save is erased"], go: ["d", path[1]]}, back)}
  }
  if (!path[0]) return {look: "title", text: ["رهف لقت نجم طايح من السما وحبّته، بس كل يوم يبقى فيه على الأرض يخف نوره", "Rahaf found a star fallen from the sky and loved him, but every day he stays on earth his light fades"], picks: [{label: ["ابدأ", "Start"], go: ["main"]}]}
  return {look: "main", text: ["اختر الحفظ", "Pick a save"], picks: [1, 2, 3].map(i => {
    const s = load("slot" + i), m = s && Math.max(1, Math.round(s.time / 60)), ar = m === 1 ? "دقيقة" : m === 2 ? "دقيقتين" : m <= 10 ? m + " دقايق" : m + " دقيقة"
    return {label: [`الحفظ ${i}`, `Save ${i}`], sub: s ? [`${s.loop ? `الرحلة ${s.loop + 1}، ` : ""}${STAR.nth[(s.ch || 1) - 1][0]}، ${STAR.rooms[s.room].n[0]}، ${ar}`, `${s.loop ? `Journey ${s.loop + 1}, ` : ""}${STAR.nth[(s.ch || 1) - 1][1]}, ${STAR.rooms[s.room].n[1]}, ${m} min`] : ["فاضية", "Empty"], go: ["s", i]}
  }).concat({label: ["التخصيص", "Customize"], sub: ["ملابس وحركات رهف ونجم", "Outfits and moves for Rahaf and Najm"], go: ["w"]}, {label: ["الإعدادات", "Settings"], go: ["set"]})}
}
ITEMS.flat().find(x => x.key === "rahaf").live = STAR.cover
