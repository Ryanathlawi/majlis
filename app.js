const layers = $$(".art"), fx = $("#fx"), stage = $("#stage"), home = $("#home"), page = $("#page"), keys = {}, held = {}, sel = [0, 0]
const USERS = [{ar: "اللاعب 1", en: "Player 1", c: ["#5b6cff", "#8b5cff"]}, {ar: "اللاعب 2", en: "Player 2", c: ["#ff7a4d", "#d8318f"]}]
const GROUPS = [["", "الكل", "All"], ["mine", "ألعاب ريان", "Made by Ryan"], ["open", "مفتوحة المصدر", "Open source"]]
const ALL = ITEMS.flat()
let tab = 0, layer = 0, user = 0, game = null, fit, phase, lock = 0, drag, last = 0, shown = 0, began = 0, timer, swiped = false, section = 0, armed = false, at = [], chosen
const raw = {}, fingers = new Map
const row = () => ITEMS[tab].length + (tab ? 0 : 1)
const item = () => ITEMS[tab][sel[tab]]
const name = it => pick(it.name)
const mine = k => `u${user}:${k}`
const best = it => store.get(mine("best:" + it.key), 0)
const acts = () => store.get(mine("acts"), {})
const cups = () => store.get(mine("cups"), {})
const avatar = (u = user) => h("span", {className: "av", style: `--c1:${USERS[u].c[0]};--c2:${USERS[u].c[1]}`}, String(u + 1))
const time = ms => ms < 6e4 ? L("أقل من دقيقة", "Under a minute") : ms < 36e5 ? L(`${Math.round(ms / 6e4)} دقيقة`, `${Math.round(ms / 6e4)} min`) : L(`${(ms / 36e5).toFixed(1)} ساعة`, `${(ms / 36e5).toFixed(1)} h`)
const ago = at => !at ? "—" : new Date(at).toDateString() === new Date().toDateString() ? L("اليوم", "Today") : new Date(at).toLocaleDateString(L("ar-SA-u-nu-latn-ca-gregory", "en-GB"), {day: "numeric", month: "short"})

for (const it of ALL) {
  if (it.icon) (it.img = new Image).src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="12 12 56 56" stroke-linecap="round" stroke-linejoin="round">${it.icon}</svg>`)
  if (it.shot) (it.shotImg = new Image).src = it.shot
}
function paint(it, c, w, h, t) {
  if (it.id) ART[it.id](c, w, h, t)
  else if (it.shotImg) shotArt(it, c, w, h, t)
  else projectArt(it, c, w, h, t)
}
function picture(it) {
  if (it.art) return h("img", {src: it.art, alt: "", className: "pic", draggable: false})
  const c = h("canvas", {width: 312, height: 312, className: "pic"}), x = c.getContext("2d")
  if (it.id) paint(it, x, 312, 312, .3)
  else {
    const logo = () => x.drawImage(it.img, 26, 26, 260, 260)
    x.fillStyle = it.c[0]
    x.fillRect(0, 0, 312, 312)
    it.img.complete ? logo() : it.img.addEventListener("load", logo)
  }
  return c
}
function size(c) {
  const r = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(innerWidth * r), hh = Math.round(innerHeight * r)
  if (c.width !== w || c.height !== hh) {
    c.width = w
    c.height = hh
  }
  const x = c.getContext("2d")
  x.setTransform(r, 0, 0, r, 0, 0)
  return x
}

function build() {
  $("#tabs").replaceChildren(...[L("الألعاب", "Games"), L("مشاريعي", "Projects")].map((t, i) => {
    const b = h("button", {onclick: () => setTab(i)}, t)
    b.toggleAttribute("aria-current", i === tab)
    return b
  }))
  const tool = (k, label, fn) => h("button", {className: "round", "aria-label": label, html: icon(k), onclick: e => { sfx.ok(); fn(e.currentTarget) }})
  $("#tools").replaceChildren(tool("search", L("بحث", "Search"), searchPage), tool("gear", L("الإعدادات", "Settings"), () => settings()), h("button", {className: "round", "aria-label": L("الملف الشخصي", "Profile"), onclick: e => { sfx.ok(); userMenu(e.currentTarget) }}, avatar()), h("time", {id: "clock"}))
  const tiles = ITEMS[tab].map((it, i) => h("button", {className: "tile", "aria-label": name(it), onclick: () => tap(i), onfocus: () => choose(i)}, picture(it)))
  if (!tab) tiles.push(h("button", {className: "tile", "aria-label": L("مكتبة الألعاب", "Game Library"), onclick: () => tap(tiles.length - 1), onfocus: () => choose(tiles.length - 1)}, h("span", {html: icon("grid")})))
  $("#track").replaceChildren(...tiles)
  $("#more").innerHTML = icon("dots")
  $("#more").setAttribute("aria-label", L("خيارات", "Options"))
  $("#handle").setAttribute("aria-label", L("مركز التحكم", "Control Center"))
  $("#back").textContent = L("رجوع", "Back")
  $("#menu").innerHTML = icon("pad")
  $("#menu").setAttribute("aria-label", L("مركز التحكم", "Control Center"))
  tick()
  show()
}
function tap(i) {
  if (swiped) return
  if (i === sel[tab] && document.activeElement === $$(".tile")[i] && !fresh) launch()
  choose(i)
  fresh = false
}
let fresh = false
function choose(i) {
  const k = Math.max(0, Math.min(row() - 1, i))
  if (k === sel[tab]) return
  sel[tab] = k
  fresh = true
  setTimeout(() => fresh = false, 250)
  sfx.move()
  show()
}
function show() {
  const it = item(), tiles = $$("#track .tile")
  home.style.setProperty("--i", sel[tab])
  tiles.forEach((b, i) => {
    b.toggleAttribute("aria-current", i === sel[tab])
    b.classList.toggle("past", i < sel[tab])
  })
  const title = it ? name(it) : L("مكتبة الألعاب", "Game Library"), label = $("#label")
  label.replaceChildren(h("bdi", null, title), it ? h("i", null, {mine: "RYAN", open: "WEB", project: "PC"}[it.group]) : "")
  $("h1").textContent = title
  $("#info p").textContent = it ? pick(it.lead) : L(`${ITEMS[0].length} لعبة بانتظارك`, `${ITEMS[0].length} games waiting for you`)
  $("#go").textContent = !it ? L("افتح المكتبة", "Open Library") : it.go ? pick(it.go) : L("العب", "Play")
  $("#more").hidden = !it
  for (const e of [label, ...$("#info").children]) {
    e.style.animation = "none"
    e.offsetWidth
    e.style.animation = ""
  }
  hubCards(it)
  clearTimeout(timer)
  timer = setTimeout(() => {
    layer ^= 1
    layers.forEach((l, i) => l.classList.toggle("on", i === layer))
    layers[layer].item = it
  }, 140)
}
function hubCards(it) {
  if (!it) return $("#hub").replaceChildren()
  const a = acts()[it.key] || {}, won = cups(), stat = (k, v) => h("div", null, h("span", null, k), h("strong", null, v))
  const box = (ic, title, fn, ...kids) => h("button", {className: "box", onclick: () => { sfx.ok(); fn() }}, h("b", null, svg(ic), title), ...kids)
  const got = it.cups?.filter((_, k) => won[it.key + k]).length
  $("#hub").replaceChildren(...[
    box("clock", L("نشاطك", "Your Activity"), profile, h("div", {className: "stats"}, stat(L("وقت اللعب", "Play time"), a.ms ? time(a.ms) : "—"), stat(L("آخر مرة", "Last played"), ago(a.at)), stat(L("التشغيل", "Launches"), a.n || 0))),
    it.cups && box("cup", L("الكؤوس", "Trophies"), trophies, h("div", null, `${Math.round(got / it.cups.length * 100)}%`), h("div", {className: "meter", html: `<i style="width:${got / it.cups.length * 100}%"></i>`}), h("div", {className: "cups", html: [2, 1, 0].map(k => {
      const n = it.cups.filter((x, i) => tier(x, i) === k && won[it.key + i]).length
      return `<span>${cup(k, !n)}${n}</span>`
    }).join("")})),
    box("info", L("نبذة", "About"), () => launch(), h("div", null, pick(it.lead)), it.how && h("small", {style: "margin-top:auto;font-size:1rem"}, L("التحكم ", "Controls "), pick(it.how))),
    box("link", L("التفاصيل", "Details"), () => it.page ? window.open(it.page, "_blank", "noopener") : profile(), h("div", null, L("من صنع ", "Made by "), h("bdi", null, it.by === "Ryan" ? L("ريان الأثلاوي", "Ryan Alathlawi") : it.by)), (it.license || it.tech) && h("div", null, it.license ? L("الترخيص ", "License ") : L("اللغة ", "Language "), h("bdi", null, it.license || it.tech)), it.page && h("small", {style: "margin-top:auto;font-size:1rem"}, L("افتح الصفحة الرسمية", "Open the official page")))
  ].filter(Boolean))
}
function setTab(i) {
  if (i === tab) return
  tab = i
  sfx.move()
  build()
  $$("#tabs button")[i].focus()
}

function userMenu(anchor) {
  menu(anchor, [["user", L("الملف الشخصي", "View Profile"), profile], ["cup", L("الكؤوس", "Trophies"), trophies], ["loop", L("تبديل المستخدم", "Switch User"), users], ["power", L("الطاقة", "Power"), () => powerMenu(anchor)]])
}
function powerMenu(anchor) {
  menu(anchor, [["moon", L("وضع الراحة", "Enter Rest Mode"), () => rest(false)], ["power", L("إيقاف التشغيل", "Turn Off"), () => rest(true)], ["loop", L("إعادة التشغيل", "Restart"), restart]])
}
function rest(off) {
  shut()
  const e = $("#rest")
  e.classList.toggle("off", off)
  $("span", e).textContent = off ? L("اضغط أي زر للتشغيل", "Press any button to turn on") : L("وضع الراحة، اضغط أي زر للرجوع", "Rest mode, press any button to wake")
  push(e, e)
  e.onclick = () => {
    pop(true)
    off ? restart() : users()
  }
}
function shut() {
  if (game) leave()
  while (stack.length > 1) pop(true)
}
function restart() {
  shut()
  const b = $("#boot")
  b.classList.remove("go")
  b.hidden = false
  home.hidden = true
  stack.length = 0
  boot()
}
function boot() {
  const b = $("#boot")
  $("#pad").innerHTML = icon("pad")
  $("#press").textContent = L("اضغط أي زر للبدء", "Press any button to start")
  push(b, b)
  b.onclick = () => {
    if (b.classList.contains("go")) return
    b.classList.add("go")
    sfx.boot()
    setTimeout(() => {
      stack.length = 0
      b.hidden = true
      users()
    }, conf.still ? 200 : 1300)
  }
}
function users() {
  if (game) leave()
  const el = $("#users")
  while (stack.length) pop(true)
  home.hidden = true
  el.replaceChildren(h("h2", null, L("مين يستخدم يد التحكم هذي؟", "Who's using this controller?")), h("div", null, USERS.map((u, i) => h("button", {onclick: () => {
    user = i
    store.set("user", i)
    sfx.ok()
    pop(true)
    tab = 0
    sel[0] = sel[1] = 0
    push(home)
    build()
    $(".tile").focus()
    if (!store.get(mine("acts"))) toast(icon("pad"), L("حيّاك في مجلس ريان", "Welcome to Ryan's Majlis"), matchMedia("(hover:none)").matches ? L("الخط اللي تحت يفتح مركز التحكم", "Tap the bar below for the Control Center") : L("اضغط P لمركز التحكم", "Press P for the Control Center"))
  }}, avatar(i), u[conf.lang]))))
  push(el, $$("button", el)[user])
}

function openPage(title, body, focus) {
  page.replaceChildren(h("div", {className: "top"}, h("button", {className: "round back", "aria-label": L("رجوع", "Back"), html: icon("back"), onclick: () => pop()}), h("h2", null, title)), ...body, h("div", {className: "hints", html: `<span><kbd>Enter</kbd>${L("اختيار", "Select")}</span><span><kbd>Esc</kbd>${L("رجوع", "Back")}</span>`}))
  page.scrollTop = 0
  push(page, focus, () => home.hidden || show())
}
function cell(it) {
  return h("button", {className: "cell", onclick: () => {
    sfx.ok()
    tab = ITEMS[0].includes(it) ? 0 : 1
    sel[tab] = ITEMS[tab].indexOf(it)
    while (stack.length > 1) pop(true)
    build()
    $("#go").focus()
  }}, picture(it), name(it), h("small", null, pick(GROUPS.find(g => g[0] === it.group)?.slice(1) || ["مشروع", "Project"])))
}
function library() {
  let f = ""
  const grid = h("div", {className: "grid"}), bar = h("div", {className: "filters"}), draw = () => {
    grid.replaceChildren(...ITEMS[0].filter(x => !f || x.group === f).map(cell))
    $$("button", bar).forEach((b, i) => b.setAttribute("aria-pressed", GROUPS[i][0] === f))
  }
  bar.append(...GROUPS.map(([k, a, e]) => h("button", {onclick: () => { f = k; sfx.ok(); draw() }}, L(a, e))))
  draw()
  openPage(L("مكتبة الألعاب", "Game Library"), [bar, grid], ".cell")
}
function searchPage() {
  const grid = h("div", {className: "grid"}), input = h("input", {id: "query", type: "search", autocomplete: "off", placeholder: L("ابحث عن لعبة أو مشروع", "Search for a game or project")}), draw = () => {
    const q = input.value.trim().toLowerCase(), found = ALL.filter(x => [...x.name, ...x.lead].join(" ").toLowerCase().includes(q))
    grid.replaceChildren(...(found.length ? found.map(cell) : [h("div", {className: "note"}, L("ما لقينا شي بهالاسم", "Nothing matches that"))]))
  }
  input.oninput = draw
  draw()
  openPage(L("بحث", "Search"), [h("div", {className: "ring"}, input), grid], "#query")
}
const tier = (x, i) => typeof x === "number" ? i : x[0]
function cupRows() {
  const won = cups()
  return ITEMS[0].filter(x => x.cups).flatMap(it => it.cups.map((n, i) => ({it, k: tier(n, i), title: n[1] ? L(n[1], n[2]) : name(it), text: n[1] ? L(n[3], n[4]) : L(`وصّل نتيجتك ${n}`, `Reach a score of ${n}`), at: won[it.key + i]})))
}
function trophies() {
  const all = cupRows(), got = all.filter(x => x.at).length, plat = cups().plat
  const line = (k, at, title, sub) => h("button", {className: "line"}, h("span", {style: "flex:none", html: cup(k, !at)}), h("span", null, title, h("small", null, sub)), h("em", null, at ? ago(at) : L("مقفل", "Locked")))
  openPage(L("الكؤوس", "Trophies"), [h("div", {className: "me"}, avatar(), h("div", null, h("h3", null, `${Math.round(got / all.length * 100)}%`), L(`${got} من ${all.length} كأس`, `${got} of ${all.length} trophies`))),
    h("div", {className: "list"}, line(3, plat, L("سيد المجلس", "Master of the Majlis"), L("اجمع كل الكؤوس", "Earn every other trophy")), all.map(x => line(x.k, x.at, x.title, `${name(x.it)}${L("، ", ", ")}${x.text}`)))], ".line")
}
function profile() {
  const a = acts(), list = ALL.filter(x => a[x.key]).sort((x, y) => a[y.key].at - a[x.key].at), total = Object.values(a).reduce((n, x) => n + x.ms, 0), got = cupRows().filter(x => x.at).length
  openPage(L("الملف الشخصي", "Profile"), [h("div", {className: "me"}, avatar(), h("div", null, h("h3", null, USERS[user][conf.lang]), L(`${got} كؤوس، ووقت اللعب ${total ? time(total) : "صفر"}`, `${got} trophies, ${total ? time(total) : "no"} play time`))),
    list.length ? h("div", {className: "list"}, list.map(it => {
      const pic = picture(it)
      pic.style.cssText = "width:3.6rem;height:3.6rem;border-radius:.6rem"
      return h("button", {className: "line", onclick: () => cell(it).onclick()}, pic, h("span", null, name(it), h("small", null, ago(a[it.key].at))), h("em", null, time(a[it.key].ms)))
    })) : h("div", {className: "note"}, L("ما لعبت شي للحين، ارجع واختر لك لعبة", "Nothing played yet, go back and pick a game"))], list.length ? ".line" : ".back")
}
function settings(at = section, focus) {
  section = at
  const save = () => {
    store.set("conf", conf)
    apply()
  }
  const flip = (k, t, sub) => {
    const b = h("button", {className: "line", role: "switch", "aria-checked": conf[k], onclick: () => {
      conf[k] = !conf[k]
      b.setAttribute("aria-checked", conf[k])
      save()
      sfx.ok()
    }}, h("span", null, t, sub && h("small", null, sub)), h("i", {className: "sw"}))
    return b
  }
  const act = (t, value, fn) => h("button", {className: "line", onclick: e => { fn(e.currentTarget); sfx.ok() }}, h("span", null, t), h("em", null, value))
  const text = html => h("div", {className: "note", html})
  const volume = d => e => {
    conf.vol = Math.max(0, Math.min(10, conf.vol + d))
    save()
    $$(".vol").forEach(x => x.textContent = conf.vol)
  }
  const pads = [...navigator.getGamepads?.() || []].filter(Boolean)
  const S = [
    ["sound", L("الصوت", "Sound"), () => [flip("sfx", L("أصوات التنقل", "Navigation sounds")), flip("music", L("موسيقى الرئيسية", "Home screen music")), act(L("ارفع الصوت", "Volume up"), h("b", {className: "vol"}, conf.vol), volume(1)), act(L("وطّي الصوت", "Volume down"), h("b", {className: "vol"}, conf.vol), volume(-1))]],
    ["screen", L("الشاشة", "Screen"), () => [act(L("ملء الشاشة", "Full screen"), "", () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.()), flip("dust", L("الجزيئات المتحركة", "Floating particles")), flip("still", L("تقليل الحركة", "Reduce motion"))]],
    ["globe", L("اللغة", "Language"), () => [["ar", "العربية"], ["en", "English"]].map(([k, t]) => act(t, conf.lang === k ? L("مختارة", "Selected") : "", () => {
      conf.lang = k
      save()
      build()
      settings(2, k === "ar" ? 0 : 1)
    }))],
    ["user", L("المستخدمون", "Users"), () => [act(L("تبديل المستخدم", "Switch user"), USERS[user][conf.lang], users), act(L("الملف الشخصي", "Profile"), "", profile)]],
    ["pad", L("الملحقات", "Accessories"), () => [act(L("يد التحكم", "Controller"), pads.length ? L("متصلة", "Connected") : L("اضغط أي زر فيها", "Press any button on it"), () => settings(4, 0)), text(`<kbd>→</kbd><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd> ${L("تنقّل", "Navigate")}`), text(`<kbd>Enter</kbd> ${L("اختيار", "Select")}`), text(`<kbd>Esc</kbd> ${L("رجوع", "Back")}`), text(`<kbd>P</kbd> ${L("مركز التحكم", "Control Center")}`), text(L("اللاعب الأول بالأسهم وEnter، والثاني بـ WASD وSpace، والثالث والرابع بيد تحكم", "Player one uses the arrows and Enter, player two WASD and Space, players three and four use controllers"))]],
    ["disk", L("التخزين", "Storage"), () => [act(L("حجم حفظك", "Your saved data"), (store.size(`u${user}:`) / 1024).toFixed(1) + " KB", () => {}), act(armed ? L("متأكد؟ اضغط مرة ثانية", "Sure? Press again") : L("امسح حفظ هذا المستخدم", "Delete this user's saves"), "", () => {
      if (armed) store.drop(`u${user}:`)
      armed = !armed
      settings(5, 1)
    })]],
    ["info", L("حول", "About"), () => [text(L("مجلس ريان، من تصميم وبرمجة ريان الأثلاوي", "Ryan's Majlis, designed and built by Ryan Alathlawi")), text(L("واجهة استعراضية غير تجارية مستوحاة من PS5، وما لها علاقة بشركة Sony", "A non-commercial showcase inspired by the PS5 interface, not affiliated with Sony")), text(L("كل لعبة مفتوحة المصدر تفتح من موقع صاحبها، واسمه وترخيصه في صفحتها", "Each open source game loads from its author's site, with credit and license on its page")), act(L("حساب ريان في GitHub", "Ryan on GitHub"), "", () => window.open("https://github.com/Ryanathlawi", "_blank", "noopener"))]]
  ]
  if (at !== 5) armed = false
  const left = h("div", {className: "list"}, S.map(([ic, t], i) => {
    const b = h("button", {className: "line", onclick: () => { sfx.ok(); settings(i, 0) }}, svg(ic), h("span", null, t))
    $(".ic", b).style.flex = "none"
    b.toggleAttribute("aria-current", i === at)
    return b
  }))
  const right = h("div", {className: "list"}, S[at][2]())
  const target = focus === undefined ? left.children[at] : $$("button", right)[focus] || left.children[at]
  openPage(L("الإعدادات", "Settings"), [h("div", {className: "split"}, left, right)], target)
}

function control() {
  if (top_()?.el.id === "cc") return pop()
  if (["boot", "users", "rest", "pop"].includes(top_()?.el.id)) return
  const a = acts(), recent = ITEMS[0].filter(x => a[x.key]).sort((x, y) => a[y.key].at - a[x.key].at).slice(0, 3), got = cupRows()
  const jump = fn => () => {
    if (game) leave()
    while (stack.length > 1) pop(true)
    fn?.()
  }
  const card = (title, fn, ...kids) => h("button", {className: "box", onclick: () => { sfx.ok(); fn() }}, h("b", null, title), ...kids)
  const dock = (k, label, fn, inner) => {
    const b = h("button", {className: "round", "aria-label": label, onclick: e => { sfx.ok(); fn(e.currentTarget) }}, inner || svg(k), h("span", null, label))
    return b
  }
  const toggle = (k, on, off, a1, a2) => dock(conf[k] ? on : off, conf[k] ? a1 : a2, () => {
    conf[k] = !conf[k]
    store.set("conf", conf)
    pop(true)
    control()
    $(`#cc [data-k=${k}]`).focus()
  })
  const tag = (b, k) => (b.dataset.k = k, b)
  $("#cc").replaceChildren(
    h("div", {className: "cards"}, recent.map(it => card(name(it), jump(() => cell(it).onclick()), picture(it))),
      card(L("الكؤوس", "Trophies"), jump(trophies), h("div", null, L(`${got.filter(x => x.at).length} من ${got.length}`, `${got.filter(x => x.at).length} of ${got.length}`)), h("div", {className: "meter", html: `<i style="width:${got.filter(x => x.at).length / got.length * 100}%"></i>`})),
      card(L("مكتبة الألعاب", "Game Library"), jump(library), h("div", null, L(`${ITEMS[0].length} لعبة`, `${ITEMS[0].length} games`)))),
    h("div", {className: "dock"},
      dock("home", L("الرئيسية", "Home"), jump(() => $("#track .tile[aria-current]").focus())),
      dock("bell", L("الإشعارات", "Notifications"), b => {
        const won = got.filter(x => x.at).sort((x, y) => y.at - x.at).slice(0, 5)
        menu(b, won.length ? won.map(x => [cup(x.k), x.title, jump(trophies), L(`كأس ${CUPS[x.k][0]}`, `${CUPS[x.k][1]} trophy`)]) : [["bell", L("ما فيه إشعارات", "No notifications")]])
      }),
      tag(toggle("sfx", "sound", "mute", L("الأصوات شغالة", "Sounds on"), L("الأصوات مقفلة", "Sounds off")), "sfx"),
      tag(toggle("music", "music", "mute", L("الموسيقى شغالة", "Music on"), L("الموسيقى مقفلة", "Music off")), "music"),
      dock("pad", L("الملحقات", "Accessories"), jump(() => settings(4, 0))),
      dock("gear", L("الإعدادات", "Settings"), jump(() => settings(0))),
      dock("", USERS[user][conf.lang], b => userMenu(b), avatar()),
      dock("power", L("الطاقة", "Power"), powerMenu)))
  $("#cc").onclick = e => e.target === $("#cc") && pop()
  push($("#cc"), ".dock button")
}

function track() {
  const it = game.item, a = acts(), x = a[it.key] || {n: 0, ms: 0}
  x.ms += Date.now() - began
  x.at = Date.now()
  x.n++
  a[it.key] = x
  store.set(mine("acts"), a)
}
function launch() {
  const it = item()
  if (!it) {
    sfx.ok()
    return library()
  }
  sfx.ok()
  if (it.embed) return external(it.embed)
  if (!it.id) return window.open(it.url, "_blank", "noopener")
  began = Date.now()
  push($("#play"))
  if (MENU[it.id]) return menuCard()
  reset()
  card(name(it), pick(it.lead), [[L("ابدأ", "Start"), begin]])
}
const load = k => store.get(mine(item().id + ":" + k))
const save = (k, v) => store.set(mine(item().id + ":" + k), v)
const pads = () => [...navigator.getGamepads?.() || []].filter(Boolean)
function menuCard(path = []) {
  const it = item(), m = MENU[it.id](path, {load, pads: pads().length})
  at = path
  phase = "menu"
  game = {item: it, score: ""}
  fit = {W: 960, H: 600}
  $("#score").textContent = $("#best").textContent = ""
  card(name(it), pick(m.text), m.picks.map(p => [pick(p.label), () => {
    sfx.ok()
    if (p.go) return menuCard(p.go)
    chosen = p.opt
    reset()
    begin()
  }, p.sub && pick(p.sub) || "", p]), m)
}
function reset() {
  const it = item(), [W, H] = innerHeight > innerWidth ? [600, 840] : [960, 600], big = !!MENU[it.id]
  fit = {W, H, big}
  if (big) frameFit()
  game = GAMES[it.id]({W, H, beep, keys, view: fit, ctl, award, opt: chosen, load, save, L, chime: sfx.cup})
  game.item = it
  phase = "wait"
  hud()
}
function frameFit() {
  const s = Math.min(innerHeight / 600, innerWidth / 480)
  Object.assign(fit, {s, x: 0, y: 0, W: innerWidth / s, H: innerHeight / s})
}
function ctl(i, n) {
  const k = (...a) => a.some(x => raw[x]) ? 1 : 0, o = {x: 0, y: 0, a: 0, up: 0}, list = pads(), p = list[i - Math.min(2, Math.max(0, n - list.length))]
  if (i === 0) {
    o.x += k("ArrowRight") - k("ArrowLeft")
    o.y += k("ArrowDown") - k("ArrowUp")
    o.a |= k("Enter", "Numpad0", "Slash")
    o.up |= k("ArrowUp")
    for (const f of fingers.values()) {
      if (f.x0 < innerWidth / 2) {
        o.x += Math.abs(f.x - f.x0) > 10 ? (f.x - f.x0) / 44 : 0
        o.y += Math.abs(f.y - f.y0) > 10 ? (f.y - f.y0) / 44 : 0
      } else o.a = 1
    }
  }
  if (i === 1 || n === 1) {
    o.x += k("KeyD") - k("KeyA")
    o.y += k("KeyS") - k("KeyW")
    o.a |= k("Space")
    o.up |= k("KeyW")
  }
  if (p) {
    const b = j => p.buttons[j]?.pressed ? 1 : 0, d = v => Math.abs(v || 0) > .25 ? v : 0
    o.x += d(p.axes[0]) + b(15) - b(14)
    o.y += d(p.axes[1]) + b(13) - b(12)
    o.a |= b(0) | b(2) | b(7)
  }
  o.x = clamp(o.x, -1, 1)
  o.y = clamp(o.y, -1, 1)
  return o
}
function external(src) {
  const f = $("#frame"), it = item()
  began = Date.now()
  push($("#play"))
  game = {ext: true, item: it}
  phase = "ext"
  $("#card").hidden = stage.hidden = true
  f.hidden = false
  f.removeAttribute("sandbox")
  f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-forms")
  f.onload = () => f.focus()
  f.src = src
  $("#score").textContent = ""
  $("#best").textContent = name(it)
}
function card(title, text, picks, {grid, now} = {}) {
  $("#card").hidden = false
  $("#card h2").textContent = title
  $("#card p").textContent = text
  $("#picks").className = grid ? "lv" : ""
  $("#picks").replaceChildren(...picks.map(([label, fn, sub, p]) => h("button", {onclick: fn, disabled: !!p?.off}, label, sub && h("small", null, sub), p?.note && !p.off && h("small", null, p.note), p?.stars >= 0 && h("span", {className: "stars", html: [1, 2, 3].map(i => `<i class="${i <= p.stars ? "on" : ""}"></i>`).join("")}))))
  ;($("#picks").children[now || 0] || $("#picks button")).focus({preventScroll: true})
}
function begin() {
  if (phase === "over") {
    if (performance.now() < lock) return
    reset()
  }
  phase = "run"
  $("#card").hidden = true
  document.activeElement.blur()
  beep(640, .1)
}
function finish() {
  const r = game.result
  if (r) {
    phase = "over"
    lock = performance.now() + 450
    if (!r.win) beep(180, .3)
    return card(r.title, r.text, [r.next && [L("التالي", "Next"), () => {
      if (performance.now() < lock) return
      chosen = r.next
      begin()
    }], [L("مرة ثانية", "Play again"), begin], [L("القائمة", "Menu"), () => performance.now() > lock && menuCard(at)]].filter(Boolean))
  }
  const it = game.item, record = game.score > best(it)
  phase = "over"
  lock = performance.now() + 450
  if (record) store.set(mine("best:" + it.key), game.score)
  hud()
  beep(180, .3)
  card(record ? L("رقم جديد", "New record") : L("خلصت", "Game over"), L(`جمعت ${game.score}`, `You scored ${game.score}`), [[L("مرة ثانية", "Play again"), begin]])
}
function hud() {
  const it = game.item
  $("#score").textContent = shown = game.score
  if (fit.big) return $("#best").textContent = ""
  $("#best").textContent = L("أفضل نتيجة ", "Best ") + best(it)
  it.cups.forEach((n, i) => game.score >= n && award(i))
}
function award(i) {
  const it = game.item, won = cups(), x = it.cups[i], k = tier(x, i)
  if (won[it.key + i]) return
  won[it.key + i] = Date.now()
  store.set(mine("cups"), won)
  sfx.cup()
  toast(cup(k), x[1] ? L(x[1], x[2]) : L(`كأس ${CUPS[k][0]}`, `${CUPS[k][1]} trophy`), `${name(it)}${L("، كأس ", ", ")}${CUPS[k][conf.lang === "ar" ? 0 : 1]}`)
  if (won.plat || !cupRows().every(x => x.at)) return
  won.plat = Date.now()
  store.set(mine("cups"), won)
  toast(cup(3), L("كأس بلاتينية", "Platinum trophy"), L("سيد المجلس", "Master of the Majlis"))
}
function leave() {
  track()
  if (game.ext) {
    $("#frame").onload = null
    $("#frame").src = "about:blank"
    $("#frame").hidden = true
    stage.hidden = false
  }
  game = null
  while (stack.some(l => l.el.id === "play")) pop(true)
  show()
}

function steer(x, y) {
  const t = top_()?.el
  if (t?.id === "play" && phase === "run") return game.dir?.(x, y)
  if (t?.id === "boot" || t?.id === "rest") return t.click()
  const a = document.activeElement
  if (a.id === "query" && x) return
  if (t === home && a.classList.contains("tile")) {
    if (x) {
      const i = sel[tab] + x * (root.dir === "rtl" ? -1 : 1)
      return $$("#track .tile")[i]?.focus({preventScroll: true})
    }
    return (y > 0 ? $("#go") : $("#tabs [aria-current]")).focus({preventScroll: true})
  }
  if (t === home && y > 0 && a.closest("header") || t === home && y < 0 && a.closest("#acts")) return $("#track .tile[aria-current]").focus({preventScroll: true})
  if (t === home && y < 0 && a.closest("#hub")) return $("#go").focus({preventScroll: true})
  const n = nearest(x, y)
  if (!n || n === a) return
  n.focus({preventScroll: true})
  n.scrollIntoView({block: "nearest", inline: "nearest", behavior: conf.still ? "auto" : "smooth"})
  sfx.move()
}
function act() {
  const t = top_()?.el
  if (t?.id === "play" && phase === "run") return game.act?.()
  const a = document.activeElement
  if (t?.contains(a) && a.matches("button,a")) a.click()
  else focusable()[0]?.focus()
}
function goBack() {
  const t = top_()?.el.id
  if (t === "play") {
    sfx.back()
    if (phase === "menu" && at.length) menuCard([])
    else if (fit?.big && !game.ext && phase !== "menu") menuCard(at)
    else leave()
  } else if (["page", "cc", "pop"].includes(t)) pop()
  else if (t === "home") $("#track .tile[aria-current]").focus({preventScroll: true})
}
home.addEventListener("focusin", e => home.classList.toggle("down", !!e.target.closest("#hub")))

const DIR = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}
const WASD = {KeyA: "ArrowLeft", KeyD: "ArrowRight", KeyW: "ArrowUp", KeyS: "ArrowDown"}
addEventListener("gamepadconnected", () => phase === "menu" && top_()?.el.id === "play" && menuCard(at))
addEventListener("keydown", e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return
  raw[e.code] = 1
  const typing = document.activeElement.id === "query", k = typing ? e.code : WASD[e.code] || e.code, running = game && phase === "run" && top_()?.el.id === "play"
  keys[k] = 1
  if (DIR[k]) {
    if (typing && DIR[k][0]) return
    e.preventDefault()
    if (!e.repeat || !running) steer(...DIR[k])
  } else if (k === "Escape" || k === "Backspace" && !typing) {
    e.preventDefault()
    goBack()
  } else if (typing) return
  else if (k === "KeyP" || k === "Home") control()
  else if (k === "Tab") return
  else if (!e.repeat && (k === "Enter" || k === "Space")) {
    e.preventDefault()
    act()
  } else if (["boot", "rest"].includes(top_()?.el.id)) top_().el.click()
})
addEventListener("keyup", e => raw[e.code] = keys[WASD[e.code] || e.code] = 0)
addEventListener("blur", () => {
  for (const k in keys) keys[k] = 0
  for (const k in raw) raw[k] = 0
  fingers.clear()
})

const local = e => (e.clientX - fit.x) / fit.s
stage.addEventListener("pointerdown", e => {
  drag = [e.clientX, e.clientY]
  if (e.pointerType === "touch") fingers.set(e.pointerId, {x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY})
  if (phase !== "run") return
  if (game.tap) return game.tap(e.clientX / fit.s, e.clientY / fit.s)
  game.act?.()
  game.move?.(local(e))
})
stage.addEventListener("pointermove", e => {
  Object.assign(fingers.get(e.pointerId) || {}, {x: e.clientX, y: e.clientY})
  if (phase !== "run" || fit.big) return
  game.move?.(local(e))
  if (!drag || game.act) return
  const x = e.clientX - drag[0], y = e.clientY - drag[1]
  if (Math.hypot(x, y) < 26) return
  Math.abs(x) > Math.abs(y) ? game.dir?.(Math.sign(x), 0) : game.dir?.(0, Math.sign(y))
  drag = game.item.id === "double" ? null : [e.clientX, e.clientY]
})
let from
home.addEventListener("pointerdown", e => {
  swiped = false
  from = e.target.closest("#hub") ? null : [e.clientX, e.clientY]
})
home.addEventListener("pointermove", e => {
  if (!from || !e.buttons) return
  const x = e.clientX - from[0], y = e.clientY - from[1]
  if (Math.abs(x) > 46 && Math.abs(x) > Math.abs(y)) {
    swiped = true
    choose(sel[tab] + Math.sign(x) * (root.dir === "rtl" ? 1 : -1))
    from = [e.clientX, e.clientY]
  } else if (Math.abs(y) > 60) {
    swiped = true
    from = null
    home.classList.toggle("down", y < 0 && !!item())
  }
})
home.addEventListener("wheel", e => {
  if (e.target.closest("#row")) return choose(sel[tab] + Math.sign(e.deltaY || e.deltaX))
  home.classList.toggle("down", e.deltaY > 0 && !!item())
}, {passive: true})
addEventListener("pointercancel", e => fingers.delete(e.pointerId))
addEventListener("pointerup", e => {
  fingers.delete(e.pointerId)
  drag = from = null
  setTimeout(() => swiped = false, 50)
})

$("#go").onclick = launch
$("#more").onclick = e => {
  const it = item()
  sfx.ok()
  menu(e.currentTarget, [["pad", it.go ? pick(it.go) : L("العب", "Play"), launch], it.page && ["link", L("الصفحة الرسمية", "Official page"), () => window.open(it.page, "_blank", "noopener")], it.cups && ["cup", L("الكؤوس", "Trophies"), trophies], it.id && !MENU[it.id] && ["trash", L("صفّر أفضل نتيجة", "Reset best score"), () => { store.set(mine("best:" + it.key), 0); show() }]].filter(Boolean))
}
$("#back").onclick = goBack
$("#menu").onclick = $("#handle").onclick = () => { sfx.ok(); control() }
const tick = () => $("#clock") && ($("#clock").textContent = new Date().toLocaleTimeString(L("ar-SA-u-nu-latn", "en-US"), {hour: "numeric", minute: "2-digit"}))
setInterval(tick, 5000)
setInterval(() => ambient(!!game && !fit?.big), 7000)

function gamepad(now) {
  const p = [...navigator.getGamepads?.() || []].find(Boolean)
  if (!p) return
  const b = i => p.buttons[i]?.pressed
  const s = {ArrowLeft: b(14) || p.axes[0] < -.5, ArrowRight: b(15) || p.axes[0] > .5, ArrowUp: b(12) || p.axes[1] < -.5, ArrowDown: b(13) || p.axes[1] > .5, ok: b(0), back: b(1), prev: b(4), next: b(5), ps: b(16) || b(8)}
  const inside = game?.ext && top_()?.el.id === "play", running = game && phase === "run" && top_()?.el.id === "play"
  for (const k in s) {
    const was = held[k]
    if (!s[k]) {
      if (was && DIR[k]) keys[k] = 0
      held[k] = 0
      continue
    }
    if (was && !(DIR[k] && !running && now > was)) continue
    held[k] = now + (was ? 130 : 380)
    if (k === "ps") control()
    else if (inside || running && fit.big && k === "back") continue
    else if (DIR[k]) {
      keys[k] = 1
      steer(...DIR[k])
    } else if (k === "ok") act()
    else if (k === "back") goBack()
    else if (top_()?.el === home) setTab(k === "next" ? 1 : 0)
  }
}

const DUST = Array.from({length: 110}, () => ({x: Math.random(), y: Math.random(), r: .5 + Math.random() ** 3 * 2.6, v: .2 + Math.random(), p: Math.random() * TAU}))
function backdrop(c, w, hh, t) {
  const blue = document.body.classList.contains("blue"), gold = top_()?.el.id === "boot"
  c.clearRect(0, 0, w, hh)
  if (blue || !layers[layer].item) {
    const a = Math.min(1, w / 1100)
    for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) {
      c.beginPath()
      for (let x = 0; x <= w + 14; x += 14) {
        const u = x / w
        c.lineTo(x, hh * (k ? .74 : .58) + Math.sin(u * 4.6 + t * .24 + k * 2.4) * hh * .06 * a + (i - 9) * (4 + Math.sin(u * 3.8 - t * .2 + k) * 6) * a + Math.sin(u * 10 + t * .4 + i * .1) * 4)
      }
      c.strokeStyle = `rgba(${k ? "170,130,255" : "130,180,255"},${i % 6 ? .1 : .28})`
      c.lineWidth = 1
      c.stroke()
    }
  }
  if (!conf.dust) return
  for (const d of DUST) {
    const x = (d.x + t * .004 * d.v) % 1 * w, y = ((d.y - t * .006 * d.v) % 1 + 1) % 1 * hh, a = (.25 + .35 * Math.sin(t * d.v + d.p)) * (blue ? 1 : .55)
    if (a > 0) disc(c, x, y, d.r, gold ? `rgba(255,205,130,${a})` : `rgba(210,225,255,${a})`)
  }
}
function frame(now) {
  const dt = Math.min(.033, (now - last) / 1000), w = innerWidth, hh = innerHeight, t = conf.still ? 1 : now / 1000
  last = now
  gamepad(now)
  requestAnimationFrame(frame)
  if (game?.ext) return
  if (game) {
    if (phase === "run" && top_()?.el.id === "play") {
      game.step(dt)
      if (shown !== game.score) hud()
      if (game.over) finish()
    }
    const c = size(stage)
    if (phase === "menu") return ART[game.item.id](c, w, hh, t)
    if (fit.big) {
      frameFit()
      c.save()
      c.scale(fit.s, fit.s)
      game.draw(c, now / 1000)
      c.restore()
      return
    }
    const head = 70, s = Math.min((w - 24) / fit.W, (hh - head - 20) / fit.H)
    Object.assign(fit, {s, x: (w - fit.W * s) / 2, y: head + (hh - head - 12 - fit.H * s) / 2})
    ART[game.item.id](c, w, hh, t, true)
    c.fillStyle = "rgba(0,0,0,.5)"
    c.fillRect(0, 0, w, hh)
    c.save()
    c.translate(fit.x, fit.y)
    c.scale(s, s)
    game.draw(c, now / 1000)
    c.restore()
    return
  }
  const it = layers[layer].item
  if (!document.body.classList.contains("blue") && !home.hidden) {
    const c = size(layers[layer])
    c.clearRect(0, 0, w, hh)
    if (it) paint(it, c, w, hh > w ? hh * .7 : hh, t)
    else {
      c.fillStyle = "#0b1a5e"
      sky(c, w, hh, "#060a2e", "#14307f", "#0b0a2c")
    }
  }
  backdrop(size(fx), w, hh, t)
}
function apply() {
  root.lang = conf.lang
  root.dir = L("rtl", "ltr")
  root.classList.toggle("still", conf.still)
  document.title = L("مجلس ريان", "Ryan's Majlis")
  if (master) master.gain.value = conf.vol / 6
}
user = store.get("user", 0)
apply()
Promise.all([400, 600, 700].map(w => document.fonts.load(w + " 20px Plex", "س2"))).finally(() => {
  boot()
  requestAnimationFrame(frame)
})
