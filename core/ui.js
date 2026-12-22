const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)]
const root = document.documentElement
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("mj:" + k)) ?? d } catch { return d } },
  set(k, v) { try { localStorage.setItem("mj:" + k, JSON.stringify(v)) } catch {} },
  drop(p) { try { Object.keys(localStorage).filter(k => k.startsWith("mj:" + p)).forEach(k => localStorage.removeItem(k)) } catch {} },
  size(p) { try { return Object.keys(localStorage).filter(k => k.startsWith("mj:" + p)).reduce((n, k) => n + k.length + localStorage.getItem(k).length, 0) } catch { return 0 } }
}
const SUPPORT = "https://www.paypal.com/paypalme/RayanAthlawi"
const conf = Object.assign({lang: "ar", sfx: true, music: true, vol: 6, mus: 10, fx: 10, voice: 10, light: 5, sens: 5, text: 5, gfx: 0, invert: false, map: false, live: false, still: matchMedia("(prefers-reduced-motion:reduce)").matches}, store.get("conf", {}))
const L = (ar, en) => conf.lang === "ar" ? ar : en
const pick = pair => Array.isArray(pair) ? L(...pair) : pair

const I = {
  search: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5.500 5.500"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/><circle cx="12" cy="12" r="6.200"/>',
  dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>',
  grid: '<rect x="4" y="4" width="6.500" height="6.500" rx="1.200"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.200"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.200"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.200"/>',
  home: '<path d="m4 11 8-7 8 7v9h-5.500v-5.500h-5V20H4z"/>',
  bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>',
  sound: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5m0-5-5 5"/>',
  music: '<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
  pad: '<path d="M7.500 6.500h9c3 0 4.500 3.500 5 8.500.3 3-2.500 4-4 1.500L15.800 14H8.200l-1.700 2.500C5 19 2.200 18 2.500 15c.5-5 2-8.500 5-8.500z"/><path d="M8 9v3M6.500 10.500h3M15.500 9.200h.01M17.300 11h.01" stroke-width="1.500"/>',
  power: '<path d="M12 3.500v8M7 6.200a7.500 7.500 0 1 0 10 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  user: '<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20.500c.5-4.500 3.500-6.500 7.500-6.500s7 2 7.500 6.500"/>',
  screen: '<rect x="3" y="4.500" width="18" height="12" rx="1.500"/><path d="M8 20h8"/>',
  globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c-5 5-5 12 0 17 5-5 5-12 0-17z"/>',
  disk: '<rect x="3.500" y="6" width="17" height="12" rx="2"/><path d="M3.500 13h17M7 15.500h.01M10 15.500h.01"/>',
  info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.500h.01"/>',
  back: '<path d="m9 5 7 7-7 7"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  link: '<path d="M14 4.500h5.500V10M19.500 4.500l-9 9M17.500 13.500v6h-13v-13h6"/>',
  trash: '<path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13"/>',
  cup: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5.500H4c0 3 1 5 3.500 5.500M17 5.500h3c0 3-1 5-3.500 5.500M12 14v3.500M8.500 20h7"/>',
  moon: '<path d="M19.500 14A8 8 0 0 1 10 4.500a8 8 0 1 0 9.500 9.500z"/>',
  loop: '<path d="M19.500 12a7.500 7.500 0 1 1-2.500-5.600M17.500 3v4h-4"/>'
}
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`
const CUPS = [["برونزية", "Bronze", "#d08a5a"], ["فضية", "Silver", "#cfd6e2"], ["ذهبية", "Gold", "#f2c34e"], ["بلاتينية", "Platinum", "#a9d8ff"]]
const cup = (k, no) => `<svg class="cup ${no ? "no" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${CUPS[k][2]}" d="M6.500 3h11v1.500H21c0 4-1.300 6.500-4.200 7-.8 1.500-2 2.500-3.500 2.900v2.600h3V20H7.700v-3h3v-2.600c-1.500-.4-2.700-1.400-3.500-2.900C4.300 11 3 8.500 3 4.500h3.500zm0 3H4.700c.2 1.800.8 3 1.900 3.500zm11 0v3.500c1.100-.5 1.700-1.700 1.900-3.500z"/></svg>`

function h(tag, props, ...kids) {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(props || {})) k === "html" ? e.innerHTML = v : k in e && k !== "list" ? e[k] = v : e.setAttribute(k, v)
  e.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false))
  return e
}
const svg = k => h("span", {className: "ic", html: icon(k)})

let audio, master
function sound() {
  audio ??= new AudioContext
  if (!master) {
    master = audio.createGain()
    master.connect(audio.destination)
  }
  if (audio.state === "suspended") audio.resume()
  master.gain.value = conf.vol / 6
  return audio
}
function bell(f, v = .045) {
  if (!conf.sfx) return
  note(f, 2.4, v, "sine", .006)
  note(f * 2.01, 1, v * .28, "sine", .004)
  note(f * 3.98, .4, v * .09, "sine", .003)
}
function note(f, d, v, type = "sine", attack = .004, delay = 0) {
  try {
    const a = sound(), o = a.createOscillator(), g = a.createGain(), n = a.currentTime + delay
    o.type = type
    o.frequency.value = f
    g.gain.setValueAtTime(.0001, n)
    g.gain.exponentialRampToValueAtTime(v, n + attack)
    g.gain.exponentialRampToValueAtTime(.0001, n + d)
    o.connect(g).connect(master)
    o.start(n)
    o.stop(n + d + .05)
  } catch {}
}
const beep = (f, d = .06) => conf.sfx && note(f, d + .08, .0001 + .007 * conf.fx, "triangle")
const sfx = {
  move: () => conf.sfx && note(880, .07, .012, "sine", .012),
  ok: () => conf.sfx && (note(587, .3, .022, "sine", .015), note(880, .5, .016, "sine", .02, .06)),
  back: () => conf.sfx && (note(587, .2, .016, "sine", .015), note(440, .35, .016, "sine", .02, .05)),
  boot: () => conf.sfx && [196, 294, 392, 587].forEach((f, i) => note(f, 2.6, .07, "sine", .25, i * .16)),
  cup: () => conf.sfx && [784, 1047, 1319, 1568].forEach((f, i) => note(f, .7, .06, "sine", .01, i * .09))
}
const SONGS = {home: ["home"], train: ["train"], kitchen: ["kitchen"], dana: ["sea", "sea1", "sea3", "sea4", "sea5", "sea6", "sea7"], lamp: ["lamp1", "lamp2", "lamp3", "lamp4", "lamp5", "lamp6", "lamp7", "lamp8"], race: ["race"], arena: ["arena"], beam: ["beam"], carrom: ["kitchen"], case: ["train"], falcon: ["sand2", "sand5"], scrap: ["arena", "beam", "race"], caravan: ["sand1", "sand4", "sand6"], shift: ["shift"], dawn: ["train"], tape: ["hunt"], mars: ["station"], mamar: ["station"], rahaf: ["sand1", "sand2", "sand4", "sand5", "sand6"], rahaf1: ["sand1", "sand2", "sand4", "sand5", "sand6"], rahaf2: ["camp1", "camp3", "camp6"], rahaf3: ["dots1", "dots3", "dots5"], rahaf4: ["lamp5", "lamp7"], rahaf5: ["camp2", "camp5", "camp7"], rahaf6: ["paint1", "paint3"], rahaf7: ["dots2", "dots4"], rahaf8: ["paint5", "paint6", "paint2"], rahaf9: ["lamp6", "lamp8"], rahafend: ["lamp2"], rahafbye: ["bye"], hunt: ["hunt"], camp: ["camp1", "camp2", "camp3", "camp5", "camp6", "camp7"], sand: ["sand1", "sand2", "sand4", "sand5", "sand6"], dots: ["dots1", "dots2", "dots3", "dots4", "dots5"], paint: ["paint1", "paint2", "paint3", "paint4", "paint5", "paint6"]}
let song, songAt = ""
const loud = () => Math.min(1, conf.vol / 10 * conf.mus / 10 * (/^rahaf(end|bye)$/.test(songAt) ? .36 : .6))
function ramp(el, to, secs) {
  clearInterval(el.ramp)
  const from = el.volume, t0 = performance.now()
  el.ramp = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / secs / 1000)
    el.volume = clamp(from + (to - from) * k, 0, 1)
    if (k < 1) return
    clearInterval(el.ramp)
    if (!to) el.pause()
  }, 60)
}
function turn(list, secs) {
  const old = song, at = old?.list === list ? (old.at + 1) % list.length : Math.random() * list.length | 0
  if (old) ramp(old, 0, secs)
  const src = `assets/m/${list[at]}.m4a`, mine = songAt === "rahafbye" && location.protocol === "file:"
  const me = song = Object.assign(new Audio(mine ? "assets/mine/ending.mp3" : src), {list, at, volume: 0})
  if (mine) me.onerror = () => {
    me.onerror = null
    me.src = src
    if (song === me) me.play().then(() => ramp(me, loud(), 2)).catch(() => {})
  }
  me.ontimeupdate = () => song === me && me.duration - me.currentTime < 6 && turn(list, 6)
  me.onended = () => song === me && turn(list, 1)
  me.play().then(() => ramp(me, loud(), old ? secs : 2)).catch(() => {})
}
function fadeTune(secs) {
  const at = songAt, t0 = performance.now(), me = song
  if (me) ramp(me, 0, secs)
  const iv = setInterval(() => {
    const k = (performance.now() - t0) / secs / 1000
    if (songAt !== at) return clearInterval(iv)
    if (k < 1) return
    clearInterval(iv)
    tune("")
  }, 150)
}
function tune(id = songAt) {
  songAt = id
  const list = SONGS[id], on = list && conf.music && !document.hidden
  if (song && song.list !== list) {
    ramp(song, 0, 1.5)
    song = null
  }
  if (!on) {
    if (song) clearInterval(song.ramp)
    return song?.pause()
  }
  if (!song) return turn(list, 2)
  if (song.paused) song.play().catch(() => {})
  ramp(song, loud(), .3)
}

const touchy = () => matchMedia("(hover:none)").matches && !pads().length
const stack = []
const top_ = () => stack[stack.length - 1]
function sync() {
  stack.forEach((l, i) => l.el.inert = i < stack.length - 1)
  document.body.classList.toggle("blue", stack.some(l => ["page", "users", "boot", "draw"].includes(l.el.id)) && !stack.some(l => l.el.id === "play"))
  document.body.classList.toggle("playing", stack.some(l => l.el.id === "play"))
  wake()
}
function push(el, focus, onclose) {
  const from = document.activeElement
  if (top_()?.el !== el) stack.push({el, from, onclose})
  el.hidden = false
  sync()
  ;(typeof focus === "string" ? $(focus, el) : focus)?.focus({preventScroll: true})
}
function pop(silent) {
  const l = stack.pop()
  if (!l) return
  l.el.hidden = true
  l.el.inert = false
  l.onclose?.()
  sync()
  if (!silent) sfx.back()
  if (l.from?.isConnected && l.from !== document.body) l.from.focus({preventScroll: true})
  else focusable()[0]?.focus({preventScroll: true})
}
function focusable() {
  const el = document.activeElement?.closest("#lair .deal") || top_()?.el
  return el ? $$("button,a,input", el).filter(e => e.offsetParent && !e.disabled) : []
}
function nearest(x, y) {
  const a = document.activeElement, list = focusable()
  if (!list.includes(a)) return list[0]
  const r = a.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2
  let best, low = 1e9
  for (const e of list) {
    if (e === a) continue
    const q = e.getBoundingClientRect()
    const along = x ? (x > 0 ? q.left - r.right : r.left - q.right) : y > 0 ? q.top - r.bottom : r.top - q.bottom
    if (along < -Math.min(x ? r.width : r.height, x ? q.width : q.height) * .5) continue
    const toward = x ? (q.x + q.width / 2 - cx) * x : (q.y + q.height / 2 - cy) * y
    if (toward < 4) continue
    const off = x ? Math.max(0, q.top - r.bottom, r.top - q.bottom) : Math.max(0, q.left - r.right, r.left - q.right)
    const skew = x ? Math.abs(q.y + q.height / 2 - cy) : Math.abs(q.x + q.width / 2 - cx)
    if (x && off > 0) continue
    const score = Math.max(0, along) + off * 3 + skew * .3
    if (score < low) [low, best] = [score, e]
  }
  return best
}
function menu(anchor, rows) {
  const box = h("div", null, rows.map(([ic, text, fn, sub]) => h("button", {className: "line", onclick: () => { pop(true); sfx.ok(); fn?.() }}, typeof ic === "string" && I[ic] ? svg(ic) : h("span", {className: "ic", html: ic || ""}), h("span", null, text, sub && h("small", null, sub)))))
  $$(".ic", box).forEach(e => e.style.flex = "none")
  $("#pop").replaceChildren(box)
  $("#pop").onclick = e => e.target === $("#pop") && pop()
  push($("#pop"), "button")
  const r = anchor.getBoundingClientRect(), w = box.offsetWidth, hh = box.offsetHeight
  box.style.left = Math.max(16, Math.min(innerWidth - w - 16, r.x + r.width / 2 - w / 2)) + "px"
  box.style.top = (r.bottom + hh + 20 < innerHeight ? r.bottom + 12 : Math.max(16, r.top - hh - 14)) + "px"
}
function toast(html, title, sub) {
  const e = h("div", null, h("span", {html}), h("span", null, title, h("small", null, sub)))
  $("#toast").append(e)
  setTimeout(() => e.remove(), 5000)
}
