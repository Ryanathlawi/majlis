SCRAP.num = (n, pct = "", sign = 1) => `\u2066${sign && n > 0 ? "+" : ""}${n}${pct}\u2069`
SCRAP.say = (pair, v) => {
  const t = pick(pair)
  return t.replace(/%s%/g, SCRAP.num(v, "%")).replace(/%s/g, SCRAP.num(v)).replace(/%n%/g, SCRAP.num(Math.abs(v), "%", 0)).replace(/%n/g, SCRAP.num(Math.abs(v), "", 0))
}
SCRAP.foul = {price: 1, more: 1, foehp: 1, foedmg: 1, foespd: 1}
SCRAP.lines = m => Object.entries(m).map(([k, v]) => {
  const good = v > 0 !== !!SCRAP.foul[k], st = SCRAP.stats[k]
  return h("li", {className: good ? "up" : "down"}, st ? h("span", null, `${SCRAP.num(v, st[2])} ${pick(st)}`) : SCRAP.say(SCRAP.fx[k], v))
})
SCRAP.facts = (k, t, p) => {
  const w = SCRAP.wtier(k, t), s = p ? SCRAP.sheet(p) : null, S = SCRAP.stats, two = n => +n.toFixed(2), near = w.act === "stab" || w.act === "sweep"
  let d = w.d
  if (s) {
    for (const q in w.sc) d += w.sc[q] * s[q]
    d = Math.max(1, d * Math.max(.05, 1 + s.dmg / 100))
  }
  const fast = s ? s.rate >= 0 ? 1 / (1 + s.rate / 100) : 1 - s.rate / 100 : 1
  const rows = [
    [["الضرر", "Damage"], `${Math.round(d)}${w.shots > 1 ? " × " + w.shots : ""}`], [["يقوى مع", "Scales with"], Object.keys(w.sc).map(q => pick(S[q])).join(L("، ", ", "))],
    [["كل", "Every"], L(`${two(w.cd * fast)} ثانية`, `${two(w.cd * fast)} s`)], [["حرجة", "Critical"], `×${w.crit[1]} \u2066${Math.max(0, w.crit[0] + (s?.crit || 0))}%\u2069`], w.act !== "mine" && [["المدى", "Range"], Math.max(72, Math.round(w.r + (s?.range || 0) * (near ? .5 : 1)))]
  ].filter(Boolean)
  const more = [
    w.steal && [`${w.steal}% سرقة صحة`, `${w.steal}% life steal`], w.burn && [`يحرق العدو ${Math.round(w.burn)} في الثانية`, `Burns for ${Math.round(w.burn)} a second`], w.pierce && [`يخترق ${w.pierce}`, `Pierces ${w.pierce}`],
    w.bounce && [`يرتد ${w.bounce}`, `Bounces ${w.bounce}`], w.critbounce && [`الضربة الحرجة ترتد ${w.critbounce}`, `Critical hits bounce ${w.critbounce}`], w.boom && ["ينفجر عند الضربة", "Explodes on impact"],
    w.chain && [`البرق ينتقل لـ ${w.chain} أعداء`, `Lightning jumps to ${w.chain} enemies`], w.slow && ["يبطّئ الأعداء", "Slows enemies"], w.home && ["الطيارة تلحق العدو", "The plane chases its target"], w.turret && ["كل واحد يعطيك برج", "Each one builds a turret"],
    w.same && [`+${w.same} ضرر عن كل مضرب ثاني معك`, `+${w.same} damage for every other bat you hold`]
  ].filter(Boolean)
  return [h("dl", null, rows.map(([a, b]) => h("div", null, h("dt", null, pick(a)), h("dd", null, b)))), more.length ? h("ul", null, more.map(x => h("li", {className: "up"}, pick(x)))) : null]
}
SCRAP.tname = t => t < 5 ? pick(SCRAP.tiers[t]) : `${pick(SCRAP.tiers[4])} \u2066+${t - 4}\u2069`
SCRAP.tint = t => SCRAP.tiers[Math.min(4, t)][2]
SCRAP.hues = t => `--c:${SCRAP.tint(t)};--e:${SCRAP.tiers[Math.min(4, t)][3]}`
SCRAP.rank = t => "t" + Math.min(4, t)
SCRAP.badge = t => h("b", {className: "badge"}, SCRAP.tname(t))
SCRAP.frame = (...k) => h("div", {className: "stand"}, h("i"), ...k)
SCRAP.pic = (kind, id) => {
  const c = h("canvas", {width: 176, height: 176, className: "pic"})
  c.getContext("2d").drawImage(SCRAP.icon(kind, id), 0, 0)
  return c
}
SCRAP.coin = n => h("span", {className: "coin"}, h("i"), String(n))
SCRAP.panel = p => {
  const s = SCRAP.sheet(p), sets = Object.entries(s.sets).filter(([, n]) => n > 1)
  return h("aside", {className: "ledger"}, h("h3", null, `${pick(SCRAP.chars[p.char].n)} ${L("مستوى", "level")} ${p.lvl}`), h("dl", null, Object.entries(SCRAP.stats).map(([k, st]) => h("div", {className: s[k] > (k === "hp" ? 10 : 0) ? "up" : s[k] < 0 ? "down" : ""}, h("dt", null, pick(st)), h("dd", null, SCRAP.num(s[k], st[2] || "", 0))))),
    sets.length ? h("p", {className: "sets"}, sets.map(([k, n]) => h("span", null, `${pick(SCRAP.sets[k])} ${n}`))) : null)
}
SCRAP.lair = (run, api) => {
  const el = $("#lair"), tone = SCRAP.ear.tone
  let over
  el.onpointerover = e => {
    const b = e.pointerType === "mouse" && e.target.closest("button:not(:disabled)")
    if (b && b !== over) tone("hover", .3)
    over = b
  }
  const hint = (b, make) => {
    const show = () => {
      $(".tip", el)?.remove()
      if ($(".deal", el)) return
      const t = h("div", {className: "tip" + (b.classList.contains("t4") ? " t4" : "")}, make()), r = b.getBoundingClientRect()
      el.append(t)
      const w = t.offsetWidth, q = t.offsetHeight
      t.style.left = clamp(r.x + r.width / 2 - w / 2, 12, innerWidth - w - 12) + "px"
      t.style.top = (r.top - q - 14 > 8 ? r.top - q - 14 : Math.min(innerHeight - q - 8, r.bottom + 14)) + "px"
    }, hide = () => $(".tip", el)?.remove()
    b.addEventListener("pointerenter", e => e.pointerType === "mouse" && show())
    b.addEventListener("pointerleave", hide)
    b.addEventListener("focus", () => (b.matches(":focus-visible") || root.dataset.hand === "pad") && (b.scrollIntoView({block: "nearest"}), show()))
    b.addEventListener("blur", hide)
    return b
  }
  let chosen = null, stop = 0, busy = 0
  const place = () => {
    const d = $(".deal", el), on = $(".slot.on", el)
    if (!d || !on) return
    const r = on.getBoundingClientRect(), w = d.offsetWidth, q = d.offsetHeight, gap = 18, mid = r.x + r.width / 2, under = r.bottom + gap + q <= innerHeight - 8, over = r.top - gap - q >= 8, side = !under && !over
    const x = side ? r.left - gap - w >= 8 ? r.left - gap - w : r.right + gap : mid - w / 2, left = clamp(x, 10, Math.max(10, innerWidth - w - 10))
    d.dataset.at = side ? "side" : under ? "under" : "over"
    d.style.left = left + "px"
    d.style.top = (under ? r.bottom + gap : over ? r.top - gap - q : clamp(r.y + r.height / 2 - q / 2, 8, Math.max(8, innerHeight - q - 8))) + "px"
    d.style.setProperty("--x", clamp(mid - left, 24, w - 24) + "px")
  }
  let snug = 1, kept = ""
  const fit = () => {
    const duo = $(".duo", el), key = [run.wave, innerWidth, innerHeight, $$(".arms > *", el).length].join()
    if (!duo || el.className !== "shop") return
    if (innerWidth <= 1000 || innerHeight <= 520) return duo.style.zoom = ""
    if (key !== kept) snug = 1
    kept = key
    const parts = $$(".offers, .gear, .gear > section > :not(.bag), .flank > *", duo), out = () => Math.max(...parts.map(q => q.getBoundingClientRect().bottom)) > innerHeight - 10
    duo.style.zoom = snug
    while (out() && snug > .5) duo.style.zoom = snug = +(snug - .025).toFixed(3)
    const bag = $(".bag", el)
    for (let z = 1; bag && z > .3; z -= .04) {
      bag.style.zoom = z
      if (bag.scrollHeight <= bag.clientHeight + 1) break
    }
  }
  const size = () => {
    fit()
    place()
  }
  const fold = back => {
    const d = $(".deal", el), on = $(".slot.on", el)
    chosen = null
    d?.remove()
    on?.classList.remove("on")
    if (back) on?.focus({preventScroll: true})
    return !!d
  }
  const leave = e => {
    const d = $(".deal", el)
    if (d && !busy && !d.contains(e.target) && !e.target.closest(".slot.on") && !(e.type === "pointerdown" && e.target.closest("button.slot"))) fold()
  }
  const shut = () => {
    stop = 1
    el.onpointerdown = null
    el.removeEventListener("focusin", leave)
    el.removeEventListener("scroll", place, true)
    removeEventListener("resize", size)
    if (top_()?.el === el) pop(true)
  }
  const paint = (focus, ...kids) => {
    const at = [...$$("button", el)].indexOf(document.activeElement)
    el.replaceChildren(...kids.filter(Boolean))
    el.onpointerdown = leave
    el.addEventListener("focusin", leave)
    el.addEventListener("scroll", place, true)
    addEventListener("resize", size)
    el.scrollTop = el.hidden ? 0 : el.scrollTop
    if (top_()?.el !== el) push(el)
    fit()
    const all = focusable()
    ;(focus && $(focus, el) || all[Math.min(Math.max(0, at), all.length - 1)] || all[0])?.focus({preventScroll: true})
    place()
  }
  const seat = i => run.players.length > 1 ? h("b", {className: "seat", style: `--c:${TEAM[i]}`}, L(`اللاعب ${i + 1}`, `Player ${i + 1}`)) : null
  const head = (title, sub, ...tail) => h("header", null, h("div", null, h("h2", null, title), sub && h("p", null, sub)), ...tail)
  const spin = (id, holder) => {
    const c = h("canvas", {width: 560, height: 560}), q = c.getContext("2d"), t0 = performance.now(), w = SCRAP.chars[id].start[0], flat = SCRAP.upright.has(w)
    holder.replaceChildren(c)
    const go = () => {
      if (!c.isConnected || stop) return
      const t = (performance.now() - t0) / 1000, x = 418, y = 330 + Math.sin(t * 2) * 5, r = flat ? 0 : -.75 + Math.sin(t * 1.6) * .06, g = flat ? 0 : (SCRAP.grip[w] ?? -78) * 1.15
      q.clearRect(0, 0, 560, 560)
      SCRAP.draw.shade(q, 260, 518, 130)
      const hand = {x: x + Math.cos(r) * g, y: y + Math.sin(r) * g + (flat ? 30 : 0)}
      SCRAP.stamp(q, SCRAP.arm(w), x, y, 1.15, r)
      SCRAP.stand(q, id, 260, 516, 1.62, t, {reach: [null, hand]})
      if (!conf.still) requestAnimationFrame(go)
    }
    go()
  }
  const me = {
    shut,
    pickChar(i, life, done, back) {
      const list = Object.values(SCRAP.chars), free = c => !c.open || life.open?.[c.id] || location.protocol === "file:", hold = h("div", {className: "turn"}), info = h("div", {className: "info"})
      let shown
      const show = c => {
        if (shown === c.id) return
        shown = c.id
        const ok = free(c), g = c.open
        info.replaceChildren(h("h3", null, ok ? pick(c.n) : L("مقفول", "Locked")), h("p", null, ok ? pick(c.say) : ""), ok ? h("ul", null, SCRAP.lines(c.m)) : h("p", {className: "goal"}, SCRAP.say(SCRAP.goals[g[0]], g[1])), g && !ok && SCRAP.sums.includes(g[0]) ? h("div", {className: "gauge"}, h("i", {style: `width:${Math.min(100, (life[g[0]] || 0) / g[1] * 100)}%`}), h("span", null, `${Math.min(g[1], Math.floor(life[g[0]] || 0))} / ${g[1]}`)) : "", ok && life.best?.[c.id] ? h("p", {className: "goal"}, L(`أبعد موجة ${life.best[c.id]}`, `Furthest wave ${life.best[c.id]}`)) : "")
        spin(c.id, hold)
        hold.classList.toggle("dark", !ok)
      }
      const cells = h("div", {className: "cells"}, list.map(c => h("button", {className: "cell" + (free(c) ? "" : " off"), onfocus: () => show(c), onpointerenter: () => show(c), onclick: () => {
        show(c)
        if (!free(c)) return sfx.back()
        sfx.ok()
        done(c.id)
      }}, SCRAP.pic("h", c.id), h("span", null, free(c) ? pick(c.n) : L("مقفول", "Locked")))))
      el.back = back
      el.className = "pickers"
      paint(".cell", head(L("اختر شخصيتك", "Pick your survivor"), L("كل واحد يغيّر قوانين اللعب", "Each one bends the rules"), seat(i), h("button", {className: "ghost", onclick: back}, L("رجوع", "Back"))), h("div", {className: "duo"}, cells, h("div", {className: "view"}, hold, info)))
    },
    pickWeapon(i, id, done, back) {
      el.back = back
      el.className = "pickers"
      const t = SCRAP.chars[id].tier || 0
      paint(".offer", head(L("اختر سلاحك", "Pick your weapon"), L("يطلق لحاله، وأنت عليك الحركة", "It fires by itself, you do the moving"), seat(i), h("button", {className: "ghost", onclick: back}, L("رجوع", "Back"))), h("div", {className: "offers"}, SCRAP.chars[id].start.map(k => h("button", {className: "offer", style: `--c:${SCRAP.tint(t)}`, onclick: () => {
        sfx.ok()
        done(k)
      }}, SCRAP.pic("w", k, t), h("h3", null, pick(SCRAP.weapons[k].n)), h("small", null, SCRAP.weapons[k].set.map(x => pick(SCRAP.sets[x])).join(L("، ", ", "))), SCRAP.facts(k, t)))))
    },
    pickDanger(life, done, back) {
      const max = location.protocol === "file:" ? 5 : life.danger || 0
      el.back = back
      el.className = "pickers"
      paint(`.danger:nth-child(${Math.min(max, life.last ?? 0) + 1})`, head(L("اختر الخطر", "Pick the danger"), L("اعبر الموجة 20 عشان ينفتح اللي بعده، وبعدها تكمل بدون نهاية", "Clear wave 20 to open the next one, then keep going without end"), h("button", {className: "ghost", onclick: back}, L("رجوع", "Back"))), h("div", {className: "dangers"}, SCRAP.dangers.map((d, n) => h("button", {className: "danger", disabled: n > max, style: `--c:${["#c5cba0", "#d6cf96", "#dfbf78", "#d9a06a", "#cc8263", "#b8685a"][n]}`, onclick: () => {
        sfx.ok()
        done(n)
      }}, h("b", null, String(n)), h("h3", null, pick(d.n)), h("p", null, n > max ? L("مقفول", "Locked") : pick(d.say))))))
    },
    ups(p, i, done) {
      const cost = Math.max(1, Math.floor(run.wave * .5) + (p.uprolls || 0) * Math.max(1, Math.floor(run.wave * .4)))
      p.pick ||= SCRAP.choices(p)
      el.back = api.quit
      el.className = "ups"
      paint(".offer", head(L("ارتفع مستواك", "Level up"), p.ups > 1 ? L(`باقي لك ${p.ups} ترقيات`, `${p.ups} upgrades to pick`) : L("اختر ترقية وحدة", "Pick one upgrade"), seat(i), SCRAP.coin(p.cash)), h("div", {className: "duo"}, h("div", null, h("div", {className: "offers"}, p.pick.map(o => h("button", {className: "offer up " + SCRAP.rank(o.t), style: SCRAP.hues(o.t), onclick: () => {
        tone("reward") || sfx.ok()
        p.up[o.k] = (p.up[o.k] || 0) + o.v
        p.ups--
        p.pick = null
        p.uprolls = 0
        done()
      }}, SCRAP.badge(o.t), SCRAP.frame(h("b", {className: "gain"}, SCRAP.num(o.v, SCRAP.stats[o.k][2]))), h("h3", null, pick(SCRAP.stats[o.k]))))), h("div", {className: "foot"}, h("button", {className: "ghost reroll", disabled: p.cash < cost, onclick: () => {
        sfx.move()
        SCRAP.spend(run, p, cost)
        p.uprolls = (p.uprolls || 0) + 1
        p.pick = null
        api.keep()
        me.ups(p, i, done)
      }}, SCRAP.hands.chip("roll"), L("غيّر الخيارات", "Reroll"), SCRAP.coin(cost)))), SCRAP.panel(p)))
    },
    gift(p, i, done) {
      const o = SCRAP.item[p.gifts[0]], worth = SCRAP.scrap(run, p, o.price), next = take => {
        take ? sfx.ok() : sfx.back()
        if (take) p.items[o.id] = (p.items[o.id] || 0) + 1
        else p.cash += worth
        p.gifts.shift()
        done()
      }
      el.back = api.quit
      el.className = "ups"
      paint(".solid", head(L("فتحت صندوق", "You opened a crate"), L("خذ الغرض أو حوّله صواميل", "Take the item or turn it into nuts"), seat(i), SCRAP.coin(p.cash)), h("div", {className: "duo"}, h("div", {className: "one"}, h("div", {className: "offer deal-in " + SCRAP.rank(o.tier), style: SCRAP.hues(o.tier)}, SCRAP.badge(o.tier), SCRAP.frame(SCRAP.pic("i", o.id)), h("h3", null, pick(o.n)), h("ul", null, SCRAP.lines(o.m))), h("div", {className: "foot"}, h("button", {className: "solid", onclick: () => next(1)}, L("خذه", "Take it")), h("button", {className: "ghost", onclick: () => next(0)}, L("فكّكه", "Recycle"), SCRAP.coin(worth)))), SCRAP.panel(p)))
    },
    shop(p, i, last, done) {
      const s = SCRAP.sheet(p), cost = SCRAP.rollcost(run, p), blood = SCRAP.chars[p.char].blood, purse = SCRAP.purse(p, s), again = f => {
        api.keep()
        busy = 1
        me.shop(p, i, last, done)
        if (f) $(f, el)?.focus({preventScroll: true})
        busy = 0
        if (f) leave({target: document.activeElement})
      }
      if (typeof chosen === "string" ? !p.items[chosen] : chosen !== null && !p.weapons[chosen]) chosen = null
      const dealt = p.dealt, top = Math.max(...p.shop.map(o => o.sold || o.lock ? 0 : o.t))
      p.dealt = 0
      if (dealt && top > 1 && conf.sfx) (top > 3 ? [-12, 0, 3, 7, 12, 15, 19] : top > 2 ? [0, 4, 7, 12, 16] : [0, 3, 7]).forEach((v, k) => note(392 * 2 ** (v / 12), .5, .022, "triangle", .006, .25 + k * .08))
      const cards = p.shop.map((o, j) => {
        const it = o.w ? SCRAP.weapons[o.id] : SCRAP.item[o.id], n = SCRAP.bill(p, o), full = o.w && !SCRAP.room(p, o, s), have = !o.w && p.items[o.id], up = o.w && p.weapons.some(w => w.k === o.id && w.t === o.t)
        if (o.sold) return h("div", {className: "offer gone"}, h("p", null, L("انباع", "Sold")))
        return h("div", {className: `offer ${SCRAP.rank(o.t)}${o.lock ? " held" : dealt ? " deal-in" : ""}`, style: `${SCRAP.hues(o.t)};--n:${j}`}, SCRAP.badge(o.t), SCRAP.frame(SCRAP.pic(o.w ? "w" : "i", o.id)), h("h3", null, pick(it.n)), h("small", null, `${o.w ? it.set.map(x => pick(SCRAP.sets[x])).join(L("، ", ", ")) : it.max === 1 ? L("واحد فقط", "One only") : it.max ? L(`حدّه ${it.max}`, `Limit ${it.max}`) : L("غرض", "Item")}${have ? L(`، معك ${have}`, `, you have ${have}`) : ""}`),
          h("div", {className: "body"}, o.w ? SCRAP.facts(o.id, o.t, p) : h("ul", null, SCRAP.lines(it.m))), up ? h("em", null, p.weapons.length < s.slots ? L("معك مثله وتقدر تدمجهم", "You hold one to merge it with") : L("يندمج مع اللي معك", "Merges with yours")) : full ? h("em", {className: "down"}, L("خانات السلاح مليانة", "No free weapon slot")) : null,
          h("div", {className: "acts"}, h("button", {className: "solid buy" + j, disabled: purse < n || full, onclick: () => {
            SCRAP.buy(run, p, j) ? tone("purchase") || sfx.ok() : tone("blocked") || sfx.back()
            again(`.buy${j},.buy${(j + 1) % 4},.buy${(j + 2) % 4},.buy${(j + 3) % 4},.go`)
          }}, blood ? h("span", {className: "coin blood"}, h("i"), String(n)) : SCRAP.coin(n)), h("button", {className: "ghost lock" + j, title: L("احجزه للموجة الجاية", "Keep it for the next wave"), onclick: () => {
            o.lock = o.lock ? 0 : 1
            tone(o.lock ? "lock" : "unlock") || sfx.move()
            again(".lock" + j)
          }}, o.lock ? L("محجوز", "Held") : L("احجز", "Hold"), SCRAP.hands.chip("lock"))))
      })
      const arms = Array.from({length: Math.max(s.slots, p.weapons.length)}, (_, j) => {
        const w = p.weapons[j]
        return w ? hint(h("button", {className: `slot arm${j} ${SCRAP.rank(w.t)}${chosen === j ? " on" : ""}`, style: SCRAP.hues(w.t), "aria-label": pick(SCRAP.weapons[w.k].n), onclick: () => {
          chosen = chosen === j ? null : j
          sfx.ok()
          again(chosen === j && inside() || ".arm" + j)
        }}, SCRAP.pic("w", w.k, w.t), w.t > 4 && h("b", null, `\u2066+${w.t - 4}\u2069`), SCRAP.twin(p, j) >= 0 && h("i")), () => [h("h3", null, `${pick(SCRAP.weapons[w.k].n)} ${SCRAP.tname(w.t)}`), ...SCRAP.facts(w.k, w.t, p).filter(Boolean)]) : h("span", {className: "slot"})
      })
      const w = typeof chosen === "number" && p.weapons[chosen], own = typeof chosen === "string" && SCRAP.item[chosen], bag = Object.entries(p.items).map(([id, n]) => [SCRAP.item[id], n]).sort((a, b) => b[0].tier - a[0].tier), lift = w && SCRAP.forgecost(run, p, chosen)
      const cost_ = n => blood ? h("span", {className: "coin blood"}, h("i"), String(n)) : SCRAP.coin(n)
      const inside = () => /pad|key/.test(root.dataset.hand) ? ".deal button:not(:disabled)" : ""
      const deal = w ? h("div", {className: "deal " + SCRAP.rank(w.t), style: SCRAP.hues(w.t)}, h("h3", null, `${pick(SCRAP.weapons[w.k].n)} ${SCRAP.tname(w.t)}`), SCRAP.facts(w.k, w.t, p), h("div", {className: "foot"}, SCRAP.twin(p, chosen) >= 0 && h("button", {className: "solid", onclick: () => {
        SCRAP.merge(run, p, chosen)
        tone("achievement") || sfx.ok()
        chosen = p.weapons.findIndex(x => x === w)
        again(".arm" + chosen)
      }}, L("ادمجهم", "Merge")), h("button", {className: "ghost forge", disabled: purse < lift, onclick: () => {
        SCRAP.forge(run, p, chosen) ? tone("achievement") || sfx.ok() : sfx.back()
        again(".forge:not(:disabled),.arm" + chosen)
      }}, L("طوّره", "Upgrade"), cost_(lift)), h("button", {className: "ghost", disabled: p.weapons.length < 2, onclick: () => {
        SCRAP.sell(run, p, chosen)
        chosen = null
        tone("drop") || sfx.back()
        again(".arm0")
      }}, L("فكّكه", "Recycle"), SCRAP.coin(SCRAP.scrap(run, p, SCRAP.wtprice(w.k, w.t))))))
        : own ? h("div", {className: "deal " + SCRAP.rank(own.tier), style: SCRAP.hues(own.tier)}, h("h3", null, pick(own.n)), h("ul", null, SCRAP.lines(own.m)), h("div", {className: "foot"}, h("button", {className: "ghost toss", onclick: () => {
          SCRAP.toss(run, p, own.id)
          tone("drop") || sfx.back()
          again(p.items[own.id] ? ".toss" : ".go")
        }}, p.items[own.id] > 1 ? L("فكّك واحد", "Recycle one") : L("فكّكه", "Recycle"), SCRAP.coin(SCRAP.scrap(run, p, own.price))))) : null
      const bets = last && h("div", {className: "bets"}, h("h3", null, L("رهان الموجة الجاية", "A bet on the next wave")), h("p", null, L("اختياري، تصعّبها على نفسك وتاخذ أكثر", "Optional, make it harder and earn more")), Object.entries(SCRAP.bets).map(([k, b]) => h("button", {className: `bet bet-${k}${run.bet === k ? " on" : ""}`, "aria-pressed": String(run.bet === k), onclick: () => {
          run.bet = run.bet === k ? null : k
          tone(run.bet ? "lock" : "unlock") || sfx.move()
          again(".bet-" + k)
        }}, h("b", null, pick(b.n)), h("span", {className: "down"}, pick(b.say)), h("span", {className: "up"}, pick(b.win)))))
      el.back = () => fold(1) ? sfx.back() : api.quit()
      el.className = "shop"
      paint(".buy0,.go", head(L("المتجر", "Shop"), p.bag > 0 ? L(`خلصت الموجة ${run.wave}، وباقي لك ${p.bag} صامولة تجيك مع اللي تلقطه الموجة الجاية`, `Wave ${run.wave} cleared, ${p.bag} more nuts will come with the ones you pick up next wave`) : L(`خلصت الموجة ${run.wave}`, `Wave ${run.wave} cleared`), seat(i), blood ? h("span", {className: "coin blood"}, h("i"), String(purse)) : SCRAP.coin(p.cash), h("button", {className: "ghost reroll", disabled: p.cash < cost, onclick: () => {
        SCRAP.roll(run, p) ? tone("swipe", .7) || sfx.move() : sfx.back()
        again(".reroll")
      }}, SCRAP.hands.chip("roll"), L("غيّر العروض", "Reroll"), cost ? SCRAP.coin(cost) : h("span", null, p.free > 1 ? L(`مجانًا ${p.free}`, `Free ${p.free}`) : L("مجانًا", "Free"))), h("button", {className: "solid go", onclick: () => {
        tone("start") || sfx.ok()
        chosen = null
        done()
      }}, SCRAP.hands.chip("go"), last ? L(`ابدأ الموجة ${run.wave + 1}`, `Start wave ${run.wave + 1}`) : L("اللاعب التالي", "Next player"))),
      h("div", {className: "duo"}, h("div", {className: "stall"}, h("div", {className: "offers"}, cards), h("div", {className: "gear"}, h("section", null, h("h3", null, L(`الأسلحة ${p.weapons.length} من ${s.slots}`, `Weapons ${p.weapons.length} of ${s.slots}`)), h("div", {className: "slots arms" + (arms.length > 8 ? " many" : "")}, arms), bets), h("section", null, h("h3", null, L("الأغراض", "Items")), bag.length ? h("div", {className: "slots bag"}, bag.map(([it, n]) => hint(h("button", {className: `slot own-${it.id} ${SCRAP.rank(it.tier)}${chosen === it.id ? " on" : ""}`, style: SCRAP.hues(it.tier), "aria-label": pick(it.n), onclick: () => {
        chosen = chosen === it.id ? null : it.id
        sfx.ok()
        again(chosen === it.id && inside() || ".own-" + it.id)
      }}, SCRAP.pic("i", it.id, it.tier), n > 1 && h("b", null, String(n))), () => [h("h3", null, n > 1 ? `${pick(it.n)} \u2066×${n}\u2069` : pick(it.n)), h("ul", null, SCRAP.lines(it.m))]))) : h("p", null, L("ما اشتريت شي للحين", "Nothing bought yet"))))), h("div", {className: "flank"}, SCRAP.panel(p), h("button", {className: "ghost rig-open", onclick: () => {
        sfx.ok()
        SCRAP.hands.open(() => again(".rig-open"))
      }}, SCRAP.hands.chip("pause"), L("التحكم", "Controls")))), deal)
    }
  }
  return me
}
