STAR.folk = {
  salem: {room: "trail", n: ["أبو سالم", "Abu Salem"], wants: ["جرس ناقته", "His camel's bell"], item: "bell", head: [9, 94], where: ["منجم الملح، فوق الجدار العالي", "The Salt Mine, on top of the tall wall"], gives: ["قلب زيادة", "One more heart"], chat: "#e7c28a"},
  hessa: {room: "veins", n: ["الجدة حصة", "Grandmother Hessa"], wants: ["ست نجوم صغيرة، وحدة في كل فصل", "Six little stars, one in every chapter"], item: "star", head: [18, 86], where: ["على الألواح الخشب العالية", "On the high wooden ledges"], gives: ["نورك يرجع لحاله", "Your light returns on its own"], chat: "#cdb7e8"},
  noura: {room: "roofs", n: ["أم نورة", "Umm Noura"], wants: ["لفة خيط أحمر", "A spool of red thread"], item: "thread", head: [9, 94], where: ["ممر الهبوب، فوق الجدار اللي جنبه النابض", "The Windy Gorge, on the wall beside the spring"], gives: ["وشاح أحمر و20 نقطة", "A red scarf and 20 points"], chat: "#f0a8a0"},
  hamad: {room: "grove", n: ["حمد", "Hamad"], wants: ["طيارته الورق", "His paper kite"], item: "kite", head: [7, 71], where: ["وادي الهبوب، فوق الجدار العالي", "The Howling Valley, on top of the tall wall"], gives: ["سر عن كنز، و30 نقطة", "The secret of a treasure and 30 points"], chat: "#a8dcc4"}
}
STAR.loot = [["mine", 96, 4, "bell"], ["gorge", 55, 5, "thread"], ["gale", 66, 4, "kite"], ["dunes", 45, 7, "star"], ["hall", 41, 8, "star"], ["salt2", 19, 8, "star"], ["oasis1", 35, 8, "star"], ["storm1", 29, 8, "star"], ["peak1", 39, 6, "star"]]
STAR.dress = (id, R) => {
  if (id === "dunes") R.o.push(["Y", 10], ["G", 54])
  for (const o of R.o.filter(o => o[0] === "B")) R.o.push(["Y", o[1] + 3])
  for (const [who, f] of Object.entries(STAR.folk)) if (f.room === id) R.o.push(["V", R.o.find(o => o[0] === "B")[1] - 4, null, who])
  if (id === "trail") R.o.push(["H", R.o.find(o => o[0] === "V")[1] - 4])
  for (const [room, c, r, k] of STAR.loot) if (room === id) R.o.push(["I", c, r, k])
}
STAR.tally = S => Object.keys(S.q.star).length

STAR.talk = {
  salem: {
    ask: [["salem", "هلا يا بنتي، وين رايحة بهالليل؟", "Welcome, my girl, where are you going at this hour?"], ["r", "طالعة أشوف النجوم يا عم", "I came out to see the stars, uncle"], ["salem", "وأنا أدور جرس ناقتي، طاح مني في منجم الملح من سنين", "And I am looking for my camel's bell. I lost it in the salt mine years ago"], ["salem", "ما تمشي القافلة بدونه، إذا لقيتيه رجّعيه لي", "The caravan will not move without it. If you find it, bring it back to me"]],
    wait: [["salem", "الجرس في منجم الملح، فوق جدار عالي، ما يوصله إلا اللي يعرف يتسلق", "The bell is in the salt mine, up on a tall wall. Only someone who can climb will reach it"]],
    done: [["r", "هذا جرسك يا عم؟", "Is this your bell, uncle?"], ["salem", "هو والله، اسمعي صوته كأنه أمس", "It is, by God. Listen to it, as if it were yesterday"], ["salem", "خذي، هذا حرز أمي، يقوّي القلب في الطريق", "Take this, my mother's charm. It makes the heart strong on the road"]],
    after: [["salem", "تسمعين الجرس؟ الناقة ما وقفت رقص من يوم رجع", "Do you hear the bell? The camel has not stopped dancing since it came back"]]
  },
  hessa: {
    ask: [["hessa", "تعالي يا بنتي، عيوني ضعفت بس أشوف النور اللي معك", "Come closer, child. My eyes are weak but I can see the light you carry"], ["hessa", "كان عندي ست نجوم صغيرة تنوّر لي، وطاروا، كل وحدة في أرض", "I had six little stars to light my nights. They flew off, each to a different land"], ["hessa", "ارجعي للأماكن اللي مريتي فيها، ودوري على الألواح العالية", "Go back to the places you have passed, and search the high ledges"]],
    wait: [["hessa", "باقي من نجومي اللي ما رجع، دوري زين في كل أرض", "Some of my stars are still out there. Search every land well"], ["hessa", "واللي في كثبان المخيم عالية، ما توصلينها إلا بنطتين ورا بعض", "The one in the Camp Dunes is high. You will only reach it with two jumps in a row"]],
    done: [["r", "رجعوا كلهم يا جدة، ست نجوم", "They are all back, Grandmother, all six"], ["hessa", "الله ينوّر دربك مثل ما نوّرتي بيتي", "May your road be lit as you have lit my home"], ["hessa", "من اليوم نورك ما ينتهي، يرجع لك لحاله", "From today your light will not run dry. It will return to you on its own"]],
    after: [["hessa", "نامي متى ما تعبتي يا بنتي، نجومي تحرسك", "Sleep whenever you are tired, child. My stars will watch over you"]]
  },
  noura: {
    ask: [["noura", "لا تدوسين على السدو يا بنت، توني بديت فيه", "Mind the weaving, girl, I have only just begun it"], ["r", "السموحة يا خالة، وش تسوين؟", "Forgive me, auntie. What are you making?"], ["noura", "وشاح، بس خلص الخيط الأحمر، والباقي طيّرته الريح لممر الهبوب", "A scarf, but I am out of red thread. The wind took the last spool to the Windy Gorge"], ["noura", "جيبيه لي، وأول وشاح يكون لك", "Bring it to me, and the first scarf is yours"]],
    wait: [["noura", "الخيط في ممر الهبوب، ارجعي له من أي نار", "The thread is in the Windy Gorge. You can go back from any fire"]],
    done: [["r", "لقيت الخيط يا خالة", "I found the thread, auntie"], ["noura", "تعالي أقيسه عليك", "Come, let me try it on you"], ["noura", "الأحمر لك أحلى من الذهبي", "Red suits you better than gold"]],
    after: [["noura", "كل ما طالعت وشاحك عرفت إن يدي ما نست الصنعة", "Every time I see your scarf I know my hands have not forgotten the craft"]]
  },
  hamad: {
    ask: [["hamad", "شفتي طيارة ورق؟ حمرا ولها ذيل طويل", "Have you seen a paper kite? It is red with a long tail"], ["r", "وين راحت؟", "Where did it go?"], ["hamad", "أخذتها العاصفة لوادي الهبوب، وأمي تقول لا أروح هناك", "The storm took it to the Howling Valley, and my mother says I must not go there"], ["hamad", "إذا جبتيها أقول لك وين دفنت كنزي", "If you bring it, I will tell you where I buried my treasure"]],
    wait: [["hamad", "وادي الهبوب بعد الواحة، انتبهي من الريح", "The Howling Valley is past the oasis. Watch out for the wind"]],
    done: [["hamad", "طيارتي، حتى الذيل ما انقطع", "My kite, even the tail is whole"], ["hamad", "كنزي مدفون في كثبان المخيم، بعد آخر نخلة على اليمين", "My treasure is buried in the Camp Dunes, just past the last palm on the right"], ["r", "كنت نايمة جنبه كل هالوقت؟", "I was sleeping next to it all this time?"]],
    after: [["hamad", "لقيتي الكنز؟ بعد آخر نخلة على اليمين", "Did you find the treasure? Just past the last palm on the right"]]
  }
}
STAR.found = {
  bell: ["لقت رهف جرس ناقة قديم", "Rahaf found an old camel bell"],
  thread: ["لقت رهف لفة خيط أحمر", "Rahaf found a spool of red thread"],
  kite: ["لقت رهف طيارة ورق حمرا", "Rahaf found a red paper kite"]
}
STAR.humps = [
  [["", "الناقة تطالعك وتمضغ بهدوء", "The camel looks at you and chews calmly"]],
  [["r", "ناعمة", "So soft"], ["", "الناقة ما غيّرت رأيها فيك", "The camel has not changed its mind about you"]],
  [["salem", "لا تكثرين عليها، ترا خلقها ضيق", "Do not push it, she has a short temper"]],
  [["", "الناقة وقفت مضغ", "The camel has stopped chewing"], ["r", "ليه تطالعني كذا؟", "Why is she looking at me like that?"]],
  [["", "تفوووه", "Ptooey"], ["r", "يع", "Yuck"], ["salem", "قلت لك", "I told you so"], ["", "لقت رهف 10 نقاط لاصقة في وجهها", "Rahaf found 10 points stuck to her face"]]
]
STAR.buried = [["", "حفرت رهف، وطلع لها شي غريب من تحت الرمل", "Rahaf digs, and something strange comes up from under the sand"], ["r", "وش هذا؟ له أزرار وعصايتين صغار", "What is this? It has buttons and two tiny sticks"], ["", "على ظهره مكتوب «إيوان، لاعب واحد»", "On the back is written «Iwan, one player»"], ["r", "أحس إن فيه أحد يطالعني من زمان", "I feel as if someone has been watching me for a while"], ["r", "إذا كنت تسمعني، شكرًا إنك ما تركتني لحالي", "If you can hear me, thank you for not leaving me alone"]]
STAR.mother = [["", "أم رهف نايمة، وفراش رهف مرتب كأنها بترجع", "Rahaf's mother is asleep, and Rahaf's bed is made as if she will return"], ["r", "لو صحت ما بقدر أروح", "If she wakes, I will not be able to leave"], ["", "غطّت رهف أمها، وحطت عند راسها وردة رمل", "Rahaf tucks her mother in, and leaves a desert rose beside her"], ["r", "راجعة يمه", "I am coming back, Mother"]]

STAR.relic = (c, k, x, y, t, glow) => {
  const rgb = {bell: "255,200,110", thread: "255,120,110", kite: "255,130,100", star: "200,220,255"}[k]
  glow(c, x, y, 46, `rgba(${rgb},A)`, .5 + Math.sin(t * 3) * .1)
  c.save()
  c.translate(x, y)
  c.lineCap = c.lineJoin = "round"
  if (k === "star") {
    c.rotate(Math.sin(t * 1.5) * .2)
    STAR.spark(c, 0, 0, 12, "#eaf1ff")
  } else if (k === "bell") {
    c.rotate(Math.sin(t * 3) * .15)
    c.strokeStyle = "#7d1d24"
    c.lineWidth = 3
    c.beginPath()
    c.arc(0, -12, 5, Math.PI, 0)
    c.stroke()
    c.fillStyle = "#e0a640"
    c.beginPath()
    c.moveTo(-6, -11)
    c.quadraticCurveTo(0, -15, 6, -11)
    c.quadraticCurveTo(7, 2, 11, 7)
    c.lineTo(-11, 7)
    c.quadraticCurveTo(-7, 2, -6, -11)
    c.fill()
    c.fillStyle = "#ffe2a0"
    c.fillRect(-4, -8, 2, 12)
    disc(c, 0, 9, 3, "#8a5a1e")
  } else if (k === "thread") {
    box(c, -9, -11, 18, 4, 2, "#c79a62")
    box(c, -9, 7, 18, 4, 2, "#c79a62")
    box(c, -7, -7, 14, 14, 2, "#c22f36")
    c.strokeStyle = "#ee7a74"
    c.lineWidth = 1
    for (let i = 0; i < 5; i++) {
      c.beginPath()
      c.moveTo(-7, -4 + i * 2.8)
      c.lineTo(7, -5.5 + i * 2.8)
      c.stroke()
    }
  } else {
    c.rotate(.35 + Math.sin(t * 2) * .1)
    poly(c, "#d2453c", 0, -17, 12, 0, 0, 17, -12, 0)
    poly(c, "#f0705c", 0, -17, 12, 0, 0, 0)
    c.strokeStyle = "#f6e3c0"
    c.lineWidth = 1.2
    c.beginPath()
    c.moveTo(0, -17)
    c.lineTo(0, 17)
    c.moveTo(-12, 0)
    c.lineTo(12, 0)
    c.moveTo(0, 17)
    for (let i = 1; i < 12; i++) c.lineTo(Math.sin(t * 5 - i * .8) * 4, 17 + i * 2.4)
    c.stroke()
  }
  c.restore()
}

STAR.naga = (c, x, y, t, belled) => {
  c.fillStyle = "rgba(0,0,0,.3)"
  c.beginPath()
  c.ellipse(x, y, 50, 5, 0, 0, Math.PI * 2)
  c.fill()
  camel(c, x, y, 112, 1, "#9a7448", t * .25)
  if (!belled) return
  c.save()
  c.translate(x + 27, y - 50)
  c.scale(.55, .55)
  STAR.relic(c, "bell", 0, 0, t, () => {})
  c.restore()
}

STAR.person = (c, who, t) => {
  const O = {
    salem: {robe: ["#8a6b4a", "#4a3523"], in: "#e9dfc8", head: "ghutra", beard: "#d9d4ca", skin: ["#c98f62", "#8f5a3a"], prop: "staff"},
    hessa: {robe: ["#4a3a66", "#251c3a"], in: "#6a558c", head: "veil", veil: ["#3a2c54", "#6a558c"], skin: ["#d2a17a", "#966748"], old: 1, prop: "cane"},
    noura: {robe: ["#2b2740", "#13111f"], in: "#8c2a34", head: "veil", veil: ["#1c1829", "#443c5e"], burqa: 1, skin: ["#d8a57c", "#a06e4c"], prop: "spindle"},
    hamad: {robe: ["#e6dcc6", "#a89c86"], in: "#f6efdf", head: "cap", skin: ["#d9a377", "#a26c48"], kid: 1}
  }[who], PI = Math.PI, br = Math.sin(t * 1.8) * .7
  const shape = (fill, ...p) => {
    c.fillStyle = fill
    c.beginPath()
    c.moveTo(p[0], p[1])
    for (let i = 2; i < p.length; i += 6) c.bezierCurveTo(...p.slice(i, i + 6))
    c.closePath()
    c.fill()
  }
  const fade = (a, b, y0, y1) => {
    const g = c.createLinearGradient(0, y0, 0, y1)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  const hand = (x, y, a, grip) => {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    box(c, -3.6, -4, 7.6, 7.6, 3, O.skin[1])
    c.strokeStyle = O.skin[1]
    c.lineWidth = .5
    for (let i = 0; i < 4; i++) {
      box(c, -4 + i * 2, grip ? -1.5 : 1, 1.85, grip ? 5.4 : 6.4 - Math.abs(i - 1.4), .9, O.skin[0])
      c.stroke()
    }
    c.lineCap = "round"
    c.strokeStyle = O.skin[0]
    c.lineWidth = 2.1
    c.beginPath()
    c.moveTo(-3, -2.6)
    c.lineTo(3.6, grip ? -2.4 : 2)
    c.stroke()
    c.restore()
  }
  const sleeve = (...p) => {
    c.lineCap = "round"
    for (const [w, col] of [[12.5, "rgba(0,0,0,.35)"], [11, O.robe[0]]]) {
      c.strokeStyle = col
      c.lineWidth = w
      c.beginPath()
      c.moveTo(p[0], p[1])
      c.quadraticCurveTo(...p.slice(2))
      c.stroke()
    }
  }
  c.save()
  c.fillStyle = "rgba(0,0,0,.28)"
  c.beginPath()
  c.ellipse(0, 0, 30, 4, 0, 0, PI * 2)
  c.fill()
  if (O.kid) c.scale(.76, .76)
  if (O.old) c.transform(1, 0, -.1, .92, 0, 0)
  for (const x of [-8, 7]) {
    c.fillStyle = "#3a2418"
    c.beginPath()
    c.ellipse(x + 3, -2.6, 8, 3.6, 0, 0, PI * 2)
    c.fill()
  }
  shape(fade(O.robe[0], O.robe[1], -80, 0), -13, -78 + br, -22, -70, -24, -30, -26, -4, -10, 0, 12, 0, 26, -4, 24, -30, 22, -70, 13, -78 + br, 6, -82, -6, -82, -13, -78 + br)
  shape(fade(O.in, O.robe[1], -80, 10), -2, -78 + br, 0, -50, -2, -20, -3, -3, 3, -2, 9, -2, 14, -3, 13, -30, 12, -60, 10, -78 + br, 6, -80, 2, -80, -2, -78 + br)
  c.strokeStyle = O.kid ? "rgba(90,70,50,.4)" : "#d9a648"
  c.lineWidth = O.kid ? 1 : 1.8
  for (const p of [[-2, -78, -1, -40, -3, -3], [10, -78, 13, -40, 14, -3]]) {
    c.beginPath()
    c.moveTo(p[0], p[1] + br)
    c.quadraticCurveTo(...p.slice(2))
    c.stroke()
  }
  c.strokeStyle = "rgba(0,0,0,.25)"
  c.lineWidth = 1.3
  for (const [a, b] of [[-14, -19], [-9, -10], [18, 20]]) {
    c.beginPath()
    c.moveTo(a, -60)
    c.quadraticCurveTo(a - 1, -30, b, -5)
    c.stroke()
  }
  if (O.head !== "cap") shape(O.head === "ghutra" ? fade("#f2ead8", "#b9ab90", -118, -60) : fade(O.veil[1], O.veil[0], -118, -56), 6, -118 + br, -14, -120, -22, -104, -20, -88, -20, -76, -26, -66, -24, -56, -14, -52, 6, -56, 14, -64, 22, -74, 28, -90, 26, -102, 23, -114, 14, -118, 6, -118 + br)
  const hy = -94 + br, f = c.createRadialGradient(11, hy - 3, 2, 9, hy, 17)
  f.addColorStop(0, O.skin[0])
  f.addColorStop(1, O.skin[1])
  shape(f, -4, hy, -4, hy - 12, 2, hy - 16, 10, hy - 16, 19, hy - 16, 23, hy - 10, 23, hy, 23, hy + 10, 17, hy + 16, 10, hy + 16, 2, hy + 16, -4, hy + 10, -4, hy)
  const wink = (t * .31 + who.length * .17) % 1 > .96 ? .15 : O.old ? .62 : 1
  for (const x of [5.5, 15.5]) {
    c.fillStyle = "#fbf3ea"
    c.beginPath()
    c.ellipse(x, hy - 1, 2.8, 3 * wink, 0, 0, PI * 2)
    c.fill()
    c.fillStyle = "#2a160e"
    c.beginPath()
    c.ellipse(x + .5, hy - .8, 2.1, 2.5 * wink, 0, 0, PI * 2)
    c.fill()
    if (wink > .5) disc(c, x + 1.1, hy - 1.8, .75, "#fff")
    c.strokeStyle = O.beard || (O.old ? "#cfc8d6" : "#1c100a")
    c.lineWidth = O.beard ? 2 : 1.3
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(x - 3, hy - 6)
    c.quadraticCurveTo(x, hy - 8, x + 3.2, hy - 6.2)
    c.stroke()
  }
  if (!O.burqa) {
    c.strokeStyle = "rgba(90,45,28,.8)"
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(11.5, hy + 1)
    c.quadraticCurveTo(14, hy + 5, 10.5, hy + 5)
    c.stroke()
    c.beginPath()
    c.moveTo(7, hy + 9)
    c.quadraticCurveTo(11, hy + 11.6, 15, hy + 8.6)
    c.stroke()
  }
  if (O.old) {
    c.strokeStyle = "rgba(90,45,28,.45)"
    c.lineWidth = .7
    for (const [x, y, d] of [[0, 2, -2], [20, 2, 2], [3, 7, -1], [18, 7, 1]]) {
      c.beginPath()
      c.moveTo(x, hy + y)
      c.lineTo(x + d, hy + y + 3)
      c.stroke()
    }
  }
  if (O.beard) {
    shape(fade("#f3efe6", O.beard, hy, hy + 26), -3, hy + 2, 0, hy + 9, 4, hy + 6, 8, hy + 6.5, 12, hy + 5.5, 17, hy + 7, 22.5, hy + 2, 23, hy + 16, 16, hy + 28, 10, hy + 29, 3, hy + 27, -3, hy + 14, -3, hy + 2)
    c.strokeStyle = "#7a3a26"
    c.lineWidth = 1.2
    c.beginPath()
    c.moveTo(7.5, hy + 11)
    c.quadraticCurveTo(11, hy + 13, 14.5, hy + 10.6)
    c.stroke()
  }
  if (O.burqa) {
    shape(fade("#2a2238", "#0f0c18", hy, hy + 24), -4, hy + 3, 2, hy + 1, 7, hy + 4, 10.5, hy - 3, 13, hy + 4, 19, hy + 1, 23, hy + 3, 23, hy + 14, 18, hy + 24, 10, hy + 24, 2, hy + 24, -4, hy + 14, -4, hy + 3)
    c.strokeStyle = "#d9a648"
    c.lineWidth = 1.1
    c.beginPath()
    c.moveTo(-3, hy + 3)
    c.quadraticCurveTo(5, hy + 4, 10.5, hy - 2)
    c.quadraticCurveTo(16, hy + 4, 22.5, hy + 3)
    c.stroke()
    for (let i = 0; i < 5; i++) disc(c, 2 + i * 4.2, hy + 15 + Math.sin(i / 4 * PI) * 3, 1.2, "#e8bd62")
  }
  if (O.head === "ghutra") {
    shape(fade("#fbf6ea", "#d9cdb4", hy - 26, hy + 6), -6, hy + 4, -10, hy - 12, -2, hy - 25, 8, hy - 25, 20, hy - 25, 27, hy - 14, 25, hy - 2, 24, hy - 12, 18, hy - 12, 10, hy - 12.5, 0, hy - 12.5, -5, hy - 8, -6, hy + 4)
    c.strokeStyle = "#15100e"
    c.lineWidth = 3
    for (const y of [-17, -20.5]) {
      c.beginPath()
      c.moveTo(-6.5, hy + y + 4)
      c.quadraticCurveTo(9, hy + y - 3, 24.5, hy + y + 4)
      c.stroke()
    }
  } else if (O.head === "veil") shape(fade(O.veil[1], O.veil[0], hy - 26, hy + 8), -8, hy + 8, -13, hy - 12, -4, hy - 25, 8, hy - 25, 21, hy - 25, 28, hy - 12, 25, hy + 7, 25, hy - 8, 19, hy - 13, 10, hy - 13, 0, hy - 13, -5, hy - 6, -8, hy + 8)
  else {
    shape("#1d120c", -5, hy - 1, -8, hy - 16, 2, hy - 21, 10, hy - 21, 20, hy - 21, 26, hy - 13, 23.5, hy - 2, 21, hy - 10, 16, hy - 9, 13, hy - 12, 8, hy - 8, 2, hy - 12, -5, hy - 1)
    shape(fade("#fff", "#cfc6b4", hy - 26, hy - 12), -7, hy - 12, -6, hy - 25, 4, hy - 27, 9, hy - 27, 18, hy - 27, 25, hy - 23, 25, hy - 13, 16, hy - 17, 4, hy - 17, -7, hy - 12)
  }
  if (O.prop === "staff" || O.prop === "cane") {
    const top = O.prop === "staff" ? -112 : -62
    c.strokeStyle = "#5a3d24"
    c.lineWidth = 4
    c.lineCap = "round"
    c.beginPath()
    c.moveTo(35, 0)
    c.lineTo(33, top)
    c.quadraticCurveTo(33, top - 11, 24, top - 8)
    c.stroke()
    sleeve(10, -68 + br, 24, -56, 29, -54)
    hand(33, -55, 0, 1)
  } else if (O.prop === "spindle") {
    const s = Math.sin(t * 2.4) * .8, w = Math.abs(Math.cos(t * 5))
    c.strokeStyle = "#c22f36"
    c.lineWidth = 1.2
    c.beginPath()
    c.moveTo(31, -60)
    c.lineTo(31 + s, -34)
    c.stroke()
    box(c, 29.6 + s, -38, 2.8, 24, 1, "#c79a62")
    box(c, 29 + s - 6 * w, -33, 12 * w + 4, 8, 3, "#c22f36")
    sleeve(10, -68 + br, 20, -54, 27, -62)
    hand(31, -63, 0, 1)
  } else {
    const up = Math.sin(t * 2) * 1.5
    sleeve(11, -66 + br, 20, -54, 26, -62 + up)
    hand(30, -67 + up, PI, 0)
  }
  sleeve(-10, -68 + br, -19, -52, -12, -42)
  hand(-10, -37, -.2, 0)
  c.restore()
}

STAR.ledger = (c, q, k) => {
  const {W, H, S, t, L, rtl} = k, w = Math.min(W - 40, 760), x0 = (W - w) / 2, top = STAR.top(W, H), step = Math.min(104, (H - 190) / 4)
  words(c, L("الطلبات", "Requests"), W / 2, 62 + top, 28, "#f4e6c8", 700)
  words(c, L("ناس في الطريق يحتاجون مساعدتك", "People on the road who need your help"), W / 2, 94 + top, 16, "#ffd9a0")
  Object.entries(STAR.folk).forEach(([id, f], i) => {
    const st = S.q[id] || 0, y = 122 + top + i * step, px = rtl ? x0 + w - 48 : x0 + 48, tx = rtl ? px - 56 : px + 56, al = rtl ? "right" : "left", got = id === "hessa" ? STAR.tally(S) === 6 : S.q[f.item]
    box(c, x0, y, w, step - 12, 12, st === 2 ? "rgba(110,190,150,.12)" : "rgba(255,255,255,.05)")
    if (!st) return words(c, L("أحد ما قابلته للحين", "Someone you have not met yet"), W / 2, y + (step - 12) / 2, 16, "rgba(244,236,220,.4)")
    c.save()
    c.beginPath()
    c.roundRect(px - 38, y + 6, 76, step - 24, 9)
    c.fillStyle = "#2a2350"
    c.fill()
    c.clip()
    c.translate(px - 8, y + (id === "hamad" ? 112 : 138))
    STAR.person(c, id, t)
    c.restore()
    const small = W < 620 ? 12.5 : 15
    words(c, L(...f.n), tx, y + 22, 18, f.chat, 700, al)
    words(c, L(...f.wants) + (id === "hessa" ? L(`، معك ${STAR.tally(S)} من 6`, `, you have ${STAR.tally(S)} of 6`) : ""), tx, y + 46, small, "#f4ecdc", 600, al)
    words(c, st === 2 ? L("تم، وأخذت: ", "Done, you received: ") + L(...f.gives) : got ? L("صار معك، رجّعه في ", "You have it, take it back to ") + L(...STAR.rooms[f.room].n) : L(...f.where), tx, y + 69, small - 1, st === 2 ? "#9fe0c0" : got ? "#ffd27a" : "rgba(244,236,220,.65)", 600, al)
  })
  words(c, L("اضغط السهم ترجع للخريطة", "Press the arrow to return to the map"), W / 2, H - 30, 14, "rgba(244,236,220,.6)")
}

