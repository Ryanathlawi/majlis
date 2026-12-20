STAR.rooms.arena = {ch: 6, side: 1, theme: "sky", wall: "lr", n: ["ساحة النجوم", "The Arena of Stars"], g: [[0, 13]], p: [[10, 8, 11], [10, 25, 28], [7, 16, 20]], o: [["S", 18], ["P", 2], ["P", 34]]}
STAR.trials = [
  {id: "sprint", ch: 2, pay: 30, cup: 14, room: "trail", limit: 60, n: ["سباق القوافل", "The Caravan Run"], d: ["اقطع درب القوافل كامل قبل لا تخلص دقيقة", "Cross the whole Caravan Trail in under a minute"]},
  {id: "waves", ch: 2, pay: 60, cup: 11, room: "arena", n: ["ساحة الوحوش", "The Beast Arena"], d: ["عشر موجات ورا بعض، وبدون نار ترتاح عندها", "Ten waves in a row, with no fire to rest at"], l: ["cc", "ccf", "cjf", "jjff", "scjf", "gcc", "gffs", "wwjjc", "ggssf", "ggwwvj"]},
  {id: "one", ch: 3, pay: 80, cup: 13, room: "arena", n: ["قلب واحد", "One Heart"], d: ["ست موجات بقلب واحد، وبدون أي مهارة", "Six waves with a single heart and no skills at all"], l: ["cc", "cf", "cjf", "jjf", "sjc", "gff"]},
  {id: "rush", rush: 1, flag: "b_gate", pay: 120, cup: 12, n: ["ليلة الزعماء", "Night of the Bosses"], d: ["الزعماء الستة ورا بعض، وبين كل واحد والثاني قلبين بس", "All six bosses in a row, with only two hearts back between them"], l: ["crater", "deep", "salt3", "oasis3", "storm3", "gate"]}
]
STAR.clock = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0")
STAR.modes = [["هادية", "Gentle"], ["عادية", "Normal"], ["صعبة", "Hard"], ["كابوس", "Nightmare"]]
STAR.seconds = n => n === 1 ? "ثانية" : n === 2 ? "ثانيتين" : n < 11 ? n + " ثواني" : n + " ثانية"
STAR.challenge = (slot, s) => STAR.trials.map(q => {
  const won = s.trial?.[q.id], open = won || (q.flag ? s.f[q.flag] || (q.dlc ? s.ends?.south : s.ends) : s.ch >= q.ch)
  return {
    label: won ? [q.n[0] + "، تم", q.n[1] + ", done"] : q.n, off: !open, opt: {slot, trial: q.id},
    sub: !open ? q.dlc ? ["ينفتح بعد ما تهزم أم الظلام", "Opens after you defeat the Mother of Darkness"] : q.flag ? ["ينفتح بعد ما تهزم آكل النجوم", "Opens after you defeat the Star Eater"] : [`ينفتح في ${STAR.nth[q.ch - 1][0]}`, `Opens in ${STAR.nth[q.ch - 1][1]}`]
      : won ? [`أفضل وقت ${STAR.clock(won.t)}، ${STAR.modes[won.d][0]}`, `Best time ${STAR.clock(won.t)}, ${STAR.modes[won.d][1]}`] : [`${q.d[0]}، والجايزة ${STAR.points(q.pay)}`, `${q.d[1]}, for ${q.pay} points`]
  }
})
STAR.score = (c, T, W, H, L) => {
  const q = T.q, left = q.limit ? Math.max(0, q.limit - T.t) : T.t, y = W < H ? 92 : 40
  words(c, L(...q.n), W / 2, y, 17, "#ffd9a0", 700)
  words(c, STAR.clock(q.limit ? Math.ceil(left) : left), W / 2, y + 32, 30, q.limit && left < 10 ? "#ff9a7a" : "#f4e6c8", 700)
  if (q.l) words(c, q.rush ? L(`الزعيم ${T.n + 1} من ${q.l.length}`, `Boss ${T.n + 1} of ${q.l.length}`) : L(`الموجة ${T.n + 1} من ${q.l.length}`, `Wave ${T.n + 1} of ${q.l.length}`), W / 2, y + 62, 16, "rgba(244,236,220,.8)")
  if (!T.over) return
  const a = Math.min(1, T.over * 2), won = T.won
  c.globalAlpha = a
  c.fillStyle = "rgba(4,4,16,.86)"
  c.fillRect(0, 0, W, H)
  if (won) for (let i = 0; i < 14; i++) STAR.spark(c, W / 2 + Math.cos(i * 2.4) * (120 + i * 22), H * .4 + Math.sin(i * 2.4 + T.over * .4) * (50 + i * 7), 5 + i % 4 * 2, i % 2 ? "#ffd27a" : "#cfe0ff")
  words(c, won ? L("قدها وقدود", "You Did It") : L("مو هالمرة", "Not This Time"), W / 2, H * .4, 48, won ? "#ffd27a" : "#f4e6c8", 700)
  words(c, won ? L(`خلصتها في ${STAR.clock(T.t)}`, `Finished in ${STAR.clock(T.t)}`) : q.limit ? L("خلص الوقت أو خلصت القلوب", "Out of time or out of hearts") : L(`وصلت ${T.n + 1} من ${q.l.length}`, `You reached ${T.n + 1} of ${q.l.length}`), W / 2, H * .5, 20, "rgba(244,236,220,.85)")
  if (T.paid) words(c, L(`كسبت ${STAR.points(T.paid)}`, `You earned ${T.paid} points`), W / 2, H * .56, 20, "#9fe0c0", 700)
  words(c, touchy() ? L("اضغط الشاشة تعيد التحدي، أو رجوع وتطلع", "Tap to try again, or go back to leave") : L("اضغط Enter تعيد التحدي، أو Esc وتطلع", "Press Enter to try again, or Esc to leave"), W / 2, H * .66, 16, "#ffd9a0")
  c.globalAlpha = 1
}
