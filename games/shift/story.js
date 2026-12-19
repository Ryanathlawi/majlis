const DESK = [3.12, 1.2, 28.5]
const snatch = function* (w, line) {
  const {pl, flags: F, S, mother: M} = w, f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)]
  F.hunt = F.caught = false
  w.out()
  w.drop()
  F.tries = (F.tries || 0) + 1
  F.bell = 0
  w.hold = true
  pl.pitch = -.02
  M.act = "lunge"
  M.cut = true
  M.shine = 2.4
  pl.torch = true
  w.weak = false
  M.put(pl.x + f[0] * (M.near || .86), pl.z + f[1] * (M.near || .86), Math.atan2(-f[0], -f[1]), M.lift ?? .16)
  M.on = true
  w.shake = 1.5
  w.fear = .55
  S.play("shriek", {vol: 1.5})
  S.play("gasp", {vol: 1.2})
  yield 1.05
  w.dark = 1
  w.shake = 0
  S.play("w_why", {vol: 1.4, at: .5})
  M.on = false
  M.act = "auto"
  yield 1.4
  yield w.say(line[2] || "mother", line[0], line[1])
}
const startle = function* (w, t = .6) {
  const {pl, S, mother: M} = w, f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)]
  M.act = "lunge"
  M.cut = true
  M.put(pl.x + f[0] * (M.near || .95), pl.z + f[1] * (M.near || .95), Math.atan2(-f[0], -f[1]), M.lift ?? .12)
  M.on = true
  S.play("shriek", {vol: 1.25})
  w.fear = 1
  w.shake = 1
  yield t
  w.blink(.5)
  yield .25
  M.on = false
  M.act = "auto"
  w.shake = 0
  w.fear = .5
}
const riddle = function* (w, at, label, q, list, right, wrong, stop) {
  let hit = false, done = false
  const i = w.item(at, label, () => hit = true, {r: .25})
  while (!done) {
    yield () => hit || stop?.()
    if (stop?.()) break
    hit = false
    i.on = false
    const got = w.ask(q, list)
    yield () => got() || stop?.()
    if (stop?.()) break
    i.on = true
    if (w.lastPick === right) done = true
    else if (w.lastPick < list.length - 1) {
      w.S.play("locked", {p: at})
      w.noise = {at: w.now, r: 12}
      w.say("saad", ...wrong)
    }
  }
  w.items = w.items.filter(q => q !== i)
  return done
}

SHIFT.story = [
  function* (w) {
    const {pl, flags: F, S} = w
    tune("shift")
    w.dark = 1
    w.hold = true
    yield 1
    yield w.say("", "مستوصف السلام، الساعة 1:40 بعد نص الليل", "Al Salam Clinic, 1:40 after midnight")
    yield w.say("", "آخر مناوبة قبل ما يقفل الجناح للأبد", "The last shift before the ward closes for good")
    w.title(["المناوبة الأخيرة", "The Last Shift"], ["الفصل الأول، الملفات", "Chapter one, the files"])
    yield w.fade(0, 3)
    w.hold = false
    w.hint("WASD للحركة والماوس للنظر وShift للركض", "WASD to move, mouse to look, Shift to run")
    yield 4
    w.goal("رد على تلفون الاستقبال", "Answer the phone at the desk")
    yield w.ring(DESK)
    yield w.say("boss", "سعد؟ وصلت؟ زين. الليلة مافيه ولا مريض، نقلناهم كلهم", "Saad? You made it? Good. There are no patients tonight, we moved everyone")
    yield w.say("boss", "أبيك تجمع ثلاث ملفات باقية وتقعد لين الفجر، وبس", "Just collect the three files left behind and stay until dawn, that is all")
    yield w.say("saad", "وغرفة 9؟", "And room 9?")
    yield w.say("boss", "غرفة 9 مقفلة من مارس. لا تفتحها", "Room 9 has been locked since March. Leave it alone")
    yield w.ask(["وش ترد عليه؟", "What do you answer?"], [["ومين مات فيها؟", "Who died in there?"], ["أبشر، ما أقربها", "Understood, I will stay away"], ["تسكت", "Say nothing"]], 12)
    if (w.lastPick === 0) yield w.say("boss", "مريضة قلبها تعبان. ومكتوب في السجل إنها ماتت نايمة", "A patient with a weak heart. The log says she died in her sleep")
    else if (w.lastPick === 1) yield w.say("boss", "وإذا سمعت جرس لا ترد عليه، الأسلاك خربانة", "And if you hear a bell, do not answer it. The wiring is bad")
    else yield w.say("boss", "ليه ساكت؟ أنت كنت هناك يا سعد", "Why so quiet? You were there, Saad")
    S.play("click", {p: DESK})
    w.goal("خذ الكشاف من المكتب اللي وراك", "Take the flashlight from the desk behind you")
    const t = w.item([6.8, .82, 29.8], ["خذ الكشاف", "Take the flashlight"], () => {
      t.on = false
      w.torch.on = false
      pl.has = true
      w.flashOn(true)
    }, {r: .16})
    yield () => pl.has
    w.hint("F يشغل الكشاف ويطفيه، وC للانحناء", "F toggles the flashlight, C to crouch")
    F.files = 0
    const spots = [[-3.2, .68, 30.5, "غرفة 4", "room 4"], [-1, .5, 15.6, "غرفة 6", "room 6"], [7, .84, 20.9, "مكتب الطبيب", "the doctor's office"]]
    w.files = spots.map(([x, y, z]) => {
      const p = w.part(m => m.box(0, 0, 0, .24, .03, .32, {mat: "paper", tint: [.75, .5, .3], bev: .006}))
      p.m = M4.put(x, y, z, .4)
      const i = w.item([x, y + .02, z], ["خذ الملف", "Take the file"], () => {
        i.on = p.on = false
        F.files++
        S.play("page", {vol: .8})
        w.goal(`الملفات ${F.files} من 3`, `Files ${F.files} of 3`)
        if (F.files === 2) {
          w.tubes[3].on = 0
          S.play("plug", {p: [1.5, 2.6, 12.5], vol: 1})
        }
      }, {r: .2})
      return Object.assign(p, {item: i})
    })
    w.goal("الملفات في غرفة 4 وغرفة 6 ومكتب الطبيب", "The files are in room 4, room 6 and the doctor's office")
    yield () => F.files >= 1
    yield 1
    let roll = 24
    w.wheel.m = M4.put(1.5, 0, roll, 0)
    w.later = function* () {
      yield () => pl.x > 0 && pl.x < 3 && pl.z > roll + 1 && pl.z < roll + 9 || F.files > 1
      if (F.files > 1) return
      const hum = S.play("grind", {p: [1.5, .4, roll], vol: .7, rate: .55, loop: true})
      S.play("bow2", {vol: .55})
      yield (dt = .016) => {
        roll -= dt * 1.5
        w.wheel.m = M4.put(1.5, 0, roll, 0)
        hum.move([1.5, .4, roll])
        w.lamps.forEach(l => Math.abs(l.p[2] - roll) < l.r && (l.dirty = true))
        return roll < 17
      }
      hum.stop(.1)
      S.play("crack1", {p: [1.5, .5, roll], vol: 1.2})
    }
    w.also(w.later)
    yield w.say("saad", "الجناح وهو فاضي صوته غير", "The ward sounds different when it is empty")
    yield () => F.files >= 2
    w.also(function* () {
      const M = w.mother
      yield () => pl.x > .2 && pl.x < 2.8
      M.act = "stand"
      M.put(1.5, pl.z > 16 ? pl.z - 8 : pl.z + 8, pl.z > 16 ? 0 : Math.PI)
      M.on = true
      yield () => M.seen || F.files > 2
      S.play("croak2", {p: [M.p[0], 1.4, M.p[2]], vol: 1.6})
      yield .55
      w.blink(.7)
      S.play("stab", {vol: .6})
      yield .35
      M.on = false
    })
    yield w.say("saad", "ليه النور انطفى؟", "Why did the light go out?")
    yield () => F.files >= 3
    yield 1
    yield w.say("saad", "واحد من الملفات لغرفة 9، وفيه ورقة مقطوعة", "One of these files is from room 9, and a page has been torn out")
  },
  function* (w) {
    const {pl, flags: F, S, mother: M, doors: D} = w
    yield 2
    F.bell = 5
    w.call.on = 1
    S.sting(.35)
    yield 2.4
    yield w.say("saad", "جرس؟ من وين؟", "A bell? From where?")
    w.goal("شوف لوحة الجرس في الاستقبال", "Check the call panel at the desk")
    yield () => pl.x > 3.2 && pl.z > 26
    yield w.say("saad", "غرفة 9", "Room 9")
    let off = false
    const b = w.item([5.7, 1.6, 26.2], ["طفّ الجرس", "Switch off the bell"], () => {
      off = true
      b.on = false
      S.play("click", {p: b.p, vol: 1})
    }, {r: .2})
    yield () => off
    F.bell = 0
    w.call.on = 0
    yield 3.5
    yield w.say("saad", "أكيد من الأسلاك، المبنى قديم", "It must be the wiring. The building is old")
    yield 1
    w.goal("تأكد من باب غرفة 9، آخر الممر", "Check the door of room 9, at the end of the corridor")
    w.also(function* () {
      yield () => pl.z < 17 && pl.x > 0 && pl.x < 3
      S.play("pound", {p: [3, 1.2, 16.5], vol: 1.5})
      w.blink(.4)
    })
    yield () => Math.hypot(pl.x - 2.4, pl.z - 3.5) < 1.6
    w.fear = .3
    yield w.ask(["الباب مقفول، وفيه أحد يخربش من ورا", "The door is locked, and something is scratching behind it"], [["دق الباب", "Knock"], ["حط أذنك على الباب", "Put your ear to the door"], ["ارجع بسرعة", "Go back, quickly"]], 12)
    if (w.lastPick === 0) {
      S.play("knock", {p: D.r9.mid, vol: .7})
      yield 2.6
      S.play("knock", {p: [3.4, 1.2, 3.5], vol: 1.8, rate: .8})
      yield 1.8
      yield w.say("saad", "أحد رد علي من جوا", "Something knocked back")
    } else if (w.lastPick === 1) {
      S.play("nails", {p: [3.3, 1.2, 3.5], vol: .9})
      yield 2.2
      S.play("w_thirst", {p: [3.2, 1.5, 3.5], vol: 2})
      yield 1.8
      S.play("pound", {p: D.r9.mid, vol: 2})
      w.shake = .8
      yield .5
      w.shake = 0
    } else {
      S.play("locked", {p: D.r9.mid, vol: 1.6})
      yield .8
      S.play("w_saad", {p: [3.3, 1.5, 3.5], vol: 2})
      yield 1
    }
    w.goal("ارجع للاستقبال", "Go back to the desk")
    yield () => pl.z > 18
    F.bell = 1.1
    w.call.on = 1
    w.fear = .35
    yield 3
    F.log = 1
    w.goal("اقرأ سجل الجرس على اللوحة", "Read the bell log on the panel")
    yield () => F.n3 && !w.reading
    S.play("w_count", {p: w.behind(.8, 1.6, -.5), vol: 2})
    yield 1.6
    M.act = "stand"
    M.put(...(([x, , z]) => [clamp(x, 3.6, 7.4), clamp(z, 26.6, 30.4)])(w.behind(1.5)))
    M.look(pl.x, pl.z)
    M.on = true
    S.play("ear", {p: [M.p[0], 1.5, M.p[2]], vol: 1.8})
    let q = 0
    yield (dt = .016) => M.seen || (q += dt) > 9
    if (M.seen) {
      S.play("shriek", {p: [M.p[0], 1.5, M.p[2]], vol: 1})
      w.fear = .9
      w.shake = .8
    }
    yield .32
    w.blink(.5)
    yield .2
    M.on = false
    w.shake = 0
    M.act = "auto"
    yield 1.5
    yield w.say("saad", "14 مارس، كنت أنا اللي مناوب", "14 March. That was my shift")
    F.bell = 0
    yield 1.2
    w.power = 0
    w.call.on = 0
    S.play("slam", {p: [-2, 1, 7], vol: 1.6, rate: .7})
    S.play("plug", {vol: 1, rate: .6})
    w.fear = .5
    yield 2.5
  },
  function* (w) {
    const {pl, flags: F, S, mother: M, tubes} = w
    w.title(["المناوبة الأخيرة", "The Last Shift"], ["الفصل الثاني، الظلام", "Chapter two, the dark"])
    w.goal("رجّع القواطع في غرفة الكهرباء، آخر الممر يسار", "Reset the breakers in the electrical room, far end on the left")
    M.put(1.5, 1.2, 0)
    M.on = true
    F.sw = 0
    const sw = [0, 1, 2].map(i => {
      const it = w.item([-3.75, 1.3, 6.6 + i * .4], ["ارفع القاطع", "Push the breaker up"], () => {
        it.on = false
        F.sw++
        S.play("metal", {p: it.p, vol: .8, rate: .9 + i * .1})
        w.lel.free = F.sw > 1
      }, {r: .16})
      return it
    })
    yield () => pl.z < 24
    yield 1
    S.play("breath", {p: [1.5, 1.5, 3], vol: .7}).stop(1)
    yield () => pl.x > .2 && pl.x < 2.8 && (M.seen && pl.torch && pl.z < 19 || pl.z < 13)
    w.fear = .6
    yield w.say("saad", "فيه أحد؟", "Is somebody there?")
    S.play("crack2", {p: [1.5, 1.4, 1.2], vol: 2.2})
    M.act = "crawl"
    S.play("croak", {p: [1.5, .6, 1.2], vol: 2.4})
    yield 1.2
    S.play("riser", {vol: .55, rate: 1.9})
    const to = pl.z - 2.6
    let gait = 0
    yield (dt = .016) => {
      M.put(M.p[0], Math.min(to, M.p[2] + dt * 7.5), 0)
      if ((gait += dt) > .13) {
        gait = 0
        S.play("bare" + (1 + Math.floor(Math.random() * 3)), {p: [...M.p], vol: 1.6, rate: 1.2})
      }
      return M.p[2] >= to
    }
    w.blink(.5)
    w.shake = 1
    S.play("shriek", {p: [M.p[0], .8, M.p[2]], vol: .9})
    w.fear = 1
    yield .3
    M.on = false
    w.shake = 0
    M.act = "auto"
    S.play("scrape", {p: [1.5, .1, 2], vol: 1.6})
    yield 1
    M.on = false
    S.play("bare1", {p: [1.5, 0, 2], vol: 1})
    S.play("bare2", {p: [2.6, 0, 3.4], vol: 1, at: .45})
    yield 2
    yield w.say("saad", "أنا تعبان، ما نمت من أمس", "I am tired. I have not slept since yesterday")
    yield () => F.sw >= 1
    S.play("doorclose", {p: [0, 1, 6.5], vol: 1.2})
    w.doors.elec.set(0)
    S.play("pound", {p: [0, 1.2, 6.5], vol: 1.6, at: 1.1})
    yield () => F.sw >= 2
    S.play("w_behind", {p: w.behind(.6, 1.6, .4), vol: 2})
    S.play("croak2", {p: [-.4, 1.5, 6.4], vol: 1.1})
    w.fear = .75
    yield () => F.sw >= 3
    w.power = 1
    tubes[3].on = tubes[4].on = 0
    S.play("gen", {p: [-3.8, 1, 7], vol: .7}).stop(1)
    w.award(0)
    yield 1
    M.act = "stand"
    M.put(-.55, 6.5, -1.57)
    M.on = true
    S.play("croak2", {p: [-.55, 1.4, 6.5], vol: 1.6})
    yield () => M.seen
    M.act = "lunge"
    M.cut = true
    const f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)]
    M.put(pl.x + f[0] * (M.near || .95), pl.z + f[1] * (M.near || .95), Math.atan2(-f[0], -f[1]), M.lift ?? .12)
    S.play("shriek", {vol: 1.25})
    w.fear = 1
    w.shake = 1
    yield .38
    w.power = 0
    yield .45
    M.on = false
    M.act = "auto"
    w.power = 1
    w.shake = 0
    w.fear = .6
    yield 2
  },
  function* (w) {
    const {pl, flags: F, S, mother: M, doors: D} = w
    w.title(["المناوبة الأخيرة", "The Last Shift"], ["الفصل الثالث، المتصل", "Chapter three, the caller"])
    yield 1
    w.goal("رد على التلفون", "Answer the phone")
    yield w.ring(DESK)
    yield .8
    yield w.say("fahd", "ألو؟ هذا الجناح اللي كانت فيه أمي؟", "Hello? Is this the ward my mother was in?")
    yield w.say("saad", "مين معي؟", "Who is this?")
    yield w.say("fahd", "أنا فهد، ولد أم فهد من غرفة 9", "I am Fahd, Um Fahd's son, from room 9")
    yield w.say("fahd", "عطوني أغراضها ناقصة. كان معها مسجل صغير، تسجل لي فيه كل ليلة", "They gave me her things, but not all of them. She had a small recorder. She left me a message on it every night")
    yield w.ask(["وش تقول له؟", "What do you tell him?"], [["أنا كنت المناوب ذيك الليلة", "I was the nurse on duty that night"], ["أمك ماتت وهي نايمة", "Your mother died in her sleep"], ["ما أقدر أتكلم الحين", "I cannot talk right now"]])
    w.mem.told = w.lastPick === 0
    if (w.lastPick === 0) yield w.say("fahd", "أنت سعد؟ كانت تحبك. لا تسكر، أبي أفهم بس", "You are Saad? She was fond of you. Do not hang up, I only want to understand")
    else if (w.lastPick === 1) yield w.say("fahd", "كلكم تقولون نفس الجملة، بالحرف", "You all say that same sentence, word for word")
    else yield w.say("fahd", "بنتظر. تعودت على الانتظار", "I will wait. I am used to waiting")
    yield w.say("fahd", "إذا لقيت المسجل لا تسمعه. هذا لي أنا", "If you find the recorder, do not listen to it. It is meant for me")
    S.play("line", {vol: .5}).stop(.6)
    yield .7
    S.play("w_thirst", {vol: 1.5})
    yield 1.4
    S.play("plug", {vol: .8})
    yield w.say("saad", "أغراض المرضى في المستودع، وبابه بأرقام", "Patients' things are kept in the store room, and the door has a code")
    yield w.say("saad", "منى تكتب الرقم على مراية الحمام بالصابون، ويطلع مع البخار", "Mona writes the code on the bathroom mirror in soap. Steam brings it out")
    w.goal("افتح المويه الحارة في دورة المياه، وشوف المراية", "Run the hot water in the bathroom and watch the mirror")
    let taps = 0
    for (const z of [10.7, 12, 13.3]) {
      const i = w.item([-3.52, 1.06, z], ["افتح المويه الحارة", "Run the hot water"], () => {
        i.on = false
        taps++
        S.play("creak2", {p: i.p, vol: .4, rate: 1.8})
        S.play("kettle", {p: i.p, vol: .6, loop: true}).stop(9)
      }, {r: .16})
    }
    yield () => taps > 2
    const wet = w.mist
    S.play("bow2", {vol: .45})
    yield (dt = .016) => (w.mist += dt * .5) > 1.5
    w.steam.on = true
    yield 1
    yield w.say("saad", "الرقم ثنتين، وخمسة، وصفر", "Two, five, zero")
    M.act = "stand"
    M.put(-.75, 12, -Math.PI / 2)
    M.on = true
    S.play("ear", {p: [-.8, 1.5, 12], vol: 1})
    let q = 0
    yield (dt = .016) => M.seen || (q += dt) > 6
    if (M.seen) S.play("stab", {vol: .9})
    w.fear = .7
    yield .5
    w.blink(.8)
    yield .4
    M.on = false
    M.act = "auto"
    w.fear = .3
    w.goal("افتح المستودع", "Open the store room")
    D.store.item.on = false
    yield* riddle(w, [2.9, 1.05, 10.5], ["دخّل الرقم", "Enter the code"], ["رقم المستودع", "The store room code"], [["1 4 0", "1 4 0"], ["2 5 0", "2 5 0"], ["3 1 4", "3 1 4"], ["بعدين", "Later"]], 1, ["غلط، وصوت القفل مسموع في الممر كله", "Wrong, and the whole corridor heard that lock"])
    w.mist = wet
    D.store.item.on = true
    D.store.locked = false
    F.store = 1
    S.play("unlock", {p: D.store.mid})
    D.store.open(true)
    w.goal("دوّر كرتون غرفة 9", "Find the box from room 9")
    yield () => F.n6 && !w.reading
    let got = false
    const t = w.item([5.72, .96, 11.32], ["خذ المسجل", "Take the recorder"], () => {
      got = true
      t.on = w.tape.on = false
      S.play("click", {p: t.p, vol: .8})
    }, {r: .2})
    w.goal("خذ المسجل", "Take the recorder")
    yield () => got
    yield .6
    yield w.ask(["المسجل في يدك، وفهد قال لا تسمعه", "The recorder is in your hand, and Fahd asked you not to listen"], [["خله لفهد", "Keep it for Fahd"], ["اسمعه", "Listen to it"]])
    w.mem.kept = w.lastPick === 0
    if (w.mem.kept) {
      yield w.say("saad", "هذا مو لي", "This is not mine to hear")
      yield 1
      S.play("w_count", {p: w.behind(1.2, 1.5, .4), vol: 1.5})
    } else {
      S.play("click", {vol: .8})
      const hiss = S.play("needle", {vol: .5, loop: true})
      yield 1
      yield w.say("mother", "يا فهد، أنا بخير. دقيت على سعد وما رد، شكله تعبان. خله يرتاح", "Fahd, I am fine. I rang for Saad and he did not answer. He must be tired. Let him rest")
      yield 1.6
      hiss.stop()
      S.play("w_see", {p: w.behind(.5, 1.6, .3), vol: 2})
      w.mem.heard = 1
    }
    yield 1.4
    D.store.slam()
    S.play("pound", {p: D.store.mid, vol: 1.8, at: .8})
    w.fear = .6
    S.play("grind", {p: [1.5, .4, 10.5], vol: .9, rate: .55}).stop(.8)
    w.wheel.m = M4.put(1.2, 0, 10.5, Math.PI / 2)
    w.lamps.forEach(l => l.dirty = true)
    yield 2.6
    yield w.say("saad", "أحد واقف برا", "There is something out there")
  },
  function* (w) {
    const {pl, flags: F, S, mother: M, doors: D} = w
    if (!F.seen7) w.title(["المناوبة الأخيرة", "The Last Shift"], ["الفصل الرابع، الشاهد", "Chapter four, the witness"])
    F.witness = 1
    w.wheel.m = M4.put(1.2, 0, 10.5, Math.PI / 2)
    D.r7.locked = false
    yield 1
    D.r7.open(true)
    w.goal("باب غرفة 7 انفتح لحاله، ادخل وشوف", "The door of room 7 has opened by itself. Go in and look")
    const hide = w.nook([6.4, 1.1, 18.28], [6.4, 18.4, 0])
    yield () => F.n7 && !w.reading || F.seen7 && pl.x > 3.2 && pl.z > 14 && pl.z < 19
    if (!F.seen7) {
      yield w.say("saad", "كان الباب مقفول عليها. وأنا كنت نايم", "The door was locked on her. And I was asleep")
      w.hint("الدواليب تنخش فيها، وSpace تكتم نفسك", "You can hide in cupboards, and Space holds your breath")
    }
    F.seen7 = 1
    S.play("croak", {p: [1.5, .6, 8], vol: 1.4}).stop(1.4)
    w.goal("جاية لك. انخش في الدولاب", "She is coming. Hide in the cupboard")
    tune("hunt")
    M.run = "crawl"
    M.put(1.5, 4, 0)
    M.on = true
    const rasp = S.play("croak", {p: [...M.p], vol: .7, loop: true, rate: .92})
    let nerve = 0, hurt = false
    const watch = fn => dt => {
      rasp.move([M.p[0], 1, M.p[2]])
      w.fear += (clamp(1 - M.far / 8, 0, .85) - w.fear) * Math.min(1, dt * 2)
      const open = !w.hid && M.p[0] > 2.4 && M.far < 6 && w.clear([M.p[0], 1, M.p[2]], [pl.x, 1, pl.z], .2)
      nerve = open ? nerve + dt * 2.4 : w.hid && M.far < 2 && !w.quiet ? nerve + dt : Math.max(0, nerve - dt)
      hurt ||= nerve > 1.5 || M.far < .9 && !w.hid
      return hurt || fn(dt)
    }
    for (const [to, v, act, wait] of [[[1.5, 15], 1.5, "crawl", .5], [[4.1, 16.5], 1.2, "walk", 1.2], [[4.4, 18.2], .9, "walk", 1.4], [[6.3, 17.1], .9, "walk", 4.6], [[4.4, 17], 1, "walk", .8], [[1.5, 16.5], 1.2, "walk", 0], [[1.5, 3], 2.6, "crawl", 0]]) {
      if (hurt) break
      M.run = act
      yield watch(w.go(M, to, v, {foot: "bare", stride: .5}))
      if (wait && !hurt) {
        if (wait > 4) {
          M.act = "stand"
          M.look(6.4, 18.5)
          S.play("nails", {p: [6.4, 1.2, 18.2], vol: 1})
        }
        let left = wait
        yield watch(dt => (left -= dt) < 0)
        M.act = "auto"
      }
    }
    rasp.stop()
    tune("shift")
    M.run = "walk"
    if (hurt) {
      yield* snatch(w, ["سمعت نفسك", "I heard you breathing"])
      w.items = w.items.filter(i => i !== hide)
      SHIFT.enter(w, 4, true)
      w.fade(0, 2)
      return yield* SHIFT.story[4](w)
    }
    M.on = false
    w.fear = .3
    yield 1
    D.r7.slam()
    yield 1.6
    S.play("knock", {p: D.r7.mid, vol: 1.4})
    yield 1.8
    yield w.say("mother", "سعد، افتح الباب. أنا أمك", "Saad, open the door. It is your mother")
    yield w.ask(["الصوت صوت أمك، وأمك في بيتها", "It sounds like your mother, and your mother is at home"], [["يمه؟", "Mother?"], ["روحي عني", "Leave me alone"], ["اكتم نفسك واسكت", "Hold your breath and stay silent"]], 9)
    if (w.lastPick < 2) {
      yield 1
      if (w.hid) w.out()
      yield* startle(w)
      yield 1.5
      yield w.say("mother", "رديت عليها، وما رديت علي", "You answered her. You never answered me")
    } else {
      yield 1.6
      yield w.say("mother", "شاطر. أنت دايم تسكت", "Good boy. You were always good at staying silent")
    }
    if (w.hid) w.out()
    hide.on = false
    yield 1
    let key = false
    const k = w.item([7.62, .74, 16.72], ["خذ مفتاح غرفة الممرضين", "Take the key to the staff room"], () => {
      key = true
      k.on = false
      S.play("keys", {p: k.p})
    }, {r: .16})
    w.goal("أبو صالح تارك مفتاح جنب ورقته", "Abu Salih left a key next to his page")
    yield () => key
    D.r5.locked = false
    F.locker = 1
    w.goal("افتح غرفة 5، غرفة الممرضين", "Open room 5, the staff room")
    yield () => pl.x < -.4 && pl.z > 21 && pl.z < 26
    yield w.say("saad", "هنا كنت نايم", "This is where I slept")
    w.goal("افتح خزانتك، واقرأ الورقة اللي على الطاولة", "Open your locker, and read the page on the table")
    yield () => F.n5 && !w.reading
    const tiny = S.play("bell", {p: [-3.2, 1.2, 21.7], vol: .5, rate: 1.5, loop: true})
    yield w.ask(["السماعات فيها صوت", "There is a sound in the earphones"], [["البسها", "Put them on"], ["ارمها", "Throw them away"]])
    tiny.stop()
    if (w.lastPick === 0) {
      for (let i = 0; i < 14; i++) {
        S.play("bell", {vol: .16 + i * .035, rate: .82 + i * .012})
        yield Math.max(.12, .5 - i * .035)
      }
      yield .5
      S.play("w_saad", {vol: 1.8})
      yield 1.2
      yield w.say("saad", "أربعطعش مرة. كانت تدق وأنا أسمع أغاني", "Fourteen times. She was ringing while I listened to music")
      w.mem.ears = 1
    } else {
      S.play("glass", {p: [-2, 0, 23], vol: .3})
      yield 1
      D.r5.slam()
    }
    yield () => F.n8 && !w.reading
    yield w.say("saad", "هو اللي قفل عليها الباب. وهو اللي قال لي اكتب هادية", "He is the one who locked her in. And he is the one who told me to write quiet")
    yield 1
  },
  function* (w) {
    const {pl, flags: F, S, mother: M, doors: D} = w, fresh = !F.called
    F.caught = F.hunt = false
    if (fresh) {
      w.title(["المناوبة الأخيرة", "The Last Shift"], ["الفصل الخامس، النداء", "Chapter five, the call"])
      w.call.on = 0
      yield 1
      w.goal("التلفون يدق في الاستقبال", "The phone is ringing at the desk")
      yield w.ring(DESK)
      F.called = 1
      yield .6
      yield w.say("boss", "سعد، فيه شي أبيه منك قبل الفجر", "Saad, there is something I need from you before dawn")
      yield w.say("boss", "ورقة ليلة 14 مارس، قطعها. ولك الترقية في المستشفى الجديد", "The page for the night of 14 March. Tear it out, and the promotion at the new hospital is yours")
      yield w.ask(["وش ترد عليه؟", "What do you answer?"], [["ومين قفل عليها الباب؟", "Who locked the door on her?"], ["لا. ولدها لازم يعرف", "No. Her son has to know"], ["أبشر، أقطعها", "Consider it done"]], 14)
      w.mem.refused = w.lastPick < 2
      if (w.lastPick === 0) yield w.say("boss", "من وين جبت هالكلام؟ أنت اللي كنت نايم، مو أنا", "Where did you hear that? You were the one asleep, not me")
      else if (w.lastPick === 1) yield w.say("boss", "فكر زين. إذا طحت أنا، تطيح معي", "Think carefully. If I fall, you fall with me")
      else yield w.say("boss", "كنت عارف إنك عاقل. الليلة هادية، صح؟", "I knew you were sensible. The night was quiet, right?")
      S.play("plug", {vol: .6})
      yield .8
    }
    F.bell = 9
    w.call.on = 1
    D.r9.locked = () => w.say("saad", "يبي لها مفتاح، والمفتاح عند الطبيب", "It needs a key, and the doctor keeps it")
    w.goal("دوّر مفتاح غرفة 9 في مكتب الطبيب", "Find the key to room 9 in the doctor's office")
    M.act = "auto"
    M.put(1.5, 1.2, 0)
    M.on = true
    F.calm = w.now + (fresh ? 2 : 5)
    F.hunt = true
    if (fresh) {
      w.say("saad", "لا تلفّت عنها", "Do not look away from her")
      w.hint("تتحرك إذا ما شفتها، خلّ نور الكشاف عليها", "She moves when unseen, keep your light on her")
    }
    let got = yield* riddle(w, [6.02, .56, 21], ["افتح الدرج المقفول", "Open the locked drawer"], ["القفل يبي ساعة أول نداء ليلة 14 مارس", "The lock wants the time of the first call on 14 March"], [["2:50", "2:50"], ["2:10", "2:10"], ["2:31", "2:31"], ["أرجع أتأكد", "Go and check"]], 1, ["لا، مو هذا الوقت", "No, that is not the time"], () => F.caught)
    if (got) {
      S.play("unlock", {p: [6.02, .56, 21]})
      w.say("saad", "ورقة بس. المفتاح تحت سرير غرفة 6", "Only a note. The key is under the bed in room 6")
      w.goal("المفتاح تحت السرير المقلوب في غرفة 6", "The key is under the overturned bed in room 6")
      let key = false
      const k = w.item([-1.95, .12, 18.6], ["خذ المفتاح", "Take the key"], () => {
        k.on = false
        key = true
      }, {r: .25})
      yield () => key || F.caught
      w.items = w.items.filter(i => i !== k)
      if (key) {
        S.play("keys", {p: k.p})
        F.key = 1
        D.r9.locked = false
        F.in = 0
        w.goal("افتح غرفة 9", "Open room 9")
        D.r9.on = () => F.in = 1
        M.put(1.5, 33, Math.PI)
        yield () => F.caught || F.in
      }
    }
    if (F.caught) {
      yield* snatch(w, ["ليه ما رديت علي؟", "Why did you not answer me?"])
      SHIFT.enter(w, 5, true)
      w.fade(0, 2)
      return yield* SHIFT.story[5](w)
    }
    F.hunt = false
    w.weak = false
    M.on = false
    F.bell = 0
    w.call.on = 0
    if (!F.tries) w.award(2)
  },
  function* (w) {
    const {pl, flags: F, S, mother: M, seat, doors: D} = w
    w.fear = .2
    w.title(["المناوبة الأخيرة", "The Last Shift"], ["الفصل الأخير، غرفة 9", "Final chapter, room 9"])
    w.l9.on = 1
    w.wheel.m = M4.put(5.9, 0, 3.4, 2.7)
    seat.put(5.9, 3.4, 2.7)
    seat.on = true
    w.solid(5.9, 3.4, .6, .8)
    yield () => pl.x > 3.5 && pl.z < 6
    D.r9.slam()
    D.r9.locked = true
    S.play("boom", {vol: .9})
    S.play("pound", {p: D.r9.mid, vol: 1.8, at: .9})
    tune("")
    w.fear = .5
    yield 2
    yield w.say("mother", "سعد؟ جيت يا ولدي؟", "Saad? You came, my son?")
    w.goal("اقرب منها", "Go closer to her")
    yield () => seat.far < 2
    w.fear = .15
    yield w.say("mother", "دقيت الجرس. كنت عطشانة، والمويه بعيدة", "I rang the bell. I was thirsty, and the water was too far")
    yield w.say("mother", "أربعطعش مرة. كنت أعد عشان ما أخاف", "Fourteen times. I counted so I would not be afraid")
    yield w.ask(["وش تقول لها؟", "What do you say to her?"], [["سامحيني", "Forgive me"], ["المشرف هو اللي قفل الباب", "The supervisor locked the door"], ["تسكت", "Say nothing"]], 14)
    if (w.lastPick === 0) yield w.say("mother", "السماح بعد ما تقول، مو قبل", "Forgiveness comes after you tell it, not before")
    else if (w.lastPick === 1) yield w.say("mother", "هو قفل الباب، وأنت كان معك المفتاح", "He locked the door, and you had the key")
    else {
      S.play("croak2", {p: [5.9, 1.2, 3.4], vol: 1})
      w.l9.flick = .9
      yield w.say("mother", "ساكت، مثل ذيك الليلة", "Silent, like that night")
    }
    yield w.say("saad", "كنت نايم. حطيت السماعات ونمت", "I was asleep. I put my earphones in and I slept")
    yield w.say("saad", "وكتبت بالسجل إن الليلة هادية", "And I wrote in the log that the night was quiet")
    yield w.say("mother", "أدري", "I know")
    w.goal("عطها المويه من على الطاولة", "Bring her the water from the bedside table")
    let water = false
    const c = w.item([8.1, .85, 4.9], ["خذ كاس المويه", "Take the glass of water"], () => {
      c.on = false
      water = 1
      S.play("glass", {vol: .25, rate: 1.4})
    }, {r: .2, reach: 2.4})
    yield () => water
    const u = w.item([5.9, 1, 3.4], ["عطها المويه", "Give her the water"], () => {
      u.on = false
      water = 2
    }, {r: .35})
    yield () => water === 2
    S.play("cloth", {p: [5.9, 1, 3.4], vol: .8})
    yield 1.2
    yield w.say("mother", "تسلم يا ولدي. ما كنت أبي شي، كنت أبي أحد يقعد عندي", "Bless you, my son. I wanted nothing. I only wanted someone to sit with me")
    yield w.say("mother", "فهد للحين يسألهم. وهم للحين يقولون نايمة", "Fahd still asks them. And they still say I was asleep")
    w.goal("السجل على السرير", "The log is on the bed")
    const p = w.part(m => m.box(0, 0, 0, .26, .03, .34, {mat: "paper", bev: .004}))
    p.m = M4.put(7.1, .67, 2.3, .3)
    let wrote = false
    const lg = w.item([7.1, .7, 2.3], ["اكتب في السجل", "Write in the log"], () => wrote = true, {r: .24, reach: 2.3})
    yield () => wrote
    lg.on = false
    yield w.ask(["وش تكتب عن ليلة 14 مارس؟", "What do you write about the night of 14 March?"], [["دقت الجرس 14 مرة وأنا كنت نايم", "She rang 14 times and I was asleep"], ["الليلة هادية", "The night was quiet"], ["الجرس خربان، والمشرف يشهد", "The bell was broken, the supervisor will confirm it"]])
    if (w.lastPick === 0) {
      S.play("page")
      yield 1.5
      yield w.say("mother", "الحين أقدر أنام", "Now I can sleep")
      yield w.fade(1, 2.5)
      seat.on = false
      w.hold = true
      yield 1.5
      w.moon.c = [70, 46, 26]
      w.moon9.c = [80, 54, 32]
      w.moon.dirty = w.moon9.dirty = true
      w.amb = [.05, .04, .032]
      w.fog = [.02, .015, .01]
      w.fear = 0
      w.l9.on = 0
      D.r9.locked = false
      w.wheel.m = M4.put(5.9, 0, 3.4, 2.7)
      Object.assign(pl, {x: 5.2, z: 4.4, yaw: .5, pitch: 0, torch: false})
      tune("dawn")
      yield w.fade(0, 4)
      w.hold = false
      yield w.say("saad", "الفجر", "Dawn")
      const ph = S.play("phone", {p: [3.12, 1.2, 28.5], vol: 0})
      ph.stop()
      yield w.say("saad", "ألو، فهد؟ أنا سعد، من المستوصف", "Hello, Fahd? This is Saad, from the clinic")
      yield w.say("saad", "بقول لك وش صار ذيك الليلة. كله", "I am going to tell you what happened that night. All of it")
      yield 2
      yield w.say("fahd", "أخيراً", "At last")
      w.award(3)
      const {told, kept, refused} = w.mem
      w.save(0)
      if (told && kept && refused) {
        yield 1.5
        yield w.say("saad", "ومعي المسجل، وما سمعته", "And I have the recorder. I did not listen to it")
        yield w.say("fahd", "أنا تحت، عند الباب من الفجر", "I am downstairs. I have been at the door since dawn")
        yield w.fade(1, 3)
        w.hold = true
        yield 1
        S.play("click", {vol: .7})
        const hiss = S.play("needle", {vol: .3, loop: true})
        yield 1.2
        yield w.say("mother", "يا فهد، الجمعة لا تنسى التمر. وسلم على سعد، تراه طيب", "Fahd, do not forget the dates on Friday. And say hello to Saad, he is a good man")
        yield 1.4
        hiss.stop()
        yield w.say("", "بعد أسبوع انفتحت القضية، وانسأل المشرف عن كل باب انقفل", "A week later the case was opened, and the supervisor was asked about every locked door")
        w.award(4)
        yield 1
        return w.end({title: w.L("وصل صوتها", "Her voice arrived"), text: w.L("سمع فهد أمه، وعرف كل شي", "Fahd heard his mother, and he knows everything"), win: true})
      }
      yield w.fade(1, 3)
      w.end({title: w.L("نام الجناح", "The ward sleeps"), text: w.L("قلت الحقيقة، وارتاحت أم فهد", "You told the truth, and Um Fahd rests"), win: true})
    } else if (w.lastPick === 2) {
      S.play("page")
      yield 1.5
      yield w.say("mother", "كنت أحسبك غير", "I thought you were different")
      yield w.fade(1, 2.5)
      w.hold = true
      seat.on = false
      w.l9.on = 0
      yield 1.2
      yield w.say("", "بعد شهر. مستشفى جديد، ومكتب جديد، وأول ليلة", "One month later. A new hospital, a new desk, the first night")
      w.power = 1
      w.call.on = 1
      w.tubes.forEach(l => l.on = 1)
      Object.assign(pl, {x: 4.4, z: 28.6, yaw: -1.57, pitch: 0, duck: false})
      w.hold = false
      yield w.fade(0, 2)
      w.goal("رد على التلفون", "Answer the phone")
      yield w.ring(DESK)
      yield w.say("boss", "سعد، المريضة في غرفة 9 تدق، وما تبي أحد غيرك", "Saad, the patient in room 9 is ringing, and she wants nobody but you")
      F.bell = .8
      w.fear = .6
      yield 2.6
      w.power = 0
      yield 1.4
      F.bell = 0
      w.hold = true
      yield* startle(w, .9)
      w.dark = 1
      yield 1.6
      yield w.say("mother", "مبروك الترقية يا سعد", "Congratulations on the promotion, Saad")
      w.save(6)
      w.end({title: w.L("الترقية", "The promotion"), text: w.L("غيرت المكان، والجرس جا معك", "You changed the place, and the bell came with you"), win: false})
    } else {
      S.play("page")
      yield 1.5
      yield w.say("mother", "تقول إنها كانت هادية", "You call that a quiet night")
      w.l9.on = 0
      w.moon9.on = w.moon.on = 0
      pl.has = false
      S.play("riser", {vol: .8, rate: 1.5})
      yield 2.2
      const f = [Math.sin(pl.yaw), -Math.cos(pl.yaw)]
      w.hold = true
      seat.on = false
      M.act = "lunge"
      M.cut = true
      M.put(pl.x + f[0] * .9, pl.z + f[1] * .9, Math.atan2(-f[0], -f[1]), .14)
      M.on = true
      pl.has = pl.torch = true
      pl.pitch = -.02
      w.shake = 1.4
      S.play("shriek", {vol: 1.5})
      yield .9
      w.dark = 1
      w.shake = 0
      M.on = pl.has = false
      yield 2.5
      Object.assign(pl, {x: 7.2, z: 1.05, yaw: Math.PI - .5, pitch: .1, h: .95, duck: true})
      w.moon9.on = 1
      w.call.on = 1
      yield w.fade(0, 3)
      yield w.say("", "الساعة 2:10. حلقك ناشف، والمويه بعيدة", "2:10. Your throat is dry, and the water is too far")
      F.bell = 2.2
      yield 5
      yield w.say("saad", "فيه أحد؟", "Is anyone there?")
      yield 3
      yield w.say("", "في الاستقبال واحد حاط سماعاته ونايم", "At the desk, someone has his earphones in, asleep")
      F.bell = 1
      yield w.fade(1, 4)
      F.bell = 0
      w.save(6)
      w.end({title: w.L("الليلة هادية", "The night was quiet"), text: w.L("الجرس للحين يدق، وتقدر ترجع لغرفة 9", "The bell is still ringing. You can go back to room 9"), win: false})
    }
  }
]
