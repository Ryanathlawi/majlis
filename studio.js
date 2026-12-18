const shelf = fn => new Promise((ok, no) => {
  const q = indexedDB.open("iwan", 1)
  q.onupgradeneeded = () => q.result.createObjectStore("art", {keyPath: "id"})
  q.onerror = () => no(q.error)
  q.onsuccess = () => {
    const t = q.result.transaction("art", "readwrite"), r = fn(t.objectStore("art"))
    t.oncomplete = () => {
      q.result.close()
      ok(r?.result)
    }
    t.onerror = t.onabort = () => no(t.error)
  }
})
const myArt = async () => (await shelf(s => s.getAll())).filter(a => a.user === user).sort((a, b) => b.at - a.at)
const blobOf = k => new Promise((ok, no) => k.toBlob(b => b ? ok(b) : no(), "image/png"))
const download = (blob, at) => {
  const a = h("a", {href: URL.createObjectURL(blob), download: `iwan-${new Date(at).toISOString().slice(0, 10)}-${String(at).slice(-4)}.png`})
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
const INKS = ["#1b1216", "#6b5d57", "#ffffff", "#b3262c", "#e2503a", "#f08a3c", "#f3c14e", "#f7e7a1", "#7fa650", "#2f7d4f", "#1f6f78", "#63bcc0", "#2f5fa8", "#26364f", "#6b4a9e", "#c873a8", "#f4b8a8", "#8f5433", "#d9a66c", "#f1dfc0"]
const TOOLS = [["brush", "فرشاة", "Brush"], ["pencil", "قلم", "Pencil"], ["marker", "ماركر", "Marker"], ["spray", "بخاخ", "Spray"], ["fill", "تعبئة", "Fill"], ["rub", "ممحاة", "Eraser"]]
const MIRROR = [["المرآة مقفلة", "Mirror off"], ["مرآة يمين ويسار", "Mirror sideways"], ["مرآة أربع جهات", "Mirror four ways"], ["زخرفة ثمان جهات", "Mandala eight ways"]]
Object.assign(I, {
  brush: '<path d="M20 4 11 13M8 13c2 0 3.500 1.500 3.500 3.500 0 3-3 4.500-7.500 4 1.500-1 1-2 1.200-4C5.400 14.500 6.500 13 8 13z"/>',
  pencil: '<path d="m4 20 1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500"/>',
  marker: '<path d="M8 13h8l-1.500 4.500L11 21v-3.500h-1.500zM8 13V4.500h8V13"/>',
  spray: '<path d="M7 10h8v11H7zM9 10V6.500h4V10M17 4h.01M20 3h.01M20 6h.01M17 7h.01"/>',
  fill: '<path d="m5 12 7.500-7.500 7 7L12 19zM5 12h14M9 4l3.500 3.500M21 15.500c1 1.500 1.500 2.300 1.500 3.200a1.500 1.500 0 0 1-3 0c0-.9.500-1.700 1.500-3.200z"/>',
  rub: '<path d="m4 14 8.500-8.500 6 6L10 20H7zM9 9l6 6M10 20h10"/>',
  undo: '<path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9"/>',
  redo: '<path d="m16 5 4 4-4 4M20 9H10a5.500 5.500 0 0 0 0 11h5"/>',
  mirror: '<path d="M12 3v18M9 7 3.500 17H9zM15 7l5.500 10H15z"/>',
  save: '<path d="M5 4h11l3 3v13H5zM8.500 4v5h6V4M8.500 20v-6h7v6"/>',
  down: '<path d="M12 4v11M7.500 11 12 15.500 16.500 11M4.500 20h15"/>'
})

function flood(paint, lines, X, Y, color) {
  const {width: w, height: hh} = paint, c = paint.getContext("2d"), img = c.getImageData(0, 0, w, hh), d = img.data, wall = lines?.getContext("2d").getImageData(0, 0, w, hh).data, ink = hex(color), start = (Y * w + X) * 4, from = [0, 1, 2, 3].map(k => d[start + k])
  if (wall?.[start + 3] > 110) return false
  const same = p => {
    const i = p * 4
    if (wall?.[i + 3] > 110) return false
    if (d[i + 3] < 24 && from[3] < 24) return true
    return Math.abs(d[i + 3] - from[3]) < 90 && Math.abs(d[i] - from[0]) + Math.abs(d[i + 1] - from[1]) + Math.abs(d[i + 2] - from[2]) < 80
  }
  const hit = new Uint8Array(w * hh), todo = [Y * w + X]
  while (todo.length) {
    let p = todo.pop()
    if (hit[p]) continue
    const row = p - p % w
    while (p > row && !hit[p - 1] && same(p - 1)) p--
    let up = false, down = false
    for (; p < row + w && !hit[p] && same(p); p++) {
      hit[p] = 1
      const a = p >= w && !hit[p - w] && same(p - w), b = p + w < w * hh && !hit[p + w] && same(p + w)
      if (a && !up) todo.push(p - w)
      if (b && !down) todo.push(p + w)
      up = a
      down = b
    }
  }
  const grow = wall ? 3 : 1
  for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x
    let on = hit[p]
    for (let k = 1; k <= grow && !on; k++) on = x >= k && hit[p - k] || x + k < w && hit[p + k] || y >= k && hit[p - k * w] || y + k < hh && hit[p + k * w]
    if (!on) continue
    for (let k = 0; k < 3; k++) d[p * 4 + k] = ink[k]
    d[p * 4 + 3] = 255
  }
  c.putImageData(img, 0, 0)
  return true
}

async function gallery() {
  const it = ITEMS[0].find(x => x.key === "paint"), list = await myArt().catch(() => [])
  const open = (page, rec) => () => {
    sfx.ok()
    while (top_()?.el === page_()) pop(true)
    easel(it, page, rec)
  }
  const page_ = () => $("#page")
  const thumb = k => {
    const q = h("canvas", {width: 300, height: 300, className: "pic sheet"})
    if (k) outline(q.getContext("2d"), 300, 300, k)
    return q
  }
  const cellOf = (pic, text, fn) => h("button", {className: "cell", onclick: fn}, pic, text)
  const wipe = a => menu($(".back", page_()), [
    ["trash", L("إيه، احذفها نهائياً", "Yes, delete it for good"), async () => {
      await shelf(s => s.delete(a.id))
      pop(true)
      gallery()
    }],
    ["back", L("لا، خلها", "No, keep it")]
  ])
  const saved = list.map(a => {
    const url = URL.createObjectURL(a.full), pic = h("img", {className: "pic sheet", src: url, alt: "", draggable: false, onload: () => URL.revokeObjectURL(url)})
    return cellOf(pic, new Date(a.at).toLocaleDateString(L("ar-SA-u-nu-latn-ca-gregory", "en-GB"), {day: "numeric", month: "long"}), e => menu(e.currentTarget, [
      ["pencil", L("كمّل الرسمة", "Keep drawing"), open(a.page, a)],
      ["down", L("نزّلها على جهازك", "Save to your device"), () => download(a.full, a.at)],
      ["trash", L("احذفها", "Delete it"), () => wipe(a)]
    ]))
  })
  openPage(L("المرسم", "The Studio"), [
    h("h3", {className: "sub"}, L("ابدأ رسمة", "Start a picture")),
    h("div", {className: "grid"}, cellOf(thumb(), L("ورقة بيضا", "Blank sheet"), open()), Object.entries(PAGES).map(([k, p]) => cellOf(thumb(k), L(...p.n), open(k)))),
    h("h3", {className: "sub"}, L("رسوماتك", "Your pictures")),
    saved.length ? h("div", {className: "grid"}, saved) : h("div", {className: "note"}, L("ما حفظت شي للحين، أول رسمة تحفظها بتطلع هنا", "Nothing saved yet, your first picture will hang here"))
  ], ".cell")
}

function easel(it, page, rec) {
  const el = $("#draw"), tall = innerHeight > innerWidth, w = rec?.w || (tall ? 1000 : page ? 1300 : 1400), hh = rec?.h || (tall && !page ? 1300 : 1000)
  const paint = h("canvas", {width: w, height: hh}), top = h("canvas", {width: w, height: hh}), c = paint.getContext("2d", {willReadFrequently: true}), bowl = {tool: page ? "fill" : "brush", ink: "#b3262c", size: 1, mirror: 0}
  let past = [], ahead = [], dirty = false, dots = [], at = null, finger = null, mirrored = rec?.mirrored || 0, saving = Promise.resolve(true)
  const id = rec?.id || Date.now(), pen = air({paper: ["bandpass", 2400, .7], soft: ["lowpass", 500, .8]})
  pen.hush(1)
  tune("paint")
  began = Date.now()
  if (page) outline(top.getContext("2d", {willReadFrequently: true}), w, hh, page)
  if (rec) createImageBitmap(rec.paint).then(b => c.drawImage(b, 0, 0))
  const snap = () => c.getImageData(0, 0, w, hh)
  const keep = () => {
    past.push(snap())
    if (past.length > 14) past.shift()
    ahead = []
    dirty = true
  }
  const turn = (a, b) => {
    if (!a.length) return
    b.push(snap())
    c.putImageData(a.pop(), 0, 0)
    dirty = true
    sfx.move()
  }
  const span = () => ({pencil: [3, 7, 14], rub: [18, 44, 96], spray: [26, 60, 120]}[bowl.tool] || [12, 30, 66])[bowl.size]
  const ways = (x, y) => {
    const a = x - w / 2, b = y - hh / 2
    return [[a, b], [-a, b], [a, -b], [-a, -b], [b, a], [-b, a], [b, -a], [-b, -a]].slice(0, 2 ** bowl.mirror).map(([u, v]) => [w / 2 + u, hh / 2 + v])
  }
  const bristles = (p, q, s, f) => {
    const n = Math.max(7, Math.round(s / 2.2))
    for (let j = 0; j < n; j++) {
      const [u, v, a, b] = dots[j % dots.length], x = u * s / 2 * f, y = v * s / 2
      c.globalAlpha = a
      c.lineWidth = Math.max(1, s / n * 2.3 * b)
      c.beginPath()
      c.moveTo(p[0] + x, p[1] + y)
      c.lineTo(q[0] + x, q[1] + y)
      c.stroke()
    }
  }
  const grains = (p, q, s, mist) => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]), gap = s * (mist ? .12 : .22)
    c.globalAlpha = mist ? .5 : .62
    for (let t = 0; t <= d; t += gap) for (let j = 0; j < (mist ? 9 : 5); j++) {
      const a = Math.random() * TAU, v = Math.sqrt(Math.random()) * s / 2, k = d ? t / d : 0
      disc(c, mix(p[0], q[0], k) + Math.cos(a) * v, mix(p[1], q[1], k) + Math.sin(a) * v, mist ? 1 + Math.random() * 1.5 : s * .17 + .4, bowl.ink)
    }
  }
  const stroke = (a, b, press) => {
    const s = span() * (bowl.tool === "brush" ? .55 + press * .9 : 1), to = ways(...b)
    c.save()
    c.lineCap = c.lineJoin = "round"
    c.strokeStyle = bowl.ink
    if (bowl.tool === "rub") c.globalCompositeOperation = "destination-out"
    ways(...a).forEach((p, i) => {
      if (bowl.tool === "brush") bristles(p, to[i], s, i % 2 ? -1 : 1)
      else if (bowl.tool === "marker" || bowl.tool === "rub") {
        c.lineWidth = s
        c.beginPath()
        c.moveTo(...p)
        c.lineTo(...to[i])
        c.stroke()
      } else grains(p, to[i], s, bowl.tool === "spray")
    })
    c.restore()
    if (bowl.mirror && bowl.tool !== "rub") mirrored = 1
  }
  const flatten = () => {
    const k = h("canvas", {width: w, height: hh}), x = k.getContext("2d")
    x.fillStyle = "#fffaf0"
    x.fillRect(0, 0, w, hh)
    x.drawImage(paint, 0, 0)
    x.drawImage(top, 0, 0)
    return k
  }
  const store_ = async quiet => {
    if (!dirty) return true
    dirty = false
    try {
      const row = {id, user, page, w, h: hh, at: Date.now(), mirrored, paint: await blobOf(paint), full: await blobOf(flatten())}
      await shelf(s => s.put(row))
      const all = await myArt()
      award(0, it)
      if (all.filter(a => a.page).length >= 3) award(1, it)
      if (all.some(a => a.mirrored)) award(2, it)
      if (all.length >= 10) award(3, it)
      if (!quiet) toast(icon("save"), L("انحفظت", "Saved"), L("تلقاها في رسوماتك", "Find it in your pictures"))
      return true
    } catch {
      dirty = true
      toast(icon("info"), L("ما قدرت أحفظها", "Could not save it"), L("نزّلها على جهازك عشان ما تضيع", "Download it so it is not lost"))
      return false
    }
  }
  const keepIt = quiet => saving = saving.then(() => store_(quiet))
  const spot = e => {
    const r = paint.getBoundingClientRect()
    return [(e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.height * hh]
  }
  const sheet = h("div", {className: "paper", style: `--w:${w};--h:${hh}`}, paint, top)
  sheet.onpointerdown = e => {
    if (finger !== null || e.button) return
    e.preventDefault()
    const p = spot(e)
    keep()
    if (bowl.tool === "fill") {
      const any = ways(...p).map(([x, y]) => flood(paint, page && top, clamp(Math.round(x), 0, w - 1), clamp(Math.round(y), 0, hh - 1), bowl.ink)).some(Boolean)
      if (!any) return past.pop()
      if (bowl.mirror) mirrored = 1
      return bell([392, 440, 523, 587, 659, 784][Math.random() * 6 | 0], .04)
    }
    finger = e.pointerId
    sheet.setPointerCapture(finger)
    dots = Array.from({length: 34}, () => {
      const a = Math.random() * TAU, v = Math.sqrt(Math.random())
      return [Math.cos(a) * v, Math.sin(a) * v, .35 + Math.random() * .65, .5 + Math.random()]
    })
    at = p
    stroke(p, [p[0] + .1, p[1]], e.pointerType === "pen" ? e.pressure : .5)
  }
  sheet.onpointermove = e => {
    if (e.pointerId !== finger) return
    const list = e.getCoalescedEvents?.() || []
    for (const q of list.length ? list : [e]) {
      const p = spot(q)
      const v = Math.min(1, Math.hypot(p[0] - at[0], p[1] - at[1]) / 30)
      pen.set("paper", bowl.tool === "brush" ? v * .05 : bowl.tool === "spray" ? v * .12 : v * .09, .04)
      pen.set("soft", bowl.tool === "brush" ? v * .22 : v * .06, .05)
      stroke(at, p, q.pointerType === "pen" ? q.pressure : .5)
      at = p
    }
  }
  sheet.onpointerup = sheet.onpointercancel = e => {
    if (e.pointerId !== finger) return
    finger = at = null
    pen.set("paper", 0, .08)
    pen.set("soft", 0, .1)
  }
  const tool = (k, label, fn, on) => h("button", {className: "tool", "aria-label": label, title: label, "aria-pressed": !!on, html: icon(k) + (on > 1 ? `<b>${2 ** on}</b>` : ""), onclick: () => { sfx.move(); fn() }})
  const kit = h("div", {className: "kit"}), draw = () => {
    const i = $$("button", kit).indexOf(document.activeElement)
    kit.replaceChildren(
      h("div", {className: "set"}, TOOLS.map(([k, a, e]) => tool(k, L(a, e), () => { bowl.tool = k; draw() }, bowl.tool === k))),
      h("div", {className: "set"}, [0, 1, 2].map(n => h("button", {className: "tool", "aria-label": L(`مقاس ${n + 1}`, `Size ${n + 1}`), "aria-pressed": bowl.size === n, onclick: () => { bowl.size = n; sfx.move(); draw() }}, h("i", {style: `width:${.5 + n * .45}rem;height:${.5 + n * .45}rem`}))), tool("mirror", L(...MIRROR[bowl.mirror]), () => {
        bowl.mirror = (bowl.mirror + 1) % 4
        draw()
      }, bowl.mirror)),
      h("div", {className: "inks"}, INKS.map(k => h("button", {className: "ink", style: `--k:${k}`, "aria-label": L("لون ", "Colour ") + k, "aria-pressed": bowl.ink === k, onclick: () => {
        bowl.ink = k
        if (bowl.tool === "rub") bowl.tool = page ? "fill" : "brush"
        sfx.move()
        draw()
      }})), h("label", {className: "ink mix", style: `--k:${bowl.ink}`, title: L("لون من عندك", "Your own colour")}, h("input", {type: "color", value: bowl.ink, "aria-label": L("لون من عندك", "Your own colour"), oninput: e => {
        bowl.ink = e.target.value
        e.target.parentNode.style.setProperty("--k", bowl.ink)
      }}))))
    $$("button", kit)[i]?.focus({preventScroll: true})
  }
  draw()
  el.replaceChildren(h("div", {className: "bar"},
    h("button", {className: "round back", "aria-label": L("رجوع", "Back"), html: icon("back"), onclick: goBack}),
    h("h2", null, page ? L(...PAGES[page].n) : L("المرسم", "The Studio")),
    tool("undo", L("تراجع", "Undo"), () => turn(past, ahead)),
    tool("redo", L("إعادة", "Redo"), () => turn(ahead, past)),
    tool("trash", L("امسح الورقة", "Clear the sheet"), () => { keep(); c.clearRect(0, 0, w, hh) }),
    tool("down", L("نزّلها على جهازك", "Save to your device"), async () => download(await blobOf(flatten()), Date.now())),
    h("button", {className: "keep", onclick: () => keepIt()}, svg("save"), L("احفظ", "Save"))), h("div", {className: "desk"}, sheet), kit)
  el.undo = again => again ? turn(ahead, past) : turn(past, ahead)
  el.keep = () => keepIt(true)
  push(el, $$("button", kit)[page ? 4 : 0], () => {
    track(it)
    pen.close()
    tune("home")
    el.undo = el.keep = null
    keepIt(true).then(() => top_()?.el === home && gallery())
  })
}
addEventListener("keydown", e => {
  if (!e.ctrlKey && !e.metaKey || top_()?.el.id !== "draw" || !["KeyZ", "KeyY"].includes(e.code)) return
  e.preventDefault()
  $("#draw").undo(e.code === "KeyY" || e.shiftKey)
})
document.addEventListener("visibilitychange", () => document.hidden && $("#draw").keep?.())
