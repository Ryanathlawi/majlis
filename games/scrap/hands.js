SCRAP.hands = (() => {
  const ACTS = [
    ["up", ["المشي فوق", "Move up"], ["KeyW", "ArrowUp"]],
    ["down", ["المشي تحت", "Move down"], ["KeyS", "ArrowDown"]],
    ["left", ["المشي يسار", "Move left"], ["KeyA", "ArrowLeft"]],
    ["right", ["المشي يمين", "Move right"], ["KeyD", "ArrowRight"]],
    ["ok", ["اختيار وشراء", "Select and buy"], ["Enter", "Space"], 0],
    ["back", ["رجوع", "Back"], ["Backspace", ""], 1],
    ["roll", ["غيّر العروض", "Reroll"], ["KeyR", ""], 2],
    ["go", ["ابدأ الموجة", "Start the wave"], ["KeyF", ""], 3],
    ["lock", ["احجز العرض", "Hold the offer"], ["KeyE", ""], 4],
    ["cam", ["ثبّت الكاميرا", "Fix the camera"], ["KeyC", "Mouse2"], 5],
    ["pause", ["وقفة", "Pause"], ["KeyP", ""], 9]
  ]
  const WAY = {up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0]}, FIXED = ["Escape", "Tab", "F5", "F11", "F12", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "ContextMenu"]
  const base = () => ({look: "auto", stick: "left", feel: 1, shake: 1, mouse: true, keys: Object.fromEntries(ACTS.map(a => [a[0], [...a[2]]])), pad: Object.fromEntries(ACTS.filter(a => a[3] >= 0).map(a => [a[0], a[3]]))})
  let R
  const rig = () => {
    if (R) return R
    const d = base(), s = conf.rig || {}
    return R = {...d, ...s, keys: {...d.keys, ...s.keys}, pad: {...d.pad, ...s.pad}}
  }
  const keep = () => {
    conf.rig = R
    save_()
  }
  const down = {}, aim = {on: 0, x: 0, y: 0, from: null}
  let grab = null
  const hand = k => root.dataset.hand === k || (root.dataset.hand = k)
  const here = () => game?.item?.id === "scrap", inLair = () => here() && top_()?.el.id === "lair"
  const list = () => pads().sort((a, b) => (b.mapping === "standard") - (a.mapping === "standard"))
  const sony = () => {
    const k = rig().look
    return k === "auto" ? /sony|playstation|dualshock|dualsense|054c|wireless controller/i.test(list()[0]?.id || "") : k === "sony"
  }
  const face = {
    sony: ['<path d="M7 7l10 10M17 7L7 17"/>', '<circle cx="12" cy="12" r="5.6"/>', '<path d="M7 7h10v10H7z"/>', '<path d="M12 6.2l6 10.4H6z"/>'],
    xbox: ["A", "B", "X", "Y"]
  }
  const words_ = {sony: {4: "L1", 5: "R1", 6: "L2", 7: "R2", 8: "Share", 9: "Options", 10: "L3", 11: "R3", 17: "Touch"}, xbox: {4: "LB", 5: "RB", 6: "LT", 7: "RT", 8: "View", 9: "Menu", 10: "LS", 11: "RS"}}
  const mark = (i, s = sony()) => i < 4 ? s ? `<svg viewBox="0 0 24 24">${face.sony[i]}</svg>` : face.xbox[i] : words_[s ? "sony" : "xbox"][i] || String(i)
  const glyph = i => h("span", {className: "glyph" + (i < 4 ? " round" : ""), html: mark(i)})
  const kname = c => c === "Mouse0" ? L("يسار الماوس", "Left click") : c === "Mouse1" ? L("وسط الماوس", "Middle click") : c === "Mouse2" ? L("يمين الماوس", "Right click") : c.startsWith("Mouse") ? L("زر الماوس ", "Mouse ") + (+c.slice(5) + 1) : c === "Backspace" ? "Backspace" : c === "Space" ? L("المسافة", "Space") : ({ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→"})[c] || c.replace(/^(Key|Digit)/, "").replace(/(Left|Right)$/, "")
  const chip = k => {
    const code = rig().keys[k].find(Boolean)
    return h("span", {className: "chip"}, code && h("kbd", {dir: "ltr"}, kname(code)), rig().pad[k] >= 0 && glyph(rig().pad[k]))
  }
  const find = code => ACTS.find(a => rig().keys[a[0]].includes(code))?.[0]
  const press = k => {
    const el = $("#lair")
    if (inLair()) {
      if (k === "roll") $(".reroll:not(:disabled)", el)?.click()
      else if (k === "go") $(".go", el)?.click()
      else if (k === "lock") document.activeElement.closest(".offer")?.querySelector("[class*=lock]")?.click()
      else if (k === "pause") $(".rig-open", el)?.click()
      return
    }
    if (k === "pause") return top_()?.el.id === "hold" ? pop() : pause()
    if (k === "cam" && playing()) {
      conf.map = !conf.map
      save_()
      SCRAP.ear.tone("snap", .4)
    }
  }
  const swap = (k, j, code) => {
    const r = rig(), old = r.keys[k][j]
    for (const a of ACTS) r.keys[a[0]] = r.keys[a[0]].map((c, i) => c === code && !(a[0] === k && i === j) ? old : c)
    r.keys[k][j] = code
  }
  const swapPad = (k, i) => {
    const r = rig(), old = r.pad[k], other = Object.keys(r.pad).find(q => r.pad[q] === i)
    if (other) r.pad[other] = old
    r.pad[k] = i
  }
  const taken = code => {
    const g = grab
    if (code !== "Escape") {
      if (g.pad || FIXED.includes(code)) return
      swap(g.k, g.j, code)
      keep()
    }
    grab = null
    g.done(code !== "Escape")
  }
  const stopAll = e => {
    e.preventDefault()
    e.stopImmediatePropagation()
  }
  addEventListener("keydown", e => {
    if (!here()) return
    if (grab) {
      stopAll(e)
      if (!e.repeat) taken(e.code)
      return
    }
    hand("key")
    if (e.ctrlKey || e.altKey || e.metaKey || document.activeElement.matches("input")) return
    down[e.code] = 1
    const k = find(e.code), at_ = top_()?.el.id
    if (!k || !["play", "lair", "hold"].includes(at_)) return
    const live = playing()
    if (live && k !== "pause" && k !== "cam" && k !== "back") return stopAll(e)
    if (WAY[k]) steer(...WAY[k])
    else if (e.repeat) {}
    else if (k === "ok") act()
    else if (k === "back") goBack()
    else press(k)
    stopAll(e)
  }, true)
  addEventListener("keyup", e => down[e.code] = 0, true)
  const free = () => {
    for (const k in down) down[k] = 0
    aim.on = 0
  }
  addEventListener("blur", free)
  addEventListener("pointerdown", e => {
    if (!here()) return
    if (e.pointerType !== "mouse") return hand("touch")
    if (grab) {
      stopAll(e)
      if (!grab.pad && e.button) taken("Mouse" + e.button)
      else taken("Escape")
      grab_ = 1
      return
    }
    hand("mouse")
    if (!playing() || e.target.closest("button")) return
    const code = "Mouse" + e.button, k = find(code)
    Object.assign(aim, {x: e.clientX, y: e.clientY})
    if (k) {
      down[code] = 1
      if (!WAY[k]) k === "back" ? goBack() : press(k)
    } else if (!e.button && rig().mouse) aim.on = 1
  }, true)
  let grab_ = 0
  addEventListener("click", e => {
    if (!grab_) return
    grab_ = 0
    stopAll(e)
  }, true)
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || !here()) return
    if (e.movementX || e.movementY) hand("mouse")
    Object.assign(aim, {x: e.clientX, y: e.clientY})
  }, true)
  addEventListener("pointerup", e => {
    down["Mouse" + e.button] = 0
    if (!e.button) aim.on = 0
  }, true)
  addEventListener("contextmenu", e => here() && e.preventDefault())
  addEventListener("gamepaddisconnected", () => here() && playing() && root.dataset.hand === "pad" && pause())

  const lean = (x, y) => {
    const dead = [.32, .2, .1][rig().feel], l = Math.hypot(x, y)
    if (l < dead) return [0, 0]
    const k = Math.min(1, (l - dead) / (.92 - dead)) / l
    return [x * k, y * k]
  }
  const sticks = p => {
    const s = rig().stick, a = s === "right" ? [0, 0] : lean(p.axes[0] || 0, p.axes[1] || 0), b = s === "left" ? [0, 0] : lean(p.axes[2] || 0, p.axes[3] || 0)
    return [a[0] + b[0], a[1] + b[1]]
  }
  const move = (i, n) => {
    const r = rig(), o = {x: 0, y: 0}, all = list(), mine = n === 1 ? all : [all[i - Math.min(2, Math.max(0, n - all.length))]].filter(Boolean)
    const side = n === 1 ? [0, 1] : i === 0 ? [1] : i === 1 ? [0] : [], on = k => side.some(j => down[r.keys[k][j]]) ? 1 : 0
    o.x = on("right") - on("left")
    o.y = on("down") - on("up")
    if (n === 1 && aim.on && aim.from && r.mouse) {
      const dx = aim.x - aim.from[0], dy = aim.y - aim.from[1], l = Math.hypot(dx, dy)
      if (l > 14) {
        o.x += dx / l
        o.y += dy / l
      }
    }
    for (const p of mine) {
      const b = j => p.buttons[j]?.pressed ? 1 : 0, [x, y] = sticks(p)
      o.x += x + b(15) - b(14)
      o.y += y + b(13) - b(12)
    }
    if (i === 0) for (const f of fingers.values()) if (Math.hypot(f.x - f.x0, f.y - f.y0) > 10) {
      o.x += (f.x - f.x0) / 44
      o.y += (f.y - f.y0) / 44
    }
    o.x = clamp(o.x, -1, 1)
    o.y = clamp(o.y, -1, 1)
    return o
  }
  const pad = () => {
    const all = list(), r = rig(), b = i => all.some(p => p.buttons[i]?.pressed)
    let x = 0, y = 0
    for (const p of all) {
      const q = playing() ? sticks(p) : [p.axes[0] || 0, p.axes[1] || 0]
      if (Math.hypot(...q) > Math.hypot(x, y)) [x, y] = q
    }
    const any = Array.from({length: 18}, (_, i) => i).filter(b)
    if (any.length || Math.hypot(x, y) > .4) hand("pad")
    if (grab) {
      if (!any.length) grab.ready = 1
      else if (grab.ready) {
        const g = grab, i = any[0]
        if (g.pad && i < 12 || g.pad && i > 16) {
          swapPad(g.k, i)
          keep()
        } else if (g.pad) return {}
        grab = null
        g.done(g.pad)
      }
      return Object.fromEntries(Object.keys(held).map(k => [k, held[k] ? 1 : 0]))
    }
    const roll = Math.max(...all.map(p => Math.abs(p.axes[3] || 0) > .25 ? 1 : 0)) && all.map(p => p.axes[3] || 0).sort((a, c) => Math.abs(c) - Math.abs(a))[0]
    if (roll && inLair()) $("#lair .bag")?.scrollBy(0, roll * 22)
    const used = Object.values(r.pad)
    return {ArrowLeft: b(14) || x < -.5, ArrowRight: b(15) || x > .5, ArrowUp: b(12) || y < -.5, ArrowDown: b(13) || y > .5, ok: b(r.pad.ok), back: b(r.pad.back), roll: b(r.pad.roll), go: b(r.pad.go), lock: b(r.pad.lock), cam: b(r.pad.cam), pause: b(r.pad.pause), ps: b(16) || b(8) && !used.includes(8)}
  }
  const buzz = (ms, strong, weak = strong) => {
    const k = rig().shake
    if (!k || root.dataset.hand !== "pad") return
    for (const p of list()) p.vibrationActuator?.playEffect?.("dual-rumble", {duration: ms, strongMagnitude: Math.min(1, strong * k * .6), weakMagnitude: Math.min(1, weak * k * .6)})?.catch?.(() => {})
  }
  const art = () => {
    const s = sony(), at = [[262, 108], [286, 84], [238, 84], [262, 60]], b = (i, x, y) => `<g data-b="${i}"><circle cx="${x}" cy="${y}" r="13"/>${s ? `<g transform="translate(${x - 9} ${y - 9}) scale(.75)" class="f">${face.sony[i]}</g>` : `<text x="${x}" y="${y + 5}">${face.xbox[i]}</text>`}</g>`
    const [ls, dp] = s ? [[128, 128], [84, 84]] : [[84, 84], [128, 128]], box_ = (i, x, y, w) => `<g data-b="${i}"><path d="M${x + 7} ${y}h${w - 14}q7 0 7 7v9h${-w}v-9q0-7 7-7z"/><text x="${x + w / 2}" y="${y + 13}">${words_[s ? "sony" : "xbox"][i]}</text></g>`
    const stick = (k, i, x, y) => `<g data-b="${i}" data-s="${k}"><circle cx="${x}" cy="${y}" r="20" class="well"/><circle cx="${x}" cy="${y}" r="13" class="cap"/></g>`
    return `<svg viewBox="0 -16 346 248" class="pad-art">
      ${box_(6, 58, -12, 52)}${box_(7, 236, -12, 52)}${box_(4, 54, 9, 60)}${box_(5, 232, 9, 60)}
      <path class="shell" d="M74 38C48 42 34 66 26 108c-9 46-14 92 6 104 18 11 34-6 52-32 9-13 20-17 36-17h106c16 0 27 4 36 17 18 26 34 43 52 32 20-12 15-58 6-104-8-42-22-66-48-70-14-2-26 3-34 7H108c-8-4-20-9-34-7z"/>
      <path d="M${dp[0] - 7} ${dp[1] - 20}h14v13h13v14h-13v13h-14v-13h-13v-14h13z" class="cross"/>
      ${stick("l", 10, ...ls)}${stick("r", 11, 218, 128)}
      ${s ? '<path class="cross" d="M140 54h66q5 0 4 6l-5 32q-1 5-6 5h-52q-5 0-6-5l-5-32q-1-6 4-6z"/>' : ""}
      <g data-b="8"><rect x="${s ? 118 : 142}" y="${s ? 56 : 78}" width="13" height="9" rx="4"/></g><g data-b="9"><rect x="${s ? 215 : 191}" y="${s ? 56 : 78}" width="13" height="9" rx="4"/></g>
      ${at.map(([x, y], i) => b(i, x, y)).join("")}</svg>`
  }
  const open = back => {
    const el = $("#lair"), over = top_()?.el === el, r = rig()
    let alive_ = 1
    const leave_ = () => {
      grab = null
      alive_ = 0
      el.style.zIndex = ""
      free()
      if (over) return back?.()
      pop(true)
      back?.()
    }
    const quit = () => {
      sfx.back()
      leave_()
    }
    const paint = focus => {
      const slot = (k, j, isPad) => {
        const code = isPad ? r.pad[k] : r.keys[k][j], me = `cap-${k}-${isPad ? "p" : j}`
        const b = h("button", {className: "cap " + me, "aria-label": pick(ACTS.find(a => a[0] === k)[1]), onclick: () => {
          sfx.ok()
          b.classList.add("wait")
          b.replaceChildren(isPad ? L("اضغط زر اليد", "Press a pad button") : L("اضغط زر", "Press a key"))
          grab = {k, j, pad: isPad, done: ok => {
            ok ? SCRAP.ear.tone("snap", .5) || sfx.ok() : sfx.back()
            paint("." + me)
          }}
        }}, isPad ? glyph(code) : code ? h("kbd", {dir: "ltr"}, kname(code)) : h("small", null, L("فاضي", "Empty")))
        return b
      }
      const seg = (name_, k, opts) => h("div", {className: "seg"}, h("span", null, name_), h("div", {role: "group", "aria-label": name_}, opts.map(([v, t]) => h("button", {className: `opt set-${k}-${v}`, "aria-pressed": String(r[k] === v), onclick: () => {
        r[k] = v
        keep()
        sfx.ok()
        if (k === "shake") {
          hand(root.dataset.hand)
          buzz(220, .8)
        }
        paint(`.set-${k}-${v}`)
      }}, t))))
      const on = list()[0]
      el.className = "rig"
      el.back = quit
      el.style.zIndex = over ? "" : 5
      el.replaceChildren(h("header", null, h("div", null, h("h2", null, L("التحكم", "Controls")), h("p", null, L("اختر أي مربع واضغط الزر اللي تبيه مكانه", "Pick any box, then press the button you want there"))), h("button", {className: "ghost", onclick: () => {
        const keepLook = r.look
        R = {...base(), look: keepLook}
        keep()
        sfx.ok()
        open_(".cap-up-0")
      }}, L("رجّع الأصلي", "Restore defaults")), h("button", {className: "solid", onclick: quit}, L("رجوع", "Back"))),
      h("div", {className: "duo"}, h("div", {className: "caps"}, h("b", null), h("b", {className: "two"}, L("الكيبورد والماوس", "Keyboard and mouse")), h("b", null, L("اليد", "Controller")),
        ACTS.flatMap(([k, t, , p]) => [h("span", null, pick(t)), slot(k, 0), slot(k, 1), p >= 0 ? slot(k, 0, true) : h("i", null, k === "up" ? L("العصا أو الأسهم", "Stick or D-pad") : "")])),
      h("div", {className: "side-rig"}, h("div", {className: "try", dir: "ltr", html: art()}), h("p", null, on ? L("اليد متصلة، جرّب أزرارها وتشوفها هنا", "Controller connected, press its buttons to see them here") : L("وصّل اليد واضغط أي زر فيها", "Connect a controller and press any button")),
        seg(L("شكل الأزرار", "Button style"), "look", [["auto", L("تلقائي", "Auto")], ["sony", L("سوني", "Sony")], ["xbox", L("إكس بوكس", "Xbox")]]),
        seg(L("عصا المشي", "Move stick"), "stick", [["left", L("اليسار", "Left")], ["right", L("اليمين", "Right")], ["both", L("الثنتين", "Both")]]),
        seg(L("حساسية العصا", "Stick feel"), "feel", [[0, L("هادية", "Low")], [1, L("عادية", "Normal")], [2, L("سريعة", "High")]]),
        seg(L("اهتزاز اليد", "Vibration"), "shake", [[0, L("بدون", "Off")], [1, L("خفيف", "Light")], [2, L("قوي", "Strong")]]),
        seg(L("امش بضغط الماوس", "Walk by holding click"), "mouse", [[true, L("شغال", "On")], [false, L("طافي", "Off")]]))))
      if (top_()?.el !== el) push(el)
      ;($(focus, el) || $(".cap", el))?.focus({preventScroll: true})
    }
    const open_ = f => {
      alive_ = 0
      if (over) return open(back), $(f, el)?.focus({preventScroll: true})
      pop(true)
      open(back)
    }
    let count = list().length
    const watch = () => {
      if (!alive_ || !el.classList.contains("rig")) return
      const all = list()
      if (all.length !== count && !grab) {
        count = all.length
        const c = [...document.activeElement.classList].pop()
        paint("." + (c || "cap"))
      }
      $$("[data-b]", el).forEach(q => q.classList.toggle("hit", all.some(p => p.buttons[q.dataset.b]?.pressed)))
      $$("[data-s]", el).forEach(q => {
        const n = q.dataset.s === "l" ? 0 : 2, p = all[0]
        $(".cap", q).style.transform = p ? `translate(${(p.axes[n] || 0) * 8}px,${(p.axes[n + 1] || 0) * 8}px)` : ""
      })
      requestAnimationFrame(watch)
    }
    paint(".cap")
    watch()
  }
  root.dataset.hand = matchMedia("(hover:none)").matches ? "touch" : "mouse"
  const hint = () => {
    const r = rig(), k = ["up", "left", "down", "right"].map(q => kname(r.keys[q].find(Boolean) || "")).join(" ")
    return root.dataset.hand === "pad" ? L("تحرك بعصا اليد، والأسلحة تطلق لحالها", "Move with the stick, the weapons fire by themselves") : r.mouse ? L(`تحرك بـ \u2066${k}\u2069 أو اضغط بالماوس، والأسلحة تطلق لحالها`, `Move with ${k} or hold the mouse, the weapons fire by themselves`) : L(`تحرك بـ \u2066${k}\u2069، والأسلحة تطلق لحالها`, `Move with ${k}, the weapons fire by themselves`)
  }
  return {ACTS, rig, move, pad, press, open, chip, hint, aim, buzz}
})()
