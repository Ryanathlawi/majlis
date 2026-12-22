const SCRAP = {}
SCRAP.stats = {
  hp: ["أقصى صحة", "Max health"], regen: ["استعادة الصحة", "Health regen"], steal: ["سرقة الصحة", "Life steal", "%"], dmg: ["الضرر", "Damage", "%"],
  melee: ["ضرر القريب", "Melee damage"], ranged: ["ضرر البعيد", "Ranged damage"], elem: ["ضرر العناصر", "Elemental damage"], rate: ["سرعة الهجوم", "Attack speed", "%"],
  crit: ["الضربة الحرجة", "Critical chance", "%"], eng: ["الهندسة", "Engineering"], range: ["المدى", "Range"], armor: ["الدرع", "Armor"],
  dodge: ["المراوغة", "Dodge", "%"], move: ["سرعة الحركة", "Move speed", "%"], luck: ["الحظ", "Luck"], harvest: ["الحصاد", "Harvesting"]
}
SCRAP.tiers = [["عادي", "Common", "#c9b98f", "#75695a"], ["نادر", "Rare", "#9dbccb", "#2f6d92"], ["ملحمي", "Epic", "#bda3cc", "#74408f"], ["أسطوري", "Legendary", "#ecc05a", "#b8740f"], ["خرافي", "Mythic", "#d0455a", "#a10f2b"]]
SCRAP.sets = {
  blade: ["شفرة", "Blade", {steal: 1}], heavy: ["ثقيل", "Heavy", {dmg: 4}], fist: ["سريع", "Swift", {rate: 4}], gun: ["ناري", "Gun", {range: 12}], sharp: ["دقيق", "Precise", {crit: 3}],
  spark: ["عناصر", "Elemental", {elem: 1}], bomb: ["متفجر", "Explosive", {dmg: 4}], tool: ["أداة", "Tool", {eng: 1}], wild: ["بدائي", "Primitive", {hp: 3}], care: ["علاجي", "Medical", {regen: 1}]
}

SCRAP.weapons = {
  knife: {n: ["سكين مطبخ", "Kitchen knife"], set: ["blade", "sharp"], act: "stab", d: [6, 9, 13, 20], sc: {melee: .8}, cd: [.9, .8, .7, .55], crit: [20, 2.5], r: 125, kb: 2, price: 14},
  machete: {n: ["ساطور", "Machete"], set: ["blade"], act: "sweep", d: [18, 28, 42, 66], sc: {melee: 1.1}, cd: [1.45, 1.35, 1.25, 1.1], crit: [5, 2], r: 165, kb: 6, price: 22},
  sickle: {n: ["منجل", "Sickle"], set: ["blade", "wild"], act: "sweep", d: [9, 14, 21, 33], sc: {melee: .8}, cd: [.95, .88, .8, .7], crit: [10, 2], r: 140, kb: 2, steal: 5, price: 17},
  bat: {n: ["مضرب مسامير", "Nail bat"], set: ["wild"], act: "sweep", d: [8, 12, 17, 26], sc: {melee: .8}, cd: [1.15, 1.08, 1, .9], crit: [3, 2], r: 150, kb: 6, same: [4, 6, 8, 11], price: 10},
  axe: {n: ["فأس إطفاء", "Fire axe"], set: ["heavy"], act: "sweep", d: [22, 36, 56, 92], sc: {melee: 1.8}, cd: [1.75, 1.65, 1.55, 1.4], crit: [3, 2], r: 165, kb: 18, price: 25},
  pan: {n: ["مقلاة", "Frying pan"], set: ["heavy", "care"], act: "sweep", d: [13, 20, 31, 48], sc: {melee: 1, hp: .12}, cd: [1.3, 1.2, 1.1, 1], crit: [3, 2], r: 135, kb: 14, price: 18},
  pike: {n: ["رمح مربوط", "Taped spear"], set: ["wild", "sharp"], act: "stab", d: [12, 19, 29, 45], sc: {melee: 1}, cd: [1.4, 1.3, 1.2, 1.05], crit: [5, 2], r: 260, kb: 8, price: 19},
  fork: {n: ["شوكة زراعة", "Garden fork"], set: ["fist", "wild"], act: "stab", d: [4, 6, 9, 14], sc: {melee: .5}, cd: [.55, .5, .45, .38], crit: [5, 2], r: 125, kb: 1, steal: 14, price: 16},
  glove: {n: ["قفاز نابض", "Spring glove"], set: ["fist"], act: "stab", d: [8, 12, 18, 28], sc: {melee: .95}, cd: [.8, .74, .66, .56], crit: [3, 2], r: 150, kb: 15, price: 15},
  chainsaw: {n: ["منشار بنزين", "Chainsaw"], set: ["tool", "heavy"], act: "sweep", d: [5, 8, 12, 19], sc: {melee: .5, eng: .5}, cd: [.5, .46, .42, .36], crit: [5, 2], r: 130, kb: 0, price: 20},
  torch: {n: ["شعلة", "Torch"], set: ["spark", "wild"], act: "sweep", d: [6, 9, 14, 22], sc: {elem: .8}, cd: [1.1, 1, .92, .82], crit: [3, 2], r: 140, kb: 3, burn: [3, 5, 8, 13], price: 15},
  wrench: {n: ["مفتاح ربط", "Wrench"], set: ["tool"], act: "sweep", d: [10, 15, 23, 36], sc: {melee: .5, eng: 1}, cd: [1.4, 1.3, 1.2, 1.1], crit: [3, 2], r: 140, kb: 6, turret: 1, price: 20},
  pistol: {n: ["مسدس", "Pistol"], set: ["gun"], act: "shoot", d: [12, 18, 28, 44], sc: {ranged: 1}, cd: [1.2, 1.1, 1, .88], crit: [5, 2], r: 400, kb: 5, v: 15, pierce: [1, 1, 1, 2], look: "slug", price: 14},
  nailgun: {n: ["رشاش مسامير", "Nail gun"], set: ["gun"], act: "shoot", d: [3, 4, 6, 9], sc: {ranged: .5}, cd: [.2, .185, .17, .15], crit: [1, 1.5], r: 370, kb: 1, v: 17, spread: .16, look: "nail", price: 20},
  shotgun: {n: ["شوزن مقصوص", "Sawn-off shotgun"], set: ["gun", "heavy"], act: "shoot", d: [4, 6, 9, 14], sc: {ranged: .8}, cd: [1.4, 1.3, 1.2, 1.05], crit: [3, 2], r: 320, kb: 7, v: 14, shots: [4, 4, 5, 6], spread: .3, pierce: 1, look: "pellet", price: 20},
  rifle: {n: ["بندقية صيد", "Hunting rifle"], set: ["gun", "sharp"], act: "shoot", d: [22, 36, 58, 95], sc: {ranged: 1.6, range: .08}, cd: [2, 1.88, 1.75, 1.55], crit: [15, 2.4], r: 620, kb: 10, v: 26, pierce: 2, look: "slug", price: 26},
  crossbow: {n: ["قوس خردة", "Scrap crossbow"], set: ["sharp", "wild"], act: "shoot", d: [10, 15, 23, 36], sc: {ranged: .9}, cd: [1.15, 1.08, 1, .88], crit: [8, 2], r: 420, kb: 4, v: 16, pierce: [1, 2, 3, 5], look: "arrow", price: 16},
  sling: {n: ["نبّالة", "Slingshot"], set: ["wild"], act: "shoot", d: [9, 13, 20, 31], sc: {ranged: .8}, cd: [1.05, .98, .9, .8], crit: [3, 2], r: 350, kb: 3, v: 14, bounce: [1, 2, 3, 4], look: "stone", price: 13},
  disc: {n: ["أقراص منشار", "Saw discs"], set: ["sharp", "fist"], act: "shoot", d: [7, 11, 16, 25], sc: {ranged: .7, melee: .3}, cd: [.85, .8, .72, .62], crit: [10, 3], r: 300, kb: 1, v: 17, critbounce: [1, 1, 2, 3], look: "disc", price: 17},
  firework: {n: ["قاذف ألعاب نارية", "Firework tube"], set: ["bomb", "gun"], act: "shoot", d: [14, 22, 34, 54], sc: {ranged: 1}, cd: [2, 1.88, 1.75, 1.55], crit: [3, 2], r: 440, kb: 6, v: 11, boom: 1.7, look: "rocket", price: 27},
  molotov: {n: ["زجاجة حارقة", "Molotov"], set: ["spark"], act: "shoot", d: [6, 9, 14, 22], sc: {elem: 1}, cd: [.95, .88, .8, .7], crit: [3, 2], r: 380, kb: 1, v: 13, burn: [3, 5, 8, 12], look: "bottle", price: 16},
  carbat: {n: ["بطارية سيارة", "Car battery"], set: ["spark", "tool"], act: "zap", d: [8, 12, 18, 28], sc: {elem: .9}, cd: [1.1, 1, .92, .8], crit: [5, 2], r: 300, kb: 0, chain: [2, 3, 4, 6], price: 21},
  foam: {n: ["طفاية حريق", "Fire extinguisher"], set: ["spark", "care"], act: "shoot", d: [2, 3, 5, 7], sc: {elem: .5}, cd: [.26, .24, .22, .19], crit: [1, 1.5], r: 230, kb: 0, v: 10, spread: .3, pierce: 9, slow: .5, look: "foam", price: 19},
  syringe: {n: ["محقنة", "Syringe gun"], set: ["care", "gun"], act: "shoot", d: [6, 9, 14, 22], sc: {ranged: .8, regen: .4}, cd: [.9, .84, .76, .66], crit: [5, 2], r: 350, kb: 1, v: 16, steal: 18, look: "needle", price: 17},
  mines: {n: ["علبة ألغام", "Tin mines"], set: ["bomb", "tool"], act: "mine", d: [16, 26, 40, 64], sc: {eng: 1.2}, cd: [3.4, 3.1, 2.8, 2.4], crit: [3, 2], r: 90, kb: 8, boom: 1.7, price: 22},
  remote: {n: ["ريموت طيارات", "Toy plane remote"], set: ["tool", "spark"], act: "shoot", d: [6, 9, 14, 22], sc: {eng: .6, elem: .4}, cd: [.9, .84, .76, .66], crit: [3, 2], r: 440, kb: 0, v: 8, home: 1, look: "plane", price: 20},
  smg: {n: ["رشاش عوزي", "Uzi"], set: ["gun", "fist"], act: "shoot", d: [3, 4, 6, 9], sc: {ranged: .4}, cd: [.19, .175, .16, .14], crit: [3, 2], r: 320, kb: 1, v: 17, spread: .24, look: "pellet", price: 21},
  auto: {n: ["رشاش آلي", "Assault rifle"], set: ["gun", "sharp"], act: "shoot", d: [5, 8, 12, 19], sc: {ranged: .6}, cd: [.36, .335, .31, .27], crit: [6, 2], r: 430, kb: 2, v: 20, spread: .1, look: "slug", price: 25},
  dual: {n: ["مسدسين", "Twin pistols"], set: ["gun", "fist"], act: "shoot", d: [6, 9, 14, 22], sc: {ranged: .6}, cd: [.9, .84, .76, .66], crit: [5, 2], r: 360, kb: 3, v: 16, shots: 2, spread: .16, look: "slug", price: 18},
  revolver: {n: ["ريفولفر", "Revolver"], set: ["gun", "sharp"], act: "shoot", d: [16, 25, 39, 62], sc: {ranged: 1.1}, cd: [1.45, 1.35, 1.25, 1.1], crit: [20, 2.6], r: 420, kb: 8, v: 20, look: "slug", price: 20},
  tennis: {n: ["قاذف كرات", "Ball launcher"], set: ["wild", "fist"], act: "shoot", d: [8, 12, 18, 28], sc: {ranged: .6, melee: .3}, cd: [.95, .88, .8, .7], crit: [3, 2], r: 340, kb: 6, v: 13, bounce: [2, 3, 4, 6], look: "tennis", price: 19},
  flail: {n: ["كرة وسلسلة", "Ball and chain"], set: ["heavy", "wild"], act: "sweep", d: [14, 22, 34, 54], sc: {melee: 1.2}, cd: [1.6, 1.5, 1.38, 1.22], crit: [3, 2], r: 205, kb: 11, price: 23},
  golf: {n: ["مضرب قولف", "Golf club"], set: ["heavy", "sharp"], act: "sweep", d: [11, 17, 26, 41], sc: {melee: 1}, cd: [1.25, 1.16, 1.08, .95], crit: [12, 2.4], r: 160, kb: 22, price: 18},
  taser: {n: ["عصا كهرباء", "Stun baton"], set: ["spark", "fist"], act: "stab", d: [5, 8, 12, 19], sc: {melee: .4, elem: .6}, cd: [.75, .7, .63, .54], crit: [5, 2], r: 140, kb: 1, slow: .5, price: 17},
  drill: {n: ["دريل", "Power drill"], set: ["tool", "sharp"], act: "stab", d: [4, 6, 9, 14], sc: {melee: .4, eng: .4}, cd: [.42, .39, .35, .3], crit: [12, 2], r: 130, kb: 0, price: 18},
  lmg: {n: ["رشاش ثقيل", "Heavy machine gun"], from: 1, set: ["gun", "heavy"], act: "shoot", d: [5, 8, 12, 19], sc: {ranged: .6}, cd: [.3, .29, .265, .23], crit: [3, 2], r: 440, kb: 4, v: 19, spread: .15, pierce: 1, look: "slug", price: 27},
  grenade: {n: ["قاذف قنابل", "Grenade launcher"], from: 1, set: ["bomb", "gun"], act: "shoot", d: [12, 19, 30, 48], sc: {ranged: .9}, cd: [1.6, 1.5, 1.4, 1.22], crit: [3, 2], r: 400, kb: 6, v: 12, boom: 1.9, look: "grenade", price: 27},
  flamer: {n: ["قاذف لهب", "Flamethrower"], from: 1, set: ["spark", "heavy"], act: "shoot", d: [2, 2, 3, 5], sc: {elem: .35}, cd: [.13, .125, .115, .1], crit: [1, 1.5], r: 215, kb: 0, v: 11, spread: .3, pierce: 9, burn: [3, 4, 7, 11], look: "flame", price: 26},
  spiker: {n: ["قاذف أسياخ", "Harpoon gun"], from: 1, set: ["sharp", "heavy"], act: "shoot", d: [18, 28, 44, 70], sc: {ranged: 1.2, melee: .4}, cd: [1.8, 1.7, 1.55, 1.38], crit: [8, 2], r: 460, kb: 14, v: 21, pierce: [5, 6, 8, 12], look: "spike", price: 25},
  hammer: {n: ["مطرقة هدم", "Sledgehammer"], from: 1, set: ["heavy", "tool"], act: "sweep", d: [28, 44, 70, 112], sc: {melee: 2}, cd: [2, 1.9, 1.78, 1.6], crit: [5, 2.2], r: 165, kb: 28, price: 27},
  minigun: {n: ["رشاش دوّار", "Minigun"], from: 2, set: ["gun", "heavy"], act: "shoot", d: [3, 4, 6, 9], sc: {ranged: .35}, cd: [.13, .12, .105, .09], crit: [2, 1.8], r: 400, kb: 1, v: 20, spread: .22, pierce: 1, look: "slug", price: 31},
  autoshot: {n: ["شوزن آلي", "Auto shotgun"], from: 2, set: ["gun", "fist"], act: "shoot", d: [3, 5, 7, 11], sc: {ranged: .5}, cd: [.8, .75, .68, .58], crit: [3, 2], r: 310, kb: 6, v: 15, shots: [4, 4, 5, 6], spread: .3, pierce: 1, look: "pellet", price: 30},
  sniper: {n: ["قنّاصة", "Sniper rifle"], from: 2, set: ["gun", "sharp"], act: "shoot", d: [50, 80, 125, 205], sc: {ranged: 2.4, range: .12}, cd: [2.8, 2.6, 2.4, 2.1], crit: [25, 3], r: 760, kb: 12, v: 34, pierce: [4, 4, 5, 8], look: "slug", price: 33},
  katana: {n: ["كاتانا", "Katana"], from: 2, set: ["blade", "sharp"], act: "sweep", d: [14, 22, 34, 55], sc: {melee: 1.1}, cd: [.95, .88, .8, .68], crit: [22, 2.6], r: 200, kb: 3, steal: 4, price: 31},
  tesla: {n: ["مدفع برق", "Tesla cannon"], from: 2, set: ["spark", "tool"], act: "zap", d: [10, 16, 25, 40], sc: {elem: 1.1, eng: .4}, cd: [1.05, .98, .88, .74], crit: [6, 2], r: 380, kb: 0, chain: [4, 5, 7, 11], price: 32},
  bazooka: {n: ["بازوكا", "Bazooka"], from: 3, set: ["bomb", "heavy"], act: "shoot", d: [40, 60, 95, 150], sc: {ranged: 2.2}, cd: [2.4, 2.25, 2.1, 1.8], crit: [5, 2], r: 540, kb: 16, v: 14, boom: 3, look: "rocket", price: 34},
  laser: {n: ["مدفع ليزر", "Laser cannon"], from: 3, set: ["gun", "spark"], act: "shoot", d: [9, 14, 21, 34], sc: {ranged: .6, elem: .6}, cd: [.5, .46, .42, .36], crit: [10, 2], r: 620, kb: 0, v: 40, pierce: 99, look: "beam", price: 34},
  buzz: {n: ["منشار جبّار", "Giant buzzsaw"], from: 3, set: ["tool", "blade"], act: "sweep", d: [12, 18, 28, 45], sc: {melee: 1, eng: .5}, cd: [.62, .58, .54, .46], crit: [10, 2.2], r: 185, kb: 2, steal: 6, price: 34}
}

SCRAP.fx = {
  pick: ["%s% مدى اللقط", "%s% pickup range"], heal: ["%s صحة من كل علبة أكل", "%s health from each food can"], price: ["%s% على أسعار المتجر", "%s% shop prices"], reroll: ["%s تغيير مجاني في كل متجر", "%s free reroll in every shop"],
  recycle: ["%s% على سعر التفكيك", "%s% recycle value"], xp: ["%s% خبرة", "%s% experience"], twin: ["%n% فرصة تتضاعف الصواميل اللي تلقطها", "%n% chance that a nut counts twice"], interest: ["%n% ربح على صواميلك بداية كل موجة", "%n% interest on your nuts at the start of a wave"],
  boom: ["%n% فرصة ينفجر العدو إذا مات", "%n% chance that a slain enemy explodes"], boomdmg: ["%s% ضرر الانفجار", "%s% explosion damage"], boomsize: ["%s% حجم الانفجار", "%s% explosion size"], pierce: ["%s اختراق للطلقات", "%s piercing"],
  bounce: ["%s ارتداد للطلقات", "%s bounce"], slow: ["%n% أبطأ لكل الأعداء", "Every enemy is %n% slower"], more: ["%s% عدد الأعداء", "%s% enemies"], crate: ["%s% فرصة الصناديق", "%s% crate chance"], trees: ["%s براميل في الموجة", "%s barrels in a wave"],
  thorn: ["يرجّع %n ضرر للي يلمسك", "Hits back for %n when touched"], turret: ["%s برج يطلق معك", "%s turret that fires with you"], tesla: ["%s برج برق", "%s lightning tower"], medic: ["%s برج علاج", "%s healing tower"], mine: ["%s لغم في الموجة", "%s mines in a wave"],
  burn: ["%s ضرر الحرق", "%s burn damage"], boss: ["%s% ضرر على الزعماء", "%s% damage to bosses"], foehp: ["%s% صحة الأعداء", "%s% enemy health"], foedmg: ["%s% ضرر الأعداء", "%s% enemy damage"], still: ["%s درع وأنت واقف", "%s armor while standing still"], run: ["%s% ضرر وأنت تتحرك", "%s% damage while moving"],
  rage: ["%s% ضرر إذا نزلت صحتك عن النص", "%s% damage below half health"], killheal: ["%n% فرصة ترجع صحة مع كل قتلة", "%n% chance to heal on a kill"], freeze: ["%n% فرصة تجمّد العدو", "%n% chance to freeze an enemy"], magnet: ["تلقط كل الصواميل في نهاية الموجة", "Picks up every nut when a wave ends"],
  start: ["%s صامولة بداية كل موجة", "%s nuts at the start of a wave"], eatboom: ["كل علبة أكل تسوي انفجار %n", "Eating a food can explodes for %n"], dodgeheal: ["ترجع %n صحة إذا راوغت", "Heals %n when you dodge"], revive: ["ترجع للحياة مرة في كل موجة", "Come back to life once in every wave"],
  zap: ["برق يضرب عدو كل ثانيتين بـ %n", "Lightning strikes an enemy every 2 seconds for %n"], slots: ["%s خانات سلاح", "%s weapon slots"], foespd: ["%s% سرعة الأعداء", "%s% enemy speed"], xshot: ["%n% فرصة طلقة زيادة", "%n% chance of an extra shot"],
  night: ["%s% ضرر في الليل", "%s% damage at night"], sweep: ["%s% فرصة ترجع لك كل الصواميل المتروكة", "%s% chance to get every nut left behind"], time: ["%s ثواني في وقت الموجة", "%s seconds of wave time"]
}
SCRAP.items = [
  ["cap", "قبعة قش", "Straw hat", 0, 18, "hp+3 move-2"], ["sneak", "حذاء رياضي", "Running shoes", 0, 20, "move+5 armor-1"], ["bandage", "لصقة جروح", "Plaster", 0, 15, "regen+2 dmg-1"], ["whet", "حجر سن", "Whetstone", 0, 18, "melee+2 range-8"],
  ["scope", "منظار", "Spyglass", 0, 18, "range+20 rate-2"], ["battery", "بطارية", "Battery", 0, 20, "elem+2 hp-1"], ["gear", "ترس", "Cog", 0, 18, "eng+3 dmg-2"], ["marble", "كرات زجاج", "Marbles", 0, 18, "ranged+2 melee-1"], ["dud", "تذكرة يانصيب", "Lottery ticket", 0, 16, "luck+12 dodge-1"],
  ["pot", "أصيص", "Flower pot", 0, 18, "harvest+6 rate-1"], ["mask", "قناع", "Mask", 0, 18, "dodge+4 hp-1"], ["pillow", "مخدة", "Pillow", 0, 18, "armor+2 move-3"], ["coffee", "علبة قهوة", "Canned coffee", 0, 20, "rate+9 dmg-2"], ["pin", "دبوس", "Safety pin", 0, 16, "crit+4 hp-1"],
  ["straw", "مصّاصة", "Drinking straw", 0, 20, "steal+2 regen-1"], ["magnet", "مغناطيس", "Magnet", 0, 15, "pick+25 range-3"], ["flash", "كشّاف", "Flashlight", 0, 20, "trees+1 harvest+2"], ["popper", "مفرقعة", "Party popper", 0, 22, "boom+12 armor-1", 5], ["jam", "برطمان مربى", "Jam jar", 0, 14, "heal+2"],
  ["coin", "حصالة", "Piggy bank", 1, 40, "interest+15 dmg-3", 1], ["ticket", "بطاقة خصم", "Discount card", 0, 26, "price-5", 6], ["spring", "نابض", "Spring", 0, 20, "bounce+1 dmg-6", 2], ["thumb", "كيس دبابيس", "Bag of tacks", 0, 20, "mine+2 move-1"], ["cactus", "صبارة", "Cactus", 0, 20, "thorn+4 dodge-1"],
  ["helmet", "خوذة", "Helmet", 1, 38, "armor+4 move-3 dodge-2"], ["honey", "برطمان عسل", "Honey jar", 1, 36, "hp+6 regen+2 rate-3"], ["boots", "حذاء مطر", "Rain boots", 1, 36, "move+8 hp+2 dmg-3"], ["glasses", "نظارة", "Reading glasses", 1, 36, "crit+7 range+12 move-2"], ["muscle", "وزن حديد", "Dumbbell", 1, 38, "melee+4 dmg+5 rate-4"],
  ["quiver", "جعبة", "Quiver", 1, 40, "ranged+3 pierce+1 dmg-7", 3], ["candle", "شمعة", "Candle", 1, 34, "elem+4 burn+2 armor-1"], ["toolbox", "عدة", "Toolbox", 1, 40, "turret+1 eng+1"], ["denture", "طقم أسنان", "Dentures", 1, 38, "steal+4 hp-2"], ["dice", "نرد", "Dice", 1, 36, "luck+22 armor-1"],
  ["can2", "رشاش ماء", "Watering can", 1, 40, "harvest+13 dmg-3"], ["coat", "معطف مطر", "Raincoat", 1, 38, "dodge+8 armor-1"], ["chili", "فلفل حار", "Hot chilli", 1, 38, "rate+16 regen-2"], ["glue", "صمغ", "Glue", 1, 40, "slow+6 move-2", 4], ["fuse", "فتيل", "Fuse", 1, 36, "boomdmg+20 boomsize+12 crit-2"],
  ["bait", "طعم", "Bait", 1, 30, "more+12 xp+10 harvest+4", 4], ["key", "مفتاح ذهبي", "Golden key", 1, 34, "crate+30 luck+6 dmg-2", 4], ["drum", "طبلة", "Drum", 1, 38, "rage+22 hp+2"], ["compass", "بوصلة", "Compass", 1, 36, "range+35 dodge+2 melee-2"], ["bandolier", "حزام ذخيرة", "Ammo belt", 1, 40, "xshot+10 ranged+1 hp-2", 5],
  ["anvil", "سندان", "Anvil", 2, 62, "armor+7 melee+3 move-7"], ["battery2", "مولّد", "Generator", 2, 65, "tesla+1 elem+3 hp-3"], ["medkit", "حقيبة إسعاف", "First aid kit", 2, 62, "regen+6 hp+4 dmg-4"], ["rocketshoe", "حذاء نفاث", "Rocket boots", 2, 64, "move+12 run+14 armor-2"], ["lens", "عدسة مكبرة", "Magnifier", 2, 64, "crit+13 boss+15 hp-3"],
  ["trophy", "كأس قديم", "Old trophy", 2, 66, "dmg+16 armor-2"], ["bag", "حقيبة ظهر", "Backpack", 2, 60, "hp+10 harvest+8 move-4"], ["bottle", "زجاجات فاضية", "Empty bottles", 2, 64, "elem+7 bounce+1 melee-3", 3], ["sign", "درع لوحة شارع", "Road sign shield", 2, 60, "still+9 armor+3 rate-4"], ["snowglobe", "كرة ثلج", "Snow globe", 2, 62, "freeze+6 elem+3 rate-3", 4],
  ["cookie", "بسكوتة الحظ", "Fortune cookie", 2, 60, "luck+38 reroll+1 dmg-4", 3], ["vacuum", "مكنسة", "Vacuum", 2, 58, "magnet+1 pick+40 hp-2", 1], ["dynamite", "ديناميت", "Dynamite", 2, 66, "boom+22 boomdmg+22 dmg-4", 4], ["nurse", "روبوت ممرض", "Nurse bot", 2, 62, "medic+1 eng+2 rate-3"], ["mirror", "مراية", "Mirror", 2, 62, "dodge+9 dodgeheal+2 armor-2", 3], ["sponge", "إسفنجة", "Sponge", 2, 60, "steal+5 killheal+5 range-10"],
  ["crown", "تاج بلاستيك", "Plastic crown", 3, 108, "dmg+24 hp+6 more+8"], ["heart", "قلب زجاج", "Glass heart", 3, 100, "dmg+45 hp-14"], ["chute", "مظلة قفز", "Parachute", 3, 104, "move+16 dodge+10 hp-4"], ["robot", "روبوت حارس", "Guard bot", 3, 110, "turret+3 eng+6 dmg-5"], ["jerry", "جركل بنزين", "Jerrycan", 3, 110, "elem+12 burn+7 melee-4"],
  ["defib", "جهاز إنعاش", "Defibrillator", 3, 125, "revive+1 regen+3", 1], ["spool", "كيبل كهرباء", "Power cable", 3, 108, "zap+25 elem+4 dodge-4"], ["mitt", "قفاز لحام", "Welding glove", 3, 108, "melee+11 armor+4 rate-8"], ["lucky", "قطة الحظ", "Lucky cat", 3, 104, "twin+20 luck+30 dmg-6", 3], ["laser", "مؤشر ليزر", "Laser pointer", 3, 110, "ranged+8 pierce+2 crit+5 hp-4"],
  ["clock", "ساعة رملية", "Hourglass", 3, 108, "slow+12 rate+12 harvest-8", 3], ["contract", "عقد غريب", "Strange deal", 3, 90, "price-15 more+15 foehp+5", 2], ["engine", "محرك", "Engine", 3, 112, "rate+34 regen-4"], ["cover", "غطا بالوعة", "Manhole cover", 3, 106, "armor+11 thorn+20 move-8"],
  ["rod", "سنارة", "Fishing rod", 0, 20, "sweep+8 pick+10 dmg-1"], ["headlamp", "كشاف راس", "Headlamp", 1, 38, "night+25 range+10 hp-1"], ["atlas", "خريطة", "Road map", 1, 36, "sweep+15 luck+10 rate-2"], ["safe", "خزنة", "Safe", 2, 62, "sweep+25 armor+4 move-5", 3],
  ["watch", "ساعة يد", "Wristwatch", 2, 60, "time+5 harvest+6 dodge-3", 3], ["owl", "بومة خشب", "Wooden owl", 2, 64, "night+45 crit+6 hp-4"], ["vest", "سترة نجاة", "Life jacket", 3, 106, "hp+22 regen+5 dodge-6"],
  ["eye", "عين المدينة", "Eye of the city", 4, 230, "dmg+32 crit+18 boss+25 armor-6"], ["core", "قلب الخردة", "Scrap heart", 4, 230, "hp+38 regen+9 killheal+4 move-8"], ["fang", "ناب الوحش", "Beast fang", 4, 225, "melee+20 steal+8 ranged-8"],
  ["meteor", "نيزك", "Meteorite", 4, 235, "boom+60 boomdmg+50 boomsize+25 harvest-10"], ["redshot", "الرصاصة الحمرا", "Red bullet", 4, 235, "ranged+15 pierce+3 xshot+20 melee-8"], ["redmoon", "قمر أحمر", "Red moon", 4, 220, "night+80 luck+25 move+10 hp-8"],
  ["brain", "العقل المدبّر", "Mastermind", 4, 240, "turret+4 tesla+2 medic+1 eng+12 dmg-12"], ["holster", "حزام السلاح السابع", "Seventh holster", 4, 260, "slots+1 rate-10", 1], ["ember", "جمرة ما تنطفي", "Undying ember", 4, 225, "elem+22 burn+14 regen-4"],
  ["storm", "عاصفة في زجاجة", "Bottled storm", 4, 230, "zap+80 elem+10 move-5"], ["plate", "درع الزعيم", "Boss plate", 4, 230, "armor+20 thorn+40 dodge-12"], ["shade", "وشاح الظل", "Shadow scarf", 4, 225, "dodge+18 dodgeheal+5 move+12 armor-8"],
  ["nutmine", "منجم الصواميل", "Nut mine", 4, 220, "harvest+45 sweep+40 price-10 dmg-15", 2], ["cogheart", "قلب الساعة", "Clockwork heart", 4, 235, "rate+50 slow+12 hp-10"], ["feather", "ريشة حمرا", "Crimson feather", 4, 240, "revive+1 hp+16 move+10 harvest-12", 1]
].map(([id, a, e, tier, price, m, max]) => {
  const o = {id, n: [a, e], tier, price, max: max || 0, m: {}}
  for (const w of m.split(" ")) {
    const [, k, v] = w.match(/^([a-z]+)([+-]\d+)$/)
    o.m[k] = +v
  }
  return o
})
SCRAP.item = Object.fromEntries(SCRAP.items.map(i => [i.id, i]))
SCRAP.ups = {hp: [3, 6, 9, 12, 19], regen: [2, 3, 4, 5, 8], steal: [1, 2, 3, 4, 6], dmg: [5, 8, 12, 16, 26], melee: [2, 4, 6, 8, 13], ranged: [1, 2, 3, 4, 6], elem: [1, 2, 3, 4, 6], rate: [5, 10, 15, 20, 32], crit: [3, 5, 7, 9, 14], eng: [2, 3, 4, 5, 8], range: [15, 30, 45, 60, 96], armor: [1, 2, 3, 4, 6], dodge: [3, 6, 9, 12, 19], move: [3, 6, 9, 12, 19], luck: [5, 10, 15, 20, 32], harvest: [5, 8, 10, 12, 19]}

SCRAP.chars = {
  naji: {n: ["الناجي", "Survivor"], m: "hp+5 move+5 harvest+8", start: ["pistol", "knife", "bat", "smg", "molotov", "glove"], say: ["متوازن، مناسب للبداية", "Balanced, a good first pick"]},
  mover: {n: ["العتّال", "Mover"], m: "hp+12 armor+3 move-10 dodge-10", gain: {hp: 1.25, move: .7}, turn: [["hp", 3, "dmg", 1]], start: ["pan", "axe", "flail", "pistol"], say: ["كل 3 صحة تعطيك 1% ضرر", "Every 3 health gives 1% damage"]},
  boxer: {n: ["الملاكم", "Boxer"], m: "rate+35 melee+4 range-20 dodge+12 hp+3", gain: {ranged: .5}, only: "melee", start: ["glove", "fork", "taser", "bat"], say: ["أسلحة قريبة فقط", "Melee weapons only"]},
  scout: {n: ["القنّاص", "Marksman"], m: "range+50 ranged+2", gain: {ranged: 1.5, hp: .75}, only: "ranged", start: ["pistol", "auto", "crossbow", "sling", "rifle"], say: ["أسلحة بعيدة فقط", "Ranged weapons only"]},
  spark: {n: ["الكيميائي", "Chemist"], m: "elem+4 burn+2 melee-20 ranged-20", gain: {elem: 1.35}, start: ["molotov", "torch", "carbat", "taser", "foam"], say: ["قوته في النار والكهرباء والثلج", "Strong with fire, power and cold"]},
  sneak: {n: ["المتخفّي", "Sneak"], m: "crit+15 move+8 hp-3", gain: {crit: 1.25, armor: .5}, start: ["disc", "revolver", "knife"], say: ["الضربة الحرجة تقوى معه أسرع", "Critical chance grows faster"]},
  lucky: {n: ["المحظوظ", "Lucky"], m: "luck+80 xp-40", gain: {luck: 1.3}, open: ["luck", 60], start: ["sling", "tennis", "golf"], say: ["حظه عالي وخبرته بطيئة", "High luck, slow experience"]},
  maker: {n: ["الميكانيكي", "Mechanic"], m: "eng+8 turret+1 dmg-40", gain: {eng: 1.25}, open: ["towers", 3], start: ["wrench", "drill", "mines", "remote"], say: ["الأبراج تقاتل بداله", "The towers do the fighting"]},
  duel: {n: ["العنيد", "Stubborn"], m: "rate+170 dmg+80 hp+12 slots-5", open: ["wave", 10], start: ["machete", "rifle", "revolver", "pike", "carbat", "auto"], say: ["سلاح واحد فقط", "One weapon only"]},
  hoard: {n: ["جامع الأسلحة", "Collector"], m: "slots+6 price-10 dmg-35 melee-3 ranged-3", open: ["merge", 12], start: ["bat", "pistol", "fork", "sling", "drill"], say: ["12 سلاح في وقت واحد", "Twelve weapons at once"]},
  garden: {n: ["البستاني", "Gardener"], m: "harvest+20 trees+2 dmg-15 pick+30", gain: {harvest: 1.3}, open: ["bushes", 40], start: ["sickle", "bat", "sling"], say: ["يحصد أكثر من ما يقاتل", "Earns more than fights"]},
  racer: {n: ["العدّاء", "Runner"], m: "move+30 armor-5", gain: {move: 1.25}, turn: [["move", 2, "dmg", 1]], open: ["speed", 40], start: ["glove", "smg", "nailgun", "knife"], say: ["كل 2% سرعة تعطيه 1% ضرر", "Every 2% move speed gives 1% damage"]},
  trader: {n: ["التاجر", "Trader"], m: "price-20 reroll+1 recycle+25 dmg-25", open: ["spent", 3000], start: ["pistol", "golf", "pan"], say: ["كل شي أرخص عليه", "Everything costs less"]},
  rookie: {n: ["المبتدئ", "Rookie"], m: "slots-3 xp-55 price-15", grow: 1, open: ["level", 20], start: ["pistol", "bat", "molotov"], say: ["كل مستوى يعطيه خانة سلاح لين 24", "Every level adds a weapon slot, up to 24"]},
  fury: {n: ["الغضبان", "Hothead"], m: "rage+80 hp+5 regen-5", open: ["low", 60], start: ["machete", "flail", "dual", "shotgun"], say: ["يقوى إذا قرّب من الموت", "Strongest when nearly dead"]},
  acro: {n: ["البهلوان", "Acrobat"], m: "dodge+35 armor-16", cap: 90, gain: {hp: .6}, open: ["dodge", 50], start: ["tennis", "knife", "molotov", "disc"], say: ["مراوغته توصل 90%", "Dodge can reach 90%"]},
  wreck: {n: ["عامل الهدم", "Demolition worker"], m: "boom+20 boomdmg+30 boomsize+25 dmg-20", open: ["booms", 150], start: ["firework", "mines", "shotgun"], say: ["كل شي حوله ينفجر", "Everything nearby blows up"]},
  doc: {n: ["الطبيب المجنون", "Mad doctor"], m: "steal+6 dmg+10 regen-30", gain: {steal: 1.4}, open: ["stolen", 400], start: ["fork", "sickle", "syringe"], say: ["ما يتعافى إلا من ضرباته", "Only heals by hitting"]},
  miser: {n: ["البخيل", "Miser"], m: "interest+10 price+25", hoard: 25, open: ["bank", 400], start: ["pistol", "golf", "bat"], say: ["كل 25 صامولة معه تعطيه 1% ضرر", "Every 25 nuts held give 1% damage"]},
  debt: {n: ["المديون", "Debtor"], m: "hp+35 price-70", blood: 1, open: ["win", 3], start: ["knife", "revolver", "torch"], say: ["يشتري بصحته بدل الصواميل", "Pays with health instead of nuts"]},
  calm: {n: ["المسالم", "Pacifist"], m: "dmg-90 rate-60 hp+8 move+8", peace: 1, open: ["calm", 30], start: ["bat", "pan", "foam"], say: ["يكسب من كل عدو يبقى حي", "Earns from every enemy left alive"]},
  cook: {n: ["الطباخ", "Cook"], m: "eatboom+18 heal+2 luck+25 move-6", open: ["eaten", 60], start: ["pan", "firework", "bat"], say: ["كل علبة ياكلها تنفجر على الأعداء", "Every food can blows up on the enemies"]},
  guard: {n: ["المدرّع", "Armored"], m: "armor+8 hp+10 dmg+15 move-3 harvest-6", gain: {armor: 1.3}, turn: [["armor", 1, "melee", 1]], only: "melee", tier: 1, open: ["danger", 2], start: ["machete", "hammer", "pike", "axe"], say: ["يبدأ بسلاح نادر، وكل درع يعطيه ضرر قريب", "Starts with a rare weapon, and armor gives melee damage"]},
  wild: {n: ["المتهوّر", "Daredevil"], m: "more+45 foespd+8 xp+25 harvest-20", open: ["kills", 5000], start: ["shotgun", "smg", "dual", "torch", "machete"], say: ["أعداء أكثر وأسرع وخبرة أكثر", "More enemies, faster enemies, more experience"]}
}
for (const [k, c] of Object.entries(SCRAP.chars)) {
  c.id = k
  c.m = Object.fromEntries(c.m.split(" ").map(w => [w.match(/^[a-z]+/)[0], +w.match(/[+-]\d+$/)[0]]))
}
SCRAP.goals = {
  luck: ["وصّل حظك %n", "Reach %n luck"], towers: ["جمّع %n أبراج في جولة", "Own %n towers in one run"], wave: ["وصّل الموجة %n", "Reach wave %n"], merge: ["ادمج %n سلاح في كل جولاتك", "Merge %n weapons in total"], bushes: ["كسّر %n برميل في كل جولاتك", "Break %n barrels in total"],
  speed: ["وصّل سرعة حركتك %n%", "Reach %n% move speed"], spent: ["اصرف %n صامولة في كل جولاتك", "Spend %n nuts in total"], level: ["وصّل المستوى %n في جولة", "Reach level %n in one run"], low: ["خلّ صحتك تحت النص %n ثانية في جولة", "Spend %n seconds below half health in one run"], dodge: ["وصّل مراوغتك %n%", "Reach %n% dodge"],
  booms: ["فجّر %n انفجار في كل جولاتك", "Cause %n explosions in total"], stolen: ["اسرق %n صحة في كل جولاتك", "Steal %n health in total"], bank: ["اجمع %n صامولة معك مرة وحدة", "Hold %n nuts at once"], win: ["اهزم %n زعماء في كل جولاتك", "Beat %n bosses in total"], calm: ["خلّص موجة وفيها %n عدو حي", "End a wave with %n enemies alive"],
  eaten: ["كل %n علبة أكل في كل جولاتك", "Eat %n food cans in total"], danger: ["اعبر الموجة 20 على خطر %n", "Clear wave 20 on danger %n"], kills: ["اقتل %n عدو في كل جولاتك", "Defeat %n enemies in total"]
}
SCRAP.dangers = [
  {n: ["هادي", "Calm"], hp: .9, dmg: .8, say: ["البداية المناسبة", "The place to start"]}, {n: ["منتبه", "Alert"], hp: 1, dmg: 1, say: ["وحوش جديدة", "New monsters"]}, {n: ["خطر", "Risky"], hp: 1.1, dmg: 1.1, big: 1, say: ["موجة وحش كبير", "One elite wave"]},
  {n: ["شديد", "Harsh"], hp: 1.18, dmg: 1.16, big: 1, say: ["أعداء أقوى", "Stronger enemies"]}, {n: ["كابوس", "Nightmare"], hp: 1.3, dmg: 1.28, big: 3, say: ["ثلاث موجات وحوش كبيرة", "Three elite waves"]}, {n: ["جحيم", "Inferno"], hp: 1.45, dmg: 1.42, big: 3, two: 1, say: ["زعيمين مع بعض", "Two bosses at once"]}
]
SCRAP.foes = {
  bag: {n: ["كيس زبالة", "Trash bag"], hp: 3, up: 2.1, dmg: 1, du: .6, v: 2.9, r: .42, ai: "chase", from: 1, w: 10, xp: 1, c: "#5a5660"},
  can: {n: ["علبة صفيح", "Tin can"], hp: 2, up: 1.5, dmg: 1, du: .6, v: 4.5, r: .34, ai: "chase", from: 2, w: 6, xp: 1, pack: 4, c: "#a9a08a"},
  brolly: {n: ["شمسية", "Umbrella"], hp: 5, up: 2.3, dmg: 1, du: .75, v: 3, r: .4, ai: "spit", from: 3, w: 4, xp: 1, fly: 1, c: "#a4553b"},
  boot: {n: ["جزمة", "Old boot"], hp: 5, up: 2.8, dmg: 1, du: .9, v: 3, r: .42, ai: "dash", from: 4, w: 5, xp: 1, c: "#7b5a3e"},
  suitcase: {n: ["شنطة سفر", "Suitcase"], hp: 14, up: 7.5, dmg: 2, du: .8, v: 2.3, r: .62, ai: "chase", from: 6, w: 4, xp: 3, c: "#96683f"},
  carton: {n: ["كرتون", "Cardboard box"], hp: 9, up: 4.5, dmg: 1, du: .5, v: 0, r: .45, ai: "egg", from: 7, w: 2, xp: 1, c: "#b8935f"},
  tv: {n: ["تلفزيون", "Television"], hp: 9, up: 4.6, dmg: 1, du: .95, v: 2, r: .45, ai: "hunt", from: 8, w: 4, xp: 2, c: "#94623f"},
  bin: {n: ["حاوية", "Dumpster"], hp: 24, up: 9.5, dmg: 2, du: .8, v: 2.1, r: .75, ai: "chase", from: 9, w: 3, xp: 3, split: "bag", c: "#5f7565"},
  bulb: {n: ["لمبة", "Light bulb"], hp: 9, up: 5, dmg: 1, du: .5, v: 3.4, r: .45, ai: "heal", from: 10, w: 1.4, xp: 2, fly: 1, c: "#e6c169"},
  tap: {n: ["حنفية حريق", "Fire hydrant"], hp: 16, up: 7.5, dmg: 1, du: .95, v: 1.2, r: .55, ai: "bloom", from: 12, w: 2.4, xp: 3, c: "#a4553b"},
  cam: {n: ["كاميرا مراقبة", "Security camera"], hp: 20, up: 8, dmg: 1, du: .8, v: 2.4, r: .5, ai: "buff", from: 14, w: 1.6, xp: 3, fly: 1, c: "#8b9088"},
  gas: {n: ["أسطوانة غاز", "Gas cylinder"], hp: 14, up: 6.5, dmg: 3, du: 1.1, v: 3.8, r: .45, ai: "burst", from: 16, w: 2.4, xp: 2, c: "#c7973f"},
  tater: {n: ["بطاطس صغيرة", "Little potato"], hp: 6, up: 3.2, dmg: 1, du: .75, v: 3.1, r: .38, ai: "dash", roll: 1, from: 5, w: 4, xp: 1, pack: 3, c: "#bb8b4c"},
  cart: {n: ["عربة تسوق", "Shopping cart"], hp: 14, up: 11, dmg: 1, du: .3, v: 4.1, r: .42, ai: "flee", from: 4, w: 0, xp: 8, c: "#8b9088"},
  washer: {n: ["الغسالة", "The washer"], big: 1, hp: 240, up: 62, dmg: 2, du: 1, v: 2.5, r: 1.3, ai: "big", moves: ["dash", "dash", "ring"], xp: 30, c: "#c9c4b2"},
  lamp: {n: ["عمود الإنارة", "The street lamp"], big: 1, hp: 220, up: 58, dmg: 2, du: .95, v: 2.8, r: 1.25, ai: "big", moves: ["fan", "call", "fan"], call: "tv", xp: 30, c: "#6d756c"},
  sofa: {n: ["الكنبة", "The sofa"], big: 1, hp: 260, up: 64, dmg: 2, du: 1, v: 2.2, r: 1.35, ai: "big", moves: ["leap", "rain", "leap"], xp: 30, c: "#8a5a4a"},
  fan: {n: ["مروحة السقف", "The ceiling fan"], big: 1, hp: 210, up: 56, dmg: 2, du: .95, v: 3.4, r: 1.15, ai: "big", moves: ["spin", "dash", "fan"], fly: 1, xp: 30, c: "#a08a5e"},
  heap: {n: ["جبل الزبالة", "The trash heap"], big: 2, hp: 1500, up: 230, dmg: 4, du: 1.1, v: 2.4, r: 2.1, ai: "big", moves: ["leap", "ring", "call", "rain"], call: "bag", xp: 80, c: "#5a5660"},
  vend: {n: ["ماكينة المشروبات", "The vending machine"], big: 2, hp: 1600, up: 240, dmg: 4, du: 1.1, v: 2, r: 2, ai: "big", moves: ["rain", "spin", "fan", "ring"], xp: 80, c: "#a4553b"},
  metro: {n: ["قطار المترو", "The metro train"], big: 2, hp: 1500, up: 235, dmg: 4, du: 1.15, v: 3, r: 1.9, ai: "big", moves: ["dash", "dash", "spin", "rain"], xp: 80, c: "#7f9086"},
  spud: {n: ["البطاطس العملاقة", "The giant potato"], big: 2, hp: 1550, up: 235, dmg: 4, du: 1.1, v: 2.3, r: 2, ai: "big", moves: ["roll", "fan", "call", "leap", "ring"], call: "tater", split: "tater", ammo: "fry", xp: 80, c: "#bb8b4c"}
}
SCRAP.zones = [
  {n: ["الشارع", "The street"], id: "street"}, {n: ["محطة المترو", "The metro station"], id: "metro"}, {n: ["ساحة الخردة", "The scrapyard"], id: "yard"}, {n: ["الحديقة تحت الثلج", "The park under snow"], id: "park"},
  {n: ["مدينة الألعاب", "The fairground"], id: "fair"}, {n: ["سطح العمارة", "The rooftop"], id: "roof"}, {n: ["الشاطئ", "The beach"], id: "beach"}
]
SCRAP.bets = {
  horde: {n: ["زحمة أكثر", "Bigger crowd"], say: ["الأعداء أكثر بـ 30%", "30% more enemies"], win: ["الصواميل أكثر بـ 50%", "50% more nuts"], count: 1.3, loot: 1.5},
  tough: {n: ["جلد قاسي", "Thick skin"], say: ["صحة الأعداء أكثر بـ 40%", "40% more enemy health"], win: ["صندوقين إذا خلصت الموجة", "Two crates when you clear the wave"], hp: 1.4},
  chief: {n: ["ضيف ثقيل", "Heavy guest"], say: ["وحش كبير زيادة", "One extra elite"], win: ["يطيح منه صندوق الزعيم", "It drops a boss crate"], big: 1}
}
SCRAP.twists = {
  rush: {n: ["هجمة سريعة", "Stampede"], say: ["الأعداء أسرع والصواميل أكثر", "Faster enemies, more nuts"], spd: 1.25, loot: 1.35},
  giant: {n: ["عمالقة", "Giants"], say: ["أعداء أقل وأضخم", "Fewer, far bigger enemies"], hp: 2.4, size: 1.45, count: .5, loot: 2},
  swarm: {n: ["زحمة", "Swarm"], say: ["ضعف العدد وصحتهم أقل", "Twice as many, but weaker"], hp: .5, count: 2, loot: .6},
  boom: {n: ["قنابل ماشية", "Walking bombs"], say: ["كل عدو ينفجر إذا مات", "Every enemy explodes when it dies"], boom: 1, loot: 1.2},
  feast: {n: ["يوم الحظ", "Lucky day"], say: ["براميل كثيرة وحظك مضاعف", "Barrels everywhere and double luck"], trees: 8, luck: 2},
  storm: {n: ["عاصفة", "Thunderstorm"], say: ["البرق يضرب الأرض، ابعد عن الدوائر", "Lightning hits the ground, stay out of the circles"], rain: 1.1, loot: 1.3},
  thief: {n: ["ليلة العربات", "Night of carts"], say: ["صيد العربات قبل تهرب بالصناديق", "Catch the carts before they run with the crates"], thief: 7},
  glass: {n: ["زجاج", "Glass"], say: ["ضررك وضررهم مضاعف", "You and they both deal double damage"], hit: 1.6, dmg: 1.6, loot: 1.3},
  elite: {n: ["دورية", "Patrol"], say: ["وحوش كبيرة تدور عليك", "Elites are looking for you"], big: 2, count: .7, loot: 1.2}
}
