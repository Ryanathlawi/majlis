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

const ROOMS = {
  bridal(c, r) {
    for (let i = 0; i < 30; i++) for (let j = 0; j < 9; j++) oval(c, i * 34 + (j % 2) * 17, j * 46 + 14, 4, 8, "#a64a52", .5)
    box(c, 640, 130, 200, 270, 6, "#e8c98e")
    box(c, 652, 142, 176, 246, 2, "#182845")
    poly(c, "#e6edf0", 660, 150, 700, 150, 682, 214, 720, 246, 690, 300, 660, 270)
    poly(c, "#e6edf0", 820, 380, 820, 300, 780, 340, 760, 382)
    disc(c, 790, 190, 17, "#f3e4c3")
    for (const s of [0, 1]) blob(c, "#f3e4c3", s ? "M846 112C806 160 860 300 872 420L900 420 900 112Z" : "M634 112C674 160 620 300 608 420L580 420 580 112Z")
    c.fillStyle = "#5a2c25"
    c.fillRect(572, 104, 336, 12)
    for (let i = 0; i < 11; i++) poly(c, "#cfe0e4", 690 + r() * 110, 466 + r() * 18, 704 + r() * 110, 474 + r() * 14, 696 + r() * 100, 486)
    box(c, 200, 380, 250, 130, 6, "#6d342b")
    for (let i = 0; i < 4; i++) {
      box(c, 212 + i % 2 * 118, 398 + Math.floor(i / 2) * 54, 108, 44, 4, i === 1 ? "#3b1a17" : "#8a4a38")
      disc(c, 266 + i % 2 * 118, 420 + Math.floor(i / 2) * 54, 5, "#e8b64c")
    }
    box(c, 250, 164, 150, 196, 75, "#e8b64c")
    box(c, 262, 176, 126, 172, 63, "#9cc0bf")
    poly(c, "#c6dcd8", 280, 300, 350, 190, 368, 200, 296, 320)
    box(c, 268, 352, 68, 28, 4, "#24424a")
    for (const x of [284, 300, 314]) disc(c, x, 362, 4, "#fff")
    for (let i = 0; i < 9; i++) limb(c, "#3f6b3a", 4, 120, 500, 100 + i * 5, 440, 84 + i * 9, 410 + i % 3 * 12)
    for (let i = 0; i < 9; i++) disc(c, 84 + i * 9, 406 + i % 3 * 12, 12, i % 2 ? "#f3e4c3" : "#d5392c")
    blob(c, "#2c6e73", "M92 470 148 470 140 530 100 530Z")
    blob(c, "#f3e4c3", "M856 250 884 250 890 310C930 400 936 470 944 520L796 520C804 470 812 400 850 310Z")
    for (let i = 0; i < 12; i++) oval(c, 810 + i * 11, 508, 4, 4, "#e8b64c")
    limb(c, "#5a2c25", 5, 870, 222, 870, 250)
    disc(c, 560, 498, 25, "#e8b64c")
    disc(c, 560, 498, 19, "#f7efdc")
    limb(c, "#2a1a1c", 3, 560, 498, 549, 497)
    limb(c, "#2a1a1c", 2, 560, 498, 575, 490)
  },
  kitchen(c, r) {
    for (let i = 0; i < 20; i++) for (let j = 0; j < 8; j++) box(c, i * 50 + 2, j * 50 + 2, 46, 46, 2, (i + j) % 2 ? "#2f6f70" : "#28615f")
    c.fillStyle = "#6d342b"
    c.fillRect(130, 270, 560, 14)
    c.fillRect(130, 170, 560, 14)
    for (let i = 0; i < 11; i++) {
      const x = 270 + i * 38
      box(c, x, 222, 28, 48, 5, ["#d5392c", "#e9a62f", "#8a4a38", "#f3e4c3"][i % 4])
      box(c, x - 2, 214, 32, 11, 3, "#3b1a17")
    }
    for (let i = 0; i < 5; i++) oval(c, 350 + i * 74, 152, 30, 18, i % 2 ? "#f3e4c3" : "#e8c98e")
    box(c, 150, 196, 44, 74, 3, "#24424a")
    box(c, 200, 206, 26, 64, 3, "#93302a")
    c.save()
    c.strokeStyle = "#f3e4c3"
    c.lineWidth = 3
    c.setLineDash([7, 6])
    c.strokeRect(236, 200, 30, 68)
    c.restore()
    box(c, 250, 372, 440, 148, 6, "#8a4a38")
    c.fillStyle = "#e8c98e"
    c.fillRect(240, 362, 460, 18)
    for (let i = 0; i < 4; i++) box(c, 262 + i * 106, 394, 96, 112, 4, "#6d342b")
    box(c, 280, 306, 100, 58, 12, "#2b2a33")
    box(c, 272, 298, 116, 14, 7, "#4a4a56")
    for (const x of [266, 394]) box(c, x - 8, 322, 16, 10, 4, "#4a4a56")
    poly(c, "#f7efdc", 456, 346, 520, 350, 516, 366, 452, 362)
    for (let i = 0; i < 3; i++) limb(c, "#8a8a92", 1.6, 464, 351 + i * 4, 506, 353 + i * 4)
    oval(c, 600, 350, 54, 12, "#b9c8cc")
    for (let i = 0; i < 2; i++) blob(c, i ? "#6f8f98" : "#8fb0b8", `M${562 + i * 10} ${344 - i * 12}C${580 + i * 10} ${328 - i * 12} ${616 + i * 10} ${330 - i * 12} ${632 + i * 10} ${342 - i * 12}L${650 + i * 10} ${332 - i * 12} ${648 + i * 10} ${354 - i * 12} ${632 + i * 10} ${346 - i * 12}C${616 + i * 10} ${358 - i * 12} ${580 + i * 10} ${358 - i * 12} ${562 + i * 10} ${344 - i * 12}Z`)
    box(c, 780, 150, 150, 372, 6, "#5a2c25")
    box(c, 792, 162, 126, 356, 4, "#b5613c")
    box(c, 806, 180, 98, 120, 4, "#9fc0bf")
    box(c, 862, 346, 30, 52, 5, "#e8b64c")
    disc(c, 877, 366, 6, "#2a1a1c")
    c.fillStyle = "#2a1a1c"
    c.fillRect(874, 366, 6, 16)
    for (let i = 0; i < 24; i++) limb(c, "#4a3424", 3, 600 + i * 11, 520 + Math.sin(i / 4) * 8, 607 + i * 11, 530 + Math.sin(i / 4) * 8)
    c.strokeStyle = "#1c1416"
    c.lineWidth = 4
    for (const x of [200, 228]) {
      c.beginPath()
      c.arc(x, 506, 11, 0, TAU)
      c.stroke()
    }
    limb(c, "#1c1416", 4, 211, 504, 217, 504)
    limb(c, "#1c1416", 4, 189, 504, 176, 514)
    limb(c, "#fff", 1.5, 222, 498, 234, 512)
  },
  museum(c, r) {
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 176
      box(c, x - 18, 0, 36, 450, 0, "#3a4f68")
      box(c, x - 26, 60, 52, 12, 2, "#4d6682")
    }
    box(c, 220, 130, 160, 120, 2, "#e8b64c")
    box(c, 230, 140, 140, 100, 0, "#d9c39a")
    blob(c, "#4a3424", "M250 206 350 206 336 226 264 226Z")
    blob(c, "#6a4e36", "M296 152 296 202 340 202Z")
    limb(c, "#4a3424", 3, 294, 150, 294, 206)
    box(c, 620, 170, 140, 100, 4, "#24323f")
    box(c, 628, 178, 124, 84, 2, "#8fb0b8")
    c.save()
    c.translate(690, 222)
    c.rotate(-.4)
    box(c, -44, -7, 36, 14, 6, "#6d342b")
    poly(c, "#e6edf0", -8, -6, 44, 0, -8, 7)
    c.restore()
    box(c, 410, 250, 140, 122, 4, "#e8b64c")
    box(c, 418, 258, 124, 110, 2, "#12202c")
    blob(c, "#93302a", "M436 366C440 338 520 338 526 366Z")
    disc(c, 480, 324, 20, "#f3e4c3")
    oval(c, 474, 317, 6, 4, "#fff")
    poly(c, "rgba(230,240,245,.16)", 424, 262, 470, 262, 430, 340, 424, 340)
    box(c, 396, 372, 168, 150, 4, "#6d342b")
    box(c, 448, 412, 64, 56, 6, "#2a1a1c")
    for (let i = 0; i < 9; i++) disc(c, 462 + i % 3 * 18, 424 + Math.floor(i / 3) * 16, 5, "#e8b64c")
    blob(c, "#5a2c25", "M120 430 240 430 226 452 186 452 190 522 168 522 172 452 132 452Z")
    poly(c, "#f7efdc", 122, 414, 176, 424, 176, 436, 118, 426)
    poly(c, "#efe3c6", 232, 414, 180, 424, 180, 436, 236, 426)
    for (let i = 0; i < 3; i++) limb(c, "#8a8a92", 1.4, 190, 423 + i * 3, 224, 417 + i * 3)
    limb(c, "#1c1416", 3, 222, 424, 250, 394)
    box(c, 770, 446, 110, 10, 3, "#5a2c25")
    for (const x of [780, 862]) box(c, x, 456, 8, 66, 2, "#3b1a17")
    blob(c, "#f7efdc", "M794 420 822 420 816 446 800 446Z")
    oval(c, 808, 421, 14, 4, "#3a2016")
    blob(c, "#e8b64c", "M842 446 838 414 846 402 862 402 870 414 866 446Z")
    limb(c, "#e8b64c", 5, 840, 418, 828, 412, 824, 404)
    box(c, 890, 380, 58, 12, 4, "#93302a")
    box(c, 934, 310, 12, 80, 4, "#5a2c25")
    for (const x of [894, 936]) box(c, x, 392, 8, 130, 2, "#5a2c25")
  }
}
const WALL = {bridal: ["#b5575c", "#5a2c25"], kitchen: ["#245553", "#8a7458"], museum: ["#2c3e54", "#1d2a3a"]}

GAMES.case = ({view, ctl, beep, award, opt, L, chime, save, load}) => {
  const C = CASES[opt.n], g = {score: ""}, say = talker({view, L, beep}), found = {}, broke = {}, all = Object.entries(C.clues), hidden = all.filter(([, q]) => q.at), lies = Object.entries(C.people).flatMap(([w, p]) => p.say.map((s, i) => s[2] ? [w, i] : 0).filter(Boolean))
  let mode = "look", who = "", trust = 5, missed = 0, x = 480, y = 300, held = 1, now = 0, wide = 0, age = 0, seen = null, done = 0, S = 1, X = 0, Y = 0, talkAt = 0
  const F = (ar, en, next) => ["faisal", ar, en, next], caught = () => lies.every(([w, i]) => broke[w + i])
  const room = document.createElement("canvas")
  room.width = 1920
  room.height = 1200
  {
    const c = room.getContext("2d"), r = seeded(opt.n + 3), [wall, floor] = WALL[C.room]
    c.scale(2, 2)
    c.fillStyle = wall
    c.fillRect(0, 0, 960, 600)
    c.fillStyle = floor
    c.fillRect(0, 450, 960, 150)
    const later = document.createElement("canvas")
    later.width = 1920
    later.height = 1200
    const q = later.getContext("2d")
    q.scale(2, 2)
    ROOMS[C.room](q, r)
    c.drawImage(later, 0, 0, 960, 600)
    for (let i = 0; i < 24; i++) limb(c, "rgba(0,0,0,.14)", 2, r() * 960, 534 + r() * 60, r() * 960, 540 + r() * 60)
    const d = c.getImageData(0, 0, 1920, 1200)
    for (let i = 0; i < d.data.length; i += 4) {
      const n = (r() - .5) * 17
      for (let k = 0; k < 3; k++) d.data[i + k] += n
    }
    c.putImageData(d, 0, 0)
  }
  const collect = k => {
    found[k] = 1
    beep(880, .14)
    const n = C.clues[k]
    say.say([["", `دليل جديد: ${n.n[0]}`, `New clue: ${n.n[1]}`], F(...n.t)], () => {
      if (hidden.every(([k]) => found[k]) && mode === "look") say.say([F("كذا عندي كل الأدلة، وقت الكلام مع الناس", "That is all the evidence. Time to talk to people")], board)
    })
  }
  const board = () => {
    mode = "ask"
    who = ""
    const people = Object.keys(C.people)
    if (caught()) return say.say([F("الكذب كله انكشف. مين أخذها؟", "Every lie is out in the open. Who took it?", people.map(p => [...CAST[p].n, () => { accuse(p) }]))])
    say.say([F("مين أكلّم؟", "Who do I talk to?", people.map(p => [...CAST[p].n, () => { meet(p) }]))])
  }
  const meet = p => {
    who = p
    talkAt = 0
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
  const spot = () => {
    for (const [k, q] of hidden) if (!found[k] && Math.hypot(q.at[0] - x, q.at[1] - y) < 46) return ["clue", k]
    for (const d of C.duds) if (Math.hypot(d[0] - x, d[1] - y) < 46) return ["dud", d]
  }
  const poke = () => {
    const s = spot()
    if (!s) return beep(200, .05)
    if (s[0] === "clue") collect(s[1])
    else say.say([F(s[1][2], s[1][3])])
  }
  g.act = () => say.act() || mode === "look" && poke()
  g.dir = (a, b) => say.dir(a, b)
  g.tap = (a, b) => {
    if (say.tap(a, b)) return
    if (mode !== "look") return
    x = clamp((a - X) / S, 0, 960)
    y = clamp((b - Y) / S, 0, 600)
    poke()
  }
  g.step = dt => {
    now += dt
    age += dt
    talkAt += dt
    say.step(dt)
    if (done) {
      done += dt
      if (done > .6) g.over = true
      return
    }
    if (say.busy || mode !== "look") return
    const o = ctl(0, 1)
    x = clamp(x + o.x * 330 * dt, 20, 940)
    y = clamp(y + o.y * 330 * dt, 80, 580)
  }
  g.draw = (c, t) => {
    const {W, H} = view, big = Math.max(W / 960, H / 600), tall = H > W
    S = tall ? W / 960 * 1.9 : big
    X = tall ? clamp(W / 2 - x * S, W - 960 * S, 0) : (W - 960 * S) / 2
    Y = tall ? H * .16 : (H - 600 * S) / 2
    c.fillStyle = "#120e16"
    c.fillRect(0, 0, W, H)
    c.save()
    c.translate(X, Y)
    c.scale(S, S)
    c.drawImage(room, 0, 0, 960, 600)
    if (mode === "look") {
      for (const [k, q] of hidden) if (found[k]) {
        c.strokeStyle = "#f3c14e"
        c.lineWidth = 3
        c.beginPath()
        c.arc(q.at[0], q.at[1], 34, 0, TAU)
        c.stroke()
      }
      c.save()
      c.beginPath()
      c.rect(-1000, -1000, 4000, 4000)
      c.arc(x, y, 62, 0, TAU, true)
      c.fillStyle = "rgba(12,8,18,.28)"
      c.fill()
      c.restore()
      const s = spot()
      c.strokeStyle = s ? "#f3c14e" : "#f3e4c3"
      c.lineWidth = s ? 8 : 6
      c.beginPath()
      c.arc(x, y, 62 + (s ? Math.sin(t * 8) * 2 : 0), 0, TAU)
      c.stroke()
      limb(c, "#2a1a1c", 15, x + 46, y + 46, x + 96, y + 96)
      limb(c, "#93302a", 8, x + 52, y + 52, x + 94, y + 94)
    }
    c.restore()
    if (mode === "ask") {
      c.fillStyle = "rgba(18,14,22,.72)"
      c.fillRect(0, 0, W, H)
      const list = Object.keys(C.people), s = Math.min(H * .62, W * .62)
      list.forEach((p, i) => {
        if (who && p !== who) return
        const a = who ? tall ? W / 2 : L(W * .2, W * .8) : W * (i + 1) / 4, b = H * (who ? tall ? .48 : .9 : tall ? .42 : .335)
        person(c, a, b, who ? s * 1.05 : Math.min(H * (tall ? .3 : .23), W * .34), p, {t, face: L(1, -1), talk: say.who === p, smile: 0})
        if (!who) words(c, L(...CAST[p].n), a, b + 22, Math.min(19, W / 26), "#f3e4c3", 700)
      })
    }
    const y0 = tall ? 88 : 30
    if (age > 3 || mode === "ask") {
      const n = all.filter(([k]) => found[k]).length
      box(c, W / 2 - 150, y0 - 19, 300, 38, 19, "rgba(18,14,22,.82)")
      words(c, L(`الأدلة ${n} من ${all.length}`, `Clues ${n} of ${all.length}`), W / 2 + L(72, -72), y0 + 1, 17, "#f3e4c3", 700)
      for (let i = 0; i < 5; i++) disc(c, W / 2 + L(-124 + i * 24, 28 + i * 24), y0, 7, i < trust ? "#d5392c" : "rgba(243,228,195,.2)")
    }
    if (mode === "look" && !say.busy) {
      const s = L("حرّك العدسة واضغط على أي شي يلفت نظرك", "Move the lens and press on anything that catches your eye")
      c.font = "700 18px Plex,sans-serif"
      const w = Math.min(W - 16, c.measureText(s).width + 40), px = Math.min(18, W / 25)
      box(c, W / 2 - w / 2, H - 58, w, 38, 19, "rgba(18,14,22,.82)")
      words(c, s, W / 2, H - 38, px, "#f3e4c3", 700)
    }
    if (!done) title(c, view, L, age, L(`القضية ${opt.n + 1}`, `Case ${opt.n + 1}`), L(...C.name), "")
    say.draw(c)
  }
  say.say(C.open)
  g.peek = () => ({say, C, found, broke, collect, board, prove, accuse, lies, mode, trust, at: (a, b) => { x = a; y = b }})
  return g
}
MENU.case = (_, {load}) => {
  const s = load("solved") || {}
  return {text: ["دوّر الأدلة، واكشف مين يكذب، وحل القضية", "Find the clues, catch the lies and close the case"], grid: 3, now: Math.min(Object.keys(s).length, CASES.length - 1), picks: CASES.map((q, i) => ({label: String(i + 1), sub: q.name, off: i > 0 && !s[i - 1], opt: {n: i}, stars: s[i] || 0}))}
}
