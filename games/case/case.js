const CASES = [
  {
    name: ["عقد العروس", "The Bride's Necklace"], room: "bridal", client: "layla", culprit: "rakan",
    open: [["", "ليلة العرس، الساعة 9:40", "The wedding night, 9:40 PM"], ["layla", "يا محقق، عقد أختي العروس اختفى من غرفتها، والزفة بعد ساعة", "Inspector, my sister's necklace has vanished from her room, and the procession is in an hour"], ["faisal", "لا أحد يطلع من البيت. وريني الغرفة", "Nobody leaves the house. Show me the room"]],
    clues: {
      glass: {at: [735, 470], n: ["زجاج الشباك", "Window glass"], t: ["الزجاج كله طايح برّا الشباك، يعني انكسر من داخل الغرفة", "All the glass fell outside, so the window was broken from inside the room"]},
      flour: {at: [300, 352], n: ["أثر طحين", "Flour marks"], t: ["أصابع طحين على علبة العقد", "Floury fingerprints on the necklace box"]},
      thread: {at: [388, 418], n: ["خيط ذهبي", "Golden thread"], t: ["خيط تطريز ذهبي عالق في درج التسريحة", "A golden embroidery thread caught in the dresser drawer"]},
      clock: {at: [560, 498], n: ["ساعة مكسورة", "Broken clock"], t: ["طاحت الساعة ووقفت على 9:10، هذا وقت السرقة", "The clock fell and stopped at 9:10, the time of the theft"]},
      seen: {n: ["شهادة أم فهد", "Um Fahad's account"], t: ["شافت أبو راكان في الممر الساعة 9:10", "She saw Abu Rakan in the corridor at 9:10"]}
    },
    duds: [[120, 470, "باقة ورد من العريس، ريحتها تجنن", "Flowers from the groom, they smell lovely"], [860, 330, "فستان العروس جاهز ومكوي", "The bride's dress, ready and pressed"]],
    people: {
      majed: {say: [["أنا الطباخ، ومن العصر وأنا على الرز", "I am the cook, I have been on the rice since the afternoon"], ["غرفة العروس ما دخلتها أبداً", "I never set foot in the bride's room", "flour", [["majed", "طيب طيب، دخلت الساعة ثمان أودّي لها لقيمات", "Fine, I went in at eight to bring her luqaimat", 0, 0], ["majed", "شلت العلبة عن الصينية وحطيتها مكانها، وخفت تتهموني", "I moved the box off the tray and put it back, I was afraid you would blame me", 0, 0], ["faisal", "الطحين يقول إنك صادق. علبة مليانة ما يتركها حرامي", "The flour agrees with you. No thief leaves a full box behind"]]], ["العشا طلع الساعة تسع على الوقت", "Dinner went out at nine, right on time"]]},
      fahad: {say: [["خلصت آخر غرزة في الفستان الساعة ثمان", "I finished the last stitch on the dress at eight"], ["التسريحة ما قرّبت منها", "I did not go near the dresser", "thread", [["fahad", "إيه فتحت الدرج، كنت أدور مقص", "Yes, I opened the drawer, I was looking for scissors", 0, 0], ["fahad", "بس وأنا راجعة سمعت تكسير، وشفت أبو راكان يركض في الممر، كانت تسع وعشر", "But on my way back I heard glass break, and saw Abu Rakan running down the corridor. It was ten past nine"], ["faisal", "هذي أهم جملة سمعتها الليلة", "That is the most useful thing I have heard tonight"]], "seen"], ["العقد هذا بالذات أغلى من بيتي", "That necklace is worth more than my house"]]},
      rakan: {say: [["وصلت العرس متأخر، بعد تسع ونص", "I arrived late, after half past nine", "seen", [["rakan", "أم فهد تتوهم، نظرها على قدها", "Um Fahad is imagining things, her eyes are not what they were", 0, 0], ["faisal", "نظرها يدخّل خيط في إبرة كل يوم يا أبو راكان", "Her eyes thread a needle every day, Abu Rakan"]]], ["الحرامي كسر الشباك من برّا ونط داخل", "The thief broke the window from outside and climbed in", "glass", [["rakan", "وأنا وش يدريني وين طاح الزجاج", "How would I know where the glass fell", 0, 0], ["faisal", "اللي كسره من داخل كان يبينا ندوّر في الشارع", "Whoever broke it from inside wanted us searching the street"]]], ["أصلاً ما أعرف كم يسوى العقد", "I have no idea what the necklace is worth"]]}
    },
    end: [["faisal", "كسرت الشباك من داخل عشان نلحق حرامي ما له وجود", "You broke the window from inside so we would chase a thief who never existed"], ["rakan", "علي ديون يا محقق، وقلت عقد واحد ما يضر أحد", "I am drowning in debt, Inspector. I told myself one necklace would hurt no one", 0, 0], ["layla", "لقيناه في جيب بشته، والزفة بتبدأ على وقتها", "It was in his cloak pocket, and the procession starts on time"], ["faisal", "مبروك. وخلّوا لي صحن رز", "Congratulations. And save me a plate of rice"]]
  },
  {
    name: ["دفتر الوصفات", "The Recipe Book"], room: "kitchen", client: "hessa", culprit: "layla",
    open: [["", "مطعم سفرة، الساعة 7 الصبح", "The Sufra restaurant, 7 AM"], ["hessa", "دفتر وصفاتي راح يا وليدي، أربعين سنة من الطبخ في دفتر واحد", "My recipe book is gone, son, forty years of cooking in one book", 0, 0], ["faisal", "ما راح يبرد القدر إلا وهو عندك", "It will be back before the pot goes cold"]],
    clues: {
      lock: {at: [876, 372], n: ["القفل", "The lock"], t: ["القفل سليم بدون خدش، الباب انفتح بمفتاح", "The lock has no scratch, the door was opened with a key"]},
      bike: {at: [720, 524], n: ["أثر سيكل", "Bicycle tracks"], t: ["أثر كفر سيكل صغير على البلاط", "Tracks of a small bicycle on the tiles"]},
      glasses: {at: [214, 506], n: ["نظارة قراية", "Reading glasses"], t: ["نظارة مكسورة تحت رف الوصفات", "Broken glasses under the recipe shelf"]},
      bill: {at: [486, 360], n: ["فاتورة السمك", "The fish receipt"], t: ["فاتورة تسليم السمك، الساعة 6 الصبح", "A fish delivery receipt, stamped 6 AM"]},
      key: {n: ["كلام سعد عن المفتاح", "Saad's word on the key"], t: ["سعد أعطى المفتاح للأستاذة ليلى البارح", "Saad gave the key to Layla last night"]}
    },
    duds: [[330, 330, "قدر كبسة من البارح، وللحين ريحته طيبة", "Last night's kabsa pot, it still smells good"], [600, 250, "بهارات مرتبة بالحرف، هذي الجدة حصة", "Spices in perfect order, that is Grandma Hessa"]],
    people: {
      yaqoub: {say: [["أنا موزّع السمك، وكل يوم أمر عليهم", "I deliver the fish, I come by every day"], ["اليوم ما جيت للحين، التوصيل العصر", "I have not been today, I deliver in the afternoon", "bill", [["yaqoub", "جيت ستة الصبح ولقيت الباب مفتوح، خفت وحطيت السمك ومشيت", "I came at six and found the door open. I got scared, left the fish and went", 0, 0], ["faisal", "يعني الدفتر راح قبل ستة", "So the book was gone before six"]]], ["الجدة حصة مثل أمي، والله ما أضرها", "Grandma Hessa is like a mother to me, I would never harm her"]]},
      saad: {say: [["أنا أساعد في المطبخ بعد المدرسة", "I help in the kitchen after school"], ["البارح نمت بدري وما طلعت من البيت", "I slept early last night and never left home", "bike", [["saad", "رجعت أعطي القطوة أكلها، لا تعلّم أمي", "I came back to feed the cat, please do not tell my mother", 0, 0], ["saad", "والأستاذة ليلى كانت برّا، قالت نست جوالها وعطيتها المفتاح", "Miss Layla was outside. She said she forgot her phone, so I gave her the key", 0, 0], ["faisal", "كفو إنك قلت الحق، والقطوة بخير؟", "Well done for telling the truth. Is the cat all right?"]], "key"], ["الدفتر ينحط فوق الرف العالي، ما أوصله", "The book sits on the high shelf, I cannot reach it"]]},
      layla: {say: [["أنا ناقدة أكل، كتبت عن المطعم ثلاث مرات", "I am a food critic, I have reviewed this place three times"], ["عمري ما دخلت المطبخ، أجلس في الصالة بس", "I have never been in the kitchen, only the dining room", "glasses", [["layla", "النظارات تتشابه يا محقق", "Glasses all look alike, Inspector", 0, 0], ["faisal", "وإنتِ اليوم لابسة نظارة جديدة، والسعر باقي عليها", "And yours are new today, the price tag is still on"]]], ["ما أدري مين عنده مفتاح المطعم", "I do not know who holds the restaurant key", "key", [["layla", "سعد ولد صغير ويتخيل", "Saad is a child, he makes things up", 0, 0], ["faisal", "سعد خاف من أمه أكثر مما خاف مني، وهذا دليل صدق", "Saad fears his mother more than he fears me, that is how I know it is true"]]]]}
    },
    end: [["faisal", "الوصفات بتطلع في كتاب عليه اسمك، صح؟", "The recipes were going into a book with your name on it, right?"], ["layla", "كل الناس تكتب عن أكلها، وهي ما تبي تنشره. قلت أحفظه قبل يضيع", "Everyone writes about her food and she will not publish it. I told myself I was saving it", 0, 0], ["hessa", "كان طلبتيه مني يا بنتي. تعالي، نكتبه سوا باسمي واسمك", "You could have asked me, my girl. Come, we will write it together, both our names"], ["faisal", "أول قضية أختمها وأنا شبعان", "The first case I have closed on a full stomach"]]
  },
  {
    name: ["الدانة المفقودة", "The Missing Pearl"], room: "museum", client: "director", culprit: "noura",
    open: [["", "متحف الساحل، قبل الفجر", "The Coast Museum, before dawn"], ["director", "أنا مدير المتحف. الدانة اللي في الخزنة مزيفة، والأصلية راحت", "I run this museum. The pearl in the case is a fake, and the real one is gone", 0, 0], ["faisal", "نفس الدانة اللي طلعها سالم سنة 1934؟ افتح لي القاعة", "The same pearl Salem brought up in 1934? Open the hall for me"]],
    clues: {
      fake: {at: [480, 318], n: ["اللولوة المزيفة", "The fake pearl"], t: ["اللولوة المزيفة عليها ريحة صمغ ترميم", "The fake pearl smells of restoration glue"]},
      safe: {at: [480, 440], n: ["الخزنة", "The display case"], t: ["الخزنة انفتحت بالرقم السري، ولا فيها خدش", "The case was opened with its code, not a scratch on it"]},
      cup: {at: [808, 432], n: ["فنجان الحارس", "The guard's cup"], t: ["فنجان قهوة مليان وبارد، صاحبه قام من زمان", "A full cup of coffee gone cold, its owner left long ago"]},
      book: {at: [176, 420], n: ["دفتر الزوار", "The visitors' book"], t: ["صفحة اليوم مقطوعة، وأثر القلم تحتها يقول: بوحمد، 8:40", "Today's page is torn out, but the pen left a mark below: Bu Hamad, 8:40"]},
      box: {n: ["شهادة بوحمد", "Bu Hamad's account"], t: ["شاف نورة طالعة الساعة 8:45 ومعها علبة صغيرة", "He saw Noura leave at 8:45 with a small box"]}
    },
    duds: [[300, 200, "صورة سفينة النوخذة، موسم 1934", "A photo of the captain's dhow, season of 1934"], [690, 230, "مفلقة محار قديمة، وحدّها للحين يقطع", "An old oyster knife, still sharp"]],
    people: {
      khaled: {say: [["أنا حارس الليل من عشرين سنة", "I have been the night guard for twenty years"], ["ما قمت من كرسيي طول الليل", "I did not leave my chair all night", "cup", [["khaled", "بنتي في المستشفى، طلعت أكلمها من ثمان ونص لتسع", "My daughter is in hospital. I stepped out to call her from half past eight to nine", 0, 0], ["faisal", "الله يشفيها. يعني القاعة كانت فاضية نص ساعة", "May she get well. So the hall was empty for half an hour"]]], ["الرقم السري عند المدير والترميم بس", "Only the director and the restorer have the code"]]},
      hamad: {say: [["جدي كان نوخذة السفينة اللي جابت الدانة", "My grandfather captained the ship that brought the pearl"], ["آخر زيارة لي للمتحف كانت الشهر اللي فات", "My last visit here was a month ago", "book", [["hamad", "جيت أودّعها، سمعت إنهم بيبيعونها برّا، وقطعت الورقة عشان ما أنحرج", "I came to say goodbye to it. I heard it was being sold abroad, and I tore the page out of embarrassment", 0, 0], ["hamad", "وشفت نورة طالعة تسع إلا ربع، معها علبة صغيرة وعيونها حمرا", "And I saw Noura leaving at a quarter to nine, with a small box and red eyes"], ["faisal", "بيبيعونها؟ هذي ما قالها لي المدير", "Being sold? The director left that out"]], "box"], ["الدانة هذي مكانها هنا، مو في خزنة تاجر", "That pearl belongs here, not in some dealer's vault"]]},
      noura: {say: [["أنا مسؤولة الترميم في المتحف", "I am the museum's restorer"], ["أمس طلعت من الشغل الساعة ست", "I left work at six yesterday", "box", [["noura", "العلبة كان فيها أدواتي", "My tools were in that box", 0, 0], ["faisal", "أدواتك للحين على طاولتك، شفتها وأنا داخل", "Your tools are still on your desk, I passed them on the way in"]]], ["ما أحد يقدر يقلّد الدانة", "Nobody could copy that pearl", "fake", [["noura", "أنا بس قلت إن الموضوع صعب", "I only meant that it is difficult", 0, 0], ["faisal", "صعب على الكل إلا على اللي معه صمغ ترميم وعشر سنين خبرة", "Difficult for everyone except someone with restoration glue and ten years of practice"]]], ["أكيد كسروا الخزنة بالليل", "They must have forced the case overnight", "safe", [["noura", "ما كنت أدري إنها سليمة", "I did not know it was intact", 0, 0], ["faisal", "اللي فتحها يعرف الرقم، والرقم عند اثنين", "Whoever opened it knew the code, and two people do"]]]]}
    },
    end: [["faisal", "ما سرقتيها عشان تبيعينها، سرقتيها عشان ما تنباع", "You did not steal it to sell it. You stole it so nobody could"], ["noura", "الدانة في درج المخزن، ما طلعت من المتحف أصلاً", "The pearl is in the storeroom drawer. It never left the museum", 0, 0], ["director", "البيع انلغى يا نورة، والدانة بترجع مكانها، وإنتِ معها", "The sale is cancelled, Noura. The pearl goes back where it belongs, and so do you"], ["faisal", "بعض القضايا تنحل لما تسأل ليش، مو مين", "Some cases are solved by asking why, not who"]]
  }
]
CAST.faisal = {n: ["المحقق فيصل", "Inspector Faisal"], skin: "#c98e62", robe: "#7a6a4f", dark: "#4d4130", head: "slick", cloth: "#17120f", trousers: "#2b2a33", tie: "#93302a", lip: "#17120f", color: "#e6c27a", v: 190}
CAST.director = {n: ["مدير المتحف", "The director"], skin: "#d09468", robe: "#36505e", dark: "#203039", head: "slick", cloth: "#b9b4ad", beard: "#b9b4ad", old: 1, trousers: "#203039", tie: "#b3262c", color: "#9cc7d6", v: 170}

GAMES.case = ({view, ctl, beep, award, opt, L, chime, save, load}) => {
  const C = CASES[opt.n], g = {score: ""}, say = talker({view, L, beep, deep: 1}), E = land(), R = TAHQEEQ.room(E, C.room), K = R.K, s = R.s, found = {}, broke = {}, all = Object.entries(C.clues), hidden = all.filter(([, q]) => q.at), lies = Object.entries(C.people).flatMap(([w, p]) => p.say.map((s, i) => s[2] ? [w, i] : 0).filter(Boolean))
  let mode = "look", who = "", trust = 5, missed = 0, now = 0, age = 0, seen = null, done = 0, cam = null, shot = "", fade = 1, goal = null, VP = null, steps = 0
  const F = (ar, en, next) => ["faisal", ar, en, next], caught = () => lies.every(([w, i]) => broke[w + i])
  const me = {x: 0, z: 2, ry: Math.PI, walk: 0}, guests = Object.keys(C.people), row = [...guests, ...guests.includes(C.client) ? [] : [C.client]], spots = [...hidden.map(([k]) => ({k, at: K.spots[k]})), ...C.duds.map((d, i) => ({d, at: K.duds[i]}))]
  const stand = w => mode === "look" ? w === C.client ? [2.6, .9, -.9] : null : [(row.indexOf(w) - (row.length - 1) / 2) * 1.25 * L(1, -1), C.room === "museum" ? .5 : -.5, (row.indexOf(w) - (row.length - 1) / 2) * -.16 * L(1, -1)]
  const collect = k => {
    found[k] = 1
    beep(880, .14)
    const n = C.clues[k]
    say.say([["", `دليل جديد: ${n.n[0]}`, `New clue: ${n.n[1]}`], F(...n.t)], () => {
      if (hidden.every(([k]) => found[k]) && mode === "look") say.say([F("كذا عندي كل الأدلة، وقت الكلام مع الناس", "That is all the evidence. Time to talk to people")], board)
    })
  }
  const board = () => {
    seen = null
    if (mode !== "ask") {
      mode = "ask"
      fade = 0
      Object.assign(me, {x: -.2, z: 2.2, ry: Math.PI, walk: 0})
    }
    who = ""
    const people = Object.keys(C.people)
    if (caught()) return say.say([F("الكذب كله انكشف. مين أخذها؟", "Every lie is out in the open. Who took it?", people.map(p => [...CAST[p].n, () => { accuse(p) }]))])
    say.say([F("مين أكلّم؟", "Who do I talk to?", people.map(p => [...CAST[p].n, () => { meet(p) }]))])
  }
  const meet = p => {
    who = p
    seen = null
    const list = C.people[p].say
    setTimeout(() => done || say.say([...list.map((s, i) => [p, s[0], s[1]]), F("أي كلام فيه كذب؟", "Which statement is a lie?", [...list.map((s, i) => [(broke[p + i] ? "✓ " : "") + s[0], (broke[p + i] ? "✓ " : "") + s[1], () => { pick_(p, i) }]), ["أكلّم غيره", "Talk to someone else", () => { setTimeout(board) }]])]))
  }
  const pick_ = (p, i) => {
    const s = C.people[p].say[i]
    setTimeout(() => {
      if (broke[p + i]) return say.say([F("هذي كشفتها خلاص", "I already broke that one")], () => meet(p))
      const have = all.filter(([k]) => found[k])
      say.say([F("وش الدليل؟", "What proves it?", [...have.map(([k, q]) => [...q.n, () => { setTimeout(() => prove(p, i, k)) }]), ["خلني أفكر", "Let me think", () => { setTimeout(() => meet(p)) }]])])
    })
  }
  const prove = (p, i, k) => {
    const s = C.people[p].say[i]
    if (s[2] === k) {
      broke[p + i] = 1
      chime()
      return say.say([F(...C.clues[k].t), ...s[3]], () => {
        if (s[4]) found[s[4]] = 1
        s[4] ? say.say([["", `دليل جديد: ${C.clues[s[4]].n[0]}`, `New clue: ${C.clues[s[4]].n[1]}`]], board) : caught() ? board() : meet(p)
      })
    }
    trust--
    missed = 1
    beep(160, .3)
    if (trust <= 0) return lose()
    say.say([[p, "وش علاقة هذا بكلامي؟", "What does that have to do with what I said?", 0, 0], F("صح، لازم أركز", "Right, I need to focus")], () => meet(p))
  }
  const accuse = p => {
    who = p
    setTimeout(() => {
      if (p !== C.culprit) {
        trust--
        missed = 1
        beep(160, .3)
        if (trust <= 0) return lose()
        return say.say([F("كل هالكلام صار واضح، أرجع للأدلة", "All of this checks out now, back to the evidence")], board)
      }
      chime()
      say.say(C.end, () => {
        const solved = load("solved") || {}
        solved[opt.n] = Math.max(solved[opt.n] || 0, missed ? 2 : 3)
        save("solved", solved)
        award(0)
        if (!missed) award(1)
        if (Object.keys(solved).length === CASES.length) award(2)
        done = .001
        g.result = {title: L("انحلت القضية", "Case closed"), text: L(`الثقة الباقية ${trust} من 5`, `${trust} of 5 trust left`), win: true, next: opt.n < CASES.length - 1 ? {n: opt.n + 1} : null}
      })
    })
  }
  const lose = () => {
    say.stop()
    say.say([F("فقدت ثقة الكل، لازم أبدأ من جديد", "Nobody trusts me now, I have to start over")], () => {
      done = .001
      g.result = {title: L("القضية تعقدت", "The trail went cold"), text: L("ركّز على الكلام اللي يعارض الدليل", "Look for words the evidence contradicts"), win: false}
    })
  }
  const reach = q => Math.hypot(q.at[0] - me.x, q.at[2] - me.z)
  const spot = () => {
    const near = spots.filter(q => !found[q.k] && reach(q) < (q.at[1] < .3 ? 1.05 : 1.5)).sort((a, b) => reach(a) - reach(b))
    return near[0]
  }
  const poke = () => {
    const q = spot()
    goal = null
    if (!q) return beep(200, .05)
    seen = q
    me.walk = 0
    q.d ? say.say([F(q.d[2], q.d[3])]) : collect(q.k)
  }
  const floorAt = (a, b) => {
    const M = M4.inv(VP), f = z => {
      const x = a / view.W * 2 - 1, y = 1 - b / view.H * 2, w = M[3] * x + M[7] * y + M[11] * z + M[15]
      return [0, 1, 2].map(i => (M[i] * x + M[4 + i] * y + M[8 + i] * z + M[12 + i]) / w)
    }, p = f(-1), q = f(1), k = p[1] / (p[1] - q[1])
    return k > 0 ? [p[0] + (q[0] - p[0]) * k, p[2] + (q[2] - p[2]) * k] : null
  }
  g.act = () => say.act() || mode === "look" && !done && poke()
  g.dir = (a, b) => say.dir(a, b)
  g.tap = (a, b) => {
    if (say.tap(a, b) || mode !== "look" || !VP || done) return
    const q = spots.filter(q => !found[q.k]).map(q => [q, onScreen(VP, q.at, view.W, view.H)]).filter(([, p]) => p && Math.hypot(p[0] - a, p[1] - b) < 64).sort((m, n) => Math.hypot(m[1][0] - a, m[1][1] - b) - Math.hypot(n[1][0] - a, n[1][1] - b))[0]
    if (q && q[0] === spot()) return poke()
    const p = q ? [q[0].at[0], q[0].at[2] + .7] : floorAt(a, b)
    if (p) goal = {x: clamp(p[0], -4.7, 4.7), z: clamp(p[1], -3.1, 3.2), q: q?.[0], t: 0}
  }
  g.step = dt => {
    now += dt
    age += dt
    E.pace(dt)
    fade = Math.min(1, fade + dt * 2.2)
    if (!say.busy) seen = null
    say.step(dt)
    if (done) {
      done += dt
      if (done > .6) g.over = true
      return
    }
    if (say.busy || mode !== "look") return
    const o = ctl(0, 1)
    let dx = o.x, dz = o.y
    if (Math.hypot(dx, dz) > .2) goal = null
    else if (goal) {
      dx = goal.x - me.x
      dz = goal.z - me.z
      goal.t += dt
      if (goal.q && spot() === goal.q) return poke()
      if (Math.hypot(dx, dz) < .12 || goal.t > 6) goal = null
    }
    const l = Math.hypot(dx, dz)
    if (l < .12) return me.walk = 0
    const v = 2.7 * Math.min(1, goal ? 1 : l) * dt
    let x = clamp(me.x + dx / l * v, -4.75, 4.75), z = clamp(me.z + dz / l * v, -3.15, 3.2)
    for (const [a, b, r] of [...K.solid, [2.6, .9, .3]]) {
      const d = Math.hypot(x - a, z - b), m = r + .28
      if (d >= m) continue
      x = a + (x - a) / d * m
      z = b + (z - b) / d * m
    }
    me.x = x
    me.z = z
    me.walk += dt * 9.5
    me.ry = angle(me.ry + angle(Math.atan2(dx, dz) - me.ry) * Math.min(1, dt * 11))
    if (Math.floor(me.walk / Math.PI) === steps) return
    steps = Math.floor(me.walk / Math.PI)
    if (conf.sfx) note(86 + Math.random() * 14, .05, .02, "sine")
  }
  const frameOf = tall => {
    const busy = say.busy, spk = say.who || (busy && who ? who : ""), side = L(1, -1)
    if (seen && busy) {
      const [x, y, z] = seen.at, low = y < .3
      return ["seen" + seen.at, {eye: [x * .9 + (x > 0 ? -.45 : .45), y + (low ? 1 : .42), z + (low ? .95 : 1.25)], at: [x, y - (low ? .12 : .2), z], fov: .72, focus: seen.at}]
    }
    if (busy && spk || mode === "ask") {
      const at = spk === "faisal" ? [me.x, me.z] : spk && stand(spk) || (who && mode === "ask" ? stand(who) : null)
      if (at) {
        const h = CAST[spk || who]?.h || 1, f = spk === "faisal", eye = f ? [at[0] + .7, 1.66, at[1] - 2] : [at[0] + .75, 1.28 * h + .38, at[1] + 2.15], p = [at[0], 1.2 * h + (h < .8 ? .05 : 0), at[1]]
        return [(spk || who) + mode, {eye, at: beside(eye, p, tall ? 0 : side * (say.asks ? .3 : .1)), fov: tall ? .95 : .68, focus: [p[0], 1, p[2]]}]
      }
      const eye = [.2 + Math.sin(now * .2) * .3, 1.7, tall ? 6.2 : 4.6]
      return ["wide" + mode, {eye, at: [tall ? 0 : side * .8, tall ? .7 : .78, -.5], fov: tall ? 1 : .74, focus: [0, 0, 0]}]
    }
    return ["look", {eye: [me.x * (tall ? .85 : .6), 3.25, me.z * .4 + (tall ? 5.6 : 4.9)], at: [me.x * (tall ? .95 : .78), .85, me.z * .55 - 1.1], fov: tall ? 1 : .78, focus: [me.x, 0, me.z - .8]}]
  }
  g.draw = (c, t) => {
    const {W, H} = view, tall = H > W, near = mode === "look" && !say.busy ? spot() : null, [name, to] = frameOf(tall)
    s.clear()
    s.t = now
    s.fade = Math.min(fade, done ? Math.max(0, 1 - done * 1.4) : 1)
    if (!cam || shot !== name && (shot !== "look" || !name.startsWith("seen")) && !(shot.startsWith("seen") && name === "look")) cam = {...to}
    shot = name
    for (const k of ["eye", "at"]) cam[k] = lerp3(cam[k], to[k], .07)
    cam.fov += (to.fov - cam.fov) * .07
    cam.focus = to.focus
    TAHQEEQ.dress(R, now)
    const lens = seen && say.busy
    if (!lens && !name.startsWith("wide")) TAHQEEQ.detective(s, me, now, {act: near ? "lens" : say.who === "faisal" ? "talk" : "stand", talk: say.who === "faisal" ? .9 : 0, nod: near ? .15 : 0, look: mode === "ask" ? 0 : near ? 0 : Math.sin(now * .4) * .25})
    for (const w of row) {
      const p = stand(w)
      if (!p) continue
      const on = say.who === w, sly = w === C.culprit && caught(), idle = ["fold", "hip", "think", "stand"][(row.indexOf(w) + Math.floor(now / 7)) % 4]
      folk(s, w, pose(p[0], 0, p[1], mode === "look" ? Math.atan2(me.x - p[0], me.z - p[1]) : p[2]), {t: now, seed: row.indexOf(w), act: on ? "talk" : sly ? "sad" : idle, talk: on ? .9 : 0, mood: sly || mode === "look" ? -1 : .2, look: on || who === w ? 0 : Math.sin(now * .5 + row.indexOf(w) * 2) * .35})
    }
    if (mode === "look") for (const q of spots) {
      if (found[q.k]) continue
      const k = Math.max(0, Math.sin(now * 1.7 + q.at[0] * 3)) ** 6, [x, y, z] = q.at
      s.puff(x, y + .06, z + .12, .1 + k * .12, [2.6, 2, 1], .25 + k * .7, 1)
      if (q === near) for (let i = 0; i < 20; i++) s.puff(x + Math.sin(i * .314 + now * 2) * .24, y + .05 + Math.cos(i * .314 + now * 2) * .24, z + .14, .035, [3, 2.1, .8], .9, 1)
    }
    VP = E.show(c, s, cam, W, H)
    if (near) {
      const p = onScreen(VP, [near.at[0], near.at[1] + .42, near.at[2]], W, H)
      if (p) {
        const a = near.k ? L(...C.clues[near.k].n) : L("افحص", "Examine")
        c.font = "700 18px Plex,sans-serif"
        const w = c.measureText(a).width + 40, x = clamp(p[0], w / 2 + 8, W - w / 2 - 8)
        box(c, x - w / 2, p[1] - 18, w, 36, 18, "rgba(18,14,22,.86)")
        words(c, a, x, p[1] + 1, 18, "#f3c14e", 700)
      }
    }
    if (mode === "ask" && !who && say.asks) for (const p of guests) {
      const q = onScreen(VP, [stand(p)[0], (CAST[p].h || 1) * 1.72 + .16, stand(p)[1]], W, H)
      if (q) words(c, L(...CAST[p].n), q[0], q[1], Math.min(19, W / 26), "#f3e4c3", 700)
    }
    const y0 = (tall ? 88 : 30) + (say.busy ? 30 : 0)
    if (age > 4.2 || mode === "ask") {
      const n = all.filter(([k]) => found[k]).length
      box(c, W / 2 - 150, y0 - 19, 300, 38, 19, "rgba(18,14,22,.82)")
      words(c, L(`الأدلة ${n} من ${all.length}`, `Clues ${n} of ${all.length}`), W / 2 + L(72, -72), y0 + 1, 17, "#f3e4c3", 700)
      for (let i = 0; i < 5; i++) disc(c, W / 2 + L(-124 + i * 24, 28 + i * 24), y0, 7, i < trust ? "#d5392c" : "rgba(243,228,195,.2)")
    }
    if (mode === "look" && !say.busy) {
      const s = touchy() ? L("اضغط على أي شي يلفت نظرك وفيصل يروح له", "Tap anything that catches your eye") : L("امش بالأسهم أو WASD، وافحص بمسطرة المسافة", "Walk with the arrows or WASD, examine with Space")
      c.font = "700 18px Plex,sans-serif"
      const w = Math.min(W - 16, c.measureText(s).width + 40), px = Math.min(18, W / 25)
      box(c, W / 2 - w / 2, H - 58, w, 38, 19, "rgba(18,14,22,.82)")
      words(c, s, W / 2, H - 38, px, "#f3e4c3", 700)
    }
    if (!done) title(c, view, L, age, L(`القضية ${opt.n + 1}`, `Case ${opt.n + 1}`), L(...C.name), "")
    say.draw(c)
  }
  say.say(C.open)
  g.peek = () => ({say, C, found, broke, collect, board, prove, accuse, lies, mode, trust, at: k => { const q = spots.find(q => q.k === k); me.x = q.at[0]; me.z = q.at[2] + .8 }, me, spots, spot})
  return g
}
MENU.case = (path, o) => {
  const s = o.load("solved") || {}
  return menuOf("case", path, o, {
    text: ["دوّر الأدلة، واكشف مين يكذب، وحل القضية", "Find the clues, catch the lies and close the case"],
    now: Math.min(Object.keys(s).length, CASES.length - 1),
    picks: CASES.map((q, i) => ({label: q.name, sub: i > 0 && !s[i - 1] ? ["مقفولة", "Locked"] : s[i] ? s[i] === 3 ? ["محلولة بدون غلطة", "Solved without a mistake"] : ["محلولة", "Solved"] : [`القضية ${i + 1}`, `Case ${i + 1}`], off: i > 0 && !s[i - 1], opt: {n: i}})),
    how: [["المشي", "Walk", "الأسهم أو WASD", "Arrows or WASD"], ["الفحص", "Examine", "مسطرة المسافة أو Enter", "Space or Enter"], ["الاستجواب", "Question", "اختر الكلام اللي فيه كذب", "Pick the statement that is a lie"], ["الإثبات", "Prove it", "اختر الدليل اللي يكشفه", "Pick the clue that breaks it"], ["الثقة", "Trust", "خمس غلطات وتخسر القضية", "Five mistakes and you lose the case"]]
  })
}
