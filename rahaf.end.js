STAR.smooth = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u) }

STAR.cine = {
  send: {len: 58.4, hold: 31.4, lift: 1, lines: [
    [4.6, 7.4, "r", "بشتاق لك كل ليلة", "I will miss you every night"],
    [7.8, 11, "n", "يوم طحت، كنت أحسب إني ضعت", "When I fell, I thought I was lost"],
    [11.4, 14.6, "n", "وطلعت طايح عند أحنّ قلب في الأرض", "But I had landed beside the kindest heart on earth"],
    [15.2, 18.6, "r", "أوعدك ما أنام ليلة قبل ما أسلّم عليك", "I promise I will not sleep a night without greeting you"],
    [19, 23, "r", "وإذا سألوني ليه تطالعين السما، بقول لي فيها أحد", "And if they ask why I watch the sky, I will say someone of mine is up there"],
    [23.6, 27, "n", "وأنا أوعدك ما أغيب، حتى لو غطاني الغيم", "And I promise I will not leave, even when the clouds cover me"],
    [27.6, 31.2, "r", "لو يرجع الوقت، بدوّر عليك ورا الجبل مرة ثانية", "If time went back, I would look for you behind the ridge again"],
    [31.6, 34.4, "n", "وأنا لو يرجع، بطيح عندك", "And if it went back, I would fall beside you"],
    [35.2, 39, "r", "لا تلتفت وإنت طاير، أخاف أناديك ترجع", "Do not look back as you rise, I am afraid I would call you home"],
    [39.4, 42, "n", "أنا أقرب نجمة لخيمتك", "I will be the star closest to your tent"],
    [43.8, 46.8, "r", "مع السلامة يا نجم", "Goodbye, Najm"],
    [47.6, 51.2, "", "طار نجم، ورجع نوره للسما", "Najm rose, and his light returned to the sky"],
    [52, 57, "", "ورهف كبرت، وكل ليلة تطالع فوق خيمتها، والنجمة تلمع لها", "And Rahaf grew up, and every night she looks above her tent, and the star shines for her"]]},
  rise: {len: 25, lift: 1, both: 1, lines: [
    [4.6, 7.4, "n", "تمسكي فيني زين", "Hold on to me tight"],
    [7.8, 10.6, "r", "مسكتك، وما بفلتك", "I have you, and I will not let go"],
    [13, 17, "", "وطاروا سوا، والأرض تصغر تحتهم", "And they rose together, the earth growing small beneath them"],
    [18.4, 23.6, "", "ومن ذيك الليلة، صار في السما نجمتين قريبات من بعض", "And since that night, two stars sit close together in the sky"]]},
  stay: {len: 15, lines: [
    [4.6, 7.4, "n", "ما بروح، هنا بيتي", "I am not leaving, this is my home"],
    [7.8, 10.4, "r", "وأنا ما بخليك تطفى أبد", "And I will never let you go out"],
    [10.8, 14.2, "", "ورجعوا سوا للمخيم، والنار للحين تولّع", "And they returned to the camp together, where the fire was still burning"]]},
  beat: q => q.t < 10 ? q.t : Math.max(10, q.t - (STAR.cine[q.k].hold || 0)),
  pose(q) {
    const K = STAR.cine[q.k], S = STAR.smooth, t = STAR.cine.beat(q), up = K.lift ? Math.pow(Math.max(0, t - 12) / 8, 1.8) * 420 : 0, gone = K.lift ? S(t, 15, 19) : 0, hug = t > 3.5 && (K.both || !K.lift || t < 11.4)
    const come = S(t, 0, 2.5), near = S(t, 2.7, 3.8), part = K.lift && !K.both ? S(t, 11.2, 12.4) : 0, sway = hug ? Math.sin(q.t * 1.1) * .03 : 0
    return {
      hug, sway, gone, up, zoom: 1.5 + 1.6 * S(t, 2, 5) - 1.6 * (K.lift ? S(t, 10.8, 13.6) : 0),
      r: {x: q.x, y: q.y - (K.both ? up : 0), a: K.both ? 1 - gone : 1},
      n: {x: (q.nx + (q.x + 46 - q.nx) * come) - 29 * near + 16 * part, y: q.ny + (q.y - q.ny) * come - Math.sin(come * Math.PI) * 40 - part * 12 - up, a: 1 - gone},
      stars: K.lift ? S(t, 18, 20.5) : 0
    }
  },
  actors(c, q, t, k) {
    const at = STAR.cine.beat(q), P = STAR.cine.pose(q), {r, n} = P, K = STAR.cine[q.k]
    k.glow(c, n.x, n.y - 30, 120 + 90 * STAR.smooth(at, 3.5, 9), "rgba(170,200,255,A)", (.28 + (P.hug ? .16 : 0)) * n.a)
    const lean = s => { c.rotate(P.sway + (P.hug ? s * .05 : 0)) }
    const girl = part => {
      c.save()
      c.globalAlpha = r.a
      c.translate(r.x, r.y)
      c.scale(.48, .48)
      lean(1)
      RAHAF.draw(c, {t, face: 1, hug: P.hug ? 1 : 0, shut: P.hug, look: !P.hug && at > 11.4, part})
      c.restore()
    }
    if (r.a > .02) girl()
    if (n.a > .02) {
      c.save()
      c.globalAlpha = n.a
      c.translate(n.x, n.y)
      c.scale(.49, .49)
      if (P.hug) lean(-1)
      NAJM.draw(c, {t, face: -1, hug: P.hug ? 1 : 0, shut: P.hug, float: P.up > 4 || at < 2.4 ? 1 : 0, reach: !P.hug && at < 15 ? 1 : 0, fade: (q.k === "stay" ? .5 * (1 - STAR.smooth(at, 2.6, 3.4)) : .55 * (1 - STAR.smooth(at, 2.6, 3.4) + STAR.smooth(at, 11.4, 13)) + P.gone * .45)})
      c.restore()
    }
    if (P.hug && r.a > .02) girl("arm")
    if (K.lift && at > 11.5 && n.a > 0) for (let i = 0; i < 26; i++) {
      const u = (t * .22 + i * .618) % 1, x = n.x + Math.sin(i * 5.1 + t) * 34 * (1 - u * .4), y = n.y - 20 + u * 130
      c.globalAlpha = Math.sin(u * Math.PI) * n.a * .9
      disc(c, x, y, 1 + i % 3 * .6, "#dfe9ff")
    }
    c.globalAlpha = 1
  }
}

STAR.roll = {
  recap: [
    ["رهف شافت نجمة تطيح ورا الجبل، وراحت تدور عليها، ولقت ولد اسمه نجم", "Rahaf saw a star fall behind the ridge, went looking for it, and found a boy she named Najm"],
    ["نزلوا البير سوا، ومشوا بين مدن نايمة تحت الرمل، وعرفوا وين طريق السما", "They went down the well together, walked through cities asleep under the sand, and learned where the road to the sky was"],
    ["في مدينة الملح كانت فيه نجمة محبوسة، ورهف حلفت ما أحد يحبس نجم", "In the Salt City a star was locked away, and Rahaf swore no one would ever cage Najm"],
    ["الواحة تاخذ الذكريات، ونجم صار نوره يخف يوم بعد يوم", "The oasis takes memories, and day after day Najm's light grew fainter"],
    ["في ليلة ما فيها قمر، لف يدينه حولها، ومشوا وسط العاصفة", "On a night without a moon, he wrapped his arms around her and they walked through the storm"],
    ["وصلوا راس الجبل الأبيض، وكان لازم رهف تختار", "They reached the top of the White Mountain, and Rahaf had to choose"]
  ],
  roles: k => [
    [["القصة", "Story"], ["ريان الأثلاوي", "Ryan Alathlawi"]],
    [["المؤلف والمخرج", "Author and Director"], ["ريان الأثلاوي", "Ryan Alathlawi"]],
    [["الكاتب والحوارات", "Writer and Dialogue"], ["ريان الأثلاوي", "Ryan Alathlawi"]],
    [["تصميم العالم والشخصيات", "World and Character Design"], ["إيوان", "Iwan"]],
    [["البرمجة والتحريك", "Programming and Animation"], ["إيوان", "Iwan"]],
    [["بطولة", "Starring"], ["رهف", "Rahaf"], ["نجم", "Najm"]],
    [["الأعداء والزعماء", "The Bosses"], ["ظل الكثيب", "Shade of the Dune"], ["حارس البير", "Warden of the Well"], ["سجّان الملح", "The Salt Jailer"], ["السراب", "The Mirage"], ["قلب العاصفة", "Heart of the Storm"], ["آكل النجوم", "The Star Eater"]],
    ...k === "stay" ? [] : [[["موسيقى النهاية", "Ending Music"], ["نوكتورن لفريدريك شوبان", "Nocturne by Frédéric Chopin"], ["تسجيل Musopen", "Recorded by Musopen"]]],
    [["موسيقى الفصول", "Chapter Music"], ["HoliznaCC0", "HoliznaCC0"], ["vitalezzz", "vitalezzz"], ["Kistol", "Kistol"], ["Écrivain", "Écrivain"], ["cynicmusic", "cynicmusic"], ["Tsorthan Grove", "Tsorthan Grove"], ["تسجيلات Musopen", "Musopen recordings"]],
    [["أصوات الشخصيات", "Character Voices"], ["تسجيلات LibriVox", "LibriVox recordings"]],
    [["شكر خاص", "Special Thanks"], ["لك، لأنك مشيت الطريق لين آخره", "To you, for walking the road to its end"]]
  ],
  len: k => [5.5, ...STAR.roll.recap.map(() => 6.5), 8 + STAR.roll.roles(k).reduce((a, r) => a + 1.15 + r.length * .72, 0)],
  draw(c, q, W, H, t, k) {
    const L = k.L, d = STAR.roll.len(q.k)[q.i], u = q.t, i = q.i, last = i === 7, themes = ["desert", "desert", "cave", "salt", "oasis", "storm", "sky", "desert"], th = STAR.themes[themes[i]], wide = W > 760, ground = H * .84
    const a = Math.min(1, u / .8, (d - u) / .8), ta = Math.max(0, Math.min(1, (u - .7) / .8, (d - .7 - u) / .6))
    k.backdrop(c, W, H, (i ? 900 * i : 0) + (last ? 0 : u * 46), 0, th, themes[i] === "cave")
    const e = c.createLinearGradient(0, ground, 0, H)
    e.addColorStop(0, th.earth[0])
    e.addColorStop(1, th.earth[1])
    c.fillStyle = e
    c.fillRect(0, ground, W, H)
    c.fillStyle = th.top[1]
    c.fillRect(0, ground, W, 3)
    c.fillStyle = th.top[0]
    c.fillRect(0, ground + 3, W, 6)
    const put = (who, x, y, s, o) => { c.save(); c.translate(x, y); c.scale(s, s); who.draw(c, {t, ...o}); c.restore() }
    const twinkle = (x, y, r) => {
      k.glow(c, x, y, r * 9, "rgba(190,215,255,A)", .5 + Math.sin(t * 2.4 + x) * .12)
      for (const z of [1, .6]) {
        c.save()
        c.translate(x, y)
        c.rotate(z < 1 ? Math.PI / 4 : 0)
        for (const s of [0, 1]) { c.rotate(Math.PI / 2 * s); poly(c, "#f4f8ff", -r * 2.6 * z, 0, 0, -r * .28, r * 2.6 * z, 0, 0, r * .28) }
        c.restore()
      }
      disc(c, x, y, r * .5, "#fff")
    }
    const s = Math.min(1.25, H / 520)
    if (!i) twinkle(W / 2, H * .2, 7 + Math.sin(t * 2))
    else if (!last) {
      const x = W / 2 + (u / d - .5) * W * .16, f = Math.min(.75, (i - 1) * .14), hold = i === 5
      if (!hold) put(NAJM, x - 74 * s, ground, s * .96, {walk: 1, face: 1, fade: f})
      put(RAHAF, x + (hold ? 0 : 40 * s), ground, s, {run: 1, t: t * .5, face: 1})
      if (hold) put(NAJM, x - 24 * s, ground, s * .96, {walk: 1, hug: 1, face: 1, fade: f, t: t * .8})
    } else if (wide) {
      const x = W * (L(1, 0) ? .24 : .76)
      c.fillStyle = "#0d0a16"
      c.beginPath()
      c.moveTo(x - 150, ground)
      c.lineTo(x - 120, ground - 96)
      c.quadraticCurveTo(x - 40, ground - 132, x + 44, ground - 96)
      c.lineTo(x + 60, ground)
      c.fill()
      k.glow(c, x - 34, ground - 34, 100, "rgba(255,150,60,A)", .4 + Math.sin(t * 9) * .04)
      box(c, x - 54, ground - 64, 40, 64, 5, "#3a1d10")
      if (q.k !== "rise") put(RAHAF, x + (q.k === "stay" ? 84 : 110), ground, s * .8, {face: q.k === "stay" ? 1 : -1})
      if (q.k === "stay") put(NAJM, x + 150, ground, s * .78, {face: -1, fade: 0})
      else twinkle(x - 40, H * .24, 8 + Math.sin(t * 2) * 1.5)
      if (q.k === "rise") twinkle(x + 4, H * .2, 7 + Math.sin(t * 2 + 1) * 1.5)
    }
    const v = c.createLinearGradient(0, 0, 0, H)
    v.addColorStop(0, "rgba(3,4,14,.72)")
    v.addColorStop(.5, "rgba(3,4,14,.2)")
    v.addColorStop(1, "rgba(3,4,14,.35)")
    c.fillStyle = v
    c.fillRect(0, 0, W, H)
    c.globalAlpha = ta
    if (!i) {
      words(c, L("رهف", "Rahaf"), W / 2, H * .42, 84, "#f6efe0", 700)
      words(c, L(...k.title), W / 2, H * .58, 24, "#e8b64c", 600)
    } else if (!last) {
      words(c, L(...STAR.nth[i - 1]), W / 2, H * .11, 15, "#e8b64c", 600)
      words(c, L(...STAR.ch[i - 1].n), W / 2, H * .19, 34, "#f6efe0", 700)
      k.rows(c, L(...STAR.roll.recap[i - 1]), 20, Math.min(W - 60, 640)).forEach((ln, j) => words(c, ln, W / 2, H * .3 + j * 34, 20, "rgba(244,236,220,.92)"))
    } else {
      c.save()
      const x = wide ? W * (L(1, 0) ? .64 : .36) : W / 2, f = c.createLinearGradient(0, 0, 0, H)
      let y = H * .92 - Math.max(0, u - .8) * (H * .92 + STAR.roll.roles(q.k).reduce((a, r) => a + 52 + r.length * 34, 0) - H * .5) / (d - 4)
      const top = y
      STAR.roll.roles(q.k).forEach((r, n, all) => {
        const end = n === all.length - 1
        r.forEach((ln, j) => {
          const yy = end ? Math.max(y, H * .44 + j * 40) : y, edge = Math.max(0, Math.min(1, (yy - H * .06) / 60, (H * .96 - yy) / 60))
          c.globalAlpha = ta * edge
          if (edge) words(c, L(...ln), x, yy, j ? 25 : 16, j ? "#f6efe0" : "#e8b64c", j ? 700 : 600)
          y += j ? 36 : 34
        })
        y += 40
      })
      c.restore()
    }
    c.globalAlpha = 1
    c.fillStyle = `rgba(0,0,0,${1 - Math.max(0, a)})`
    c.fillRect(0, 0, W, H)
  }
}
