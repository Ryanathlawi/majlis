const TAHQEEQ = {
  bridal: {
    mood: {sun: [.5, .62, -.6], sc: [.42, .5, .85], zen: [.012, .02, .07], hor: [.06, .07, .17], amb: [.24, .19, .24], gnd: [.14, .09, .08], fog: [0, 0, 1], cloud: [.3, .6], star: 1, glow: 1, expo: 1.25, sat: 1.08, ray: 0},
    spots: {glass: [3, 1.45, -3.3], flour: [-2.35, 1.04, -2.95], thread: [-1.55, .68, -2.72], clock: [.75, .09, -2.1]},
    duds: [[-4.2, 1, -2.5], [4.15, 1.25, -1.2]],
    solid: [[-1.95, -3, 1.05], [-4.2, -2.6, .55], [4.15, -1.2, .6], [-4.1, 1.5, 1.25], [.75, -2.1, .28]],
    lamps: [[-3.1, 2.2, -3.1, 1], [-.8, 2.2, -3.1, 1], [0, 3, .4, 1.5], [4.6, 2, 1.2, .8]],
    build(q, box) {
      const ROSE = "#b5575c", WOOD = "#6d342b", GOLD = "#e8b64c", IVORY = "#f6ead0"
      box(-5, 1.9, 0, 3.6, -3.7, -3.5, ROSE, MT.mud)
      box(4.1, 5, 0, 3.6, -3.7, -3.5, ROSE, MT.mud)
      box(1.9, 4.1, 0, 1, -3.7, -3.5, ROSE, MT.mud)
      box(1.9, 4.1, 2.75, 3.6, -3.7, -3.5, ROSE, MT.mud)
      for (let i = 0; i < 24; i++) for (let j = 0; j < 7; j++) {
        const x = -4.8 + i * .42 + (j % 2) * .21, y = 1.25 + j * .34
        if (x > 1.7 && x < 4.3 || x > 4.9) continue
        q.quad([x - .06, y, -3.495], [x, y - .09, -3.495], [x + .06, y, -3.495], [x, y + .09, -3.495], "#d98a7a", MT.matte, [0, 0, 1])
      }
      box(-5, 1.85, 1, 1.07, -3.5, -3.46, GOLD, MT.metal)
      box(-5, 5, 0, .16, -3.5, -3.45, WOOD, MT.wood)
      for (const [a, b, c, d] of [[1.8, 1.95, .95, 2.8], [4.05, 4.2, .95, 2.8], [1.8, 4.2, .9, 1.02], [1.8, 4.2, 2.72, 2.86], [2.96, 3.04, 1, 2.75]]) box(a, b, c, d, -3.72, -3.42, WOOD, MT.wood)
      const shard = (...p) => {
        for (const g of [-1, 1]) q.tri(...p.map(([x, y]) => [x, y, -3.58 + g * .004]), "#bfe0ea", MT.glass, [0, 0, g])
      }
      shard([1.95, 2.72], [2.6, 2.72], [2.1, 1.9])
      shard([1.95, 1.02], [2.5, 1.02], [1.95, 1.8])
      shard([2.5, 1.02], [2.96, 1.02], [2.9, 1.5])
      shard([3.04, 2.72], [3.8, 2.72], [3.2, 2.2])
      shard([4.05, 1.02], [4.05, 2.1], [3.5, 1.02])
      shard([4.05, 2.72], [4.05, 2.2], [3.8, 2.72])
      for (const g of [-1, 1]) q.at(3 + g * 1.28, 0, -3.36, () => {
        for (let i = 0; i < 9; i++) q.tube([[(i - 4) * .06, 3.1, 0], [(i - 4) * .05 + g * .06, 1.7, .05], [(i - 4) * .07 + g * .1, .06, .04]], .05, i % 2 ? "#f3e4c3" : "#e6d2a8", MT.cloth, 7)
      })
      q.tube([[1.3, 3.12, -3.34], [4.7, 3.12, -3.34]], .035, GOLD, MT.metal, 8)
      box(-3, -.9, 0, .92, -3.42, -2.86, WOOD, MT.wood, .03)
      box(-3.06, -.84, .9, .97, -3.46, -2.8, "#8a4a38", MT.wood, .02)
      for (let i = 0; i < 4; i++) {
        const x = -2.45 + (i % 2) * 1, y = .12 + (i >> 1) * .38, o = i === 3 ? .2 : 0
        box(x - .46, x + .46, y, y + .33, -2.95 + o, -2.84 + o, "#8a4a38", MT.wood, .02)
        q.ball(x, y + .17, -2.82 + o, .03, GOLD, MT.metal)
        if (o) box(x - .44, x + .44, y + .02, y + .05, -2.9, -2.7, "#3b1a17", MT.wood, .01)
      }
      for (const g of [0, 1, 2]) q.tube(Array.from({length: 26}, (_, i) => i < 3 ? [-1.62 + g * .012, .8 + i * .012, -2.74 + i * .04] : [-1.62 + g * .012 + Math.sin(i * .55 + g * .5) * (.008 + i * .0022), .84 - (i - 2) * (.012 + g * .0012), -2.612 + Math.cos(i * .55) * .008]), .0035, "#ffce4a", MT.metal, 5)
      q.at(-1.95, 1.75, -3.44, () => {
        q.at(0, 0, 0, () => q.lathe([[.62, 0], [.62, .06], [.52, .07], [.52, .02]], GOLD, MT.metal, {seg: 40}), 0, Math.PI / 2, 0, 1, 1, 1.3)
        q.at(0, 0, .03, () => q.lathe([[.53, 0], [0, 0]], "#a9c9d6", MT.metal, {seg: 40}), 0, Math.PI / 2, 0, 1, 1, 1.3)
      })
      box(-2.6, -2.1, .97, 1.03, -3.14, -2.82, "#24424a", MT.cloth, .015)
      q.at(-2.35, 1.03, -3.13, () => q.box(0, 0, .15, .5, .05, .3, "#24424a", MT.cloth, .015), 0, -1.25)
      for (const [x, z] of [[-2.46, -2.88], [-2.4, -2.86], [-2.34, -2.865], [-2.28, -2.89]]) q.ball(x, 1.032, z, .02, "#ffffff", MT.matte, .003, .028, 10)
      for (const [x, c, h] of [[-1.3, "#9c3346", .16], [-1.12, "#4f8a8a", .22], [-1.46, "#d9a441", .12]]) {
        q.lathe([[0, 0], [.045, 0], [.05, h * .7], [.018, h * .8], [.018, h]], c, MT.glass, {seg: 3})
        q.at(x, .97, -3.16, () => {
          q.lathe([[0, 0], [.045, 0], [.052, h * .6], [.018, h * .75], [.018, h], [0, h]], c, MT.glass, {seg: 16})
          q.ball(0, h + .02, 0, .025, GOLD, MT.metal)
        })
      }
      q.at(.75, .07, -2.1, () => {
        q.lathe([[0, 0], [.24, 0], [.26, .03], [.24, .07], [.21, .07], [.21, .05], [0, .05]], GOLD, MT.metal, {seg: 34})
        q.lathe([[.21, .052], [0, .053]], "#f7efdc", MT.paint, {seg: 34})
        for (let i = 0; i < 12; i++) q.at(0, 0, 0, () => q.box(0, .053, .18, i === 6 ? .03 : .014, .004, i === 6 ? .055 : .04, "#2a1a1c", MT.matte, .001), i * Math.PI / 6)
        q.at(0, 0, 0, () => q.box(0, .058, .05, .02, .004, .12, "#2a1a1c", MT.matte, .001), Math.PI - 4.8)
        q.at(0, 0, 0, () => q.box(0, .062, .075, .012, .004, .16, "#93302a", MT.matte, .001), Math.PI - 1.05)
        for (const a of [.4, 1.9]) q.tube([[0, .075, 0], [Math.sin(a) * .1, .075, Math.cos(a) * .1 - .02], [Math.sin(a) * .2, .075, Math.cos(a) * .2]], .003, "#ffffff", MT.paint, 4)
      }, -.36, .1)
      q.at(-4.2, 0, -2.6, () => {
        q.cyl(0, 0, 0, .3, .62, WOOD, MT.wood, .34)
        q.lathe([[0, .62], [.12, .62], [.17, .72], [.1, .88], [.14, .95], [0, .9]], "#2c6e73", MT.paint, {seg: 22})
        const r = seeded(6)
        for (let i = 0; i < 26; i++) {
          const a = r() * TAU, o = r() * .26, y = 1.06 + (.26 - o) * .9 + r() * .05, x = Math.sin(a) * o, z = Math.cos(a) * o
          q.tube([[0, .92, 0], [x, y, z]], .008, "#3f6b3a", MT.leaf, 4)
          for (let k = 0; k < 5; k++) q.ball(x + Math.sin(k * 1.257) * .03, y, z + Math.cos(k * 1.257) * .03, .034, i % 2 ? "#f6ead0" : "#d5394c", MT.matte, .024, .034, 8)
          q.ball(x, y + .012, z, .018, GOLD, MT.matte)
        }
      })
      q.at(4.15, 0, -1.2, () => {
        q.cyl(0, 0, 0, .26, .04, WOOD, MT.wood)
        q.cyl(0, .04, 0, .025, 1, GOLD, MT.metal)
        q.lathe([[.62, .05], [.56, .3], [.4, .7], [.19, 1.02], [.17, 1.08], [.23, 1.3], [.2, 1.42], [.08, 1.5], [0, 1.5]], IVORY, MT.cloth, {seg: 40})
        for (let i = 0; i < 30; i++) q.ball(Math.sin(i * .2094) * .61, .09, Math.cos(i * .2094) * .61, .028, GOLD, MT.metal, .028, .028, 8)
        for (let i = 0; i < 22; i++) q.ball(Math.sin(i * 2.4) * (.17 + (i % 11) * .036), 1.04 - (i % 11) * .085, Math.cos(i * 2.4) * (.17 + (i % 11) * .036), .015, GOLD, MT.metal, .015, .015, 6)
        for (const g of [-1, 1]) q.tube([[g * .18, 1.38, 0], [g * .34, 1.18, .05], [g * .38, .92, .12]], t => .075 + t * .03, IVORY, MT.cloth, 12)
        q.cyl(0, 1.5, 0, .045, .12, WOOD, MT.wood)
        q.ball(0, 1.64, 0, .04, GOLD, MT.metal)
      }, -.7)
      q.at(-4.05, 0, 1.5, () => {
        q.box(0, 0, 0, 1.7, .38, 2.3, WOOD, MT.wood, .05)
        q.box(0, .36, .05, 1.6, .22, 2.15, IVORY, MT.cloth, .1, 3)
        q.box(0, .5, .45, 1.66, .12, 1.3, "#9c3346", MT.rug, .05, 3)
        q.box(0, 0, -1.15, 1.8, 1.4, .12, WOOD, MT.wood, .05)
        for (const x of [-.38, .38]) q.box(x, .56, -.8, .62, .18, .4, "#f3d9c0", MT.cloth, .08, 3)
      })
      q.quad([-2.6, .012, 2.6], [2.8, .012, 2.6], [2.8, .012, -1.5], [-2.6, .012, -1.5], "#8c2f3a", MT.rug, [0, 1, 0])
      for (const z of [2.45, -1.35]) q.quad([-2.6, .016, z + .07], [2.8, .016, z + .07], [2.8, .016, z - .07], [-2.6, .016, z - .07], GOLD, MT.rug, [0, 1, 0])
    },
    floor: ["#7a4632", MT.wood], side: "#a84e54"
  },
  kitchen: {
    mood: {sun: [-.6, .6, .52], sc: [1.9, 1.42, .95], zen: [.14, .24, .5], hor: [.8, .6, .44], amb: [.3, .32, .36], gnd: [.16, .13, .1], fog: [0, 0, 1], cloud: [.4, .8], star: 0, glow: 1, expo: 1.05, sat: 1.1, ray: 0},
    spots: {lock: [2.98, 1.12, -3.38], bike: [1.5, .03, -.7], glasses: [-3.7, .05, -2.5], bill: [.35, .99, -2.9]},
    duds: [[-1.1, 1.15, -2.95], [1, 1.85, -3.3]],
    solid: [[-1.6, -3.05, .72], [-.6, -3.05, .72], [.4, -3.05, .72], [1.2, -3.05, .72], [-4.3, .6, .75], [4.35, -1.4, .7]],
    lamps: [[-.8, 2.5, -1.6, .7], [2.2, 2.5, -1.6, .7]],
    build(q, box) {
      const WOOD = "#7a4630"
      for (let i = 0; i < 25; i++) for (let j = 0; j < 9; j++) if (i * .4 - 5 < 2.5 || i * .4 - 5 > 4.2 || j > 5) box(i * .4 - 4.99, i * .4 - 4.61, j * .4 + .01, j * .4 + .39, -3.62, -3.5, (i + j) % 2 ? "#3a8381" : "#2f7270", MT.paint, .015)
      box(-5, 5, 0, 3.6, -3.7, -3.6, "#e0cfa8", MT.mud)
      for (const y of [1.6, 2.35]) {
        box(-4.6, 2.1, y, y + .05, -3.5, -3.12, WOOD, MT.wood, .015)
        for (const x of [-4.2, -1.2, 1.8]) box(x - .03, x + .03, y - .2, y, -3.5, -3.2, WOOD, MT.wood, .01)
      }
      const C = ["#d5392c", "#e9a62f", "#8a4a38", "#f3e4c3", "#4f8a3f"]
      for (let i = 0; i < 9; i++) {
        q.cyl(-.25 + i * .25, 1.65, -3.3, .085, .2, C[i % 5], MT.paint)
        q.cyl(-.25 + i * .25, 1.85, -3.3, .078, .035, "#3b1a17", MT.wood)
      }
      for (let i = 0; i < 7; i++) q.at(-1.3 + i * .48, 2.4, -3.3, () => q.lathe([[0, 0], [.08, 0], [.16, .1], [.17, .13], [.14, .12], [0, .03]], i % 2 ? "#f3e4c3" : "#e8c98e", MT.paint, {seg: 22}))
      for (const [x, w, h, c] of [[-4.3, .1, .36, "#24424a"], [-4.17, .08, .32, "#93302a"], [-4.06, .09, .38, "#c98a3a"], [-3.94, .07, .3, "#4f6b3a"], [-3.28, .09, .35, "#5a3a6a"], [-3.17, .1, .33, "#2f5f7a"]]) box(x - w / 2, x + w / 2, 1.65, 1.65 + h, -3.42, -3.18, c, MT.cloth, .012)
      for (let i = 0; i < 12; i++) for (const y of [1.655, 2]) box(-3.86 + i * .045, -3.84 + i * .045, y, y + .008, -3.2, -3.19, "#fff3d0", MT.matte, .002)
      box(-2.1, 1.7, 0, .86, -3.5, -2.62, "#8a4a38", MT.wood, .03)
      box(-2.16, 1.76, .86, .94, -3.54, -2.55, "#e8c98e", MT.wood, .02)
      for (let i = 0; i < 4; i++) {
        box(-2 + i * .93, -1.16 + i * .93, .1, .78, -2.64, -2.59, "#a55b42", MT.wood, .02)
        q.ball(-1.28 + i * .93, .5, -2.57, .028, "#e0b050", MT.metal)
      }
      q.at(.35, .945, -2.88, () => {
        q.box(0, 0, 0, .24, .006, .34, "#f7efdc", MT.matte, .002)
        for (let i = 0; i < 6; i++) q.box(-.01, .006, -.11 + i * .042, .16 - (i % 3) * .03, .002, .008, "#6a6a72", MT.matte, .001)
        q.box(.05, .006, .13, .08, .002, .05, "#c8374a", MT.matte, .001)
      }, .25)
      q.at(1.05, .95, -2.9, () => {
        q.lathe([[0, 0], [.2, 0], [.36, .03], [.37, .045], [.2, .02], [0, .02]], "#b9c8cc", MT.metal, {seg: 30})
        for (const z of [-.08, .09]) {
          q.ball(-.03, .075, z, .2, z > 0 ? "#8fb0b8" : "#6f8f98", MT.paint, .05, .075, 18)
          for (const g of [-1, 1]) q.tri([.14, .075, z], [.28, .08 + g * .02, z - .07], [.28, .08 - g * .02, z + .07], "#54747c", MT.paint)
          q.ball(-.17, .095, z + .045, .012, "#111111", MT.glass)
        }
      })
      box(2.5, 4.3, 0, 2.5, -3.55, -3.48, "#4d2a1c", MT.wood, .02)
      box(2.62, 4.18, 0, 2.38, -3.5, -3.42, "#b5613c", MT.wood, .02)
      for (const y of [.25, 1.35]) for (const x of [3.02, 3.78]) box(x - .3, x + .3, y, y + .85, -3.44, -3.39, "#9c4f30", MT.wood, .03)
      box(2.7, 2.86, .95, 1.3, -3.43, -3.37, "#e0b050", MT.metal, .02)
      q.ball(2.78, 1.2, -3.32, .05, "#e0b050", MT.metal)
      q.ball(2.78, 1.05, -3.366, .022, "#17100c", MT.matte, .03, .01)
      const path = t => [-.1 + t * 3.7, .006, -1.2 + Math.sin(t * 3.4) * .55 + t * .5]
      for (const o of [0, .09]) for (let i = 0; i < 60; i++) {
        const a = path(i / 60), b = path(i / 60 + .009)
        q.quad([a[0], .006, a[2] + o - .016], [b[0], .006, b[2] + o - .016], [b[0], .006, b[2] + o + .016], [a[0], .006, a[2] + o + .016], "#3a281c", MT.matte, [0, 1, 0])
      }
      q.at(-3.7, .03, -2.5, () => {
        for (const g of [-1, 1]) q.tube(Array.from({length: 21}, (_, i) => [g * .08 + Math.cos(i / 20 * TAU) * .06, Math.abs(Math.sin(i / 20 * TAU)) * .006, Math.sin(i / 20 * TAU) * .055]), .007, "#1c1416", MT.paint, 6)
        q.tube([[-.02, .004, 0], [0, .014, 0], [.02, .004, 0]], .006, "#1c1416", MT.paint, 5)
        q.tube([[-.14, .004, 0], [-.2, .03, -.14]], .006, "#1c1416", MT.paint, 5)
        q.tube([[.14, .004, .02], [.26, .01, .1]], .006, "#1c1416", MT.paint, 5)
        for (const [x, z] of [[.12, .09], [.17, .05], [.05, .1]]) q.tri([x, .002, z], [x + .04, .002, z + .01], [x + .01, .002, z + .04], "#cfe6ea", MT.glass, [0, 1, 0])
      }, .4)
      q.at(-4.3, 0, .6, () => {
        for (const [x, z] of [[-.4, -.5], [.4, -.5], [-.4, .5], [.4, .5]]) q.cyl(x, 0, z, .045, .74, WOOD, MT.wood)
        q.box(0, .74, 0, 1.05, .07, 1.3, "#a5683c", MT.wood, .02)
      })
      q.at(4.35, 0, -1.4, () => {
        q.box(0, 0, 0, 1, 2, .95, "#e8ecea", MT.paint, .08, 3)
        q.box(-.51, .1, 0, .04, .72, .86, "#dfe5e3", MT.paint, .02)
        q.box(-.51, .88, 0, .04, 1.02, .86, "#dfe5e3", MT.paint, .02)
        for (const y of [.55, 1.1]) q.tube([[-.56, y, .3], [-.56, y + .28, .3]], .018, "#8a929a", MT.metal, 7)
      })
    },
    extra(s) {
      const b = MATBAKH.bits()
      s.fix(b.pot, pose(-1.1, .95, -2.95, 0, 0, 0, 1.1))
      s.fix(b.stew, pose(-1.1, 1.22, -2.95, 0, 0, 0, 1.1), [.88, .6, .28])
      s.fix(b.board, pose(-.35, .95, -2.95))
      s.fix(b.onion, pose(-.45, 1, -2.95))
      s.fix(b["tomato+"], pose(-.2, 1, -2.9))
      s.fix(b.crate, pose(-4.3, .81, .75, 1.57))
      for (let i = 0; i < 6; i++) s.fix(b[i % 2 ? "tomato" : "onion"], pose(-4.45 + (i % 2) * .28, .83, .48 + (i >> 1) * .26, i, 0, 0, 1.1))
      s.fix(MATBAKH.hall().plant, pose(4.4, 0, 1.6))
    },
    floor: ["#d9c3a0", MT.tile], side: "#d8c79e", cat: [-4.1, .05, 2.3]
  },
  museum: {
    mood: {sun: [-.4, .7, .5], sc: [.4, .52, .85], zen: [.01, .02, .06], hor: [.05, .08, .16], amb: [.15, .19, .27], gnd: [.07, .08, .11], fog: [0, 0, 1], cloud: [.3, .5], star: 1, glow: 1, expo: 1.3, sat: 1.08, ray: 0},
    spots: {fake: [-.35, 1.42, -1.7], safe: [.42, .78, -1.55], cup: [3.2, .86, -2.2], book: [-3.6, 1.1, -1.7]},
    duds: [[-1.9, 1.8, -3.4], [1.95, 1.7, -3.4]],
    solid: [[0, -1.9, .72], [3.5, -2.35, .85], [-3.6, -1.95, .42], [-4.5, -3.1, .4], [4.5, .4, .45], [-4.4, .9, .62]],
    lamps: [[0, 3.3, -1.5, 3.2, 1], [-1.9, 3.2, -2.6, 1.5, 1], [1.95, 3.2, -2.6, 1.5, 1], [3.3, 1.5, -2.3, .7], [-3.6, 2.6, -1.4, 1.4, 1], [-4.4, 2.8, 1, 1.2, 1]],
    build(q, box) {
      const GOLD = "#e8b64c", NAVY = "#3d546f"
      box(-5, 5, 0, 3.6, -3.7, -3.5, NAVY, MT.mud)
      box(-5, 5, 0, .22, -3.5, -3.44, "#24323f", MT.wood)
      box(-5, 5, 3.1, 3.24, -3.5, -3.4, "#d9c39a", MT.mud)
      for (const x of [-4.6, -3, -.85, .85, 3, 4.6]) {
        q.at(x, 0, -3.42, () => q.lathe([[.22, 0], [.22, .14], [.15, .22], [.14, 2.8], [.2, 2.95], [.22, 3.1], [0, 3.1]], "#d9d2c2", MT.mud, {seg: 22}))
      }
      const picture = (x, y, w, h, bg) => {
        box(x - w / 2 - .08, x + w / 2 + .08, y - h / 2 - .08, y + h / 2 + .08, -3.5, -3.42, GOLD, MT.metal, .02)
        box(x - w / 2, x + w / 2, y - h / 2, y + h / 2, -3.43, -3.405, bg, MT.matte, .005)
      }
      picture(-1.9, 1.8, 1.5, 1, "#d9c39a")
      q.at(-1.9, 1.62, -3.39, () => {
        const f = (p, c) => q.tri(...p.map(([a, b]) => [a, b, 0]), c, MT.matte, [0, 0, 1])
        f([[-.5, 0], [.5, .06], [.32, -.16]], "#4a3424")
        f([[-.5, 0], [.32, -.16], [-.3, -.16]], "#4a3424")
        f([[-.1, .04], [-.1, .62], [.42, .1]], "#7a5a3c")
        f([[-.16, .04], [-.16, .5], [-.44, .08]], "#8c6c4c")
        for (let i = 0; i < 6; i++) f([[-.7 + i * .23, -.2], [-.55 + i * .23, -.16], [-.4 + i * .23, -.2]], "#6f8f98")
      })
      picture(1.95, 1.7, 1.2, .8, "#24323f")
      q.at(1.95, 1.7, -3.37, () => {
        q.tube([[-.42, 0, 0], [-.05, 0, 0]], t => .05 - t * .012, "#6d342b", MT.wood, 10, .6)
        q.ball(-.04, 0, 0, .045, GOLD, MT.metal)
        for (const g of [-1, 1]) q.tri([-.02, .06, g * .006], [-.02, -.06, g * .006], [.42, 0, g * .002], "#dfe5ee", MT.metal, [0, 0, g])
      }, 0, 0, .4)
      q.at(0, 0, -1.9, () => {
        q.box(0, 0, 0, 1.05, .12, 1.05, "#24323f", MT.paint, .03)
        q.box(0, .12, 0, .9, .86, .9, "#6d342b", MT.wood, .04)
        q.box(0, .98, 0, 1, .07, 1, GOLD, MT.metal, .02)
        q.ball(0, 1.1, 0, .22, "#93302a", MT.cloth, .07, .2, 24)
        for (const x of [-.46, .46]) for (const z of [-.46, .46]) q.box(x, 1.04, z, .03, .78, .03, GOLD, MT.metal, .008)
        for (const [a, b, w, d] of [[0, .46, .95, .03], [0, -.46, .95, .03], [.46, 0, .03, .95], [-.46, 0, .03, .95]]) q.box(a, 1.81, b, w, .03, d, GOLD, MT.metal, .008)
        q.box(.22, .5, .455, .3, .36, .03, "#17181f", MT.paint, .015)
        for (let i = 0; i < 9; i++) q.box(.14 + (i % 3) * .08, .56 + Math.floor(i / 3) * .075, .475, .055, .05, .02, GOLD, MT.metal, .008)
        q.box(.22, .79, .475, .22, .05, .015, "#54e08a", MT.glow, .005)
      })
      for (let i = 0; i < 10; i++) {
        const a = -.4 + i / 9 * (Math.PI + .8), x = Math.cos(a) * 1.45, z = -1.9 + Math.sin(a) * 1.45
        if (i % 3) continue
        q.cyl(x, 0, z, .14, .03, GOLD, MT.metal)
        q.cyl(x, .03, z, .022, .78, GOLD, MT.metal)
        q.ball(x, .83, z, .045, GOLD, MT.metal)
      }
      q.at(-3.6, 0, -1.95, () => {
        q.box(0, 0, 0, .5, .05, .45, "#5a2c25", MT.wood, .02)
        q.box(0, .05, 0, .12, .92, .12, "#5a2c25", MT.wood, .03)
        q.at(0, .98, 0, () => {
          q.box(0, 0, 0, .72, .05, .5, "#6d342b", MT.wood, .02)
          for (const g of [-1, 1]) q.box(g * .16, .05, .01, .31, .025, .4, g < 0 ? "#f7efdc" : "#efe3c6", MT.matte, .01)
          for (let i = 0; i < 5; i++) q.box(.16, .076, -.12 + i * .05, .2, .002, .008, "#8a8a92", MT.matte, .001)
          for (let i = 0; i < 6; i++) q.tri([-.005, .08, -.17 + i * .06], [-.005, .08, -.11 + i * .06], [.022, .086, -.14 + i * .06], "#fbf7ea", MT.matte, [0, 1, 0])
          q.tube([[.24, .085, .15], [.36, .2, -.02]], .008, "#1c1416", MT.paint, 5)
        }, 0, .38)
      })
      q.at(3.5, 0, -2.35, () => {
        q.box(0, .72, 0, 1.5, .07, .7, "#5a2c25", MT.wood, .02)
        for (const x of [-.62, .62]) q.box(x, 0, 0, .3, .72, .6, "#4a231d", MT.wood, .02)
        q.at(-.3, .79, .14, () => {
          q.lathe([[0, 0], [.09, 0], [.13, .012], [.1, .012], [0, .006]], "#f7efdc", MT.paint, {seg: 22})
          q.lathe([[0, .01], [.035, .01], [.062, .08], [.056, .08], [.05, .06], [0, .06]], "#f7efdc", MT.paint, {seg: 22})
          q.lathe([[.052, .066], [0, .067]], "#3a2016", MT.glass, {seg: 22})
        })
        q.at(.05, .79, -.08, () => q.lathe([[0, 0], [.09, 0], [.105, .05], [.05, .17], [.035, .24], [.06, .28], [0, .37]], GOLD, MT.metal, {seg: 22}))
        q.at(.46, .79, 0, () => {
          q.cyl(0, 0, 0, .09, .03, "#2b3d75", MT.metal)
          q.tube([[0, .03, 0], [0, .34, 0], [-.12, .44, .04]], .012, "#2b3d75", MT.metal, 7)
          q.lathe([[.14, .36], [.06, .46], [0, .47]], "#2b3d75", MT.metal, {seg: 20})
          q.ball(-.0, .37, 0, .05, "#ffe0a0", MT.glow)
        })
        q.at(.1, 0, -.72, () => {
          q.box(0, .42, 0, .5, .08, .48, "#93302a", MT.cloth, .03)
          q.box(0, .5, -.22, .5, .62, .07, "#93302a", MT.cloth, .03)
          for (const x of [-.2, .2]) for (const z of [-.18, .18]) q.cyl(x, 0, z, .025, .42, "#3b1a17", MT.wood)
        })
      })
      q.at(-4.4, 0, .9, () => {
        q.box(0, 0, 0, .9, .8, 1.5, "#24323f", MT.paint, .04)
        q.box(0, .8, 0, .96, .05, 1.56, GOLD, MT.metal, .02)
        q.at(0, 1.02, 0, () => {
          q.ball(0, 0, 0, .14, "#6a4630", MT.wood, .13, .56, 20)
          q.box(0, .05, 0, .2, .06, .9, "#8c6240", MT.wood, .02)
          for (const [z, h] of [[-.15, .7], [.25, .5]]) {
            q.tube([[0, .05, z], [0, h, z + .05]], .012, "#4a3424", MT.wood, 6)
            for (const g of [-1, 1]) q.tri([g * .004, h - .02, z - .18], [g * .004, .16, z - .28], [g * .004, .14, z + .26], "#f3e4c3", MT.cloth, [g, 0, 0])
          }
        })
      })
      for (const [x, z, k] of [[-4.5, -3.1, 1.2], [4.5, .4, 1.4], [4.5, 1.6, 1]]) q.at(x, 0, z, () => {
        q.cyl(0, 0, 0, .28, .4, "#d9d2c2", MT.mud)
        q.at(0, .4, 0, () => q.lathe([[0, 0], [.12, 0], [.26, .2], [.28, .4], [.14, .62], [.1, .74], [.16, .8], [.11, .78], [0, .6]], "#a85f38", MT.mud, {seg: 26}), 0, 0, 0, k * .8)
      })
      q.quad([-1.1, .012, 3.4], [1.1, .012, 3.4], [1.1, .012, -.3], [-1.1, .012, -.3], "#93302a", MT.rug, [0, 1, 0])
    },
    floor: ["#c9c4b8", MT.tile], side: "#364b64", pearl: [0, 1.27, -1.9]
  },
  cat: once(() => sculpt(q => {
    const f = p => {
      let d = SDF.el(p, 0, .1, 0, .13, .1, .2)
      d = SDF.min(d, SDF.el(p, .02, .13, .2, .075, .07, .07), .05)
      for (const g of [-1, 1]) d = SDF.min(d, SDF.cap(p, [.02 + g * .04, .18, .19], [.02 + g * .052, .23, .185], .022, .006), .015)
      return SDF.min(d, SDF.cap(p, [.06, .05, .16], [.04, .04, .27], .03, .025), .04)
    }
    q.blob(f, [-.2, -.03, -.26], [.2, .28, .32], .016, p => [Math.sin(p[2] * 46 + p[1] * 12) > .35 && p[1] > .08 ? "#b5702f" : "#e39a4a", MT.cloth])
    for (const g of [-1, 1]) q.tube([[.02 + g * .018, .14, .266], [.02 + g * .034, .135, .264], [.02 + g * .048, .142, .254]], .004, "#2a1a12", MT.matte, 4)
    q.ball(.02, .12, .272, .009, "#d9737a", MT.matte)
  })),
  lens: once(() => sculpt(q => {
    q.tube([[0, 0, 0], [0, .17, 0]], .016, "#93302a", MT.wood, 8)
    q.tube(Array.from({length: 25}, (_, i) => [Math.sin(i / 24 * TAU) * .085, .255 + Math.cos(i / 24 * TAU) * .085, 0]), .012, "#e0b050", MT.metal, 8)
  })),
  rooms: {},
  room(E, kind) {
    const old = TAHQEEQ.rooms[kind]
    if (old?.E === E) return old
    const s = E.scene(), K = TAHQEEQ[kind], shell = sculpt(q => {
      q.box(0, 3.6, 0, 10.4, .12, 8, "#e6d6b8", MT.mud, .02)
      for (const g of [-1, 1]) q.box(g * 5.1, 0, .3, .2, 3.6, 8, K.side, MT.mud, .02)
    })
    s.fix(shell, M4.id())
    s.ghost.add(shell)
    s.fix(sculpt(q => q.quad([-5.2, 0, 9], [5.2, 0, 9], [5.2, 0, -3.7], [-5.2, 0, -3.7], K.floor[0], K.floor[1], [0, 1, 0])), M4.id())
    s.fix(sculpt(q => K.build(q, (a, b, c, d, e, f, col, mat, r = .02) => q.box((a + b) / 2, c, (e + f) / 2, b - a, d - c, f - e, col, mat, r))), M4.id())
    K.extra?.(s)
    s.mood = K.mood
    return TAHQEEQ.rooms[kind] = {E, s, K, kind}
  },
  dress(R, t, focus) {
    const {s, K} = R
    s.spread = [5.5, 12]
    for (const [x, y, z, k, spot] of K.lamps) {
      const w = 1 + Math.sin(t * 8 + x * 3) * (spot ? 0 : .04)
      if (spot) {
        s.lamp([x, y, z], 6.5, [3.4 * k, 2.9 * k, 2.1 * k], [0, -1, R.kind === "museum" && z < -2 ? -.35 : -.12], .72)
        s.puff(x, y - .05, z, .22, [1.6, 1.35, .9], .5, 1)
      } else {
        s.lamp([x, y - .25, z + .15], 6, [2.7 * k * w, 1.6 * k * w, .72 * k * w])
        if (y > 1.8) {
          s.put(SCENERY.lantern(), pose(x, y - .56, z, x, 0, Math.sin(t + x) * .03, 1.05), [1, 1, 1], .25)
          s.puff(x, y - .34, z, .42, [1.2, .7, .3], .3, 1)
        }
      }
    }
    if (K.pearl) {
      s.put(EYE.pearl ||= sculpt(q => q.ball(0, 0, 0, .12, "#fbeee0", MT.glass, .12, .12, 34)), pose(K.pearl[0], K.pearl[1], K.pearl[2]), [1, 1, 1], .08)
      s.puff(K.pearl[0], K.pearl[1], K.pearl[2], .34 + Math.sin(t * 1.6) * .02, [.9, .75, .6], .22, 1)
    }
    if (K.cat) {
      const [x, y, z] = K.cat
      s.put(TAHQEEQ.cat(), pose(x, 0, z, .9, 0, 0, 1.3, 1.3 + Math.sin(t * 1.9) * .05, 1.3))
      let a = [x - .2, .14, z - .16]
      for (let i = 1; i < 7; i++) {
        const b = [x - .2 + Math.sin(i * .5 + Math.sin(t * 1.3) * .4) * .07 * i, .12 + Math.sin(i * .6) * .05 * (1 + Math.sin(t * 1.3)), z - .16 - i * .045]
        s.put(BONE(), boneAt(a, b, .028, .026), [.78, .46, .18])
        a = b
      }
    }
    for (let i = 0; i < 26; i++) s.puff(Math.sin(i * 12.9 + t * .05) * 4.4, .4 + (i * .37 + t * .03) % 1 * 2.6, Math.sin(i * 7.7 + t * .04) * 3, .018, K.mood.star ? [.8, .65, .45] : [1.6, 1.3, .9], .3 + Math.sin(t + i) * .2, 1)
  },
  detective(s, p, t, o = {}) {
    const m = folk(s, "faisal", pose(p.x, 0, p.z, p.ry), {t, walk: p.walk, pace: 1.1, mood: .4, ...o})
    if (o.act === "lens") s.put(TAHQEEQ.lens(), M4.mul(m.hands[0], pose(0, -.02, .02, 0, 0, .1)))
    return m
  }
}
theatre("case", E => {
  const R = ["bridal", "museum", "kitchen"].map(k => TAHQEEQ.room(E, k))
  return {
    shots: [13, 12, 13],
    scene: i => R[i].s,
    draw(i, u, t, side, tall) {
      const s = R[i].s
      TAHQEEQ.dress(R[i], t)
      if (i === 0) {
        const x = -3.4 + Math.min(u, 4) * .58, on = u > 4.3
        TAHQEEQ.detective(s, {x, z: -2.05, ry: on ? Math.PI * .97 : Math.PI / 2, walk: on ? 0 : u * 7.4}, t, {act: on ? "lens" : "stand", from: "stand", mix: clamp((u - 4.3) * 2, 0, 1), nod: on ? .2 : 0})
        folk(s, "layla", pose(.6 + Math.sin(u * .5) * .5, 0, -.9, -1.9), {t, act: u % 6 < 3 ? "think" : "talk", talk: u % 6 > 3.2 ? .8 : 0, mood: -1, look: .2, seed: 2})
        const eye = [-.4 - u * .06, 1.75, 2 - u * .06], p = [-1.3, 1.15, -2.3]
        return {eye, at: beside(eye, p, tall ? 0 : side * .28), fov: tall ? 1.1 : .76, focus: p}
      }
      if (i === 1) {
        const a = .5 + u * .05
        folk(s, "khaled", pose(2.6 - u * .16, 0, -2.9 + .5, -Math.PI / 2), {t, walk: u * 5, pace: .7, mood: .3, look: .4})
        TAHQEEQ.detective(s, {x: -1.1, z: -1.2, ry: 2.2}, t, {act: "think", nod: .1, look: Math.sin(u * .5) * .2})
        const eye = [Math.sin(a) * 2.5, 1.62, -1.9 + Math.cos(a) * 2.5], p = [0, 1.28, -1.9]
        return {eye, at: beside(eye, p, tall ? 0 : side * .26), fov: tall ? 1 : .74, focus: p}
      }
      ;["yaqoub", "saad", "layla"].forEach((w, k) => folk(s, w, pose(-1.9 + k * 1.25, 0, -1.4, .15 - k * .1), {t, seed: k, act: ["fold", "hip", "think"][k], mood: k === 1 ? 1 : -.2, look: Math.sin(t * .6 + k) * .3}))
      TAHQEEQ.detective(s, {x: Math.sin(u * .45) * 1.7 - .4, z: .1, ry: Math.cos(u * .45) > 0 ? Math.PI / 2 : -Math.PI / 2, walk: Math.abs(Math.cos(u * .45)) > .15 ? u * 5.4 : 0}, t, {look: Math.cos(u * .45) > 0 ? 1 : -1})
      const eye = [.5 - u * .05, 1.8, 3.4 - u * .04], p = [-.6, 1.1, -1]
      return {eye, at: beside(eye, p, tall ? 0 : side * .26), fov: tall ? 1.1 : .78, focus: p}
    }
  }
})
