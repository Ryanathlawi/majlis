const SHOWS = {}
const beside = (e, p, k) => {
  const x = p[0] - e[0], z = p[2] - e[2]
  return [p[0] - z * k, p[1], p[2] + x * k]
}
function theatre(id, make) {
  let st, seen = 0
  SHOWS[id] = {
    draw(c, W, H, t) {
      const E = land()
      if (!E) return false
      if (!seen) {
        seen = performance.now()
        return false
      }
      if (!st || st.E !== E) st = {...make(E), E}
      const all = st.shots.reduce((a, b) => a + b, 0), tall = H > W * 1.05
      let u = (performance.now() - seen) / 1000 % all, i = 0
      while (u > st.shots[i]) u -= st.shots[i++]
      const s = st.scene?.(i) || st.s
      s.clear()
      s.t = t
      s.fade = ease(clamp(Math.min(u, st.shots[i] - u) / .7, 0, 1))
      const cam = st.draw(i, u, t, L(1, -1), tall)
      const VP = E.show(c, s, cam, W, H)
      st.after?.(c, W, H, VP, i, u, t)
      return true
    },
    at(i) {
      seen = performance.now() - st.shots.slice(0, i).reduce((a, b) => a + b, 0) * 1000 - 3000
    }
  }
}
function menuOf(id, path, {load}, {text, picks, how, now = 0, title = text}) {
  const flat = SHOWS[id]?.flat, back = {label: ["رجوع", "Back"], go: ["m"]}, G = [["تلقائي", "Auto"], ["خفيف", "Low"], ["متوسط", "Medium"], ["عالي", "High"]]
  if (path[0] === "how") return {look: "main", text: ["كيف تلعب", "How to play"], picks: [...how.map(([a, e, x, y]) => ({label: [a, e], sub: [x, y], go: ["how"]})), back]}
  if (path[0] === "set") {
    if (path[1] === "gfx") conf.gfx = (conf.gfx + 1) % 4
    if (path[1] === "music") conf.music = !conf.music
    if (path[1] === "map") conf.map = !conf.map
    if (path[1]) {
      save_()
      tune(id)
    }
    return {look: "main", text: ["الإعدادات", "Settings"], now: path[1] === "map" || path[1] === "music" && !flat ? 1 : 0, picks: [...flat ? [] : [{label: ["الجرافيكس", "Graphics"], sub: G[conf.gfx], go: ["set", "gfx"]}], {label: ["الموسيقى", "Music"], sub: conf.music ? ["شغالة", "On"] : ["طافية", "Off"], go: ["set", "music"]}, ...id === "scrap" ? [{label: ["الكاميرا", "Camera"], sub: conf.map ? ["ثابتة على الماب كامل", "Fixed on the whole map"] : ["تلحق الشخصية", "Follows the survivor"], go: ["set", "map"]}] : [], {label: ["كيف تلعب", "How to play"], go: ["how"]}, back]}
  }
  if (!path[0]) return {look: "title", text: title, picks: [{label: ["ابدأ", "Start"], go: ["m"]}]}
  return {look: "main", text, now, picks: [...picks, {label: ["كيف تلعب", "How to play"], go: ["how"]}, {label: ["الإعدادات", "Settings"], go: ["set"]}]}
}
