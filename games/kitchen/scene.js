const MATBAKH = {
  evening: {sun: [.46, .74, .62], sc: [1.55, 1.2, .84], zen: [.1, .08, .24], hor: [.5, .26, .26], amb: [.33, .28, .34], gnd: [.2, .13, .1], fog: [.001, 0, 1], cloud: [.4, .8], star: .3, glow: 1, expo: 1, sat: 1.1, ray: 0},
  dark: {sun: [.3, .8, .5], sc: [.1, .13, .26], zen: [.01, .012, .05], hor: [.03, .03, .08], amb: [.045, .05, .1], gnd: [.03, .03, .05], fog: [.001, 0, 1], cloud: [.3, .5], star: 1, glow: 1, expo: 1.35, sat: 1.06, ray: 0},
  at: (x, y) => [x - 5, y - 3],
  bits: once(() => {
    const ball = (q, n, r, f) => {
      const a = seeded(n * 7 + 1)
      for (let i = 0; i < n; i++) f(a, i, r)
    }, coins = (q, rim, flesh, more) => [[-.065, 0, .03], [.07, .012, .035], [0, .03, -.055]].forEach(([x, y, z], i) => q.at(x, y, z, () => {
      q.cyl(0, 0, 0, .075, .028, rim, MT.paint, .075, 20)
      q.cyl(0, .0285, 0, .063, .004, flesh, MT.paint, .063, 20)
      more?.(q)
    }, i, .12, .1))
    const tomato = q => {
      q.ball(0, .095, 0, .11, "#dd3a2a", MT.paint, .095, .11, 20)
      for (let i = 0; i < 5; i++) q.tube([[0, .185, 0], [Math.sin(i * 1.257) * .04, .192, Math.cos(i * 1.257) * .04], [Math.sin(i * 1.257) * .065, .178, Math.cos(i * 1.257) * .065]], t => .011 * (1 - t * .8), "#3f8a3c", MT.matte, 5, .5)
      q.tube([[0, .18, 0], [.006, .215, .004]], .008, "#3f7a34", MT.matte, 5)
    }, grains = (q, r, h, c, n = 90, y = 0) => {
      const a = seeded(n)
      q.ball(0, y, 0, r, c, MT.matte, h, r, 20)
      for (let i = 0; i < n; i++) {
        const t = a() * TAU, o = Math.sqrt(a()) * r * .96
        q.at(Math.sin(t) * o, y + h * Math.sqrt(1 - (o / r) ** 2), Math.cos(t) * o, () => q.ball(0, 0, 0, .007, lerp3(rgb3(c), [1, .97, .86], a() * .6), MT.matte, .006, .019, 6), a() * 6, (a() - .5) * .8)
      }
    }, sack = (q, c, top, band) => {
      q.lathe([[0, 0], [.1, 0], [.13, .04], [.13, .13], [.1, .18], [.12, .21], [.105, .21], [.09, .18], [0, .18]], c, MT.cloth, {seg: 20})
      grains(q, .095, .04, top, 60, .185)
      q.lathe([[.132, .07], [.134, .12]], band, MT.cloth, {seg: 20})
    }, plate = q => q.lathe([[0, 0], [.1, 0], [.12, .012], [.2, .035], [.205, .042], [.19, .042], [.12, .022], [0, .02]], "#fbfaf5", MT.paint, {seg: 34}), drum = q => {
      q.ball(-.03, .075, 0, .1, "#f2a98e", MT.skin, .07, .075, 18)
      q.tube([[.04, .07, 0], [.13, .06, 0]], t => .035 - t * .018, "#f2a98e", MT.skin, 8)
      q.tube([[.11, .06, 0], [.19, .06, 0]], .012, "#fff3e6", MT.paint, 7)
      for (const z of [-.012, .012]) q.ball(.195, .06, z, .017, "#fff3e6", MT.paint, .017, .017, 8)
    }, M = {
      plate: sculpt(plate),
      tomato: sculpt(tomato),
      "tomato+": sculpt(q => coins(q, "#cf3226", "#ff7560", q => {
        for (let i = 0; i < 5; i++) q.ball(Math.sin(i * 1.257) * .036, .034, Math.cos(i * 1.257) * .036, .011, "#ffe2a0", MT.paint, .003, .016, 8)
      })),
      cucumber: sculpt(q => {
        for (const [z, r] of [[-.045, .3], [.045, -.2]]) q.at(0, .045, z, () => {
          q.tube([[-.16, 0, 0], [-.08, .01, 0], [.08, .01, 0], [.16, 0, 0]], t => .042 * Math.sqrt(Math.max(.05, 1 - (t * 2 - 1) ** 4)), "#2f7a35", MT.paint, 12)
          for (let i = 0; i < 6; i++) q.tube([[-.13, Math.sin(i) * .036, Math.cos(i) * .036], [.13, Math.sin(i) * .036, Math.cos(i) * .036]], .006, "#67b35a", MT.paint, 4)
        }, r)
      }),
      "cucumber+": sculpt(q => coins(q, "#33803a", "#dcf2b6", q => {
        for (let i = 0; i < 6; i++) q.ball(Math.sin(i * 1.047) * .028, .033, Math.cos(i * 1.047) * .028, .006, "#b0cf7c", MT.paint, .002, .012, 6)
      })),
      onion: sculpt(q => {
        q.lathe([[0, 0], [.03, .003], [.09, .04], [.11, .085], [.08, .14], [.03, .18], [.018, .23], [0, .235]], "#b0588c", MT.paint, {seg: 24})
        for (let i = 0; i < 10; i++) q.tube([[.04, .012], [.092, .04], [.112, .085], [.082, .14], [.03, .182]].map(([r, y]) => [Math.sin(i * .628) * r, y, Math.cos(i * .628) * r]), .003, "#dba0c6", MT.paint, 4)
      }),
      "onion+": sculpt(q => coins(q, "#c77fae", "#fbeaf4", q => {
        for (const r of [.05, .034, .018]) q.lathe([[r, .032], [r, .038], [r - .006, .038]], "#d79ac0", MT.paint, {seg: 18})
      })),
      chicken: sculpt(drum),
      "chicken+": sculpt(q => {
        for (const [x, y, z, a] of [[-.06, 0, .03, .3], [.06, 0, .04, 1.2], [0, 0, -.06, .7], [.01, .06, .01, 2]]) q.at(x, y, z, () => q.box(0, 0, 0, .085, .06, .075, "#f4b39b", MT.skin, .02, 3), a)
      }),
      rice: sculpt(q => sack(q, "#e8d5ac", "#fffaf0", "#4c9a6a")),
      lentil: sculpt(q => sack(q, "#b98350", "#e58a32", "#7a3f22")),
      milk: sculpt(q => {
        q.box(0, 0, 0, .13, .2, .13, "#f8fbff", MT.paint, .01)
        q.box(0, .06, 0, .134, .08, .134, "#4d8fe0", MT.paint, .01)
        for (const g of [-1, 1]) q.quad([-.065, .2, g * .065], [.065, .2, g * .065], [.065, .26, 0], [-.065, .26, 0], "#e3ecf8", MT.paint)
        q.box(0, .255, 0, .13, .025, .012, "#f8fbff", MT.paint, .004)
      }),
      dough: sculpt(q => {
        q.ball(0, .055, 0, .13, "#f3dfb5", MT.skin, .065, .12, 20)
        q.ball(.03, .085, .02, .075, "#f8e8c4", MT.skin, .045, .07, 16)
      }),
      syrup: sculpt(q => {
        q.lathe([[0, 0], [.08, 0], [.095, .02], [.095, .11], [.05, .16], [.045, .2], [0, .2]], "#7a3514", MT.glass, {seg: 20})
        q.cyl(0, .195, 0, .05, .035, "#e0b050", MT.metal)
        q.lathe([[.0965, .045], [.0965, .095]], "#ffe6b0", MT.cloth, {seg: 20})
      }),
      salad: sculpt(q => {
        plate(q)
        const a = seeded(4)
        for (let i = 0; i < 16; i++) {
          const t = a() * TAU, o = Math.sqrt(a()) * .12
          q.at(Math.sin(t) * o, .03 + (.12 - o) * .45, Math.cos(t) * o, () => {
            q.cyl(0, 0, 0, .042, .016, i % 2 ? "#cf3226" : "#33803a", MT.paint, .042, 14)
            q.cyl(0, .0155, 0, .034, .003, i % 2 ? "#ff7560" : "#dcf2b6", MT.paint, .034, 14)
          }, a() * 6, (a() - .5) * 1.1, (a() - .5) * 1.1)
        }
        for (let i = 0; i < 10; i++) q.at((a() - .5) * .16, .07, (a() - .5) * .16, () => q.ball(0, 0, 0, .022, "#5aa04a", MT.leaf, .004, .034, 8), a() * 6, a() - .5)
      }),
      soup: sculpt(q => {
        q.lathe([[0, 0], [.07, 0], [.08, .015], [.17, .075], [.18, .1], [.165, .1], [.15, .08], [0, .08]], "#fbfaf5", MT.paint, {seg: 34})
        q.lathe([[.16, .088], [0, .09]], "#e39a2f", MT.paint, {seg: 34})
        q.tube([[-.08, .092, .02], [-.02, .094, -.03], [.04, .093, .02], [.09, .092, -.01]], .006, "#fff0c9", MT.matte, 5)
        for (let i = 0; i < 5; i++) q.ball(Math.sin(i * 2.4) * .06, .092, Math.cos(i * 2.4) * .06, .014, "#5aa04a", MT.leaf, .003, .02, 6)
      }),
      kabsa: sculpt(q => {
        plate(q)
        grains(q, .155, .075, "#e09a48", 150, .02)
        q.at(0, .075, 0, () => q.ball(0, .02, 0, .085, "#a8541f", MT.paint, .05, .065, 18))
        q.tube([[.06, .1, 0], [.15, .13, .02]], .011, "#fff3e6", MT.paint, 7)
        for (const [x, z] of [[-.1, .06], [.07, .09], [-.06, -.1]]) q.ball(x, .075, z, .02, "#7a2f1c", MT.paint, .012, .014, 8)
      }),
      saleeg: sculpt(q => {
        plate(q)
        grains(q, .16, .05, "#fbf3df", 150, .02)
        q.ball(0, .075, 0, .085, "#c47a35", MT.paint, .05, .065, 18)
        q.tube([[.06, .085, 0], [.15, .11, .02]], .011, "#fff3e6", MT.paint, 7)
      }),
      luqaimat: sculpt(q => {
        plate(q)
        const p = [[0, 0, 0], [.08, 0, 0], [-.08, 0, 0], [.04, 0, .07], [-.04, 0, .07], [.04, 0, -.07], [-.04, 0, -.07], [0, .06, .04], [.04, .06, -.02], [-.04, .06, -.02], [0, .11, 0]]
        for (const [x, y, z] of p) {
          q.ball(x, .062 + y, z, .043, "#b9651f", MT.paint, .041, .043, 14)
          q.tube([[x - .03, .085 + y, z], [x, .105 + y, z + .01], [x + .028, .087 + y, z - .01]], .006, "#4a1d0c", MT.paint, 5)
        }
      }),
      plain: sculpt(q => {
        plate(q)
        for (const [x, y, z] of [[0, 0, 0], [.08, 0, 0], [-.08, 0, 0], [.04, 0, .07], [-.04, 0, .07], [.04, 0, -.07], [-.04, 0, -.07], [0, .06, .03], [0, .06, -.04]]) q.ball(x, .062 + y, z, .043, "#d98a3c", MT.paint, .041, .043, 14)
      }),
      mutabbaq: sculpt(q => {
        plate(q)
        for (const [x, y, z, a] of [[-.06, 0, -.05, .1], [.06, 0, -.04, -.1], [-.05, 0, .06, .2], [.06, 0, .06, 0], [0, .045, 0, .5]]) q.at(x, .025 + y, z, () => {
          q.box(0, 0, 0, .115, .042, .1, "#dca24c", MT.matte, .014, 3)
          for (const k of [-.025, .02]) q.ball(k, .042, k * .6, .018, "#9c5f20", MT.matte, .002, .014, 8)
        }, a)
      }),
      crate: sculpt(q => {
        for (const g of [-1, 1]) for (const y of [0, .1]) {
          q.box(0, y, g * .37, .82, .08, .035, "#b07a48", MT.wood, .01)
          q.box(g * .39, y, 0, .035, .08, .74, "#b07a48", MT.wood, .01)
        }
        q.box(0, 0, 0, .78, .03, .72, "#7a4e2a", MT.wood, .01)
      }),
      base: sculpt(q => {
        q.box(0, 0, 0, 1, .84, 1, "#256a72", MT.paint, .02)
        q.box(0, .08, .49, .84, .6, .04, "#2c7a80", MT.paint, .02)
        q.ball(.28, .42, .52, .025, "#e0b050", MT.metal, .025, .02, 10)
        for (let i = 0; i < 6; i++) {
          const x = -.42 + i * .168
          q.quad([x - .07, .75, .505], [x, .71, .505], [x + .07, .75, .505], [x, .79, .505], i % 2 ? "#f2c14e" : "#f0e2c6", MT.paint, [0, 0, 1])
        }
      }),
      top: sculpt(q => q.box(0, .84, 0, 1.02, .08, 1.02, "#e2b47c", MT.wood, .02)),
      stove: sculpt(q => {
        q.box(0, 0, 0, 1, .86, 1, "#3a3d4c", MT.paint, .03)
        q.box(0, .12, .49, .74, .44, .04, "#17181f", MT.glass, .02)
        q.tube([[-.32, .64, .55], [.32, .64, .55]], .018, "#c3cad8", MT.metal, 8)
        for (let i = 0; i < 4; i++) q.ball(-.3 + i * .2, .75, .51, .035, "#c3cad8", MT.metal, .035, .02, 12)
        q.box(0, .86, 0, .98, .05, .98, "#23252f", MT.metal, .02)
        for (let i = 0; i < 4; i++) q.at(0, .91, 0, () => q.box(.19, 0, 0, .24, .03, .035, "#101116", MT.metal, .008), i * Math.PI / 2 + .78)
        q.cyl(0, .9, 0, .1, .025, "#5a5f70", MT.metal)
      }),
      pot: sculpt(q => {
        q.lathe([[0, 0], [.27, 0], [.31, .03], [.32, .26], [.335, .28], [.31, .28], [.295, .05], [0, .04]], "#c9b08a", MT.metal, {seg: 34})
        for (const g of [-1, 1]) q.tube([[g * .315, .2, -.07], [g * .39, .21, -.05], [g * .39, .21, .05], [g * .315, .2, .07]], .017, "#8a5c2a", MT.metal, 7)
      }),
      stew: sculpt(q => q.lathe([[.3, 0], [.15, .006], [0, .008]], "#ffffff", MT.paint, {seg: 30})),
      ladle: sculpt(q => {
        q.tube([[0, 0, 0], [.05, .3, 0], [.07, .42, 0]], .012, "#c3cad8", MT.metal, 7)
        q.ball(0, 0, 0, .05, "#c3cad8", MT.metal, .03)
      }),
      board: sculpt(q => {
        q.box(0, 0, 0, .78, .05, .58, "#f2d9a8", MT.wood, .02)
        q.box(0, .049, .23, .78, .004, .03, "#c99a5a", MT.wood, .001)
      }),
      knife: sculpt(q => {
        q.box(0, -.014, .06, .028, .03, .13, "#3a2a24", MT.wood, .01)
        for (const g of [-1, 1]) q.quad([g * .004, .016, 0], [g * .004, .016, -.24], [g * .004, -.02, -.2], [g * .004, -.045, 0], "#dfe5ee", MT.metal, [g, 0, 0])
      }),
      stack: sculpt(q => {
        for (let i = 0; i < 6; i++) q.at(0, i * .022, 0, () => plate(q), 0, 0, 0, 1.45)
      }),
      pass: sculpt(q => {
        q.box(0, .92, 0, .99, .012, .99, "#c8374a", MT.rug, .004)
        for (const x of [-.36, .36]) q.box(x, .932, 0, .1, .004, .99, "#f5ead2", MT.cloth, .001)
        q.at(.3, .935, -.3, () => {
          q.lathe([[.1, 0], [.1, .015], [.085, .02], [.07, .06], [.02, .08], [0, .08]], "#e0b050", MT.metal, {seg: 22})
          q.ball(0, .09, 0, .014, "#fff3c4", MT.metal)
        })
      }),
      bin: sculpt(q => {
        q.lathe([[0, 0], [.34, 0], [.38, .03], [.42, .8], [.44, .84], [.4, .84], [.36, .1], [0, .08]], "#565c70", MT.metal, {seg: 28})
        for (const y of [.25, .5]) q.lathe([[.4, y], [.42, y + .02], [.405, y + .04]], "#7b839b", MT.metal, {seg: 28})
      }),
      ring: sculpt(q => {
        for (const g of [-1, 1]) {
          q.box(0, .925, g * .5, 1.06, .03, .05, "#ffffff", MT.glow, .01)
          q.box(g * .505, .925, 0, .05, .03, 1.04, "#ffffff", MT.glow, .01)
        }
      })
    }
    return M
  }),
  hall: once(() => ({
    table: sculpt(q => {
      q.cyl(0, 0, 0, .34, .06, "#6b4426", MT.wood)
      q.cyl(0, .05, 0, .07, .36, "#6b4426", MT.wood)
      q.cyl(0, .4, 0, .72, .05, "#9c6236", MT.wood, .72, 34)
      q.lathe([[.5, .452], [.42, .454], [0, .455]], "#c8374a", MT.rug, {seg: 34})
    }),
    cushion: sculpt(q => {
      q.box(0, 0, 0, .56, .16, .56, "#ffffff", MT.rug, .07, 3)
      q.box(0, .15, 0, .22, .012, .22, "#f2c14e", MT.rug, .005)
    }),
    dallah: sculpt(q => q.lathe([[0, 0], [.07, 0], [.085, .04], [.05, .12], [.03, .17], [.05, .2], [0, .27]], "#e0b050", MT.metal, {seg: 18})),
    plant: sculpt(q => {
      q.lathe([[0, 0], [.2, 0], [.27, .4], [.29, .42], [.25, .42], [0, .36]], "#b4693f", MT.mud, {seg: 20})
      const r = seeded(8)
      for (let i = 0; i < 26; i++) {
        const a = r() * TAU, l = .7 + r() * .6, o = .25 + r() * .5, x = Math.sin(a), z = Math.cos(a), w = [z * .06, 0, -x * .06], m = [x * o * .5, .4 + l * .75, z * o * .5]
        q.tri([0, .38, 0], m.map((v, k) => v + w[k]), [x * o, .4 + l * .8, z * o], "#4f8a3f", MT.leaf, [x * .3, .9, z * .3])
        q.tri([0, .38, 0], m.map((v, k) => v - w[k]), [x * o, .4 + l * .8, z * o], "#5d9a48", MT.leaf, [x * .3, .9, z * .3])
      }
    })
  })),
  seats: [[-4.2, -6, .5], [-2.6, -6, -.5], [-.4, -7.4, .5], [1.2, -7.4, -.5], [5.1, -6.6, .6], [6.5, -6.6, -.6]],
  rooms: [],
  room(E, map) {
    const old = MATBAKH.rooms[map]
    if (old?.E === E) return old
    const s = E.scene(), row = KITCHENS[map][0], w = [row.indexOf("W") - 5, row.lastIndexOf("W") - 4], gap = [Math.max(-4.8, w[0] - 1.1), Math.min(5.8, w[1] + 1.1)], H = MATBAKH.hall(), r = seeded(map + 3)
    s.fix(sculpt(q => {
      const box = (a, b, c, d, e, f, col, mat, rr = .04) => q.box((a + b) / 2, c, (e + f) / 2, b - a, d - c, f - e, col, mat, rr)
      for (let y = 0; y < 7; y++) for (let x = 0; x < 11; x++) q.quad([x - 5, 0, y - 2], [x - 4, 0, y - 2], [x - 4, 0, y - 3], [x - 5, 0, y - 3], (x + y) % 2 ? "#c9825c" : "#f0dcb8", MT.tile, [0, 1, 0])
      q.quad([-26, -.03, 16], [26, -.03, 16], [26, -.03, -3], [-26, -.03, -3], "#5a3426", MT.wood, [0, 1, 0])
      q.quad([-12, -.01, -3], [13, -.01, -3], [13, -.01, -10.2], [-12, -.01, -10.2], "#b97f54", MT.tile, [0, 1, 0])
      q.quad([-5.4, .004, -4.6], [7.4, .004, -4.6], [7.4, .004, -8.8], [-5.4, .004, -8.8], "#8c2f3a", MT.rug, [0, 1, 0])
      for (const z of [-4.75, -8.65]) q.quad([-5.4, .008, z], [7.4, .008, z], [7.4, .008, z - .14], [-5.4, .008, z - .14], "#f2c14e", MT.rug, [0, 1, 0])
      const WALL = "#e9c99a", CAP = "#8a5230"
      for (const [a, b] of [[-5.25, gap[0]], [gap[1], 6.25]]) if (b - a > .3) {
        box(a, b, 0, 2.25, -3.3, -3.06, WALL, MT.mud)
        box(a - .04, b + .04, 2.22, 2.36, -3.36, -3, CAP, MT.wood, .03)
        for (let x = a + .12; x < b - .1; x += .24) q.quad([x - .09, 2.06, -3.052], [x, 2, -3.052], [x + .09, 2.06, -3.052], [x, 2.12, -3.052], Math.round(x / .24) % 2 ? "#c8374a" : "#256a72", MT.paint, [0, 0, 1])
        if (b - a < 1.6) continue
        box(a + .3, b - .3, 1.5, 1.555, -3.1, -2.82, CAP, MT.wood, .015)
        for (let x = a + .5; x < b - .4; x += .31) {
          const k = r(), c = ["#c8374a", "#e0a03a", "#4f8a3f", "#7a3f22", "#f0e2c6"][Math.floor(r() * 5)]
          if (k > .4) {
            q.cyl(x, 1.555, -2.95, .085, .19, c, MT.paint)
            q.cyl(x, 1.745, -2.95, .075, .03, "#e0b050", MT.metal)
          } else q.lathe([[0, 0], [.06, 0], [.1, .08], [.05, .18], [.06, .22], [0, .22]].map(p => [p[0], p[1]]), c, MT.mud, {seg: 3}) || q.at(x, 1.555, -2.95, () => q.lathe([[0, 0], [.06, 0], [.1, .08], [.05, .18], [.06, .22], [0, .22]], "#b4693f", MT.mud, {seg: 16}))
        }
        for (let x = a + .7; x < b - .5; x += .62) q.at(x, 1.46, -2.98, () => {
          q.tube([[0, .03, 0], [0, -.12, 0]], .012, "#8a5c2a", MT.metal, 5)
          q.at(0, -.25, 0, () => q.lathe([[0, 0], [.15, 0], [.16, .02], [.15, .05], [.14, .02], [0, .015]], "#c9743a", MT.metal, {seg: 22}), 0, Math.PI / 2)
        })
      }
      for (const x of gap) {
        box(x - .16, x + .16, 0, 2.7, -3.36, -3, "#c98a5a", MT.mud, .04)
        box(x - .22, x + .22, 2.68, 2.82, -3.42, -2.94, CAP, MT.wood, .03)
      }
      for (const x of [-5.25, 6.02]) {
        box(x, x + .22, 0, .7, -3.2, 4.05, WALL, MT.mud)
        box(x - .05, x + .27, .68, .78, -3.2, 4.1, CAP, MT.wood, .03)
      }
      box(-12, 13, 0, 4.2, -10.5, -10.2, "#d9a874", MT.mud)
      box(-12, 13, 4.15, 4.4, -10.55, -10.05, CAP, MT.wood)
      for (let i = 0; i < 9; i++) {
        const x = -9.6 + i * 2.5
        box(x - .6, x + .6, 1, 2.6, -10.24, -10.15, CAP, MT.wood, .03)
        box(x - .5, x + .5, 1.1, 2.5, -10.2, -10.12, "#ffb55e", MT.glow, .02)
        for (const k of [-.25, 0, .25]) box(x + k - .02, x + k + .02, 1.1, 2.5, -10.13, -10.09, CAP, MT.wood, .01)
        box(x - .5, x + .5, 1.76, 1.8, -10.13, -10.09, CAP, MT.wood, .01)
      }
    }), M4.id())
    for (const [x, z] of [[-3.4, -6], [.4, -7.4], [5.8, -6.6]]) {
      s.fix(H.table, pose(x, 0, z))
      s.fix(H.dallah, pose(x + .1, .455, z - .2))
      for (const [a, b, i] of [[.95, 0, 0], [-.95, 0, 1], [0, -.95, 2], [0, .95, 1]]) s.fix(H.cushion, pose(x + a, 0, z + b, a * .2), [[.85, .22, .3], [.16, .42, .46], [.9, .66, .25]][i])
    }
    for (const [x, z] of [[-6.6, -9.4], [8.4, -9.4], [-6.4, -4], [8, -3.9]]) s.fix(H.plant, pose(x, 0, z, x))
    const lamps = [[-3.4, 2.5, -6], [.4, 2.6, -7.4], [5.8, 2.5, -6.6], [gap[0], 2.3, -2.8], [gap[1], 2.3, -2.8]]
    return MATBAKH.rooms[map] = {E, s, gap, w, lamps, bits: MATBAKH.bits()}
  },
  glow(R, t, dark) {
    const s = R.s
    s.spread = [7.5, 17]
    R.lamps.forEach(([x, y, z], i) => {
      s.put(SCENERY.lantern(), pose(x, y - .5, z, i, 0, Math.sin(t * 1.1 + i) * .05, 1.1), [1, 1, 1], .2)
      if (i < 3) s.put(BONE(), boneAt([x, y, z], [x, 4.4, z], .012), [.2, .12, .08])
      const off = dark && i > 2
      if (!off) s.lamp([x, y - .3, z + .15], i < 3 ? 5.4 : 5, (dark ? [2.6, 1.5, .6] : [2.3, 1.35, .58]).map(v => v * (1 + Math.sin(t * 9 + i * 3) * .04)))
      s.puff(x, y - .28, z, .5, [1.3, .75, .3], off ? .1 : .3, 1)
    })
  },
  food(s, k, M) {
    s.put(MATBAKH.bits()[k] || MATBAKH.bits().plate, M)
  },
  carry(s, it, M) {
    const b = MATBAKH.bits()
    if (!it.plate) return MATBAKH.food(s, it, M)
    if (it.pot === "luqaimat") return s.put(it.add.length ? b.luqaimat : b.plain, M)
    if (it.pot) return s.put(b[it.pot], M)
    if (it.add.length === 2 && it.add.every(x => /tomato|cucumber/.test(x))) return s.put(b.salad, M)
    s.put(b.plate, M)
    it.add.forEach((a, i) => MATBAKH.food(s, a, M4.mul(M, pose((i - (it.add.length - 1) / 2) * .12, .03, 0, 0, 0, 0, .75))))
  },
  station(s, q, t, goods) {
    const b = MATBAKH.bits(), [x, z] = MATBAKH.at(q.x + .5, q.y + .5), P = (y = 0, k = 1, ry = 0, dx = 0, dz = 0) => pose(x + dx, y, z + dz, ry, 0, 0, k), turn = q.x === 0 ? Math.PI / 2 : q.x === 10 ? -Math.PI / 2 : q.y === 6 ? Math.PI : 0
    if (q.q === "X") return s.put(b.bin, P())
    if (q.q === "F") {
      s.put(b.stove, P(0, 1, turn))
      s.put(b.pot, P(.93))
      const on = q.pot.length || q.burnt, c = q.burnt ? [.07, .06, .05] : q.done ? rgb3(q.done.top) : q.pot.length ? [.6, .4, .22] : null
      if (c) s.put(b.stew, P(1.12 + (q.burnt ? -.04 : Math.sin(t * 3 + q.x) * .004)), c)
      if (!q.done && !q.burnt) q.pot.forEach((f, i) => !/rice|lentil|milk|syrup/.test(f) && MATBAKH.food(s, f, pose(x + Math.sin(i * 2.1 + t * .5) * .13, 1.07 + Math.sin(t * 2.6 + i * 2) * .012, z + Math.cos(i * 2.1 + t * .5) * .13, t * .5 + i, .2, 0, .85)))
      if (!on) return
      if (!q.burnt) {
        for (let i = 0; i < 10; i++) {
          const a = i * .628, f = .8 + Math.sin(t * 17 + i * 2.3) * .2
          s.puff(x + Math.sin(a) * .2, .93, z + Math.cos(a) * .2, .075 * f, i % 3 ? [.5, 1.2, 4] : [4, 1.7, .4], .8, 1)
        }
        s.lamp([x, 1.2, z + .5], 2.4, [1.6, .8, .35])
      }
      const bad = q.burnt || q.t > 2
      for (let i = 0; i < (q.t || q.burnt ? 9 : 4); i++) {
        const p = (t * .42 + i / 9) % 1
        s.puff(x + Math.sin(t + i * 2.4) * .12 * (.5 + p), 1.22 + p * (bad ? 1.7 : 1.15), z + Math.cos(t * .8 + i * 2.4) * .1, .1 + p * .26, bad ? [.06, .055, .06] : [.9, .88, .85], (bad ? .55 : .2) * Math.sin(p * Math.PI))
      }
      return
    }
    s.put(b.base, P(0, 1, turn))
    s.put(b.top, P())
    if (goods.includes(q.q)) {
      s.put(b.crate, P(.92, 1, turn))
      const big = ["rice", "lentil", "milk", "syrup", "dough"].includes(q.q)
      for (let i = 0; i < (big ? 4 : 7); i++) MATBAKH.food(s, q.q, big ? pose(x + (i % 2 ? .18 : -.18), .95, z + (i > 1 ? .16 : -.16), i * 1.3, 0, 0, 1.15) : pose(x + (i % 3 - 1) * .24 + (i > 5 ? .24 : 0), .94 + (i > 5 ? .12 : 0), z + (Math.floor(i / 3) - .5) * .28 * (i > 5 ? 0 : 1), i * 1.7, 0, 0, 1.05))
    } else if (q.q === "B") {
      s.put(b.board, P(.92, 1, turn))
      if (!q.busy) s.put(b.knife, pose(x + .26, .985, z + .05, turn + .25, 0, Math.PI / 2))
    } else if (q.q === "P") s.put(b.stack, P(.92, 1.15))
    else if (q.q === "W") s.put(b.pass, P())
    if (q.item) MATBAKH.carry(s, q.item, P(q.q === "B" ? .972 : .93, q.item.plate ? 1.5 : 1.35))
  },
  chef(s, u, t, o = {}) {
    const [x, z] = MATBAKH.at(u.x, u.y), k = CAST[u.who].h || 1, m = folk(s, u.who, pose(x, 0, z, u.ry || 0, 0, 0, .92), {t, seed: u.i, walk: u.walk, act: u.cut ? "chop" : u.item ? "hold" : o.act || "stand", look: u.cut ? 0 : o.look || 0, nod: u.cut ? .28 : 0, mood: 1, ...o})
    if (u.item) MATBAKH.carry(s, u.item, M4.mul(m.mid, pose(0, .02, .03, 0, 0, 0, 1.4 / k / .92)))
    if (u.cut) {
      const p = placed(m.hands[0])
      s.put(MATBAKH.bits().knife, pose(p[0] + Math.sin(u.ry) * .05, p[1] + .02, p[2] + Math.cos(u.ry) * .05, u.ry + Math.PI, -.15))
    }
    return m
  }
}
theatre("kitchen", E => {
  const R = MATBAKH.room(E, 0), s = R.s, goods = ["tomato", "cucumber", "onion", "lentil", "rice", "chicken", "milk"]
  let stock
  const cells = KITCHENS[0].flatMap((r, y) => [...r].map((q, x) => {
    if (q === "?") q = (stock ||= [...goods]).shift() || "#"
    return {q, x, y, pot: q === "F" ? x === 1 ? [] : ["rice"] : null, t: .5, done: q === "F" && x === 2 ? DISHES.kabsa : null}
  })).filter(q => q.q !== ".")
  const guests = t => [["khaled", 0, "talk"], ["nasser", 1, "stand"], ["rakan", 2, "hold"], ["layla", 3, "talk"], ["hamad", 4, "stand"], ["noura", 5, "talk"]].forEach(([who, i, act]) => {
    const [x, z, d] = MATBAKH.seats[i]
    folk(s, who, pose(x, .02, z, d > 0 ? Math.PI / 2 : -Math.PI / 2, 0, 0, .92), {t, seed: i, sit: 1, act, talk: act === "talk" && Math.sin(t * .6 + i * 2) > 0 ? .8 : 0, mood: 1, look: d * .6})
    MATBAKH.food(s, ["kabsa", "salad", "soup", "luqaimat", "saleeg", "mutabbaq"][i], pose(x + d * .95, .455, z + .12, i, 0, 0, 1.2))
  })
  return {
    s, shots: [12, 12, 12],
    draw(i, u, t, side, tall) {
      s.mood = MATBAKH.evening
      MATBAKH.glow(R, t)
      const board = cells.find(q => q.q === "B"), pot = cells.find(q => q.q === "F" && q.x === 2)
      board.item = i === 0 ? "tomato+" : null
      board.busy = i === 0
      cells.forEach(q => MATBAKH.station(s, q, t, goods))
      if (i === 1) {
        guests(t)
        const jori = {i: 5, who: "jori", x: 6.4 + Math.sin(u * .5) * 1.6, y: -1.6, ry: Math.cos(u * .5) > 0 ? Math.PI / 2 : -Math.PI / 2, walk: t * 9, item: {plate: 1, pot: "kabsa", add: []}}
        MATBAKH.chef(s, jori, t)
        const eye = [4.2 - u * .22, 2.1, -1.9], p = [.4, 1, -6.8]
        return {eye, at: beside(eye, p, tall ? 0 : side * .26), fov: tall ? 1.15 : .84, focus: [1, 0, -5]}
      }
      if (i === 0) {
        MATBAKH.chef(s, {i: 0, who: "majed", x: 4.5, y: 1.62, ry: 0, cut: 1}, t)
        MATBAKH.chef(s, {i: 1, who: "jori", x: 6, y: 1.6, ry: -.35}, t, {act: u % 5 < 2.4 ? "cheer" : "hip", look: -.5})
        MATBAKH.chef(s, {i: 2, who: "hessa", x: 3.1, y: 1.5, ry: .4}, t, {act: "talk", talk: u % 6 < 3 ? .8 : 0, look: .4})
        const eye = [.1 + Math.sin(u * .12) * .5, 1.62, 1.35 - u * .03], p = [-.4, 1.1, -1.3]
        return {eye, at: beside(eye, p, tall ? 0 : side * .3), fov: tall ? 1.1 : .78, focus: p}
      }
      MATBAKH.chef(s, {i: 3, who: "hessa", x: 2.5, y: 1.55, ry: Math.PI - .25}, t, {act: "stir", nod: .2})
      MATBAKH.chef(s, {i: 4, who: "saad", x: 3.7, y: 1.6, ry: Math.PI + .6}, t, {act: "think", look: .3})
      const [x, z] = MATBAKH.at(pot.x + .5, pot.y + .5)
      s.put(MATBAKH.bits().ladle, pose(x + Math.sin(t * 4) * .1, 1.13, z + Math.cos(t * 4) * .1, t * .3, .1, .2))
      const eye = [x + 2.5 - u * .05, 2.15, z - .25 + u * .04], p = [x + .1, 1.22, z + .35]
      return {eye, at: beside(eye, p, tall ? 0 : side * .26), fov: tall ? 1.1 : .8, focus: p}
    }
  }
})
