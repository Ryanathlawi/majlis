const layers = $$(".art"), fx = $("#fx"), stage = $("#stage"), home = $("#home"), page = $("#page"), keys = {}, held = {}, sel = [0, 0]
const GROUPS = [["", "الكل", "All"], ["horror", "رعب", "Horror"], ["story", "قصص", "Stories"], ["party", "مع الربع", "With friends"], ["mind", "ألغاز ورواقة", "Puzzles and calm"], ["live", "بث مباشر", "Live stream"]]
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
const cupWord = n => L(["بدون كؤوس", "كأس واحد", "كأسين"][n] || `${n} ${n < 11 ? "كؤوس" : "كأس"}`, `${n} ${n === 1 ? "trophy" : "trophies"}`)
const me = () => store.get("me", {})
const myName = () => me().name || L("بدون اسم", "No name")
const avatar = () => h("span", {className: "av"}, h("img", {src: me().pic || FACES.pic(FACES.list[me().face] ? me().face : "najm"), alt: "", draggable: false}))
const time = ms => ms < 6e4 ? L("أقل من دقيقة", "Under a minute") : ms < 36e5 ? L(`${Math.round(ms / 6e4)} دقيقة`, `${Math.round(ms / 6e4)} min`) : L(`${(ms / 36e5).toFixed(1)} ساعة`, `${(ms / 36e5).toFixed(1)} h`)
const ago = at => !at ? "—" : new Date(at).toDateString() === new Date().toDateString() ? L("اليوم", "Today") : new Date(at).toLocaleDateString(L("ar-SA-u-nu-latn-ca-gregory", "en-GB"), {day: "numeric", month: "short"})

for (const it of ALL) {
  if (it.icon) Object.assign(it.img = new Image, {onload: () => wake()}).src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="12 12 56 56" stroke-linecap="round" stroke-linejoin="round">${it.icon}</svg>`)
  if (it.group === "mine") it.art = `assets/c/${it.key}-s.webp`
}
const wide = it => it.coverImg ||= Object.assign(new Image, {onload: () => {
  behind.sign = ""
  wake()
}, src: `assets/c/${it.key}.webp`})
const footage = Object.assign(document.createElement("video"), {muted: true, loop: true, playsInline: true, preload: "auto"})
const moves = it => !!it && it.group !== "project"
function film(it) {
  if (footage.it !== it) {
    footage.it = it
    clearTimeout(footage.late)
    footage.removeAttribute("src")
    footage.load()
    footage.late = setTimeout(() => {
      footage.src = `assets/c/${it.key}.mp4`
      footage.play().catch(() => {})
    }, 250)
  } else if (footage.paused && footage.readyState > 1) footage.play().catch(() => {})
  return footage.readyState > 1 ? footage : wide(it)
}
function paint(it, c, w, h, t) {
  if (it.group === "project") return projectArt(it, c, w, h, t)
  if (it.live) return it.live(c, w, h, t, w > h * 1.2 ? w * side(.32) : w / 2)
  c.fillStyle = it.c[0]
  c.fillRect(0, 0, w, h)
  cover(t === 1 ? wide(it) : film(it), c, w, h, t)
}
function picture(it) {
  if (it.art) return h("img", {src: it.art, alt: "", className: "pic", draggable: false})
  const c = h("canvas", {width: 312, height: 312, className: "pic"}), x = c.getContext("2d")
  const logo = () => x.drawImage(it.img, 26, 26, 260, 260)
  x.fillStyle = it.c[0]
  x.fillRect(0, 0, 312, 312)
  it.img.complete ? logo() : it.img.addEventListener("load", logo)
  return c
}
const behind = document.createElement("canvas")
function size(c, most = 6e6) {
  const r = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(most / innerWidth / innerHeight)), w = Math.round(innerWidth * r), hh = Math.round(innerHeight * r)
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
  $("#tools").replaceChildren(tool("search", L("بحث", "Search"), searchPage), tool("gear", L("الإعدادات", "Settings"), () => settings()), h("button", {className: "round", "aria-label": L("الملف الشخصي", "Profile"), onclick: e => { sfx.ok(); userMenu(e.currentTarget) }}, avatar(), h("i")), h("time", {id: "clock"}))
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
    wake()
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
    box("link", L("التفاصيل", "Details"), profile, h("div", null, L("من صنع ", "Made by "), h("bdi", null, it.by === "Ryan" ? L("ريان الأثلاوي", "Ryan Alathlawi") : it.by)), (it.license || it.tech) && h("div", null, it.license ? L("الترخيص ", "License ") : L("اللغة ", "Language "), h("bdi", null, it.license || it.tech)))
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
  menu(anchor, [["user", L("الملف الشخصي", "View Profile"), profile], ["cup", L("الكؤوس", "Trophies"), trophies], ["loop", L("غيّر اسمك وصورتك", "Change name and picture"), () => users(true)], ["power", L("الطاقة", "Power"), () => powerMenu(anchor)]])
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
let asked = 0
const giving = () => SUPPORT || location.protocol === "file:"
function support() {
  const stay = h("button", {className: "stay", onclick: () => pop()}, L("ادخل إيوان", "Go to Iwan")), say = L("ادعمني", "Support me")
  $("#pop").replaceChildren(h("div", {className: "give", role: "dialog", "aria-label": L("ادعم المطور", "Support the developer")}, h("img", {src: "assets/c/rahaf.webp", alt: ""}), h("h2", null, L("ادعم المطور", "Support the developer")),
    h("p", null, L("أنا ريان، وكل لعبة في إيوان مجانية. إذا انبسطت فيها، دعمك يساعدني أسوي ألعاب أكثر وأحسن", "I am Ryan, and every game in Iwan is free. If you enjoy them, your support helps me make more and better ones")),
    h("div", {className: "acts"}, SUPPORT ? h("a", {href: SUPPORT, target: "_blank", rel: "noopener noreferrer", onclick: () => { sfx.ok() }}, say) : h("button", {className: "to", onclick: () => toast(icon("info"), L("الرابط ما انحط للحين", "No link yet"), L("يشتغل الزر بعد ما ينضاف رابط الدعم", "The button works once the support link is added"))}, say), stay)))
  $("#pop").onclick = e => { if (e.target === $("#pop")) pop() }
  push($("#pop"), stay)
}
function restart() {
  shut()
  asked = 0
  const b = $("#boot")
  b.classList.remove("go")
  b.hidden = false
  home.hidden = true
  stack.length = 0
  boot()
}
function boot() {
  const b = $("#boot")
  $("#pad").innerHTML = `<img src="assets/c/iwan.webp" alt="">${L("إيوان", "Iwan")}`
  $("#press").textContent = L("اضغط أي زر للبدء", "Press any button to start")
  push(b, b)
  b.onclick = () => {
    if (b.classList.contains("go")) return
    b.classList.add("go")
    sfx.boot()
    tune("home")
    setTimeout(() => {
      stack.length = 0
      b.hidden = true
      users()
    }, conf.still ? 200 : 1300)
  }
}
function users(edit) {
  if (game) leave()
  const el = $("#users")
  while (stack.length) pop(true)
  home.hidden = true
  el.className = ""
  el.classList.toggle("new", !me().name || !!edit)
  const known = me().name && !edit, hour = new Date().getHours(), part = hour < 12 && hour > 3 ? L("صباح الخير", "Good morning") : L("مساء الخير", "Good evening")
  const hail = h("h1"), under = h("p"), greet = () => hail.textContent = name.value.trim() ? L(`${part} يا ${name.value.trim()}`, `${part}, ${name.value.trim()}`) : part
  const enter = () => {
    if (el.classList.contains("in")) return
    store.set("me", {...me(), name: name.value.trim()})
    sfx.ok()
    el.className = "in"
    hail.textContent = name.value.trim() ? L(`حيّ الله ${name.value.trim()}`, `Welcome, ${name.value.trim()}`) : L("حيّ الله من جانا", "Welcome")
    under.textContent = L("إيوان بيتك", "Make yourself at home")
    setTimeout(() => {
      pop(true)
      tab = 0
      sel[0] = sel[1] = 0
      push(home)
      build()
      $(".tile").focus()
      if (!store.get(mine("acts"))) toast(icon("pad"), L("حيّاك في إيوان", "Welcome to Iwan"), matchMedia("(hover:none)").matches ? L("الخط اللي تحت يفتح مركز التحكم", "Tap the bar below for the Control Center") : L("اضغط P لمركز التحكم", "Press P for the Control Center"))
      if (giving() && !asked++) support()
    }, conf.still ? 700 : 1900)
  }
  const name = h("input", {id: "name", type: "text", maxLength: 18, autocomplete: "off", value: me().name || "", placeholder: L("اكتب اسمك", "Type your name"), "aria-label": L("اسمك", "Your name"), oninput: () => greet(), onkeydown: e => {
    if (e.key !== "Enter" || e.isComposing) return
    e.preventDefault()
    e.stopPropagation()
    enter()
  }})
  const file = h("input", {type: "file", accept: "image/*", hidden: true, onchange: async () => {
    try {
      const m = await createImageBitmap(file.files[0]), c = h("canvas", {width: 256, height: 256}), k = Math.min(m.width, m.height)
      c.getContext("2d").drawImage(m, (m.width - k) / 2, (m.height - k) / 2, k, k, 0, 0, 256, 256)
      face({pic: c.toDataURL("image/jpeg", .86)})
    } catch { toast(icon("info"), L("ما قدرنا نفتح الصورة", "That picture did not open"), L("جرّب صورة JPG أو PNG", "Try a JPG or PNG")) }
    file.value = ""
  }})
  const photo = h("div", {className: "photo"}), faces = h("div", {className: "faces", role: "group", "aria-label": L("صورة الحساب", "Profile picture")})
  const face = to => {
    if (to) store.set("me", {...me(), pic: undefined, ...to})
    photo.replaceChildren(avatar())
    $$("button", faces).forEach(b => b.setAttribute("aria-pressed", String(b.value === (me().pic ? "own" : me().face || "najm"))))
  }
  faces.append(...Object.entries(FACES.list).map(([k, f]) => h("button", {value: k, title: pick(f.n), "aria-label": pick(f.n), onclick: () => { sfx.ok(); face({face: k}) }}, h("img", {src: FACES.pic(k), alt: "", draggable: false}))),
    h("button", {value: "own", title: L("صورة من جهازك", "Your own picture"), "aria-label": L("صورة من جهازك", "Your own picture"), onclick: () => file.click()}, svg("plus")))
  face()
  greet()
  const a = acts(), lastOne = ITEMS[0].filter(x => a[x.key]).sort((x, y) => a[y.key].at - a[x.key].at)[0]
  under.textContent = known ? lastOne ? L(`آخر لعبة لعبتها ${pick(lastOne.name)}`, `You last played ${pick(lastOne.name)}`) : L("نوّر إيوان", "Good to see you") : L("اختر صورتك واكتب اسمك", "Pick a picture and type your name")
  const go = h("button", {className: "enter", onclick: enter}, L("ادخل", "Enter"))
  el.replaceChildren(photo, hail, under, ...(known ? [go, h("button", {className: "edit", onclick: () => { sfx.ok(); users(true) }}, L("غيّر اسمك وصورتك", "Change name and picture"))] : [faces, file, h("div", {className: "ring"}, name), go, h("small", null, L("اسمك وصورتك يبقون في جهازك بس", "Your name and picture stay on this device"))]))
  push(el, me().name || matchMedia("(hover:none)").matches ? go : name)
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
  }}, picture(it), name(it), h("small", null, pick(GROUPS.find(g => g[0] === it.kind)?.slice(1) || ["مشروع", "Project"])))
}
function library() {
  let f = ""
  const grid = h("div", {className: "grid"}), bar = h("div", {className: "filters"}), draw = () => {
    grid.replaceChildren(...ITEMS[0].filter(x => !f || x.kind === f).map(cell))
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
    h("div", {className: "list"}, line(3, plat, L("سيد الإيوان", "Lord of the Iwan"), L("اجمع كل الكؤوس", "Earn every other trophy")), all.map(x => line(x.k, x.at, x.title, `${name(x.it)}${L("، ", ", ")}${x.text}`)))], ".line")
}
function profile() {
  const a = acts(), list = ALL.filter(x => a[x.key]).sort((x, y) => a[y.key].at - a[x.key].at), total = Object.values(a).reduce((n, x) => n + x.ms, 0), got = cupRows().filter(x => x.at).length
  openPage(L("الملف الشخصي", "Profile"), [h("div", {className: "me"}, avatar(), h("div", null, h("h3", null, myName()), cupWord(got) + L(`، ووقت اللعب ${total ? time(total) : "صفر"}`, `, ${total ? time(total) : "no"} play time`))),
    list.length ? h("div", {className: "list"}, list.map(it => {
      const pic = picture(it)
      pic.style.cssText = "width:3.6rem;height:3.6rem;border-radius:.6rem"
      return h("button", {className: "line", onclick: () => cell(it).onclick()}, pic, h("span", null, name(it), h("small", null, ago(a[it.key].at))), h("em", null, time(a[it.key].ms)))
    })) : h("div", {className: "note"}, L("ما لعبت شي للحين، ارجع واختر لك لعبة", "Nothing played yet, go back and pick a game"))], list.length ? ".line" : ".back")
}
const save_ = () => {
  store.set("conf", conf)
  apply()
}
function slider(k, t, sub, names) {
  const word = () => names ? pick(names[conf[k]]) : conf[k], out = h("em", null, word()), max = names ? names.length - 1 : 10, fill = el => el.style.setProperty("--p", conf[k] / max * 100 + "%")
  return h("label", {className: "line slide"}, h("span", null, t, sub && h("small", null, sub)), h("input", {type: "range", min: 0, max, value: conf[k], style: `--p:${conf[k] / max * 100}%`, oninput: e => {
    conf[k] = +e.target.value
    fill(e.target)
    out.textContent = word()
    save_()
    sfx.move()
  }}), out)
}
function flip(k, t, sub) {
  const b = h("button", {className: "line", role: "switch", "aria-checked": conf[k], onclick: () => {
    conf[k] = !conf[k]
    b.setAttribute("aria-checked", conf[k])
    save_()
    sfx.ok()
  }}, h("span", null, t, sub && h("small", null, sub)), h("i", {className: "sw"}))
  return b
}
function settings(at = section, focus) {
  section = at
  const act = (t, value, fn) => h("button", {className: "line", onclick: e => { fn(e.currentTarget); sfx.ok() }}, h("span", null, t), h("em", null, value))
  const text = html => h("div", {className: "note", html})
  const pads = [...navigator.getGamepads?.() || []].filter(Boolean)
  const S = [
    ["sound", L("الصوت", "Sound"), () => [flip("sfx", L("أصوات التنقل", "Navigation sounds")), flip("music", L("الموسيقى", "Music")), slider("vol", L("الصوت العام", "Master volume")), slider("mus", L("صوت الموسيقى", "Music volume")), slider("fx", L("صوت المؤثرات", "Effects volume")), slider("voice", L("صوت الكلام", "Voice volume"))]],
    ["screen", L("الشاشة", "Screen"), () => [act(L("ملء الشاشة", "Full screen"), "", () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.()), flip("live", L("خلفية متحركة", "Moving background"), L("شكلها أحلى بس تثقّل الجهاز", "Prettier, but heavier on your device")), flip("still", L("تقليل الحركة", "Reduce motion"))]],
    ["globe", L("اللغة", "Language"), () => [["ar", "العربية"], ["en", "English"]].map(([k, t]) => act(t, conf.lang === k ? L("مختارة", "Selected") : "", () => {
      conf.lang = k
      save_()
      build()
      settings(2, k === "ar" ? 0 : 1)
    }))],
    ["user", L("ملفك", "You"), () => [act(L("اسمك وصورتك", "Name and picture"), myName(), () => users(true)), act(L("الملف الشخصي", "Profile"), "", profile)]],
    ["pad", L("الملحقات", "Accessories"), () => [act(L("يد التحكم", "Controller"), pads.length ? L("متصلة", "Connected") : L("اضغط أي زر فيها", "Press any button on it"), () => settings(4, 0)), text(`<kbd>→</kbd><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd> ${L("تنقّل", "Navigate")}`), text(`<kbd>Enter</kbd> ${L("اختيار", "Select")}`), text(`<kbd>Esc</kbd> ${L("رجوع", "Back")}`), text(`<kbd>P</kbd> ${L("مركز التحكم", "Control Center")}`), text(L("اللاعب الأول بالأسهم وEnter، والثاني بـ WASD وSpace، والثالث والرابع بيد تحكم", "Player one uses the arrows and Enter, player two WASD and Space, players three and four use controllers"))]],
    ["disk", L("التخزين", "Storage"), () => [act(L("حجم حفظك", "Your saved data"), (store.size(`u${user}:`) / 1024).toFixed(1) + " KB", () => {}), act(armed ? L("متأكد؟ اضغط مرة ثانية", "Sure? Press again") : L("امسح كل تقدمك", "Delete all progress"), "", () => {
      if (armed) {
        store.drop(`u${user}:`)
        myArt().then(all => shelf(s => all.forEach(a => s.delete(a.id)))).catch(() => {})
      }
      armed = !armed
      settings(5, 1)
    })]],
    ["info", L("حول", "About"), () => [giving() && act(L("ادعم المطور", "Support the developer"), "", support), act(L("تحديث النظام", "System Update"), ver ? L(`الإصدار ${ver}`, `Version ${ver}`) : "", () => news(true)), install && act(L("ثبّت إيوان على الكمبيوتر", "Install Iwan on this computer"), "", () => install.prompt().then(() => install = null)), text(L("إيوان، من تصميم وبرمجة ريان الأثلاوي", "Iwan, designed and built by Ryan Alathlawi")), text(L("واجهة استعراضية غير تجارية مستوحاة من PS5، وما لها علاقة بشركة Sony", "A non-commercial showcase inspired by the PS5 interface, not affiliated with Sony")), text(L("كل الألعاب هنا من صنعنا، وتشتغل بدون تحميل", "Every game here is our own and plays without installing anything")), text(L("موسيقى الألعاب من OpenGameArt برخصة CC0، من Emma_MA وCleytonKauffman وRandomMind وAdiutorium وcynicmusic وTsorthan Grove وSubspaceAudio وyd", "Game music from OpenGameArt under CC0, by Emma_MA, CleytonKauffman, RandomMind, Adiutorium, cynicmusic, Tsorthan Grove, SubspaceAudio and yd")), text(L("الأجسام من MakeHuman برخصة CC0، والأصوات العربية من Habibi-TTS برخصة CC BY-NC-SA 4.0، والإنقليزية من Kokoro برخصة Apache 2.0", "Bodies from MakeHuman under CC0, Arabic voices from Habibi-TTS under CC BY-NC-SA 4.0, English voices from Kokoro under Apache 2.0")), act(L("حساب ريان في GitHub", "Ryan on GitHub"), "", () => window.open("https://github.com/Ryanathlawi", "_blank", "noopener"))]]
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
  if (patching) return
  if (top_()?.el.id === "cc") return pop()
  if (["boot", "users", "rest", "pop", "hold"].includes(top_()?.el.id)) return
  document.exitPointerLock?.()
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
    tune()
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
      dock("", myName(), b => userMenu(b), avatar()),
      dock("power", L("الطاقة", "Power"), powerMenu)))
  $("#cc").onclick = e => e.target === $("#cc") && pop()
  push($("#cc"), ".dock button")
}

function track(it = game.item) {
  const a = acts(), x = a[it.key] || {n: 0, ms: 0}
  x.ms += Date.now() - began
  x.at = Date.now()
  x.n++
  a[it.key] = x
  store.set(mine("acts"), a)
}
const HEAVY = it => it.kind === "horror" || !!SHOWS[it.id] && !SHOWS[it.id].flat
function hardware() {
  const gl = h("canvas").getContext("webgl2", {failIfMajorPerformanceCaveat: true})
  if (!gl) return false
  const d = gl.getExtension("WEBGL_debug_renderer_info"), n = gl.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : gl.RENDERER)
  gl.getExtension("WEBGL_lose_context")?.loseContext()
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)
}
function needGpu() {
  const a = navigator.userAgent, kind = /Mobi|Android|iPhone|iPad/.test(a) ? "phone" : /Firefox/.test(a) ? "firefox" : /Edg\//.test(a) ? "edge" : /OPR\//.test(a) ? "opera" : /Chrome/.test(a) ? "chrome" : "other", link = kind + "://settings/system"
  const steps = {
    phone: [[L("حدّث المتصفح وقفّل التطبيقات المفتوحة، وإذا ما اشتغلت افتحها من الكمبيوتر", "Update the browser and close other apps, and if it still fails open the game on a computer")]],
    firefox: [[L("افتح إعدادات Firefox، وانزل لقسم Performance في صفحة General", "Open Firefox settings and scroll to Performance on the General page")], [L("شيل الصح من Use recommended performance settings", "Untick Use recommended performance settings")], [L("حط صح على Use hardware acceleration when available", "Tick Use hardware acceleration when available")]],
    other: [[L("افتح إعدادات المتصفح ودوّر على Hardware acceleration وشغّله", "Open the browser settings, look for Hardware acceleration and turn it on")]]
  }[kind] || [[L("انسخ الرابط هذا وافتحه في تبويب جديد", "Copy this address and open it in a new tab"), link], [L("شغّل خيار Use graphics acceleration when available", "Turn on Use graphics acceleration when available")]]
  if (kind !== "phone") steps.push([L("قفّل المتصفح وافتحه من جديد، وارجع للعبة", "Close the browser, open it again and come back to the game")])
  openPage(L("تسريع كرت الشاشة مقفل", "Hardware acceleration is off"), [h("div", {className: "note"}, L("اللعبة هذي ثقيلة وتحتاج كرت الشاشة، والمتصفح الحين ما يستخدمه. شغّله بهالخطوات", "This game is heavy and needs your graphics card, and the browser is not using it right now. Turn it on like this")),
    h("div", {className: "list"}, steps.map(([t, url], i) => h("button", {className: "line", onclick: () => url && navigator.clipboard?.writeText(url).then(() => toast(icon("link"), L("انتسخ الرابط", "Address copied"), url)).catch(() => {})}, h("b", null, i + 1), h("span", null, t, url && h("small", {dir: "ltr", style: "user-select:text"}, url)), url && h("em", null, L("انسخ", "Copy")))), h("button", {className: "line", onclick: () => { pop(true); launch() }}, svg("loop"), h("span", null, L("جرّب مرة ثانية", "Try again"))))], ".line")
}
function pause() {
  if (!playing()) return
  const heavy = HEAVY(game.item)
  game.hush?.(.15)
  voice.hold(1)
  $("#hold").replaceChildren(h("div", null, h("p", {className: "of"}, name(game.item)), h("h2", null, L("وقفة", "Paused")), h("div", {className: "list"},
    h("button", {className: "line", onclick: () => pop()}, svg("pad"), h("span", null, L("كمّل اللعب", "Resume"))),
    h("h3", null, L("الصوت", "Sound")), slider("vol", L("الصوت العام", "Master volume")), slider("mus", L("الموسيقى", "Music")), slider("fx", L("المؤثرات", "Effects")), slider("voice", L("الحوار", "Dialogue")),
    game.item.id === "scrap" && [h("h3", null, L("الكاميرا", "Camera")), flip("map", L("كاميرا ثابتة", "Fixed camera"), L("تشوف الماب كامل قدامك والكاميرا ما تتحرك", "See the whole map while the camera stays still")), h("button", {className: "line", onclick: () => { sfx.ok(); SCRAP.hands.open() }}, svg("pad"), h("span", null, L("التحكم", "Controls"), h("small", null, L("الكيبورد والماوس واليد", "Keyboard, mouse and controller"))))],
    heavy && [h("h3", null, L("الشاشة والتحكم", "Display and controls")), slider("light", L("الإضاءة", "Brightness"), L("زيدها إذا ما تشوف شي", "Raise it if you cannot see")), game.look && [slider("sens", L("سرعة الماوس", "Look speed")), flip("invert", L("اعكس فوق وتحت", "Invert up and down"))], slider("gfx", L("الجرافيكس", "Graphics"), L("وطّيها إذا اللعبة تقطّع", "Lower it if the game stutters"), [["تلقائي", "Auto"], ["خفيف", "Low"], ["متوسط", "Medium"], ["عالي", "High"]]), game.look && slider("text", L("حجم الترجمة", "Subtitle size"))],
    h("button", {className: "line", onclick: () => { const b = fit.big; pop(true); b ? menuCard(at) : leave() }}, svg("back"), h("span", null, fit.big ? L("ارجع للقائمة", "Back to the menu") : L("اطلع من اللعبة", "Leave the game")))), h("div", {className: "keys"}, [["Esc", L("كمّل", "Resume")], ["Enter", L("اختيار", "Select")], ["↑ ↓", L("تنقّل", "Move")]].map(([k, t]) => h("span", null, h("kbd", null, k), t)))))
  $("#hold").scrollTop = 0
  push($("#hold"), ".line", () => {
    voice.hold(0)
    wake()
    if (phase === "run" && game?.look && !matchMedia("(hover:none)").matches) stage.requestPointerLock?.()?.catch?.(() => {})
  })
  document.exitPointerLock?.()
}
function launch() {
  const it = item()
  if (!it) {
    sfx.ok()
    return library()
  }
  sfx.ok()
  if (it.key === "paint") return gallery()
  if (!it.id) return window.open(it.url, "_blank", "noopener")
  if (HEAVY(it) && !hardware()) return needGpu()
  began = Date.now()
  voice.load(it.id)
  push($("#play"))
  $("#play").dataset.game = it.id
  tune(it.id)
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
  game?.close?.()
  document.exitPointerLock?.()
  game = {item: it, score: ""}
  fit = {W: 960, H: 600}
  wake()
  $("#score").textContent = $("#best").textContent = ""
  card(name(it), pick(m.text), m.picks.map(p => [pick(p.label), () => {
    sfx.ok()
    if (p.run) return p.run()
    if (p.go) return menuCard(p.go)
    chosen = p.opt
    reset()
    begin()
  }, p.sub && pick(p.sub) || "", p]), m)
}
function reset() {
  game?.close?.()
  voice.hush()
  const it = item(), [W, H] = innerHeight > innerWidth ? [600, 840] : [960, 600], big = !!MENU[it.id]
  fit = {W, H, big}
  if (big) frameFit()
  game = GAMES[it.id]({W, H, beep, keys, view: fit, ctl, award, opt: chosen, load, save, L, chime: sfx.cup, raw})
  game.item = it
  voice.load(it.id)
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
function card(title, text, picks, {grid, now, look} = {}) {
  $("#card").hidden = false
  $("#card").className = phase === "menu" ? look || "side" : ""
  $("#card h2").textContent = title
  $("#card p").textContent = text
  $("#picks").className = grid ? grid > 1 ? "lv big" : "lv" : ""
  $("#picks").replaceChildren(...picks.map(([label, fn, sub, p]) => h("button", {onclick: fn, disabled: !!p?.off}, label, sub && h("small", null, sub), p?.note && !p.off && h("small", null, p.note), p?.stars >= 0 && h("span", {className: "stars", html: [1, 2, 3].map(i => `<i class="${i <= p.stars ? "on" : ""}"></i>`).join("")}))))
  ;[...$("#picks").children].forEach((b, i) => b.style.setProperty("--i", i))
  ;($("#picks").children[now || 0] || $("#picks button")).focus({preventScroll: true})
}
addEventListener("pointermove", e => {
  const s = document.documentElement.style
  s.setProperty("--ry", (e.clientX / innerWidth - .5) * -7 + "deg")
  s.setProperty("--rx", (e.clientY / innerHeight - .5) * 5 + "deg")
})
$("#picks").addEventListener("pointermove", e => e.target.closest("button")?.focus({preventScroll: true}))
addEventListener("focusin", e => {
  if (!e.target.closest?.("#card.main")) return
  const r = e.target.getBoundingClientRect()
  document.documentElement.style.setProperty("--rx", ((r.top + r.height / 2) / innerHeight - .5) * 6 + "deg")
})
function begin() {
  if (phase === "over") {
    if (performance.now() < lock) return
    reset()
  }
  phase = "run"
  if (touchy() && (game.look || game.item.id === "rahaf" || SHOWS[game.item.id])) {
    const side = () => innerHeight > innerWidth && toast(icon("pad"), L("لف الجوال بالعرض", "Turn your phone sideways"), L("اللعبة أوضح كذا", "This game looks better that way"))
    Promise.resolve(document.fullscreenElement || root.requestFullscreen?.()).then(() => screen.orientation?.lock?.("landscape")).catch(() => {}).then(() => setTimeout(side, 600))
  }
  $("#card").hidden = true
  document.activeElement.blur()
  wake()
  beep(640, .1)
}
function finish() {
  document.exitPointerLock?.()
  const r = game.result
  if (r) {
    phase = "over"
    lock = performance.now() + 450
    if (!r.win) beep(180, .3)
    wake()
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
  card(record ? L("رقم جديد", "New record") : L("خلصت", "Game over"), L(`جمعت ${game.score}`, `You scored ${game.score}`), [[L("مرة ثانية", "Play again"), begin], MENU[it.id] && [L("القائمة", "Menu"), () => performance.now() > lock && menuCard(at)]].filter(Boolean))
}
function hud() {
  const it = game.item
  $("#score").textContent = shown = game.score
  if (it.kind === "live" || fit.big && !SHOWS[it.id] || typeof it.cups[0] !== "number") return $("#best").textContent = ""
  $("#best").textContent = L("أفضل نتيجة ", "Best ") + best(it)
  it.cups.forEach((n, i) => game.score >= n && award(i))
}
function award(i, it = game.item) {
  const won = cups(), x = it.cups[i], k = tier(x, i)
  if (won[it.key + i]) return
  won[it.key + i] = Date.now()
  store.set(mine("cups"), won)
  sfx.cup()
  toast(cup(k), x[1] ? L(x[1], x[2]) : L(`كأس ${CUPS[k][0]}`, `${CUPS[k][1]} trophy`), `${name(it)}${L("، كأس ", ", ")}${CUPS[k][conf.lang === "ar" ? 0 : 1]}`)
  if (won.plat || !cupRows().every(x => x.at)) return
  won.plat = Date.now()
  store.set(mine("cups"), won)
  toast(cup(3), L("كأس بلاتينية", "Platinum trophy"), L("سيد الإيوان", "Lord of the Iwan"))
}
function leave() {
  track()
  tune("home")
  voice.hush()
  game.close?.()
  document.exitPointerLock?.()
  game = null
  while (stack.some(l => l.el.id === "play")) pop(true)
  show()
}

function steer(x, y) {
  const t = top_()?.el
  if (t?.id === "play" && phase === "run") return game.dir?.(x, y)
  if (t?.id === "boot" || t?.id === "rest") return t.click()
  const a = document.activeElement
  if (a.matches("input") && x) {
    if (a.type !== "range") return
    a[x * (root.dir === "rtl" ? -1 : 1) > 0 ? "stepUp" : "stepDown"]()
    return a.dispatchEvent(new Event("input"))
  }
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
  if (patching) return
  const t = top_()?.el.id
  if (t === "draw") return pop()
  if (t === "lair") return top_().el.back?.()
  if (t === "play") {
    sfx.back()
    if (phase === "menu" && at.length) menuCard([])
    else if (phase === "run") game.back?.() || pause()
    else if (fit?.big && phase !== "menu") menuCard(at)
    else leave()
  } else if (["page", "cc", "pop", "hold"].includes(t)) pop()
  else if (t === "home") $("#track .tile[aria-current]").focus({preventScroll: true})
}
home.addEventListener("focusin", e => home.classList.toggle("down", !!e.target.closest("#hub")))

const DIR = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}
const WASD = {KeyA: "ArrowLeft", KeyD: "ArrowRight", KeyW: "ArrowUp", KeyS: "ArrowDown"}
addEventListener("gamepadconnected", () => phase === "menu" && top_()?.el.id === "play" && menuCard(at))
addEventListener("keydown", e => {
  if (e.code === "F9" && location.protocol === "file:" && game?.demo) return e.preventDefault(), game.demo()
  if (e.ctrlKey || e.altKey || e.metaKey) return
  if (playing() && game.type && e.key !== "Escape" && !DIR[e.code] && game.type(e)) return e.preventDefault()
  raw[e.code] = 1
  const typing = document.activeElement.matches("input"), k = typing ? e.code : WASD[e.code] || e.code, running = game && phase === "run" && top_()?.el.id === "play"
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

const local = e => (e.clientX - fit.x) / fit.s, spotOf = e => [local(e), (e.clientY - fit.y) / fit.s]
stage.addEventListener("pointerdown", e => {
  drag = [e.clientX, e.clientY]
  if (e.pointerType === "touch") fingers.set(e.pointerId, {x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY})
  if (phase !== "run") return
  if (game.drag) {
    stage.setPointerCapture(e.pointerId)
    return game.drag(e.type, ...spotOf(e))
  }
  if (game.look) {
    const t = e.pointerType === "touch"
    if (game.tap(...spotOf(e), t)) return fingers.delete(e.pointerId)
    if (t) return
    if (document.pointerLockElement === stage) return game.act()
    return stage.requestPointerLock?.()?.catch?.(() => {})
  }
  if (game.tap) return game.tap(...spotOf(e))
  game.act?.()
  game.move?.(local(e))
})
stage.addEventListener("pointermove", e => {
  const f = fingers.get(e.pointerId)
  if (f && phase === "run" && game.look && f.x0 > innerWidth / 2) game.look((e.clientX - f.x) * 3.2, (e.clientY - f.y) * 3.2)
  Object.assign(f || {}, {x: e.clientX, y: e.clientY})
  if (phase !== "run") return
  if (game.look) return document.pointerLockElement === stage && game.look(e.movementX, e.movementY)
  if (game.drag) return game.drag(e.type, ...spotOf(e))
  if (fit.big) return
  game.move?.(local(e))
  if (!drag || game.act) return
  const x = e.clientX - drag[0], y = e.clientY - drag[1]
  if (Math.hypot(x, y) < 26) return
  Math.abs(x) > Math.abs(y) ? game.dir?.(Math.sign(x), 0) : game.dir?.(0, Math.sign(y))
  drag = game.item.id === "double" ? null : [e.clientX, e.clientY]
})
document.addEventListener("pointerlockchange", () => document.pointerLockElement || game?.look && pause())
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
  if (phase === "run") game?.drag?.(e.type, ...spotOf(e))
  fingers.delete(e.pointerId)
  drag = from = null
  setTimeout(() => swiped = false, 50)
})

$("#go").onclick = launch
$("#more").onclick = e => {
  const it = item()
  sfx.ok()
  menu(e.currentTarget, [["pad", it.go ? pick(it.go) : L("العب", "Play"), launch], it.cups && ["cup", L("الكؤوس", "Trophies"), trophies], it.id && !MENU[it.id] && ["trash", L("صفّر أفضل نتيجة", "Reset best score"), () => { store.set(mine("best:" + it.key), 0); show() }]].filter(Boolean))
}
$("#back").onclick = goBack
$("#menu").onclick = $("#handle").onclick = () => { sfx.ok(); control() }
const tick = () => $("#clock") && ($("#clock").textContent = new Date().toLocaleTimeString(L("ar-SA-u-nu-latn", "en-US"), {hour: "numeric", minute: "2-digit"}))
setInterval(tick, 5000)

function gamepad(now) {
  const p = [...navigator.getGamepads?.() || []].find(Boolean)
  if (!p) return
  const b = i => p.buttons[i]?.pressed
  const s = game?.item?.id === "scrap" ? SCRAP.hands.pad() : {ArrowLeft: b(14) || p.axes[0] < -.5, ArrowRight: b(15) || p.axes[0] > .5, ArrowUp: b(12) || p.axes[1] < -.5, ArrowDown: b(13) || p.axes[1] > .5, ok: b(0), back: b(1), prev: b(4), next: b(5), ps: b(16) || b(8), start: b(9)}
  const running = game && phase === "run" && top_()?.el.id === "play"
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
    else if (k === "start") top_()?.el.id === "hold" ? pop() : pause()
    else if (["pause", "cam", "roll", "go", "lock"].includes(k)) SCRAP.hands.press(k)
    else if (running && fit.big && k === "back") continue
    else if (DIR[k]) {
      keys[k] = 1
      steer(...DIR[k])
    } else if (k === "ok") act()
    else if (k === "back") goBack()
    else if (top_()?.el === home) setTab(k === "next" ? 1 : 0)
  }
}

const DUST = Array.from({length: 110}, () => ({x: Math.random(), y: Math.random(), r: .5 + Math.random() ** 3 * 2.6, v: .2 + Math.random(), p: Math.random() * TAU}))
const HALL = Object.assign(new Image, {onload: () => wake(), src: "assets/c/hall.webp"})
const gate = () => stack.some(l => ["boot", "users"].includes(l.el.id))
function backdrop(c, w, hh, t) {
  const blue = document.body.classList.contains("blue")
  if (gate()) return GATE.draw(c, w, hh, t)
  c.clearRect(0, 0, w, hh)
  if (!conf.live) return
  for (const d of DUST) {
    const x = (d.x + t * .004 * d.v) % 1 * w, y = ((d.y - t * .006 * d.v) % 1 + 1) % 1 * hh, a = (.25 + .35 * Math.sin(t * d.v + d.p)) * (blue ? 1 : .55)
    if (a > 0) disc(c, x, y, d.r, `rgba(255,214,150,${a})`)
  }
}
let drawn = "", pending = 0, ticket = 0
const playing = () => game && phase === "run" && top_()?.el.id === "play"
function wake() {
  clearTimeout(pending)
  cancelAnimationFrame(ticket)
  ticket = requestAnimationFrame(frame)
}
function frame(now) {
  const live = playing()
  if (live && now - last < 12) return ticket = requestAnimationFrame(frame)
  const dt = Math.min(.033, (now - last) / 1000)
  last = now
  gamepad(now)
  clearTimeout(pending)
  cancelAnimationFrame(ticket)
  if (playing() || alive() && phase === "menu" && SHOWS[game?.item.id]) ticket = requestAnimationFrame(frame)
  else if (alive()) pending = setTimeout(wake, 30)
  else if (pads().length) pending = setTimeout(wake, 40)
  scene(now / 1000, live && playing() ? dt : 0)
}
const alive = () => !conf.still && (game ? phase === "menu" && moves(game.item) : conf.live || moves(layers[layer]?.item))
function scene(now, dt) {
  const w = innerWidth, hh = innerHeight, moving = alive()
  if (dt) {
    game.step(dt)
    if (shown !== game.score) hud()
    if (game.over) finish()
  }
  const it = game ? game.item : layers[layer].item, blue = document.body.classList.contains("blue"), sign = [w, hh, devicePixelRatio, it?.key, layer, blue, gate(), phase, !!game, home.hidden, it?.coverImg?.complete, HALL.complete, it?.img?.complete, conf.lang, conf.light, conf.text].join()
  if (!dt && !moving && sign === drawn) return
  drawn = sign
  const t = moving ? now : 1
  if (!moving) footage.pause()
  if (game) {
    const c = size(stage, game.sharp || (it.id === "rahaf" ? 8.3e6 : 3.7e6))
    if (phase === "menu") {
      if (SHOWS[it.id]?.draw(c, w, hh, now)) return
      c.clearRect(0, 0, w, hh)
      return it.live && w > hh * 1.2 ? it.live(c, w, hh, t, w * side(.17)) : paint(it, c, w, hh > w ? hh * .6 : hh, t)
    }
    if (fit.big) {
      frameFit()
      c.save()
      c.scale(fit.s, fit.s)
      game.draw(c, now)
      c.restore()
      return
    }
    const head = 70, s = Math.min((w - 24) / fit.W, (hh - head - 20) / fit.H)
    Object.assign(fit, {s, x: (w - fit.W * s) / 2, y: head + (hh - head - 12 - fit.H * s) / 2})
    if (behind.sign !== it.key + w + "," + hh) {
      const q = size(behind)
      paint(it, q, w, hh, 1)
      q.fillStyle = "rgba(0,0,0,.5)"
      q.fillRect(0, 0, w, hh)
      behind.sign = it.key + w + "," + hh
    }
    c.drawImage(behind, 0, 0, w, hh)
    c.save()
    c.translate(fit.x, fit.y)
    c.scale(s, s)
    game.draw(c, now)
    c.restore()
    return
  }
  if (!blue && !home.hidden) {
    const c = size(layers[layer])
    c.clearRect(0, 0, w, hh)
    if (it) paint(it, c, w, hh > w ? hh * .7 : hh, t)
    else cover(HALL, c, w, hh, t, .5)
  }
  backdrop(size(fx), w, hh, t)
}
addEventListener("resize", wake)
addEventListener("gamepadconnected", wake)
document.addEventListener("visibilitychange", () => {
  tune()
  if (!document.hidden) wake()
})
function apply() {
  root.lang = conf.lang
  root.dir = L("rtl", "ltr")
  root.classList.toggle("still", conf.still)
  document.title = L("إيوان", "Iwan")
  if (master) master.gain.value = conf.vol / 6
  tune()
  wake()
}
let ver = "", install = null, patching = false
addEventListener("beforeinstallprompt", e => { e.preventDefault(); install = e })
const SHOTLONG = 2600
function slides(r) {
  const box = h("figure", {className: "reel"}), text = h("figcaption"), all = r.shots || []
  let n = 0
  const turn = async first => {
    if (first !== 1 && !box.getClientRects().length) return
    const s = all[n++ % all.length], img = h("img", {src: `assets/news/${s.id}-${L("ar", "en")}.webp`, alt: ""}), old = $$("img", box)
    await img.decode().catch(() => {})
    if (img.naturalWidth) {
      text.replaceChildren(h("strong", null, pick(s.n)), h("span", null, pick(s.say)))
      box.append(img, text)
      setTimeout(() => old.forEach(x => x.remove()), 700)
    }
    setTimeout(turn, SHOTLONG)
  }
  if (all.length) turn(1)
  return box
}
function briefing(r, title, lead, ...acts) {
  const log = r.log || [{n: ["الجديد", "New"], ar: r.ar, en: r.en}]
  openPage(title, [h("div", {className: "news"}, h("div", null, slides(r), h("p", null, lead), h("div", {className: "acts"}, acts)),
    h("div", {className: "log"}, log.map(g => h("section", null, h("h3", null, pick(g.n)), h("ul", null, g[L("ar", "en")].map(t => h("li", null, t)))))))], ".news .line")
}
const choice = (ic, t, fn) => h("button", {className: "line", onclick: fn}, svg(ic), h("span", null, t))
function upgrade(r) {
  briefing(r, L("تحديث النظام", "System Update"), L(`الإصدار ${r.v} جاهز`, `Version ${r.v} is ready`), choice("loop", L("حدّث الحين", "Update Now"), () => patch(r)), choice("clock", L("بعدين", "Later"), () => pop()))
}
function whatsNew(r) {
  if (home.hidden || stack.length !== 1 || game) return setTimeout(whatsNew, 600, r)
  briefing(r, L(`وش الجديد في ${r.v}`, `What's new in ${r.v}`), L("تم التحديث، وهذي كل التفاصيل", "Update complete, here is everything in it"), choice("info", L("تمام", "Got it"), () => pop()))
}
async function patch(r) {
  const el = $("#patch"), bar = h("i"), num = h("strong", null, "0%"), state = h("span"), say = h("p"), wait = ms => new Promise(f => setTimeout(f, ms))
  const line = h("div", {className: "bar"}, bar)
  line.setAttribute("role", "progressbar")
  line.setAttribute("aria-label", L("تقدم التحديث", "Update progress"))
  const show = v => {
    bar.style.width = v + "%"
    num.textContent = Math.floor(v) + "%"
    line.setAttribute("aria-valuenow", Math.floor(v))
  }
  patching = true
  el.replaceChildren(r.shots ? slides(r) : h("img", {src: "assets/c/iwan.webp", alt: ""}), h("h2", null, L(`تحديث إيوان إلى ${r.v}`, `Updating Iwan to ${r.v}`)), line, h("div", {className: "row"}, state, num), say)
  say.textContent = L("لا تسكّر التطبيق لين يخلص التحديث", "Keep the app open until the update finishes")
  if (top_()?.el !== el) push(el)
  show(0)
  try {
    const load = async u => {
      const x = await fetch(u, {cache: "reload"})
      if (!x.ok) throw x.status
      return x
    }
    const doc = new DOMParser().parseFromString(await (await load("index.html")).text(), "text/html")
    const left = [...new Set(["./", "manifest.json", ...$$("script[src],link[href]", doc).map(x => x.getAttribute("src") || x.getAttribute("href"))])], all = left.length
    let done = 0
    const worker = async () => {
      while (left.length) {
        await Promise.all([load(left.shift()).then(x => x.arrayBuffer()), wait(Math.max(3000, (r.shots?.length || 0) * SHOTLONG) * 3 / all)])
        if (!patching) return
        state.textContent = L(`تنزيل الملفات، ${++done} من ${all}`, `Downloading files, ${done} of ${all}`)
        show(done / all * 100)
      }
    }
    await Promise.all([worker(), worker(), worker()])
    state.textContent = L("خلص التحديث، ويعيد التشغيل", "Update complete, restarting")
    sfx.ok()
    await wait(1100)
    location.reload()
  } catch {
    patching = false
    state.textContent = L("وقف التحديث", "Update stopped")
    say.textContent = L("انقطع الاتصال، وإيوان للحين شغال على إصداره القديم", "The connection dropped. Iwan is still running on the old version")
    const again = h("button", {className: "line", onclick: () => patch(r)}, svg("loop"), h("span", null, L("جرّب مرة ثانية", "Try Again")))
    el.append(again, h("button", {className: "line", onclick: () => pop()}, svg("clock"), h("span", null, L("بعدين", "Later"))))
    again.focus()
  }
}
async function news(ask) {
  if (!location.protocol.startsWith("http")) return
  try {
    const r = await (await fetch("version.json", {cache: "no-store"})).json()
    if (!ver) {
      ver = r.v
      const seen = store.get("ver")
      store.set("ver", r.v)
      if (seen && seen !== r.v) whatsNew(r)
    } else if (r.v !== ver && (ask || !home.hidden && page.hidden)) upgrade(r)
    else if (ask) briefing(r, L("تحديث النظام", "System Update"), L(`إيوان محدّث، والإصدار ${ver}`, `Iwan is up to date, version ${ver}`), choice("info", L("تمام", "Got it"), () => pop()))
  } catch {}
}
if (location.protocol.startsWith("http")) {
  navigator.serviceWorker?.register("sw.js").catch(() => {})
  news()
  setInterval(news, 3e5)
  document.addEventListener("visibilitychange", () => document.hidden || news())
}
user = store.get("user", 0)
apply()
Promise.all([400, 600, 700].map(w => document.fonts.load(w + " 20px Plex", "س2"))).finally(() => {
  boot()
})
