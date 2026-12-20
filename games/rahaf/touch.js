STAR.touch = (raw, L) => {
  const el = $("#touch") || $("#play").appendChild(h("div", {id: "touch"})), set = (a, on) => raw["t:" + a] = on ? 1 : 0
  const knob = h("i"), base = h("span", {className: "base", hidden: true}, knob), zone = h("div", {className: "zone"}, base)
  let at = null
  const lift = () => {
    at = null
    base.hidden = true
    for (const a of ["left", "right", "up", "down"]) set(a, 0)
  }
  zone.onpointerdown = e => {
    if (at) return
    zone.setPointerCapture(e.pointerId)
    at = {id: e.pointerId, x: e.clientX, y: e.clientY}
    base.hidden = false
    base.style.translate = `${e.clientX}px ${e.clientY}px`
    knob.style.translate = "0 0"
  }
  zone.onpointermove = e => {
    if (e.pointerId !== at?.id) return
    const x = e.clientX - at.x, y = e.clientY - at.y, d = Math.hypot(x, y), k = Math.min(1, 46 / (d || 1))
    knob.style.translate = `${x * k}px ${y * k}px`
    set("left", x < -14)
    set("right", x > 14)
    set("up", y < -26)
    set("down", y > 26)
  }
  zone.onpointerup = zone.onpointercancel = e => e.pointerId === at?.id && lift()
  const button = (a, ar, en) => {
    const b = h("button", {className: "t-" + a, tabIndex: -1}, L(ar, en))
    b.onpointerdown = e => {
      e.preventDefault()
      b.setPointerCapture(e.pointerId)
      set(a, 1)
    }
    b.onpointerup = b.onpointercancel = () => set(a, 0)
    return b
  }
  el.oncontextmenu = e => e.preventDefault()
  el.replaceChildren(zone, button("jump", "نط", "Jump"), button("atk", "ضرب", "Strike"), button("dash", "اندفاع", "Dash"), button("use", "تفاعل", "Use"), button("heal", "علاج", "Heal"), button("map", "خريطة", "Map"), button("ult", "نور", "Light"), button("emote", "حركة", "Move"))
  return (show, dash, ult, emote) => {
    const on = show && touchy()
    if (el.hidden === on) {
      el.hidden = !on
      lift()
      for (const a of ["jump", "atk", "dash", "use", "heal", "map", "ult", "emote"]) set(a, 0)
    }
    $(".t-dash", el).hidden = !dash
    $(".t-ult", el).hidden = !ult
    $(".t-emote", el).hidden = !emote
  }
}
STAR.tname = {left: ["عصا المشي", "Stick"], right: ["", ""], jump: ["زر النط", "Jump"], atk: ["زر الضرب", "Strike"], heal: ["زر العلاج", "Heal"], use: ["", "Use"], map: ["ومن الخريطة", "Map"], dash: ["زر الاندفاع", "Dash"]}
