const tok = (w, p, groups) => {
  let at = 0
  for (const n of groups) {
    for (let i = 0; i < n; i++) {
      w.S.play("tok", {p, vol: 1.7, at})
      at += .55
    }
    at += 1.15
  }
}
TAPE.story = [
  function* (w) {
    const {pl, flags: F, S} = w
    tune("tape")
    w.dark = 1
    w.hold = true
    yield 1
    yield w.say("", "بيت جدي في القصيم، آخر الليل", "My grandfather's house in Qassim, late at night")
    yield w.say("", "مات من شهر، والبيت ينباع الصبح", "He died a month ago, and the house is sold in the morning")
    w.title(["الشريط", "The Tape"], ["الفصل الأول، البيت", "Chapter one, the house"])
    yield w.fade(0, 3)
    w.hold = false
    w.hint("WASD للحركة والماوس للنظر وShift للركض وF للكشاف", "WASD to move, mouse to look, Shift to run, F for the light")
    yield 3
    S.play("vibrate", {vol: .7})
    yield 1.4
    yield w.say("uncle", "تركي، وصلت؟ خذ أغراض أبوي واطلع", "Turki, are you there? Take my father's things and leave")
    yield w.say("uncle", "المشتري يستلم البيت الصبح، ولا تنام فيه", "The buyer takes the house in the morning. And do not sleep in it")
    yield w.ask(["وش ترد على عمك؟", "What do you tell your uncle?"], [["ليه ما أنام فيه؟", "Why not sleep here?"], ["ليه ما كان أحد يزوره؟", "Why did nobody visit him?"], ["أبشر يا عمي", "Understood, uncle"]], 14)
    if (w.lastPick === 0) yield w.say("uncle", "أبوي آخر عمره كان يكلم أحد بالليل. وما كان عنده أحد", "At the end my father talked to someone at night. There was nobody with him")
    else if (w.lastPick === 1) yield w.say("uncle", "هو اللي ما كان يبينا. كل ما زرناه قال اسكتوا، لا يسمعكم", "He was the one who did not want us. Every visit he said hush, it will hear you")
    else yield w.say("uncle", "وإذا لقيت أشرطة كاسيت، لا تشغلها. ارمها", "And if you find cassette tapes, do not play them. Throw them out")
    S.play("click", {vol: .5})
    w.goal("شغل الكهرباء من لوحة المدخل", "Turn the power on from the box by the entrance")
    const sw = w.item([2.16, 1.45, 14.1], ["ارفع القاطع", "Lift the breaker"], () => {
      sw.on = false
      w.lever.m = M4.put(2.14, 1.56, 14.22)
      S.play("plug", {p: sw.p, vol: 1.1})
      S.play("hum", {p: sw.p, vol: .3}).stop(1)
      w.power = 1
    }, {r: .2})
    yield () => w.power
    w.blink(1.4)
    yield 1.6
    w.goal("اجمع أغراض جدك، عصاه عند غرفته، والباقي في المجلس", "Collect his things: the cane by his room, the rest in the majlis")
    F.things = 0
    const take = (p, ar, en, part) => {
      const i = w.item(p, [ar, en], () => {
        i.on = part.on = false
        S.play("cloth", {vol: .6})
        w.goal(`الأغراض ${++F.things} من 3`, `His things, ${F.things} of 3`)
      }, {r: .2})
    }
    take([.2, .8, 2.5], "خذ عصا جدي", "Take his cane", w.cane)
    take([-3.3, .5, 12.45], "خذ الدلة", "Take the coffee pot", w.pot)
    take([-2.2, 1.6, 8.14], "خذ الصورة", "Take the photo", w.photo)
    let told = 0
    while (F.things < 3) {
      const n = F.things
      yield () => F.things > n
      if (!w.photo.on && !told) {
        told = 1
        yield 1
        yield w.say("turki", "أنا وجدي. وفيه أحد واقف ورانا", "Me and my grandfather. And someone is standing behind us")
      }
      if (F.things === 2) S.play("floor2", {p: w.behind(5, 2.6), vol: 1.6})
    }
    yield 1.2
    S.play("clunk", {p: w.deck.p, vol: 1.6})
    yield 1
    yield w.say("turki", "صوت من المجلس. كأن أحد ضغط زر", "A sound from the majlis, like someone pressed a button")
    const t = reel(w, {id: "majlis", from: [6, 9.9], to: [-4.1, 10.4], home: [-1.2, 11.4, -1.2], cues: [
      {k: 0, t: 1.4},
      {k: .06, say: ["jad", "الخميس، ثاني أيام رمضان. أنا مبارك، وأسجل من المجلس", "Thursday, second of Ramadan. This is Mubarak, recording from the majlis"]},
      {k: .12, say: ["jad", "القهوة على النار، وما في البيت غيري", "The coffee is on the fire, and there is nobody in the house but me"]},
      {k: .3, t: 5},
      {k: .34, say: ["jad", "سمعتها؟ هذي مو خطوتي", "Did you hear that? Those are not my steps"]},
      {k: .46, say: ["jad", "ما يمشي إلا إذا اشتغل المسجل. وإذا وقفته، وقف مكانه", "It only walks while the recorder runs. When I stop it, it stops where it is"], run: () => w.hint("تقدر توقف الشريط متى ما تبي، وترجعه", "You can stop the tape whenever you like, and rewind it")},
      {k: .58, say: ["jad", "اسمعوا زين. الحين هو في الحوش، ويقرب من باب المجلس", "Listen closely. Now it is in the yard, coming to the majlis door"]},
      {k: .72, got: 1, say: ["jad", "مفتاح غرفتي في الدلة الكبيرة، اللي على الوجار", "The key to my room is in the big coffee pot, on the hearth"]},
      {k: .8, t: 2.4},
      {k: .9, say: ["jad", "وقف الشريط يا اللي تسمعني. وقفه قبل لا يوصلك", "Stop the tape, whoever is listening. Stop it before it reaches you"]},
      {k: 1, say: ["jad", "وإن كنت تركي، سامحني يا ولدي. أنا اللي قلت لهم لا يجيبونك", "And if you are Turki, forgive me, my boy. I was the one who told them not to bring you"]}
    ]})
    w.goal("شغل الشريط اللي في المسجل", "Play the tape in the recorder")
    yield () => t.on
    w.goal("اسمع جدك، وانتبه للباب", "Listen to your grandfather, and watch the door")
    yield () => t.got
    w.award(0)
    w.goal("المفتاح في الدلة الكبيرة على الوجار", "The key is in the big coffee pot on the hearth")
    let key = false
    const k = w.item([-1.75, .56, 12.45], ["مد يدك داخل الدلة", "Reach into the pot"], () => {
      key = true
      k.on = false
      S.play("keys", {p: k.p, vol: 1})
    }, {r: .2})
    yield () => key
    yield w.say("turki", "صوته مثل ما كان. بس مين اللي كان يمشي؟", "His voice, just as it was. But who was walking?")
  },
  function* (w) {
    const {flags: F, S, doors: D} = w
    w.title(["الشريط", "The Tape"], ["الفصل الثاني، غرفة الجد", "Chapter two, his room"])
    w.goal("خذ المسجل معك لغرفة جدك", "Take the recorder to your grandfather's room")
    yield lifted(w)
    w.goal("افتح غرفة جدك", "Open your grandfather's room")
    S.play("unlock", {p: D.jad.mid, vol: .8})
    yield () => w.roomAt(w.pl.x, w.pl.z)?.id === "jad"
    w.goal("حط المسجل على مكتبه", "Set the recorder on his desk")
    yield laid(w, [-4.5, .75, 4.75], Math.PI / 2)
    yield w.say("turki", "شريط ثاني في الدرج، مكتوب عليه غرفتي", "A second tape in the drawer. It says, my room")
    w.goal("شغل الشريط، وعد الدقات", "Play the tape and count the knocks")
    const t = reel(w, {id: "jad", from: [6.2, 10], to: [-3.4, 4.8], side: [0, -.26], home: [-1, 5.6, -1.3], cues: [
      {k: .02, t: 1},
      {k: .08, say: ["jad", "الأحد، تاسع أيام رمضان. أنا مبارك، وأسجل من غرفتي", "Sunday, ninth of Ramadan. This is Mubarak, recording from my room"]},
      {k: .2, say: ["jad", "كل ليلة أعد خطواته من الحوش لين بابي", "Every night I count its steps, from the yard to my door"]},
      {k: .34, say: ["jad", "ما يشوف. لاف على عيونه شريط من أشرطتي. يسمع وبس", "It cannot see. It wrapped one of my tapes around its eyes. It only hears"]},
      {k: .42, say: ["jad", "الصندوق رقمه دقاتي. عدها زين", "The number of the chest is in my knocks. Count them well"]},
      {k: .66, got: 1, t: 8.2, run: at => tok(w, at, [4, 1, 3])},
      {k: .76, say: ["jad", "وقف الشريط. هو عند الباب", "Stop the tape. It is at the door"]},
      {k: .88, say: ["it", "مبارك، افتح لي. أنا سلمى", "Mubarak, open up. It is Salma"]},
      {k: 1, say: ["jad", "سلمى ماتت من سنتين. وهذا صوتها، بالضبط", "Salma died two years ago. And that is her voice, exactly"]}
    ]})
    yield () => t.got
    w.goal("افتح صندوق جدك بعدد الدقات", "Open the chest with the number of knocks")
    yield* riddle(w, [-2.7, .42, 6.3], ["افتح الصندوق", "Open the chest"], ["كم دقة سمعت؟", "How many knocks did you hear?"], [["3 1 4", "3 1 4"], ["4 1 3", "4 1 3"], ["1 4 3", "1 4 3"], ["اسمع الشريط مرة ثانية", "Listen to the tape again"]], 1, ["لا، مو كذا. وهو سمع القفل", "No, not that. And it heard the lock"])
    F.chest = 1
    S.play("unlock", {p: [-2.7, .4, 6.4], vol: 1})
    S.play("creak", {p: [-2.7, .5, 6.6], vol: .8})
    for (let i = 1; i <= 24; i++) {
      w.setLid(1.25 * i / 24)
      yield .03
    }
    w.goal("شف وش داخل الصندوق", "See what is inside the chest")
    let key = false
    const k = w.item([-3, .48, 6.55], ["خذ المفتاح والشريط", "Take the key and the tape"], () => {
      key = true
      k.on = false
      S.play("keys", {p: k.p, vol: 1})
    }, {r: .16})
    yield () => key
    yield w.say("turki", "مفتاح المطبخ، وشريط مكتوب عليه تركي صغير", "The kitchen key, and a tape that says, little Turki")
    if (w.mother.on && !t.on) yield w.say("turki", "لا تلتفت له. ما يمشي إلا مع الشريط", "Do not look at it. It only walks with the tape")
    w.goal("خذ المسجل معك للمطبخ", "Take the recorder to the kitchen")
    yield lifted(w)
  },
  function* (w) {
    const {pl, flags: F, S, doors: D, mother: M} = w
    w.title(["الشريط", "The Tape"], ["الفصل الثالث، لعبة قديمة", "Chapter three, an old game"])
    w.goal("افتح المطبخ", "Open the kitchen")
    yield () => w.roomAt(pl.x, pl.z)?.id === "kitchen"
    S.play("glass", {p: [8.6, 1.6, 8.3], vol: 1.1})
    w.blink(1.2)
    w.goal("حط المسجل على رخام المطبخ", "Set the recorder on the kitchen counter")
    yield laid(w, [9.9, .9, 8.42], 0)
    w.goal("شغل شريط تركي صغير", "Play the tape of little Turki")
    let nook = null
    const t = reel(w, {id: "kitchen", jam: true, from: [1.2, 3.4], to: [9.2, 9.4], side: [-.26, 0], home: [9.6, 11.6, .1], again: () => {
      w.only = null
      w.goal("شغل الشريط من جديد، وإذا علق الزر انخش", "Play the tape again, and hide when the button sticks")
    }, cues: [
      {k: .02, t: 1},
      {k: .06, say: ["jad", "الجمعة، سنة ألفين وثلاثة. أنا مبارك، ومعي تركي", "Friday, the year 2003. This is Mubarak, and Turki is with me"]},
      {k: .1, say: ["kid", "يا جدي، مين اللي ورا الباب؟", "Grandpa, who is behind the door?"]},
      {k: .16, say: ["jad", "ما فيه أحد يا ولدي. غمض عيونك، بنلعب لعبة", "Nobody, my boy. Close your eyes, we are going to play a game"]},
      {k: .2, say: ["kid", "وإلى متى أغمض؟", "How long do I keep them closed?"]},
      {k: .24, say: ["jad", "لين يخلص الشريط", "Until the tape ends"]},
      {k: .32, say: ["turki", "أذكر هالليلة. كنت أحسبها لعبة", "I remember this night. I thought it was a game"]},
      {k: .4, got: 1, say: ["jad", "مفتاح المستودع في التنور، ما يقربه أحد والنار طافية", "The storeroom key is in the clay oven. Nobody goes near it when the fire is out"]},
      {k: .5, t: 4, run: () => {
        t.jam = true
        S.play("locked", {p: w.deck.p, vol: 1})
        w.goal("زر الإيقاف علق. انخش في الدولاب لين يخلص الشريط", "The stop button is stuck. Hide in the cupboard until the tape ends")
        nook ||= w.nook([7.62, 1.1, 11.28], [7.62, 11.5, .62])
        nook.on = true
        S.sting(.5)
      }},
      {k: .62, say: ["kid", "يا جدي، هو يتنفس زيي", "Grandpa, it breathes like me"]},
      {k: .74, say: ["jad", "لا ترد عليه يا تركي. لا ترد أبد", "Do not answer it, Turki. Never answer it"]},
      {k: .84, say: ["it", "يا جدي، مين اللي ورا الباب؟", "Grandpa, who is behind the door?"]},
      {k: .92, t: 5, run: () => S.play("w_see", {p: [8.6, 1.8, 10.6], vol: 1.4})},
      {k: 1, say: ["kid", "خلاص أفتح عيوني؟", "Can I open my eyes now?"]}
    ]})
    yield () => t.got
    yield () => t.end
    yield 1.4
    w.blink(1.2)
    yield .5
    M.on = false
    w.out()
    if (nook) nook.on = false
    yield w.say("turki", "راح. كان واقف عند باب الدولاب، يقلد صوتي وأنا صغير", "It is gone. It stood at the cupboard door, copying my voice when I was little")
    w.goal("مفتاح المستودع في التنور اللي بالحوش", "The storeroom key is in the clay oven in the yard")
    let key = false
    const k = w.item([6.15, .82, 11.1], ["مد يدك داخل التنور", "Reach into the oven"], () => {
      key = true
      k.on = false
      S.play("keys", {p: k.p, vol: 1})
    }, {r: .24, reach: 1.8})
    yield () => key
    yield .7
    M.act = "still"
    M.put(3.5, 4.2, Math.atan2(pl.x - 3.5, pl.z - 4.2))
    M.lean = .75
    M.frozen = w.now
    M.on = true
    S.play("crack1", {p: [3.5, 1.8, 4.2], vol: 1.6})
    let t0 = w.now
    yield () => M.seen || w.now - t0 > 7
    S.play("bow2", {vol: .7})
    w.fear = .5
    yield 1.5
    w.blink(.8)
    yield .5
    M.on = false
    w.fear = 0
    yield w.say("turki", "المسجل طافي. كيف وقف قدامي؟", "The recorder is off. How was it standing there?")
    S.play("unlock", {p: D.store.mid, vol: .8})
    w.goal("خذ المسجل من المطبخ", "Take the recorder from the kitchen")
    yield lifted(w)
  },
  function* (w) {
    const {pl, flags: F, S, doors: D, mother: M} = w
    w.setDeck(0, -9, 0, 0)
    w.title(["الشريط", "The Tape"], ["الفصل الرابع، المستودع", "Chapter four, the storeroom"])
    w.goal("افتح المستودع، وحط المسجل على الصندوق", "Open the storeroom and set the recorder on the crate")
    yield laid(w, [8.8, .56, 5.2], -Math.PI / 2)
    yield w.say("turki", "فيه شريط جاهز، وما عليه اسم ولا تاريخ", "There is a tape ready. No name on it, and no date")
    const deck = [...w.deck.p]
    w.from = {jad: deck, it: deck}
    let first = true
    while (true) {
      let on = false
      const p = w.item([...deck], ["شغل الشريط", "Play the tape"], () => on = true, {r: .16})
      w.goal("شغل الشريط اللي ما عليه اسم", "Play the tape with no name")
      yield () => on
      p.on = false
      S.play("clunk", {p: deck, vol: 1.2})
      const hiss = S.play("hiss", {p: deck, vol: .8, loop: true})
      yield 1.4
      yield w.say("it", "تركي، أنا جدك. وحشتني يا ولدي", "Turki, this is your grandfather. I missed you, my boy")
      yield w.say("it", "افتح الباب الكبير واطلع للشارع، وخل المسجل شغال", "Open the big door and go out to the street, and leave the recorder running")
      yield w.ask(["الصوت صوت جدك. وش تسوي؟", "It is your grandfather's voice. What do you do?"], [["أبشر يا جدي", "Yes, grandfather"], ["ما قلت التاريخ. أنت مو جدي", "You never said the date. You are not him"], ["اقلب الشريط على الوجه الثاني", "Turn the tape over"]])
      hiss.stop()
      S.play("clunk", {p: deck, vol: 1.2})
      if (w.lastPick) {
        if (w.lastPick === 1) {
          yield .8
          yield w.say("it", "وش هو التاريخ يا تركي؟ قل لي", "What is the date, Turki? Tell me")
          w.fear = .5
        }
        break
      }
      w.goal("اطلع من الباب الكبير", "Leave by the big door")
      D.gate.locked = false
      D.gate.name = ["افتح الباب الكبير", "Open the big door"]
      yield () => D.gate.to
      yield .35
      w.hold = true
      yield* startle(w, .8)
      D.gate.set(0, true)
      D.gate.locked = () => w.say("turki", "ما أقدر أطلع الحين", "I cannot leave yet")
      D.gate.name = null
      w.hold = false
      F.tries = (F.tries || 0) + 1
      if (first) yield w.say("turki", "هذا مو جدي. جدي دايم يبدأ بالتاريخ", "That is not him. He always starts with the date")
      first = false
      w.fear = 0
    }
    w.goal("اقلب الشريط وشغله", "Turn the tape over and play it")
    S.play("drawer", {p: deck, vol: .5})
    yield 1
    const t = reel(w, {id: "store", from: [.8, 11.2], to: [8, 5.4], side: [0, .26], home: [9.6, 6.4, -1], cues: [
      {k: .03, t: 1},
      {k: .12, say: ["jad", "الاثنين، عشرين شعبان. أنا مبارك، وهذا آخر شريط بصوتي", "Monday, twentieth of Shaban. This is Mubarak, and this is the last tape in my own voice"]},
      {k: .26, say: ["jad", "صار يحفظ أصواتنا. كل كلمة تنقال والمسجل شغال تصير له", "It learns our voices now. Every word said while the recorder runs becomes its own"]},
      {k: .42, say: ["jad", "أنا ما أسجل ذكريات يا تركي. أسجل عشان أعرف وين يوقف", "I am not recording memories, Turki. I record so I know where it stands"]},
      {k: .56, got: 1, say: ["jad", "ورا دولاب سلمى غرفة بنيتها بيدي. فيها كل شي", "Behind Salma's wardrobe is a room I built with my own hands. Everything is in it"]},
      {k: .7, say: ["jad", "ووقف الشريط الحين. هو عند باب المستودع", "Stop the tape now. It is at the storeroom door"]},
      {k: .9, say: ["jad", "النار تسكته، وما تنهيه. ما ينهيه إلا الصمت", "Fire quiets it, but does not end it. Only silence ends it"]},
      {k: 1, say: ["jad", "سجل عليه ليلة ما فيها ولا صوت، وبينام", "Record a night over it with no sound at all, and it will sleep"]}
    ]})
    yield () => t.got
    w.goal("روح غرفة سلمى، ودور ورا الدولاب", "Go to Salma's room and look behind the wardrobe")
    let told = 0
    yield () => {
      if (!told && M.on && !t.on && !t.end && Math.hypot(M.p[0] - 7, M.p[2] - 5.5) < 1.3) {
        told = 1
        w.hint("واقف في الباب. رجع الشريط يرجع معه", "It is standing in the doorway. Rewind, and it goes back too")
      }
      return ["yard", "liwan"].includes(w.roomAt(pl.x, pl.z)?.id)
    }
    S.play("unlock", {p: D.salma.mid, vol: .8})
  },
  function* (w) {
    const {pl, flags: F, S, mother: M} = w
    F.salma = 1
    w.title(["الشريط", "The Tape"], ["الفصل الخامس، الغرفة اللي ما لها باب", "Chapter five, the room with no door"])
    w.goal("ادخل غرفة سلمى", "Enter Salma's room")
    yield () => w.roomAt(pl.x, pl.z)?.id === "salma"
    yield w.say("turki", "ريحة جدتي للحين في الغرفة", "The room still smells of my grandmother")
    w.goal("ادفع الدولاب", "Push the wardrobe")
    let push = 0
    const robe = w.item([3.46, 1.15, -.5], ["ادفع الدولاب", "Push the wardrobe"], () => push++, {r: .4})
    yield () => push
    robe.on = false
    S.play("scrape", {p: [3.5, .3, 0], vol: 1.3, rate: .7})
    S.play("grind", {p: [3.5, .3, 0], vol: .5, rate: .7})
    for (let i = 1; i <= 60; i++) {
      w.slide(-.5 + 1.45 * i / 60)
      yield .035
    }
    F.back = 1
    S.play("bow2", {vol: .8})
    w.goal("ادخل الغرفة اللي ورا الدولاب", "Go into the room behind the wardrobe")
    yield () => pl.x > 5.2
    yield w.say("turki", "مئات الأشرطة. كل ليلة عاشها هنا", "Hundreds of tapes. Every night he lived here")
    yield 1
    yield w.say("turki", "وفيه مسجل ثاني، موصول بالكهرباء. والشريط اللي فيه مكتوب عليه الليلة", "There is another recorder, plugged into the wall. The tape inside says, tonight")
    w.goal("شغل شريط الليلة", "Play tonight's tape")
    const deck = w.deck2.p
    while (true) {
      w.from = {me: deck, it: deck}
      let on = false
      const i = w.item([...deck], ["شغل الشريط", "Play the tape"], () => on = true, {r: .16})
      yield () => on
      i.label = ["الزر معلق", "The button is stuck"]
      i.act = () => S.play("locked", {p: deck, vol: .8})
      S.play("clunk", {p: deck, vol: 1.2})
      const hiss = S.play("hiss", {p: deck, vol: .9, loop: true})
      Object.assign(w.led, {p: [deck[0], deck[1] + .1, deck[2]], on: 1, dirty: true})
      yield 1.6
      yield w.say("me", "أنا تركي. وأنا الحين في الغرفة اللي ورا الدولاب", "I am Turki. I am in the room behind the wardrobe")
      yield w.say("turki", "هذا صوتي", "That is my voice")
      yield w.say("me", "إيه، هذا صوتك", "Yes, this is your voice")
      yield 1
      yield w.say("me", "ما كان يمشي مع الشريط. كان يسجلني من أول ما دخلت", "It was not walking with the tape. It was recording me from the moment I came in")
      yield w.say("me", "إذا تسمعني، لا تلتفت", "If you can hear me, do not turn around")
      const s = Math.sin(pl.yaw), c = Math.cos(pl.yaw)
      M.act = "still"
      M.lean = .8
      M.frozen = w.now
      const x = clamp(pl.x - s * 1.5, 4.5, 6.9), z = clamp(pl.z + c * 1.5, -2.3, 1.3)
      M.put(x, z, Math.atan2(pl.x - x, pl.z - z))
      M.on = true
      S.play("ear", {p: w.behind(.6, 1.7, .3), vol: 1})
      w.fear = .6
      const t0 = w.now
      yield () => M.seen || w.now - t0 > 6
      S.sting(1)
      w.fear = 1
      yield .9
      w.blink(1.3)
      yield .4
      M.on = false
      yield w.say("me", "اركض يا تركي", "Run, Turki")
      w.goal("المسجل موصول بالكهرباء. اركض وطفها من لوحة المدخل", "The recorder runs on the mains. Run and cut the power at the entrance")
      w.hint("Shift للركض", "Hold Shift to run")
      M.act = "auto"
      M.put(6.2, 1.3, Math.PI)
      M.on = true
      S.play("roar", {p: [6.2, 1.6, 1.3], vol: 1.5})
      F.calm = w.now + 1.3
      F.path = []
      F.hunt = true
      pl.run = 1
      let cut = false
      const sw = w.item([2.16, 1.5, 14.1], ["نزل القاطع", "Pull the breaker down"], () => cut = true, {r: .24})
      yield () => cut || F.caught
      w.items = w.items.filter(q => q !== sw && q !== i)
      hiss.stop()
      w.led.on = 0
      F.hunt = false
      if (cut) break
      yield* snatch(w, ["لا تركض مني يا تركي", "Do not run from me, Turki", "it"])
      F.caught = false
      w.fear = 0
      Object.assign(pl, {x: 5.6, z: -.5, yaw: 1.57, pitch: 0})
      w.hold = false
      w.goal("شغل شريط الليلة من جديد، وخلك جاهز تركض", "Play tonight's tape again, and be ready to run")
      yield w.fade(0, 1.4)
    }
    w.lever.m = M4.put(2.14, 1.34, 14.22)
    S.play("plug", {p: [2.1, 1.5, 14], vol: 1.3})
    w.power = 0
    M.act = "still"
    M.frozen = w.now
    M.lean = -.8
    w.hold = true
    pl.torch = false
    yield 1.6
    M.put(pl.x + .9, pl.z - 1.3, Math.atan2(-.9, 1.3))
    w.mark = null
    const yaw = pl.yaw, to = Math.atan2(.9, 1.3), q = Math.atan2(Math.sin(to - yaw), Math.cos(to - yaw))
    for (let i = 1; i <= 30; i++) {
      pl.yaw = yaw + q * i / 30
      pl.pitch *= .9
      yield .02
    }
    w.flashOn(true)
    S.play("stab", {vol: .9})
    w.fear = .8
    yield 2
    w.blink(1)
    yield .5
    M.on = false
    w.fear = 0
    w.hold = false
    yield w.say("turki", "وقف. وقف قدام وجهي بالضبط", "It stopped. It stopped right in front of my face")
  },
  function* (w) {
    const {pl, flags: F, S, doors: D, mother: M} = w
    const table = [6.15, .8, 2.42]
    w.title(["الشريط", "The Tape"], ["الفصل الأخير، قبل الفجر", "Final chapter, before dawn"])
    yield 1.5
    S.play("vibrate", {vol: .7})
    yield 1.3
    yield w.say("uncle", "تركي، المشتري بالطريق. خلصت؟", "Turki, the buyer is on his way. Are you done?")
    yield w.say("turki", "باقي شي واحد يا عمي", "One thing left, uncle")
    yield w.say("turki", "الأشرطة كلها في كرتون عند غرفة جدتي، والمسجل جنبها", "All the tapes are in a box outside my grandmother's room, with the recorder beside them")
    w.goal("قرر وش تسوي بالأشرطة: التنور، أو الباب الكبير، أو المسجل", "Decide what happens to the tapes: the oven, the big door, or the recorder")
    let box = false, end = null
    const b = w.item([5.65, .84, 2.5], ["شل كرتون الأشرطة", "Pick up the box of tapes"], () => {
      box = true
      b.on = w.boxOf.on = false
      S.play("cloth", {vol: .7})
    }, {r: .16})
    const burn = w.item([6.15, .82, 11.1], ["احرق الأشرطة", "Burn the tapes"], () => end = "burn", {r: .24, if: () => box})
    D.gate.name = ["خذ الأشرطة واطلع", "Take the tapes and leave"]
    D.gate.locked = () => {
      if (box) end = "take"
      else w.say("turki", "ما أطلع والأشرطة هنا", "I am not leaving the tapes here")
    }
    const rec = w.item(table, ["سجل شريط جديد", "Record a new tape"], () => end = "pick", {r: .14})
    while (!end) {
      yield () => end
      if (end !== "pick") break
      const full = ["majlis", "jad", "kitchen", "store"].every(k => w.mem.ends?.[k])
      yield w.ask(["المسجل جاهز. وش تسجل؟", "The recorder is ready. What do you record?"], [["صوتي، وأحذر اللي بعدي", "My voice, a warning for the next one"], ...(full ? [["ليلة ما فيها ولا صوت", "A night with no sound"]] : []), ["مو الحين", "Not now"]])
      end = w.lastPick === 0 ? "record" : full && w.lastPick === 1 ? "silence" : null
    }
    b.on = burn.on = rec.on = false
    w.goal(null)
    const clean = () => {
      if (!F.tries) w.award(2)
      w.save(0)
    }
    if (end === "burn") {
      w.hold = true
      S.play("match", {p: [6.1, .9, 11], vol: 1})
      yield 1
      w.fire.on = 1
      const fire = S.play("kettle", {p: [6.1, .8, 11], vol: .8, loop: true, rate: .6})
      yield 1.4
      yield w.say("turki", "سامحني يا جدي. هذا كل اللي باقي من صوتك", "Forgive me, grandfather. This is all that is left of your voice")
      w.from = {it: [3.4, 1.7, 8.8], jad: [6.1, .9, 11]}
      M.act = "still"
      M.frozen = w.now
      M.lean = .4
      M.put(3.4, 9.6, Math.atan2(2.7, 1.4))
      M.on = true
      const yaw = pl.yaw, to = Math.atan2(3.4 - pl.x, pl.z - 9.6), q = Math.atan2(Math.sin(to - yaw), Math.cos(to - yaw))
      for (let i = 1; i <= 50; i++) {
        pl.yaw = yaw + q * i / 50
        pl.pitch *= .92
        yield .03
      }
      S.play("bow", {vol: .6})
      yield w.say("it", "تركي، لا تحرقني. أنا جدك", "Turki, do not burn me. I am your grandfather")
      M.act = "lunge"
      w.shake = .6
      S.play("roar", {p: [3.4, 1.7, 9.6], vol: 1.4, rate: .7})
      yield 1.5
      w.shake = 0
      w.blink(1)
      yield .6
      M.on = false
      yield 1.6
      yield w.say("jad", "مع السلامة يا تركي", "Goodbye, Turki")
      yield w.fade(1, 3.5)
      fire.stop()
      yield w.say("", "سكت البيت، وسكت جدي معه", "The house went quiet, and my grandfather went quiet with it")
      w.award(3)
      clean()
      return w.end({title: w.L("رماد", "Ashes"), text: w.L("احترق الشريط الأخير. وفيه نهاية لمن يسمع كل شريط لآخره", "The last tape burned. There is another ending for those who hear every tape out"), win: true})
    }
    if (end === "take") {
      w.hold = true
      S.play("dooropen", {p: D.gate.mid, vol: .9})
      yield w.fade(1, 2)
      const car = S.play("motor", {vol: .5, loop: true, rate: .8})
      yield 1.2
      yield w.say("", "الأشرطة في السيارة، والطريق فاضي", "The tapes are in the car, and the road is empty")
      yield 1.4
      S.play("clunk", {vol: 1.2})
      const hiss = S.play("hiss", {vol: .5, loop: true})
      yield 1.8
      w.from = null
      yield w.say("me", "أنا تركي. وأنا الحين في السيارة", "I am Turki. I am in the car now")
      yield w.say("turki", "أنا ما شغلت المسجل", "I did not turn the player on")
      yield w.say("me", "وهو في المقعد اللي وراي", "And it is in the seat behind me")
      yield 1
      hiss.stop()
      car.stop()
      S.play("shriek", {vol: 1.4})
      S.play("slam", {vol: 1.2})
      yield 2.4
      w.save(5)
      return w.end({title: w.L("معك في الطريق", "Along for the ride"), text: w.L("ما كان ساكن البيت. كان ساكن الصوت", "It never lived in the house. It lived in the sound"), win: false})
    }
    S.play("clunk", {p: table, vol: 1.2})
    const hiss = S.play("hiss", {p: table, vol: .7, loop: true})
    Object.assign(w.led, {p: [table[0], .95, table[2]], on: 1, dirty: true})
    if (end === "record") {
      w.hold = true
      yield 1.6
      yield w.say("turki", "السبت، قبل الفجر. أنا تركي، وأسجل من بيت جدي مبارك", "Saturday, before dawn. This is Turki, recording from the house of my grandfather Mubarak")
      yield w.say("turki", "البيت لك الحين. وإذا سمعت خطوات، وقف الشريط", "The house is yours now. If you hear footsteps, stop the tape")
      yield w.say("turki", "ولا تقول اسمك", "And do not say your name")
      yield w.fade(1, 2.5)
      hiss.stop()
      yield 1.2
      yield w.say("", "بعد سنة، لقى ولد المشتري مسجل قديم", "A year later, the buyer's son found an old recorder")
      S.play("clunk", {vol: 1.2})
      yield 1.2
      yield w.say("kid", "أبوي، مين تركي؟", "Dad, who is Turki?")
      S.play("bare1", {p: w.behind(4, .1), vol: 1.2, rate: .7})
      S.play("bare2", {p: w.behind(2.6, .1), vol: 1.3, rate: .7, at: .8})
      S.play("bare3", {p: w.behind(1.2, .1), vol: 1.4, rate: .7, at: 1.6})
      yield 3.4
      w.save(5)
      return w.end({title: w.L("الليلة اللي بعدها", "The next night"), text: w.L("حذرته، وصار عنده صوتك", "You warned him, and now it has your voice"), win: false})
    }
    while (true) {
      w.goal("المسجل يسجل. لا تتحرك أبد", "The recorder is running. Do not move at all")
      yield 2.6
      const spot = [pl.x, pl.z], way = w.nav([1.2, 10.4], [pl.x - .9, pl.z + .9]), from = [1.2, 10.4]
      M.act = "auto"
      M.run = "walk"
      M.put(...from, 0)
      M.on = true
      const walk = w.go(M, [pl.x - .7, Math.max(pl.z, 3.2) + .5], .8, {foot: "bare", stride: .6, vol: 1.1})
      let bad = false, t0 = w.now, near_ = 0
      const still = dt => {
        w.fear = clamp(1.1 - M.far / 7, .1, 1)
        if (Math.hypot(pl.x - spot[0], pl.z - spot[1]) > .12) bad = true
        return bad
      }
      yield dt => still() || walk(dt) || M.far < 1.15 || w.now - t0 > 26
      if (!bad) {
        M.act = "still"
        M.frozen = w.now
        M.lean = .9
        M.look(pl.x, pl.z)
        S.play("ear", {p: [M.p[0], 1.7, M.p[2]], vol: 1})
        w.from = {it: [M.p[0], 1.8, M.p[2]]}
        near_ = w.now
        yield () => still() || w.now - near_ > 3
        if (!bad) {
          const say = w.say("it", "تركي؟ وينك؟", "Turki? Where are you?")
          yield () => still() || say()
          yield () => still() || w.now - near_ > 13
        }
      }
      if (!bad) break
      yield* snatch(w, ["كنت أعرف إنك بتتحرك", "I knew you would move", "it"])
      w.fear = 0
      Object.assign(pl, {x: 6, z: 3.5, yaw: 0, pitch: -.3})
      w.hold = false
      yield w.fade(0, 1.4)
    }
    w.hold = true
    w.blink(1.6)
    yield .8
    M.on = false
    w.fear = 0
    S.play("w_leave", {p: [3.5, 1.6, 9], vol: 1.2})
    yield 2.5
    yield w.fade(1, 3)
    hiss.stop()
    yield w.say("", "طلع الفجر والمسجل يسجل. وما فيه ولا خطوة", "Dawn came with the recorder still running. Not a single step")
    S.play("clunk", {vol: 1})
    yield 1.4
    w.from = null
    yield w.say("jad", "السبت، الفجر. أنا مبارك. والله يرضى عليك يا تركي", "Saturday, dawn. This is Mubarak. God bless you, Turki")
    yield w.say("turki", "قال التاريخ", "He said the date")
    w.award(4)
    clean()
    w.end({title: w.L("صمت", "Silence"), text: w.L("نام البيت، وبقى لك صوت جدك", "The house sleeps, and you kept your grandfather's voice"), win: true})
  }
]
