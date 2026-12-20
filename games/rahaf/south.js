STAR.fresh = diff => ({room: "dunes", bench: null, hp: 0, light: 0, f: {}, diff, time: 0, ch: 1, falls: 0, trips: 0})
STAR.again = (old, diff) => {
  const keep = Object.fromEntries(["sk", "pts", "q", "trial", "seen", "kills", "kin", "gift", "time", "ends"].map(k => [k, old[k]]))
  return {...STAR.fresh(diff), ...keep, f: {dash: 1, climb: 1, ult: 1}, loop: (old.loop || 0) + 1, ends: {...keep.ends, ...old.f.done && {[old.f.done]: 1}}}
}
STAR.ready = diff => ({...STAR.fresh(diff), room: "peak3", ch: 6, ready: 1, pts: 520, f: Object.fromEntries("intro fell met boss dash climb ult b_deep b_salt b_oasis b_storm b_gate freed remember guard q_mural q_salt_in q_cage q_oasis_in q_spring q_storm_in q_tent q_peak_in".split(" ").map(k => [k, 1]))})
STAR.reopen = S => {
  if (S.f.done) S.ends = {...S.ends, [S.f.done]: 1}
  delete S.f.done
  if (S.ends) for (const [id, flag] of [["cage", "freed"], ["spring", "remember"], ["tent", "guard"]]) if (!S.f[flag]) delete S.f["q_" + id]
}

STAR.ch.push(
  {n: ["بحر الزجاج", "The Sea of Glass"], sub: ["نزلت الصواعق على الرمل ليلة كاملة، وصار الرمل زجاج", "Lightning fell on the sand for a whole night, and the sand turned to glass"]},
  {n: ["حرّة النار", "The Burning Harrat"], sub: ["حجر أسود وتحته نار ما نامت من ألف سنة", "Black stone, and beneath it a fire that has not slept for a thousand years"]},
  {n: ["البحر الأسود", "The Black Sea"], sub: ["تحت آخر موجة، ما فيه إلا النور اللي معك", "Below the last wave, there is no light but the one you carry"]}
)
STAR.nth.push(["الأرض الأولى", "The First Land"], ["الأرض الثانية", "The Second Land"], ["الأرض الثالثة", "The Third Land"])
Object.assign(STAR.first, {7: "g1", 8: "f1", 9: "a1"})
Object.assign(STAR.worth, {x: 2, m: 4, a: 3, k: 6, queen: 40, sting: 50, mother: 80})
Object.assign(STAR.themes, {
  glass: {sky: ["#0d0622", "#34154e", "#a84a78"], dunes: ["#3a1c5c", "#2c1448", "#1f0e36"], earth: ["#43296e", "#110922"], top: ["#8f6bd0", "#f4dcff"], stars: .7, moon: 0, spike: ["#1c0f38", "#b48af0", "#f6e6ff"], mote: "240,200,255"},
  fire: {sky: ["#060304", "#240b0e", "#8a2a12"], dunes: ["#230d0f", "#1a090b", "#120607"], earth: ["#2e1c1b", "#0a0505"], top: ["#64301f", "#ff9a4a"], stars: .12, moon: 0, lava: 1, mote: "255,150,70"},
  abyss: {sky: ["#01050d", "#03202c", "#0a4a54"], dunes: ["#062a36", "#042029", "#03171e"], earth: ["#15404a", "#030c13"], top: ["#2a7a7e", "#9af2e2"], stars: 0, moon: 0, spike: ["#04141c", "#1c5a66", "#8ff0e0"], mote: "170,255,240"}
})
Object.assign(STAR.beats, {
  fangs: {w: 30, g: [[0, 13], [4, -1], [26, 13]], p: [[11, 7, 8], [10, 12, 13], [11, 17, 18], [10, 22, 23]], f: [[10, 6], [20, 6]]},
  carousel: {w: 34, g: [[0, 13], [4, -1], [30, 13]], m: [[12, 5, 2, 6, 0, 4.4], [10, 15, 2, 0, 2, 3], [12, 20, 2, 6, 0, 4.2]], f: [[16, 5]]},
  pillars: {w: 29, g: [[0, 13], [4, -1], [7, 11], [10, -1], [13, 9], [16, -1], [19, 11], [22, -1], [25, 13]], f: [[11, 6], [18, 5]]},
  towers: {w: 28, g: [[0, 13], [6, 5], [9, -1], [15, 5], [18, 13]], f: [[22], [12, 2]]},
  lair: {w: 28, g: [[0, 13]], p: [[10, 5, 8], [10, 18, 21], [7, 11, 15]], f: [[9], [15], [21], [13, 5]]},
  bridge: {w: 30, g: [[0, 13], [4, -1], [26, 13]], x: [[12, 6, 7], [11, 10, 11]], m: [[10, 14, 2, 0, 3, 3.2]], p: [[11, 19, 21]], f: [[12, 6], [20, 6]]}
})
Object.assign(STAR.rooms, {
  g1: {ch: 7, intro: "g_in", theme: "glass", n: ["شاطئ الزجاج", "The Glass Shore"], r: "g2", wall: "l", prop: "J", way: [["flat", "c"], ["rest"], ["hills", "mc"], ["fangs", "f"], ["perch", "zmc"], ["pillars", "ff"], ["lair", "mzmf"], ["rest"]]},
  g2: {ch: 7, theme: "glass", n: ["حقل الصواعق", "The Field of Lightning"], l: "g1", r: "g3", prop: "J", way: [["hills", "mg"], ["carousel", "v"], ["climb", "s"], ["fangs", "wf"], ["rest"], ["perch", "gmz"], ["towers", "mw"], ["lair", "gmsw"], ["rest"]]},
  g3: {ch: 7, theme: "glass", n: ["الممر المنكسر", "The Broken Passage"], l: "g2", r: "g4", prop: "J", way: [["pillars", "wv"], ["bounce", "mz"], ["bridge", "ff"], ["chimney", "m"], ["rest"], ["hops", "w"], ["lair", "mmgv"], ["towers", "gf"], ["flat", "m"], ["rest"]]},
  g4: {ch: 7, theme: "glass", n: ["عرش الملكة", "The Queen's Throne"], l: "g3", wall: "r", g: [[0, 13]], p: [[10, 13, 16], [10, 29, 32]], o: [["L", 1], ["J", 3], ["J", 47], ["Q", 44, null, "ch7end"]]},
  f1: {ch: 8, intro: "f_in", theme: "fire", n: ["حافة الحرّة", "The Edge of the Harrat"], r: "f2", wall: "l", prop: "J", way: [["flat", "x"], ["rest"], ["hills", "hx"], ["gap", "f"], ["perch", "xhx"], ["bridge", "fv"], ["climb", "s"], ["lair", "hhxf"], ["rest"]]},
  f2: {ch: 8, theme: "fire", n: ["نهر النار", "The River of Fire"], l: "f1", r: "f3", prop: "J", way: [["carousel", "v"], ["flat", "k"], ["fangs", "ff"], ["perch", "cxs"], ["rest"], ["risers", "v"], ["towers", "hf"], ["ferry", "v"], ["lair", "kxhv"], ["rest"]]},
  f3: {ch: 8, theme: "fire", n: ["بطن البركان", "The Belly of the Volcano"], l: "f2", r: "f4", prop: "J", way: [["pillars", "fv"], ["hills", "kz"], ["chimney", "x"], ["bridge", "vf"], ["rest"], ["lift", "gx"], ["hops", "v"], ["lair", "khgv"], ["crumbs", "f"], ["flat", "k"], ["rest"]]},
  f4: {ch: 8, theme: "fire", n: ["قلب الحرّة", "The Heart of the Harrat"], l: "f3", wall: "r", g: [[0, 13]], p: [[11, 12, 15], [11, 28, 31]], o: [["L", 1], ["J", 3], ["J", 47], ["Q", 44, null, "ch8end"]]},
  a1: {ch: 9, intro: "a_in", theme: "abyss", n: ["باب الغوص", "The Diver's Gate"], r: "a2", wall: "l", prop: "J", way: [["flat", "c"], ["rest"], ["hills", "gc"], ["isles", "aw"], ["perch", "csg"], ["fangs", "aw"], ["towers", "ga"], ["lair", "gcsa"], ["rest"]]},
  a2: {ch: 9, theme: "abyss", n: ["مدينة اللؤلؤ", "The City of Pearls"], l: "a1", r: "a3", prop: "J", way: [["climb", "g"], ["pillars", "aw"], ["bounce", "gs"], ["carousel", "a"], ["rest"], ["hills", "gzw"], ["bridge", "wa"], ["lair", "ggza"], ["chimney", "c"], ["rest"]]},
  a3: {ch: 9, theme: "abyss", n: ["المنحدر الأسود", "The Black Slope"], l: "a2", r: "a4", prop: "J", way: [["fangs", "aa"], ["perch", "zgs"], ["towers", "gw"], ["hops", "a"], ["rest"], ["crumbs", "a"], ["lair", "gmza"], ["pillars", "aa"], ["lift", "gg"], ["flat", "k"], ["rest"]]},
  a4: {ch: 9, theme: "abyss", n: ["القاع", "The Bottom"], l: "a3", wall: "r", g: [[0, 13]], p: [[11, 12, 15], [11, 28, 31]], o: [["L", 1], ["J", 3], ["J", 47], ["Q", 44, null, "ch9end"]]}
})
STAR.rooms.peak3.o.push(["Q", 13, null, "south"])
STAR.trials.push({id: "lands", flag: "b_dark", dlc: 1, rush: 1, pay: 200, cup: 28, n: ["ليلة الأراضي الثلاث", "Night of the Three Lands"], d: ["زعماء الأراضي الثلاث ورا بعض، وبين كل واحد والثاني قلبين بس", "The three lords in a row, with only two hearts back between them"], l: ["g4", "f4", "a4"]})

STAR.lords = (R, N, X) => ({
  g4: {n: ["ملكة الزجاج", "The Queen of Glass"], kind: "queen", flag: "b_glass", at: 5, min: 5, aw: 24,
    cue: [X("تنعكس رهف في ألف قطعة زجاج، وقطعة وحدة منها تتحرك", "Rahaf is reflected in a thousand shards, and one of them moves"), N("النجمة في تاجها يا رهف، أشوفها ترجف", "The star is in her crown, Rahaf, I can see it shaking"), R("أجل التاج بيطيح", "Then the crown will fall")],
    after: [X("تكسّر التاج، وطلعت منه النجمة الأولى", "The crown breaks, and the first star rises from it"), N("وهي طالعة تركت لك شي، حطي يدك على قلبك", "She left you something on her way up, put your hand on your heart")]},
  f4: {n: ["عقرب الحرّة", "The Harrat Scorpion"], kind: "sting", flag: "b_fire", at: 5, min: 5, aw: 25,
    cue: [X("الجبل اللي قدامهم فتح عيونه", "The hill in front of them opens its eyes"), R("هذا مو جبل يا نجم", "That is not a hill, Najm"), N("لا تطالعين المخالب، طالعي ذيله", "Do not watch the claws, watch the tail")],
    after: [X("برد الحجر، ومن شق في ظهره طلعت النجمة الثانية", "The stone cools, and from a crack in its back the second star rises"), R("كانت هنا كل هالوقت، وسط النار؟", "She was here all this time, in the middle of the fire?"), N("النجوم أصلها نار، بس الوحدة هي اللي تطفيها", "Stars are made of fire. It is loneliness that puts them out")]},
  a4: {n: ["أم الظلام", "The Mother of Darkness"], kind: "mother", flag: "b_dark", at: 5, min: 5,
    cue: [X("نور صغير يتمايل في العتمة، ووراه ألف ناب", "A small light sways in the dark, and behind it a thousand fangs"), N("رهف، هذا النور مو نجمة، هذا طعم", "Rahaf, that light is not a star, it is bait"), R("والنجمة الثالثة؟", "And the third star?"), N("في بطنها", "In its belly"), R("أجل بنطلعها", "Then we will get her out")],
    after: [X("انطفى الطعم، وطلع النور الحقيقي، وضوّى القاع كله", "The bait goes out, the true light rises, and the whole seabed shines"), N("ثلاث نجوم يا رهف، ما بقى أحد ضايع", "Three stars, Rahaf. No one is lost anymore"), R("باقي إنت", "All but you"), N("أنا لقيتيني من أول ليلة", "You found me on the very first night")]}
})
STAR.south = ({say, goto, R, N, X, close}) => ({
  south: () => say([X("من راس الجبل بانت ثلاث بقع سودا في الأرض، ما فوقها ولا نجمة", "From the summit, three black patches show on the earth, with no star above them"), N("يوم انفتح ريش آكل النجوم، ثلاث نجوم ما رجعت، طاحت هناك", "When the Star Eater's feathers opened, three stars never came home. They fell there"), R("ومين بيرجّعهم؟", "And who will bring them back?"), N("الأراضي ذيك أصعب من كل اللي مرينا فيه", "Those lands are harder than anything we have crossed"), R("ما قدرت أنام ليلة على نجمة وحدة، تبيني أنام على ثلاث؟", "I could not sleep one night over a single star. You want me to sleep over three?")], () => goto(7)),
  g_in: () => say([R("الأرض تلمع، كأني أمشي فوق السما", "The ground shines, as if I am walking on the sky"), N("انتبهي، الوحوش هنا تضرب مرتين ورا بعض", "Careful, the beasts here strike twice in a row")]),
  ch7end: () => say([X("ورا العرش حجر أسود، ودخان يغطي النجوم", "Behind the throne lies black stone, and smoke that hides the stars"), N("النجمة الثانية هناك، أحس بحرارتها", "The second star is there, I can feel her heat")], () => goto(8)),
  f_in: () => say([N("لا تلمسين اللي يمشي على ست رجول، ينفجر", "Do not touch the ones that walk on six legs, they burst"), R("فيه شي هنا ما ينفجر؟", "Is there anything here that does not?"), N("أنا", "Me")]),
  ch8end: () => say([X("نزلت الحمم للبحر، وفتحت لهم طريق تحت الموية", "The lava runs down to the sea, and opens a road beneath the water"), R("أعرف أسبح في الرمل بس", "I only know how to swim in sand"), N("نوري بيخلي لك هوا، خلك قريبة مني", "My light will hold air for you. Stay close to me")], () => goto(9)),
  a_in: () => say([X("فوقهم البحر كله، وحولهم بيوت بنوها الغواصين من لولو", "The whole sea is above them, and around them houses the divers built from pearl"), R("جدتي كانت تقول إن البحر يحفظ اللي ينساه البر", "Grandmother used to say the sea keeps what the land forgets"), N("ويحفظ أشياء تمنّى البر إنه ما شافها", "It also keeps things the land wishes it had never seen")]),
  ch9end: () => say([X("طلعوا للشاطئ، والسما فوقهم ما فيها ولا بقعة سودا", "They come up to the shore, and there is not one black patch left in the sky"), N("تدرين وش يقولون عنك فوق؟", "Do you know what they say about you up there?"), R("وش يقولون؟", "What do they say?"), N("يقولون فيه بنت على الأرض، أي نجمة تطيح تروح لها", "They say there is a girl on earth, and any star that falls goes to her")], close)
})

STAR.scape = (c, W, H, cx, cy, t, name, glow) => {
  const lap = (i, gap, par, n) => ((i * gap - cx * par) % (gap * n) + gap * n) % (gap * n) - gap
  if (name === "glass") {
    const bolt = Math.max(0, Math.sin(t * .7) * Math.sin(t * 2.9 + 1) - .86) * 7
    if (bolt) { c.fillStyle = `rgba(230,200,255,${bolt * .22})`; c.fillRect(0, 0, W, H) }
    for (const [par, n, s, a] of [[.1, 9, .5, .28], [.24, 8, .85, .5]]) for (let i = 0; i < n; i++) {
      const x = lap(i, W / n * 1.5, par, n + 1), h = H * (.2 + (i * 37 % 10) / 22) * s, w = h * .16, y = H * (.74 + par * .3) - cy * par, k = (i * 53 % 10 - 5) * .05
      c.save()
      c.translate(x, y)
      c.rotate(k)
      c.globalAlpha = a
      poly(c, "#e9c8ff", -w, 0, -w * .6, -h * .8, 0, -h, 0, 0)
      poly(c, "#6a3fb0", 0, 0, 0, -h, w * .7, -h * .7, w, 0)
      poly(c, "#ffffff", -w * .6, -h * .8, 0, -h, -w * .1, -h * .6)
      c.restore()
    }
    c.globalAlpha = 1
  } else if (name === "fire") {
    const x = W * .7 - cx * .06, y = H * .78 - cy * .2
    glow(c, x, y - H * .42, H * .5, "rgba(255,110,40,A)", .4 + Math.sin(t * 2) * .05)
    for (let i = 0; i < 7; i++) { const u = (t * .05 + i / 7) % 1; c.fillStyle = `rgba(60,36,36,${.5 * Math.sin(u * Math.PI)})`; c.beginPath(); c.arc(x + Math.sin(i * 3 + u * 4) * 30 + u * 120, y - H * .42 - u * H * .4, 30 + u * 90, 0, Math.PI * 2); c.fill() }
    c.fillStyle = "#160a0c"
    c.beginPath()
    c.moveTo(x - H * .75, y)
    c.quadraticCurveTo(x - H * .2, y - H * .12, x - H * .07, y - H * .43)
    c.lineTo(x + H * .07, y - H * .42)
    c.quadraticCurveTo(x + H * .22, y - H * .12, x + H * .8, y)
    c.fill()
    c.save()
    c.globalCompositeOperation = "lighter"
    c.lineCap = "round"
    for (const [d, w] of [[-1, 4], [.2, 7], [1.2, 3]]) for (const [z, a] of [[3, .16], [1, .8]]) {
      c.strokeStyle = `rgba(255,${120 + z * 10},50,${a})`
      c.lineWidth = w * z
      c.beginPath()
      c.moveTo(x + d * 14, y - H * .42)
      c.quadraticCurveTo(x + d * 26, y - H * .24, x + d * 70 + 10, y - H * .13)
      c.lineTo(x + d * 130, y)
      c.stroke()
    }
    c.restore()
  } else {
    c.save()
    c.globalCompositeOperation = "lighter"
    for (let i = 0; i < 6; i++) {
      const x = W * (i / 5) + Math.sin(t * .2 + i) * 60 - cx * .02 % 200, g = c.createLinearGradient(0, 0, 0, H * .85)
      g.addColorStop(0, `rgba(90,220,220,${.1 + .05 * Math.sin(t * .6 + i * 2)})`)
      g.addColorStop(1, "rgba(90,220,220,0)")
      c.fillStyle = g
      c.beginPath()
      c.moveTo(x, 0)
      c.lineTo(x + 70, 0)
      c.lineTo(x - 60, H * .85)
      c.lineTo(x - 240, H * .85)
      c.fill()
    }
    c.restore()
    for (let i = 0; i < 7; i++) {
      const x = lap(i, W / 5, .16, 8), y = H * .8 - cy * .25, h = H * (.22 + (i * 29 % 7) / 30)
      c.fillStyle = "#05242e"
      c.fillRect(x, y - h, 30, h + 80)
      c.fillRect(x - 7, y - h - 8, 44, 12)
      c.fillRect(x + 100, y - h * .6, 30, h)
      c.beginPath()
      c.arc(x + 65, y - h * .6, 50, Math.PI, 0)
      c.arc(x + 65, y - h * .6, 36, 0, Math.PI, true)
      c.fill()
    }
    for (let i = 0; i < 12; i++) {
      const x = lap(i, W / 9, .34, 13), y = H + 10, h = H * (.3 + (i * 41 % 9) / 26)
      c.strokeStyle = "#063642"
      c.lineCap = "round"
      for (let j = 0; j < 9; j++) { const u = j / 9; c.lineWidth = 13 * (1 - u * .8); c.beginPath(); c.moveTo(x + Math.sin(t * .9 + i + u * 3) * 30 * u, y - h * u); c.lineTo(x + Math.sin(t * .9 + i + u * 3 + .33) * 30 * (u + .11), y - h * (u + .12)); c.stroke() }
    }
  }
}
STAR.motes = (c, W, H, cx, t, th) => {
  for (let i = 0; i < 60; i++) {
    const a = i * .618 % 1, b = i * .7548 % 1, v = 18 + b * 46, x = ((a * W + Math.sin(t * .8 + i) * 26 - cx * .25) % W + W) % W, y = H - (b * H + t * v) % H, q = .35 + .5 * Math.sin(t * 2 + i * 3)
    if (th.stars) disc(c, x, y, .8 + a * 1.6, `rgba(${th.mote},${Math.max(0, q)})`)
    else { c.strokeStyle = `rgba(${th.mote},${.25 + q * .2})`; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 1.4 + a * 3.4, 0, Math.PI * 2); c.stroke() }
  }
}
STAR.prop = (c, name, x, y, t, glow, seed) => {
  c.save()
  c.translate(x, y)
  if (name === "glass") {
    glow(c, 0, -40, 90, "rgba(220,150,255,A)", .18 + Math.sin(t * 1.4 + seed) * .05)
    for (const [d, w, h, a] of [[-22, 9, 52, -.34], [20, 8, 44, .4], [-6, 12, 96, -.06], [9, 8, 66, .16]]) {
      c.save()
      c.translate(d, 3)
      c.rotate(a)
      c.globalAlpha = .86
      poly(c, "#f2dcff", -w, 0, -w * .7, -h * .78, 0, -h, 0, 0)
      poly(c, "#7a52c4", 0, 0, 0, -h, w * .7, -h * .72, w, 0)
      poly(c, "#ffffff", -w * .7, -h * .78, 0, -h, w * .7, -h * .72, 0, -h * .62)
      c.restore()
    }
  } else if (name === "fire") {
    glow(c, 0, -34, 80, "rgba(255,120,40,A)", .34 + Math.sin(t * 5 + seed) * .06)
    poly(c, "#1c1011", -40, 4, -24, -22, -13, -44, 13, -42, 26, -18, 42, 4)
    poly(c, "#35201d", -40, 4, -24, -22, -13, -44, -5, -40, -12, -14, -18, 4)
    c.fillStyle = "#ff9a3a"
    c.beginPath()
    c.ellipse(0, -42, 13, 3.4, 0, 0, Math.PI * 2)
    c.fill()
    for (let i = 0; i < 7; i++) { const u = (t * .7 + i / 7 + seed * .1) % 1; c.globalAlpha = 1 - u; disc(c, Math.sin(i * 4) * 22 * u, -44 - u * 70 + u * u * 44, 3.2 - u * 2, i % 2 ? "#ffd27a" : "#ff7a2a") }
  } else {
    const hue = [["#ff7a94", "#8a2c50"], ["#ffc07a", "#8a4a2c"], ["#b48aff", "#4a2c8a"]][seed % 3], arm = (x0, y0, a, l, n) => {
      const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l
      STAR.den.bone(c, x0, y0, 1.6 + n * 1.3, x1, y1, 1.2 + n, hue[0])
      if (n) for (const d of [-.5, .42]) arm(x1, y1, a + d + Math.sin(t + n + seed) * .03, l * .74, n - 1)
      else { glow(c, x1, y1, 9, "rgba(170,255,240,A)", .5); disc(c, x1, y1, 1.5, "#e8fffa") }
    }
    for (const [d, a, l] of [[-14, -1.9, 19], [2, -1.5, 25], [17, -1.2, 17]]) arm(d, 2, a, l, 3)
    c.fillStyle = hue[1]
    c.beginPath()
    c.ellipse(0, 3, 30, 7, 0, Math.PI, 0)
    c.fill()
  }
  c.restore()
}
STAR.hits = {
  magma: (c, q, u, t, glow) => {
    const h = q.h * u, g = c.createLinearGradient(0, q.y - h, 0, q.y)
    g.addColorStop(0, "#fff2b0")
    g.addColorStop(.25, "#ff9a3a")
    g.addColorStop(1, "#b02a10")
    glow(c, q.x, q.y - h * .5, 120, "rgba(255,120,40,A)", .5)
    c.fillStyle = g
    c.beginPath()
    c.moveTo(q.x - q.w / 2, q.y)
    for (let i = 0; i <= 6; i++) c.lineTo(q.x - q.w * (.36 - i * .02) + Math.sin(t * 22 + i * 2) * 5, q.y - h * i / 6)
    c.quadraticCurveTo(q.x, q.y - h - 26, q.x + q.w * .24, q.y - h)
    for (let i = 6; i >= 0; i--) c.lineTo(q.x + q.w * (.36 - i * .02) + Math.sin(t * 20 + i * 2 + 2) * 5, q.y - h * i / 6)
    c.lineTo(q.x + q.w / 2, q.y)
    c.fill()
    for (let i = 0; i < 6; i++) disc(c, q.x + Math.sin(i * 5 + t * 9) * q.w * .8, q.y - h - 10 + Math.cos(i * 3 + t * 8) * 24, 3 + i % 3, i % 2 ? "#ffd27a" : "#ff7a2a")
  },
  tentacle: (c, q, u, t, glow) => {
    const {rope, up} = STAR.den, n = 12, pts = Array.from({length: n}, (_, i) => { const v = i / (n - 1); return [q.x + Math.sin(t * 7 + v * 4 + q.x) * 16 * v, q.y + 16 - q.h * u * v] })
    glow(c, q.x, q.y - 20, 70, "rgba(90,240,220,A)", .35)
    rope(c, pts, 18, 3, "#1f5a68")
    pts.forEach(([x, y], i) => { if (i % 2 === 0 && i < 11) { const r = 6 - i * .42; disc(c, x + 6 - i * .3, y, r, "#d88aa0"); disc(c, x + 6 - i * .3, y, r * .5, "#5a1c34") } })
  }
}
STAR.tints = {magma: "#ff8a3a", tentacle: "#5fe8d8", crystal: "#6fd6ff", cage: "#f2eef8", bolt: "#ffe9a8", beam: "#ff9a6a"}

Object.assign(STAR.boss, {
  queen: {
    hp: 105, w: 84, h: 128,
    start: b => Object.assign(b, {st: "stalk", y: 560, dir: -1, e: {ph: 0}}),
    open: b => b.st !== "up",
    touch: b => b.st === "dash" || b.st === "drop",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.28 : 1)
      if (b.st === "stalk") {
        b.dir = Math.sign(p.x - b.x) || 1
        if (Math.abs(p.x - b.x) > 110) b.x += b.dir * 130 * sp * dt
        if (b.t > .85 / sp) { b.n++; b.shots = 0; k.go(["ready", "fan", "sweep", "coil", "ready", "hail"][b.n % 6]) }
      } else if (b.st === "ready") {
        if (b.t > (b.shots ? .24 : .46) / sp) { k.go("dash"); k.swish(); k.thud(.08) }
      } else if (b.st === "dash") {
        b.x += b.dir * 880 * sp * dt
        if (b.t > .34) {
          b.shots++
          b.dir = Math.sign(p.x - b.x) || 1
          k.go(b.shots < (b.rage ? 4 : 2) ? "ready" : "tired")
        }
      } else if (b.st === "fan") {
        if (b.shots < (b.rage ? 4 : 3) && b.t > .4 + b.shots * .55 / sp) {
          const a = Math.atan2(p.y - 36 - b.y + 90, p.x - b.x), o = b.shots++ % 2 * .11
          for (let i = -3; i <= 3; i++) k.shot({x: b.x + b.dir * 30, y: b.y - 90, vx: Math.cos(a + i * .22 + o) * 400 * sp, vy: Math.sin(a + i * .22 + o) * 400 * sp, g: 0, life: 2.6, r: 8, col: "#e8c4ff", lit: 1, shard: 1})
          k.ting(1480, .03)
        }
        if (b.t > (b.rage ? 2.7 : 2.1) / sp) k.go("stalk")
      } else if (b.st === "sweep") {
        if (!b.shots && b.t > .25) {
          b.shots = 1
          for (let i = 1; i < 9; i++) for (const s of [-1, 1]) k.strike({x: b.x + s * i * 92, w: 52, h: 170, warn: .55 + i * .13 / sp, d: .34, kind: "crystal"})
          if (b.rage) for (let i = 1; i < 9; i++) for (const s of [-1, 1]) k.strike({x: b.x + s * (i * 92 + 46), w: 46, h: 130, warn: 1.5 + i * .13 / sp, d: .34, kind: "crystal"})
        }
        if (b.t > (b.rage ? 2.7 : 1.8)) k.go("stalk")
      } else if (b.st === "coil") {
        if (b.t > .5 / sp) { k.go("up"); k.fx.add(b.x, F, 26, "#e8c4ff", 240, .7, 4) }
      } else if (b.st === "up") {
        b.y -= 1500 * dt
        if (b.t > .55) b.x += (p.x - b.x) * Math.min(1, dt * 7)
        if (b.t > 1.2 / sp) k.go("drop", {y: F - 520})
      } else if (b.st === "drop") {
        b.y += 1700 * dt
        if (b.y >= F) {
          b.y = F
          k.jolt(.5)
          k.thud(.16)
          for (const s of [-1, 1]) k.wave(b.x, s * 420 * sp, "#d8a8ff", 1.2)
          for (let i = 0; i < 8; i++) k.shot({x: b.x, y: F - 30, vx: Math.cos(Math.PI + i * Math.PI / 7) * 330, vy: Math.sin(Math.PI + i * Math.PI / 7) * 420, r: 8, col: "#e8c4ff", shard: 1})
          b.falls = (b.falls || 0) + 1
          k.go(b.rage && b.falls % 2 ? "coil" : "tired")
        }
      } else if (b.st === "hail") {
        if (b.shots < (b.rage ? 4 : 3) && b.t > .4 + b.shots * .7 / sp) {
          const gap = Math.floor(Math.random() * 8), n = 9
          b.shots++
          for (let i = 0; i < n; i++) if (i !== gap && i !== gap + 1) k.shot({x: p.x + (i - 4) * 78, y: 60, vx: 0, vy: 120, g: 760 * sp, life: 3, r: 9, col: "#e8c4ff", lit: 1, shard: 1})
          k.ting(1900, .02)
        }
        if (b.t > (b.rage ? 3.6 : 3) / sp) k.go("stalk")
      } else if (b.t > (b.rage ? 1 : 1.35)) k.go("stalk")
    },
    draw(c, b, k) {
      const O = STAR.den.kinds.mantis, e = b.e, st = {ready: "wind", dash: "rush", coil: "wind", drop: "rush"}[b.st] || "walk"
      if (b.st === "up" && b.t > .4) {
        c.fillStyle = `rgba(20,6,40,${.3 + .2 * Math.sin(k.t * 18)})`
        c.beginPath()
        c.ellipse(b.x, k.FLOOR + 2, 30 + b.t * 26, 8, 0, 0, Math.PI * 2)
        c.fill()
        return
      }
      k.glow(c, b.x, b.y - 80, 170, b.rage ? "rgba(255,110,190,A)" : "rgba(200,140,255,A)", .3)
      c.save()
      c.translate(b.x, b.y + (b.st === "tired" ? 8 : 0))
      if (b.st === "tired") c.rotate(b.dir * .09)
      Object.assign(e, {flash: b.hit > 0 ? 1 : 0, t: k.t, x: b.x / 2.05, face: b.dir, st, n: b.t * .7, vx: 0})
      O.f(c, e, k, {...O, k: 2.05})
      c.restore()
      c.save()
      c.translate(b.x + b.dir * 25, b.y - 118 + (b.st === "tired" ? 8 : 0))
      c.scale(b.dir, 1)
      for (const [x, h, a] of [[-12, 20, -.5], [-4, 30, -.16], [5, 33, .12], [13, 22, .44]]) {
        c.save()
        c.translate(x, 0)
        c.rotate(a)
        poly(c, b.hit > 0 ? "#fff" : "#ffe9ff", -4, 0, -3, -h * .7, 0, -h, 0, 0)
        poly(c, b.hit > 0 ? "#fff" : "#a86af0", 0, 0, 0, -h, 3, -h * .7, 4, 0)
        c.restore()
      }
      k.glow(c, 0, -14, 34, "rgba(255,240,190,A)", .8)
      STAR.spark(c, 0, -14, 8 + Math.sin(k.t * 5) * 1.4, "#fffbe8")
      c.restore()
    }
  },

  sting: {
    hp: 135, w: 150, h: 78,
    start: b => Object.assign(b, {st: "walk", y: 560, dir: -1, e: {ph: 0}}),
    open: b => b.st !== "under",
    touch: b => b.st === "charge" || b.st === "burst",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.rage ? 1.25 : 1)
      if (b.st === "walk") {
        b.dir = Math.sign(p.x - b.x) || 1
        if (Math.abs(p.x - b.x) > 90) b.x += b.dir * 95 * sp * dt
        if (b.t > 1 / sp) { b.n++; b.shots = 0; k.go(["stab", "brace", "spit", "dig", "stab", "flood"][b.n % 6]) }
      } else if (b.st === "stab") {
        const n = b.rage ? 5 : 3, each = .62 / sp
        if (b.shots < n && b.t > .2 + b.shots * each) { b.shots++; k.strike({x: p.x + p.vx * .28, w: 62, h: 210, warn: .55 / sp, d: .22, kind: "magma"}) }
        if (b.t > .9 + n * each) k.go("walk")
      } else if (b.st === "brace") {
        if (b.t > .55 / sp) { k.go("charge"); k.tone(70, .7, .09, "sawtooth", 130) }
      } else if (b.st === "charge") {
        b.x += b.dir * 640 * sp * dt
        if (Math.random() < .6) k.fx.add(b.x - b.dir * 60, F, 2, "#ff9a4a", 160, .5, 4)
        if (b.x <= b.lo + 20 || b.x >= b.hi - 20) {
          b.dir *= -1
          b.shots++
          k.jolt(.5)
          k.thud(.18)
          for (let i = 0; i < 6; i++) k.shot({x: p.x + (i - 2.5) * 96, y: 40, vx: 0, vy: 60 + i % 3 * 70, g: 620, life: 3, r: 12, col: "#7a4a3a", solid: 1})
          k.go(b.rage && b.shots < 2 ? "brace" : "stunned")
        }
      } else if (b.st === "spit") {
        if (b.shots < (b.rage ? 11 : 7) && b.t > .35 + b.shots * .17 / sp) {
          b.shots++
          k.shot({x: b.x - b.dir * 14, y: b.y - 130, vx: (p.x - b.x) / 1.25 + (Math.random() - .5) * 330, vy: -700 - Math.random() * 130, r: 12, col: "#ff8a3a", lit: 1, solid: 1})
          k.thud(.04)
        }
        if (b.t > 2.7 / sp) k.go("walk")
      } else if (b.st === "dig") {
        b.y = F + Math.min(1, b.t / .6) * 120
        if (Math.random() < .7) k.fx.add(b.x + (Math.random() - .5) * 130, F, 2, "#ff9a4a", 150, .5, 4)
        if (b.t > .6) { b.shots = 0; k.go("under") }
      } else if (b.st === "under") {
        b.x += Math.sign(p.x - b.x) * Math.min(Math.abs(p.x - b.x), 270 * sp * dt)
        if (b.t > .2 + b.shots * .42 / sp && b.shots < (b.rage ? 6 : 4)) { b.shots++; k.strike({x: p.x, w: 58, h: 240, warn: .6 / sp, d: .26, kind: "magma"}) }
        if (b.t > (b.rage ? 3.5 : 2.7) / sp) { k.go("burst", {vy: -960, y: F + 60}); k.jolt(.5); k.thud(.18); k.fx.add(b.x, F, 44, "#ff9a4a", 340, .9, 5) }
      } else if (b.st === "burst") {
        b.vy += k.G * dt
        b.y += b.vy * dt
        if (b.vy > 0 && b.y >= F) {
          b.y = F
          k.jolt(.45)
          for (const s of [-1, 1]) k.wave(b.x, s * 400 * sp, "#ff9a4a", 1.2)
          k.go("stunned")
        }
      } else if (b.st === "flood") {
        if (!b.shots && b.t > .2) {
          b.shots = 1
          const s = p.x > (b.lo + b.hi) / 2 ? 1 : -1, n = Math.ceil((b.hi - b.lo) / 88), safe = 2 + Math.floor(Math.random() * (n - 4))
          for (let i = 0; i < n; i++) if (Math.abs(i - safe) > .5) k.strike({x: (s > 0 ? b.lo : b.hi) + s * i * 88, w: 70, h: 260, warn: .9 + i * .075 / sp, d: .42, kind: "magma"})
          if (b.rage) for (let i = 0; i < n; i++) if (Math.abs(i - n + safe) > .5) k.strike({x: (s > 0 ? b.hi : b.lo) - s * i * 88, w: 70, h: 260, warn: 2.6 + i * .075 / sp, d: .42, kind: "magma"})
        }
        if (b.t > (b.rage ? 4.6 : 2.9)) k.go("walk")
      } else if (b.t > (b.rage ? 1.2 : 1.6)) k.go("walk")
    },
    draw(c, b, k) {
      if (b.st === "under") {
        for (let i = 0; i < 4; i++) { c.fillStyle = ["#3a1e1a", "#5a2a1e", "#a8481e", "#ff9a3a"][i]; c.beginPath(); c.ellipse(b.x, k.FLOOR + 3, 78 - i * 18 + Math.sin(k.t * 12 + i) * 5, 18 - i * 3.6, 0, Math.PI, 0); c.fill() }
        return
      }
      const D = STAR.den, O = D.kinds.scorpion, stab = b.st === "stab" ? Math.max(0, Math.sin(b.t * 10)) : b.st === "spit" ? .25 : 0, dy = b.st === "brace" ? 7 : b.st === "stunned" ? 11 : 0
      k.glow(c, b.x, b.y - 50, 190, "rgba(255,110,40,A)", b.rage ? .42 : .28)
      c.save()
      c.beginPath()
      c.rect(b.x - 400, -400, 800, k.FLOOR + 404)
      c.clip()
      c.translate(b.x, b.y + dy)
      Object.assign(b.e, {k: "c", flash: b.hit > 0 ? 1 : 0, t: k.t * (b.st === "charge" ? 2.4 : 1), x: b.x / 3.5, face: b.dir, st: b.st === "brace" ? "wind" : "walk", ground: 1, vx: 0, sting: b.st === "walk" ? 0 : stab})
      O.f(c, b.e, k, {...O, pal: D.pal.ember, lava: 1, k: 3.5, eye: b.rage ? "255,240,190" : "255,160,60", stride: 13})
      c.restore()
    }
  },

  mother: {
    hp: 175, w: 150, h: 108,
    start: b => Object.assign(b, {st: "drift", y: 400, dir: -1, dim: 0}),
    open: () => true,
    touch: b => b.st === "bite",
    step(b, dt, k) {
      const p = k.p, F = k.FLOOR, sp = k.sp * (b.last ? 1.36 : b.rage ? 1.2 : 1), ease = (x, y, v) => { b.x += (x - b.x) * Math.min(1, dt * v); b.y += (y - b.y) * Math.min(1, dt * v) }
      if (!b.last && b.hp < b.max * .25) { b.last = 1; k.jolt(.7); k.thud(.2); k.tone(60, 1.6, .1, "sawtooth", 34) }
      b.dim += ((b.st === "gloom" || b.murk > 0 ? 1 : 0) - b.dim) * Math.min(1, dt * 2)
      b.murk = (b.murk || 0) - dt
      if (b.st === "drift") {
        ease(p.x + Math.sin(k.t * .9) * 260, F - 150 + Math.sin(k.t * 1.7) * 24, 1.9)
        b.dir = Math.sign(p.x - b.x) || 1
        if (b.t > 1.2 / sp) { b.n++; b.shots = 0; k.go(["aim", "arms", "lure", "gulp", "aim", "gloom", "ray"][b.n % 7]) }
      } else if (b.st === "aim") {
        if (!b.shots) { b.shots = 1; b.side = p.x > (b.lo + b.hi) / 2 ? 1 : -1; k.tone(110, .7, .07, "sawtooth", 60) }
        ease(Math.max(b.lo - 30, Math.min(b.hi + 30, p.x + b.side * 330)), F - 34, 5)
        b.dir = Math.sign(p.x - b.x) || 1
        if (b.t > .85 / sp) { b.from = b.x; b.to = p.x - b.side * 380; k.go("bite"); k.thud(.12) }
      } else if (b.st === "bite") {
        const u = Math.min(1, b.t * sp / .72)
        b.x = b.from + (b.to - b.from) * u
        b.y = F - 18 - Math.sin(u * Math.PI) * (b.high ? 150 : 14)
        if (u >= 1) {
          b.bites = (b.bites || 0) + 1
          b.high = b.bites % 2
          if (b.bites % (b.last ? 4 : b.rage ? 3 : 2)) { b.side = -b.side; b.shots = 1; b.t = .4; b.st = "aim" } else k.go("tired")
        }
      } else if (b.st === "arms") {
        ease((b.lo + b.hi) / 2, F - 210, 2)
        const n = b.last ? 4 : b.rage ? 3 : 2
        if (b.shots < n && b.t > .4 + b.shots * 1.15 / sp) {
          const o = b.shots++ % 2 * 62
          for (let x = b.lo - 20 + o; x < b.hi + 40; x += 124) k.strike({x, w: 48, h: 250, warn: .85 / sp, d: .5, kind: "tentacle"})
        }
        if (b.t > 1 + n * 1.15 / sp) k.go("drift")
      } else if (b.st === "lure") {
        ease(p.x - b.dir * 240, F - 210, 2)
        if (b.shots < (b.last ? 9 : b.rage ? 7 : 5) && b.t > .3 + b.shots * .3 / sp) {
          const s = b.shots++ % 2 ? -1 : 1
          k.shot({x: b.x + b.dir * 90, y: b.y - 90, vx: s * 190, vy: -140, g: 0, life: 4.6, r: 11, home: 205 * sp, col: "#9affe8", lit: 1})
          k.ting(620 + b.shots * 70, .03)
        }
        if (b.t > 3.3 / sp) k.go("drift")
      } else if (b.st === "gulp") {
        ease(b.dir > 0 ? b.lo + 60 : b.hi - 60, F - 50, 3.4)
        if (b.t > .7) {
          k.push(Math.sign(b.x - p.x) * (b.rage ? 225 : 185))
          if (Math.random() < .5) k.fx.add(p.x + b.dir * Math.random() * 260, F - Math.random() * 170, 1, "#9affe8", 160, .6, 3)
          if (b.shots < (b.rage ? 5 : 3) && b.t > .9 + b.shots * .5) { b.shots++; k.shot({x: b.x + b.dir * 900, y: F - 24 - b.shots % 2 * 70, vx: -b.dir * 430 * sp, vy: 0, g: 0, life: 3, r: 12, col: "#1f5a68", solid: 1, hook: 1}) }
        }
        if (b.t > 3.3) k.go("drift")
      } else if (b.st === "gloom") {
        ease(p.x + (b.x < p.x ? -260 : 260), F - 190, 1.6)
        if (b.t > .8 && !b.shots) { b.shots = 1; b.murk = b.last ? 9 : 6 }
        if (b.t > 1.2) { b.shots = 0; k.go("aim") }
      } else if (b.st === "ray") {
        ease(b.dir > 0 ? b.lo + 30 : b.hi - 30, F - 60, 4)
        const n = b.last ? 3 : 2
        if (b.shots < n && b.t > .5 + b.shots * 1.1 / sp) {
          const high = b.shots++ % 2
          k.strike({x: (b.lo + b.hi) / 2, w: b.hi - b.lo + 400, y: F - (high ? 74 : 8), h: 46, warn: .85 / sp, d: .36, kind: "beam"})
        }
        if (b.t > .9 + n * 1.1 / sp) k.go("drift")
      } else {
        ease(b.x, F - 8, 4)
        if (b.t > (b.last ? 1.1 : 1.5)) k.go("drift")
      }
    },
    draw(c, b, k) {
      const D = STAR.den, O = D.kinds.angler, t = k.t, hit = b.hit > 0, bite = b.st === "bite"
      k.glow(c, b.x, b.y - 60, 220, b.last ? "rgba(255,90,120,A)" : "rgba(60,220,210,A)", .24)
      c.save()
      c.translate(b.x, b.y - 58)
      c.scale(b.dir, 1)
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i - 4) * .27, n = 11
        D.rope(c, Array.from({length: n}, (_, j) => { const u = j / (n - 1); return [-34 + Math.cos(a + Math.sin(t * 1.8 + i - u * 3) * .3 * u) * u * (150 + i % 3 * 26), 4 + Math.sin(a + Math.sin(t * 1.8 + i - u * 3) * .3 * u) * u * (120 + i % 3 * 20) + Math.sin(t * 2.6 - u * 5 + i) * 11 * u] }), 11, 1.6, i % 2 ? "#17485a" : "#1f5a68", hit)
      }
      c.restore()
      c.save()
      c.translate(b.x, b.y + 4)
      O.f(c, {flash: hit ? 1 : 0, t, face: b.dir, st: bite ? "rush" : b.st === "aim" || b.st === "gulp" ? "wind" : "walk", tilt: 0}, k, {...O, k: 3, rgb: b.last ? "255,120,150" : b.rage ? "255,220,130" : O.rgb})
      c.restore()
    }
  }
})
