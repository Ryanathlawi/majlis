Object.assign(CAST, {
  siraj: {n: ["سراج", "Siraj"], skin: "#c98e62", robe: "#efe7d8", dark: "#b7a98f", head: "shemagh", cloth: "#d8313f", check: "#d8313f", color: "#ffb52e", v: 560, h: .72},
  baba: {n: ["أبوي", "Father"], skin: "#b87b50", robe: "#6b4a34", dark: "#402a1c", head: "shemagh", cloth: "#f3ead8", check: "#c8283a", beard: "#2c211c", color: "#ffd9a0", v: 165, h: 1.04},
  umm: {n: ["أمي", "Mother"], skin: "#d6a17a", robe: "#4a3560", dark: "#2a1d3a", head: "hijab", cloth: "#2b2440", fold: "#1a1529", color: "#d9b8ff", v: 320, h: .94},
  mutlaq: {n: ["العم مطلق", "Uncle Mutlaq"], skin: "#8e5a38", robe: "#8a7a58", dark: "#57492f", head: "wrap", cloth: "#d8c6a2", beard: "#e6e4e0", old: 1, color: "#ffe0a0", v: 150, h: .96},
  dhil: {n: ["الظل", "The Shadow"], skin: "#150c26", robe: "#0d0718", dark: "#07040e", head: "shemagh", cloth: "#1c1030", check: "#1c1030", eye: "#c58bff", color: "#a27be0", v: 120, h: .72},
  rajul: {n: ["سراج", "Siraj"], skin: "#c98e62", robe: "#6b4a34", dark: "#402a1c", head: "shemagh", cloth: "#d8313f", check: "#d8313f", beard: "#2c211c", color: "#ffb52e", v: 190, h: 1.02},
  bint: {n: ["نورة الصغيرة", "Little Noura"], skin: "#e0a87c", robe: "#f0a93c", dark: "#b9741b", head: "buns", cloth: "#2a1a14", color: "#ffd166", v: 620, h: .62}
})
Object.assign(CHUNK, {
  o: ["..........o.........", "....................", "....................", ".........O..........", "....................", "####..........######"],
  p: ["...........o........", "....................", "..........GGG.......", "......GGG.....GGG...", "....................", "####..............##"],
  q: ["..........o.........", "........=====.......", ".....~~.............", ".....~~.............", ".....~~.............", ".....~~.............", ".....~~.............", "####.~~.....########"],
  r: ["...........o........", "..........GGGG......", "....................", ".....====...........", "...........W........", ".........=====......", "...==...............", "####################"],
  t: [".........o..........", "....................", "....................", "....M...............", "....^^^^^^^^^^^^....", "####################"],
  u: ["......o.......o.....", "....................", ".........O..........", "....................", "####XX..XX..XX..####"],
  v: ["...............o....", "..........======....", "....................", "....W...............", "...=======..........", "....................", "............^^^.....", "####################"],
  w: ["...........o........", ".........GGGG.......", "....................", "....................", "....................", ".....B.......W......", "####################"],
  x: ["...o................", "........O....O......", "......===....===....", "....................", "####################"],
  y: ["........o...........", "....................", ".......======.......", "....................", "......W........W....", "####################"],
  z: ["....~~.........o....", "....~~..............", "....~~..............", "....~~..............", "....~~..............", "....~~..............", "....~~..............", "#######...........##"],
  1: ["..........R.........", "####################"],
  2: ["..........N.........", "####################"],
  3: ["..............o.....", "....................", ".........===........", "....................", "####V........V..####"],
  4: ["..........o.........", "....................", "......W.............", "....GGGGGG..........", "..............GGG...", "....................", "####..............##"],
  5: ["...............o....", ".............====...", "....................", ".......====.........", "....................", "...==.....^^^^^^....", "####################"],
  6: ["..........o.........", "....................", "....................", "....^^....^^....^^..", "####################"],
  7: ["...............o....", "....................", ".............#####..", "..........########..", ".......###########..", "....##############..", "####################"],
  8: ["............o.......", "....................", "...........GGG......", ".....~~.............", ".....~~.............", ".....~~.............", "####.~~........#####"],
  9: ["......o......o......", "....................", "....................", "....................", "....................", "#####.B..B..B..#####"]
})
const CHAPTERS = [
  {map: "a1xb", name: ["أول سراج", "The first lamp"], c: ["#050818", "#0d1638", "#1c2a5c", "#101a40", "#0a1130", "#3b3f63", "#6f76a8"],
    say: [["", "انطفت سُرج الديرة كلها، ليلة ما رجع أبوي", "Every lamp in the village went out, the night my father did not come home"], ["siraj", "أبوي هو سرّاج الديرة. كل ليلة يولّعها، وأنا أشيل له الزيت", "My father is the village lamplighter. Every night he lights them, and I carry the oil"], ["siraj", "الليلة بولّعها أنا. عشان يشوف النور ويعرف طريق البيت", "Tonight I will light them. So he sees the glow and knows the way home"]],
    mem: ["alley", ["baba", "لا تستعجل على الفتيلة يا سراج. السراج مثل القلب", "Do not rush the wick, Siraj. A lamp is like a heart"], ["siraj", "وإذا نفخت عليه الريح؟", "And if the wind blows on it?"], ["baba", "يرجف شوي، ويرجع يوقف", "It trembles a little, then it stands again"]],
    out: [["siraj", "هذا أول واحد يا أبوي. باقي كثير", "That is the first one, Father. Many more to go"]]},
  {map: "Cd1Gxb", name: ["الوادي", "The valley"], c: ["#07081d", "#1a1746", "#3a2a6a", "#1b1743", "#110e2e", "#473c68", "#8a78b8"],
    say: [["siraj", "الوادي يخوف بالليل. بس أبوي كان يغني فيه", "The valley is scary at night. But my father used to sing in it"], ["", "كل سراج تولّعه يرجع لك إذا طحت", "Every lamp you light brings you back when you fall"]],
    mem: ["alley", ["siraj", "ليش نولّعها كلها كل ليلة؟ ما فيه أحد يمشي هنا", "Why light them all, every night? Nobody walks here"], ["baba", "كل سراج لأحد. هذا لأم فلاح، ولدها في البحر. وهذا لمطلق، عيونه ضعيفة", "Every lamp belongs to someone. This is for Um Falah, her son is at sea. And this for Mutlaq, his eyes are weak"], ["siraj", "وأي واحد لي؟", "And which one is mine?"], ["baba", "اللي فوق التل. هذا لك إنت", "The one on top of the hill. That one is yours"]],
    out: [["siraj", "سراجي فوق التل. إذا وصلت له، أكيد بيشوفه", "My lamp is on the hill. If I reach it, he will surely see it"]]},
  {map: "j5b1xio", name: ["الجناح", "The wing"], c: ["#061420", "#0d3146", "#1d5a6c", "#0e2c3c", "#081e2b", "#2f5260", "#66a3a8"],
    say: [["siraj", "برق! لقيتني يا برق!", "Barq! You found me, Barq!"], ["", "رجع صقر أبوه لحاله. اضغط القفز مرتين وإنت في الهوا", "His father's falcon came back alone. Press jump twice while in the air"]],
    mem: ["tower", ["siraj", "طاح! برق طاح يا أبوي!", "He fell! Barq fell, Father!"], ["baba", "خله. اللي يطيح مرة، يتعلم يرفرف مرتين", "Let him be. The one who falls once learns to flap twice"], ["siraj", "وإذا ما قام؟", "And if he does not get up?"], ["baba", "نوقف جنبه لين يقوم", "Then we stand beside him until he does"]],
    out: [["siraj", "وين تركته يا برق؟ وين أبوي؟", "Where did you leave him, Barq? Where is my father?"]]},
  {map: "fhA17dvk", name: ["البرج", "The tower"], c: ["#12091f", "#341845", "#6a2c5c", "#2a1438", "#1a0c26", "#5a3a52", "#b07a94"],
    say: [["siraj", "من فوق البرج نشوف الديرة كلها. كنا نعد السُرج سوا", "From the tower you can see the whole village. We used to count the lamps together"]],
    mem: ["tower", ["siraj", "سبعة وثلاثين، ثمانية وثلاثين، وضيعت العد", "Thirty seven, thirty eight, and I lost count"], ["baba", "ما يهم العد. اسمعني زين يا سراج", "The count does not matter. Listen to me, Siraj"], ["baba", "إذا ضعت يوم، لا تدورني. أوقف عند أقرب نور، وأنا ألقاك", "If you are ever lost, do not look for me. Stand by the nearest light, and I will find you"]],
    out: [["siraj", "أنا واقف عند النور يا أبوي. وينك؟", "I am standing by the light, Father. Where are you?"]]},
  {map: "kel2mry", name: ["تحت الأرض", "Underground"], c: ["#030a0d", "#08211f", "#0f3d35", "#072420", "#041613", "#27483f", "#5d9a80"],
    say: [["siraj", "العم مطلق يسكن عند البير. يمكن شاف أبوي", "Uncle Mutlaq lives by the well. Maybe he saw my father"]],
    npc: [["mutlaq", "سراج؟ وش طلعك بهالليل يا وليدي؟", "Siraj? What brings you out on a night like this, my boy?"], ["siraj", "أولّع السُرج لين يرجع أبوي", "I am lighting the lamps until my father comes back"], ["mutlaq", "يا وليدي، أبوك", "My boy, your father", undefined, -1], ["siraj", "لا تقولها! بيرجع إذا شاف النور", "Do not say it! He will come back when he sees the light", undefined, -1], ["mutlaq", "أجل خذ زيتي كله. وإذا تعبت، بابي مفتوح", "Then take all of my oil. And if you get tired, my door is open"]],
    out: [["siraj", "ليش كان صوته يرجف؟", "Why was his voice shaking?"]]},
  {map: "nIu1fH3j", name: ["العاصفة", "The storm"], c: ["#130b08", "#3a1d14", "#7a3c22", "#33190f", "#1f0f09", "#6a452f", "#c08a58"], dust: 1,
    say: [["siraj", "ريح مثل ريح ذيك الليلة", "A wind like the wind of that night"], ["dhil", "وش صار ذيك الليلة يا سراج؟", "What happened that night, Siraj?"], ["siraj", "مين؟ مين هنا؟", "Who? Who is there?"]],
    mem: ["storm", ["siraj", "كل يوم سُرج! كل يوم زيت! متى تجلس معي أنا؟", "Every day lamps! Every day oil! When will you sit with me?", undefined, -1], ["baba", "بكرة يا سراج. الليلة عاصفة، والناس تحتاج النور", "Tomorrow, Siraj. There is a storm tonight, and people need the light"], ["siraj", "أنت تحب السُرج أكثر مني!", "You love the lamps more than me!", undefined, -1]],
    out: [["siraj", "كانت كلمة. بس كلمة", "It was only a word. Only a word", undefined, -1]]},
  {map: "b1xOxJ", name: ["البستان", "The orchard"], c: ["#04120c", "#0c3a2a", "#2a7050", "#0c2c20", "#071a13", "#3a5a3c", "#8fbf7a"], flies: 1,
    say: [["siraj", "بستان أبوي. ريحة الليمون للحين فيه", "My father's orchard. It still smells of lemon"], ["", "هنا ما فيه ظل. خذ راحتك", "There is no shadow here. Take your time"]],
    mem: ["orchard", ["siraj", "ليش سميتني سراج؟", "Why did you name me Siraj?"], ["baba", "ليلة ولدت انطفى كل شي، الزيت خلص والدنيا مطر", "The night you were born everything went dark. The oil ran out and it was raining"], ["baba", "ويوم صحت أول صيحة، قالت أمك: نوّر البيت", "And when you gave your first cry, your mother said: the house has light"]],
    out: [["siraj", "نوّر البيت. كان دايم يقولها إذا دخلت عليه", "The house has light. He always said it when I walked in"]]},
  {map: "zq18Pz", name: ["البشت", "The cloak"], c: ["#0a0a20", "#24245c", "#5a5aa0", "#1c1c4a", "#101030", "#4a4a70", "#a0a0d0"],
    say: [["siraj", "هذا بشت أبوي! معلق على العمود", "This is my father's cloak! Hanging on the post"], ["siraj", "دافي. للحين دافي", "It is warm. It is still warm"], ["", "امسك القفز وإنت نازل عشان يشيلك البشت", "Hold jump while falling and the cloak will carry you"]],
    mem: ["alley", ["siraj", "أبوي، أنا بردان", "Father, I am cold"], ["baba", "تعال تحت البشت. يكفينا اثنين", "Come under the cloak. There is room for two"], ["siraj", "وإذا بردت إنت؟", "And if you get cold?"], ["baba", "الأب ما يبرد وولده دافي", "A father is never cold while his son is warm"]],
    out: [["siraj", "ليش ترك بشته؟ أبوي ما يطلع بدون بشته", "Why did he leave his cloak? He never goes out without it"]]},
  {map: "t4u1yw83", name: ["الديرة القديمة", "The old quarter"], c: ["#0b0716", "#221440", "#463070", "#180e30", "#0e081e", "#3c3050", "#8070a0"],
    say: [["dhil", "تعبت يا سراج؟", "Are you tired, Siraj?"], ["siraj", "صوتك مثل صوتي", "Your voice sounds like mine"], ["dhil", "لأني من هنا. من داخلك", "Because I come from here. From inside you"]],
    mem: ["home", ["umm", "سراج؟ صالح، سراج مو في فراشه!", "Siraj? Saleh, Siraj is not in his bed!", undefined, -1], ["baba", "طلع في العاصفة؟", "He went out in the storm?", undefined, -1], ["umm", "خذ البشت! الدنيا برد!", "Take the cloak! It is freezing!", undefined, -1]],
    out: [["siraj", "أنا اللي طلعت أول. أنا طلعت قبله", "I was the one who left first. I left before him", undefined, -1]]},
  {map: "9pR1Z4q", name: ["بحر الرمل", "The sea of sand"], c: ["#101018", "#2c2c44", "#6a6078", "#22222e", "#16161e", "#5a5048", "#b8a888"], dust: 1,
    say: [["dhil", "قولها. هو طلع يدور مين؟", "Say it. Who did he go out to look for?"], ["siraj", "اسكت!", "Be quiet!", undefined, -1], ["dhil", "طلع يدورك إنت", "He went out to look for you"]],
    mem: ["storm", ["siraj", "أبوي! ما أشوف شي! أبوي!", "Father! I cannot see anything! Father!", undefined, -1], ["", "كل السُرج طفت من الريح. إلا واحد، بعيد، فوق التل", "The wind had put out every lamp. Except one, far away, on top of the hill"], ["siraj", "أوقف عند أقرب نور. أوقف عند أقرب نور", "Stand by the nearest light. Stand by the nearest light"]],
    out: [["siraj", "فيه أحد ولّع سراجي ذيك الليلة", "Someone lit my lamp that night"]]},
  {map: "b6aJ6Ho1g6B", name: ["اركض", "Run"], chase: 142, c: ["#08041a", "#23104a", "#5a2470", "#1e0e3e", "#120828", "#4a2f66", "#a06ac0"],
    say: [["dhil", "لا تطلع التل يا سراج. إنت تعرف وش فوقه", "Do not climb the hill, Siraj. You know what is up there"], ["siraj", "ما أسمعك! ما أسمعك!", "I cannot hear you! I cannot hear you!", undefined, -1], ["", "الظل وراك. اركض ولا تلتفت", "The shadow is behind you. Run and do not look back"]],
    mem: ["hill", ["siraj", "وصلت للسراج، وكان فيه أحد جالس تحته", "I reached the lamp, and someone was sitting under it"], ["siraj", "أبوي؟ أبوي لقيتك!", "Father? Father, I found you!"], ["baba", "لا. أنا اللي لقيتك. ما قلت لك؟", "No. I found you. Did I not tell you?"]],
    out: [["siraj", "كان هناك. كان هناك من أول", "He was there. He was there all along"]]},
  {map: "7w1Z5V87", name: ["التل", "The hill"], c: ["#050a1c", "#12264c", "#2f5080", "#0e1c3c", "#081228", "#34466a", "#7f9cc8"],
    say: [["siraj", "آخر طريق. وآخر سراج", "The last road. And the last lamp"], ["dhil", "إذا وصلت فوق، بتتذكر كل شي", "When you reach the top, you will remember everything"], ["siraj", "أدري", "I know"]],
    mem: ["hill", ["baba", "لف البشت عليك زين. الفجر قريب", "Wrap the cloak around you well. Dawn is near"], ["siraj", "وأنت؟", "And you?"], ["baba", "أنا دافي. نام يا سراج، وأنا أحرس النور", "I am warm. Sleep, Siraj, and I will watch over the light"], ["siraj", "آسف يا أبوي. ما كنت أقصدها", "I am sorry, Father. I did not mean it", undefined, -1], ["baba", "أدري. نوّرت البيت يا سراج", "I know. You light up the house, Siraj"]],
    out: [["siraj", "وصحيت الفجر، والبشت عليّ، وهو نايم جنب السراج", "I woke at dawn, the cloak around me, and he was asleep beside the lamp"], ["siraj", "ما صحى. ناديته، وما صحى", "He did not wake. I called him, and he did not wake", undefined, -1]]},
  {map: "r6G1yKt6W", name: ["الظل", "The shadow"], c: ["#030208", "#100a20", "#2a1a44", "#0c0718", "#07040f", "#2c2440", "#6a5a90"],
    say: [["dhil", "الحين تعرف. إنت السبب", "Now you know. It was your fault"], ["siraj", "كنت أقول بيرجع، عشان ما أقول إنه راح", "I kept saying he would come back, so I would not have to say he was gone", undefined, -1], ["dhil", "وأنا شلتها عنك كل هالوقت", "And I carried that for you all this time"]],
    mem: ["home", ["umm", "سراج، تعال. ما أكلت من يومين", "Siraj, come here. You have not eaten in two days", undefined, -1], ["siraj", "هو مات بسببي يا أمي", "He died because of me, Mother", undefined, -1], ["umm", "لا يا روحي. هو عاش عشانك", "No, my soul. He lived because of you"]],
    out: [["siraj", "إنت مو عدوي. إنت حزني أنا", "You are not my enemy. You are my own sorrow"], ["dhil", "وما تخاف مني؟", "And you are not afraid of me?"], ["siraj", "تعال امش معي. الطريق طويل على واحد", "Come, walk with me. The road is long for one"]]},
  {map: "bxOaX1xJb", name: ["الفجر", "Dawn"], free: 1, c: ["#1a1040", "#7a2f5c", "#ff9a5a", "#5a2450", "#331536", "#6a3c50", "#ffb27a"], flies: 1,
    say: [["siraj", "باقي كم سراج، ونوصل البيت", "A few more lamps, and we are home"], ["dhil", "صار لوني أفتح", "I am growing lighter"], ["siraj", "هذا من النور", "That is the light"]],
    mem: ["hill", ["siraj", "ولّعت سراجك يا أبوي. هالمرة أنا اللي ولّعته لك", "I lit your lamp, Father. This time I lit it for you"], ["baba", "ما قلت لك؟ أوقف عند النور، وأنا ألقاك", "Did I not tell you? Stand by the light, and I will find you"]],
    out: [["umm", "سراج! الديرة كلها منورة!", "Siraj! The whole village is glowing!"], ["siraj", "ولّعتها كلها يا أمي. وهو ما راح يرجع", "I lit them all, Mother. And he is not coming back", undefined, -1], ["umm", "أدري يا روحي. بس النور رجع", "I know, my soul. But the light came back"]]}
]
const AFTER = [
  ["", "بعد عشرين سنة", "Twenty years later"],
  ["rajul", "لا تستعجلين على الفتيلة يا نورة. السراج مثل القلب", "Do not rush the wick, Noura. A lamp is like a heart"],
  ["bint", "ليش نولّعها كلها يا أبوي؟", "Why do we light them all, Father?"],
  ["rajul", "كل سراج لأحد", "Every lamp belongs to someone"],
  ["bint", "وأي واحد لجدي؟", "And which one is for my grandfather?"],
  ["rajul", "اللي فوق التل. هذا ما ينطفي أبد", "The one on top of the hill. That one never goes out"]
]
function recall(c, W, H, t, kind) {
  const warm = {alley: ["#1c0f1e", "#6a3326", "#e08a4a"], tower: ["#150f2c", "#5a2f58", "#f0a060"], orchard: ["#10241c", "#3a5a34", "#e0b860"], storm: ["#140a08", "#4a281a", "#8a5230"], home: ["#1a0e14", "#4a2420", "#c07038"], hill: ["#0a0e26", "#2c3468", "#8a6a80"], after: ["#1a1440", "#8a4468", "#ffb878"]}[kind], s = Math.min(W / 800, H / 520), g = H * .66, x = W / 2, r = seeded(kind.length * 7), two = kind === "after" ? ["rajul", "bint"] : ["baba", "siraj"]
  sky(c, W, H, ...warm)
  if (["tower", "hill", "after"].includes(kind)) for (let i = 0; i < 80; i++) disc(c, r() * W, r() * H * .5, r() * 1.6, `rgba(255,240,210,${.2 + .6 * Math.abs(Math.sin(t * .7 + i))})`)
  if (kind === "home") {
    box(c, x - 330 * s, g - 260 * s, 660 * s, 262 * s, 10, "#3a1e1a")
    box(c, x + 120 * s, g - 200 * s, 100 * s, 110 * s, 6, "#0c0a1c")
    for (const k of [0, 1]) limb(c, "#5a3226", 7 * s, x + (135 + k * 70) * s, g - 200 * s, x + (135 + k * 70) * s, g - 90 * s)
    box(c, x - 270 * s, g - 34 * s, 170 * s, 30 * s, 8, "#8a3040")
  } else if (kind === "hill") {
    c.fillStyle = "#141a38"
    c.beginPath()
    c.moveTo(0, H)
    c.lineTo(0, g + 90 * s)
    c.quadraticCurveTo(x, g - 90 * s, W, g + 90 * s)
    c.lineTo(W, H)
    c.fill()
  } else if (kind === "tower") {
    ruins(c, W, H, 20, H * .9, "#2c1838", 0, 5)
    for (let i = 0; i < 24; i++) glow(c, r() * W, H * (.74 + r() * .16), 13, "#ffc25a", .7)
    box(c, x - 210 * s, g, 420 * s, H, 4, "#3c2238")
    for (let i = 0; i < 6; i++) box(c, x + (-210 + i * 75) * s, g - 18 * s, 42 * s, 20 * s, 2, "#3c2238")
  } else if (kind === "orchard") for (let i = 0; i < 7; i++) {
    const a = x + (i - 3) * 150 * s + (i % 2) * 20 * s, b = g + 6 * s
    limb(c, "#3a2418", 12 * s, a, b, a + 6 * s, b - 90 * s)
    for (let j = 0; j < 5; j++) oval(c, a + (j - 2) * 26 * s, b - (110 + (j % 2) * 34) * s, 40 * s, 32 * s, i % 2 ? "#2c5234" : "#35603a")
    for (let j = 0; j < 4; j++) disc(c, a + (j - 1.5) * 26 * s, b - (98 + (j % 3) * 22) * s, 5 * s, "#ffd84a")
  }
  else ruins(c, W, H, 40, g + 4, "rgba(40,18,24,.75)", 0, 13)
  if (kind !== "hill") {
    c.fillStyle = "rgba(20,9,14,.9)"
    c.fillRect(0, g, W, H)
  }
  const flat = kind === "hill" ? g + 2 * s : g + 8 * s, p = 190 * s, gap = kind === "storm" || kind === "home" ? 110 : 62
  glow(c, x, flat - 90 * s, 330 * s, "#ffb04a", .55 + Math.sin(t * 5) * .04)
  if (["hill", "alley", "after"].includes(kind)) {
    const a = x + 10 * s
    limb(c, "#2a1a18", 6 * s, a, flat, a, flat - 190 * s)
    lantern(c, a, flat - 196 * s, 5 * s, t, 1)
    glow(c, a, flat - 200 * s, 140 * s, "#ffc25a", .9)
  } else {
    glow(c, x, flat - 40 * s, 100 * s, "#ffc25a", .8)
    lantern(c, x, flat - 12 * s, 4 * s, t, 1)
  }
  person(c, x - gap * s, flat, p, two[0], {face: 1, t, floor: 0})
  person(c, x + gap * 1.15 * s, flat, p, two[1], {face: -1, t: t + 2, floor: 0})
  for (let i = 0; i < 46; i++) {
    const k = kind === "storm" ? 420 : 14, a = ((r() * W + t * k * (.5 + r())) % (W + 40)) - 20, b = (r() * H + (kind === "storm" ? Math.sin(t * 3 + i) * 12 : -t * 12 * (.4 + r()))) % H
    disc(c, a, b < 0 ? b + H : b, .8 + r() * 1.8, kind === "storm" ? "rgba(240,190,130,.5)" : "rgba(255,210,130,.55)")
  }
  const v = c.createRadialGradient(x, H * .5, H * .3, x, H * .5, Math.max(W, H) * .72)
  v.addColorStop(0, "rgba(30,10,0,0)")
  v.addColorStop(1, "rgba(14,4,2,.82)")
  c.fillStyle = v
  c.fillRect(0, 0, W, H)
}
