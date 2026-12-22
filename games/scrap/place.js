{
const {ink, shape, line, dots, oval, put, blob, box, ball, pip, curve, trace, R, J} = SCRAP.pen, {MUSTARD, RUST, STEEL, WOOD, PAPER, BROWN, BONE, DARK, GREEN} = SCRAP.hue
const P = 62, K = .85, PAD = 5.5
const shade = (x, y, a, b) => blob(oval(x, y, a, b), "#4a3b3638")
const weed = (x, y, s, a = "#6f7445", b = "#858a55") => put(x, y, s, 0, () => {
  for (let i = -3; i < 4; i++) ink([[i * 2, 0], [i * 5, -12 - R() * 8], [i * 9 + J(4), -22 - R() * 14]], 4, {color: i % 2 ? a : b})
})
const crack = (x, y, l, a, color = "#5d5146") => {
  const p = [[x, y]]
  for (let i = 0; i < l; i++) {
    a += J(.6)
    p.push([x += Math.cos(a) * 34, y += Math.sin(a) * 30, 1])
    if (R() < .4) ink([[x, y], [x + J(34), y + J(34)], [x + J(56), y + J(50)]], 1.8, {color})
  }
  ink(p, 2.6, {color})
}
const car = (c, x, y, s, r = 0, flip = 1) => put(x, y, s, r, () => {
  shade(0, 28, 215, 30)
  for (const q of [-118, 112]) {
    ball(q, 14, 34, 34, "#3e3835", {w: 5})
    ball(q, 14, 15, 15, "#85806f", {w: 3.4})
  }
  shape([[-204, 6, 1], [-206, -36], [-186, -54], [-112, -62, 1], [-76, -112], [40, -116], [92, -64, 1], [182, -52], [204, -26], [202, 10, 1], [150, 12, 1], [136, -14], [108, -24], [82, -14], [70, 14, 1], [-78, 16, 1], [-90, -12], [-118, -22], [-146, -12], [-158, 12, 1]], c, {w: 6, shade: [[-210, -18], [0, -22], [210, -20], [210, 30], [-210, 30]], hatch: [[140, -44, 22, 6, 7]]})
  shape([[-96, -62, 1], [-68, -100], [-22, -103, 1], [-24, -62, 1]], "#4f5a58", {w: 4})
  shape([[-10, -62, 1], [-8, -104, 1], [32, -104], [72, -62, 1]], "#4f5a58", {w: 4})
  line(2, [4, -92], [22, -76], [14, -66])
  line(2, [22, -76], [40, -84])
  line(2.4, [-16, -60], [-14, 14])
  line(3.4, [-40, -46], [-26, -47])
  for (const q of [oval(-160, -34, 26, 10), oval(60, -38, 20, 8), oval(150, -34, 14, 9), oval(-60, -4, 22, 7)]) blob(q, "#a4553ba8")
  ball(196, -34, 7, 9, "#d9c79b", {w: 3})
  dots(-50, -20, 140, 30, 34, 1.7, "#6b3a28")
}, flip)
const tyre = (x, y, s = 1) => put(x, y, s, 0, () => {
  ball(0, 0, 44, 26, "#3e3835", {w: 5})
  ball(0, -3, 20, 10, "#6b5e51", {w: 4})
  for (let i = 0; i < 9; i++) line(2.6, [Math.cos(i * .7) * 36, Math.sin(i * .7) * 20], [Math.cos(i * .7) * 43, Math.sin(i * .7) * 25])
})
const tyres = (x, y, n) => {
  shade(x, y + 14, 56, 20)
  for (let i = 0; i < n; i++) tyre(x + J(6), y - i * 24)
}
const tree = (x, y, s, snow) => put(x, y, s, 0, () => {
  shade(0, 4, 60, 14)
  shape([[-17, 4, 1], [-13, -70], [-20, -130], [-58, -186, 1], [-46, -188, 1], [-12, -152], [-8, -210, 1], [4, -211, 1], [8, -150], [48, -204, 1], [58, -198, 1], [22, -126], [14, -70], [20, 4, 1]], "#7b6652", {w: 5.6, shade: [[2, -220], [70, -210], [40, 10], [4, 10]], hatch: [[-6, -60, 10, 6, 8]]})
  for (const [a, b, c, d] of [[-50, -184, -80, -204], [-50, -184, -56, -220], [52, -200, 78, -220], [52, -200, 50, -232], [-2, -210, -14, -240], [-2, -210, 14, -238]]) line(5, [a, b], [(a + c) / 2 + 4, (b + d) / 2], [c, d])
  if (snow) for (const [a, b, r] of [[-48, -190, 14], [50, -206, 14], [-2, -214, 11], [0, 0, 26]]) shape(oval(a, b, r, r * .4), "#f1ece0", {w: 2.6})
})
const bench = (x, y, s, c = WOOD) => put(x, y, s, 0, () => {
  shade(0, 6, 92, 12)
  for (const q of [-66, 60]) shape([[q, -34, 1], [q + 10, -34, 1], [q + 10, 6, 1], [q, 6, 1]], DARK, {w: 4})
  for (const q of [-78, -58]) shape([[-86, q, 1], [86, q - 2, 1], [86, q + 13, 1], [-86, q + 15, 1]], c, {w: 4.4})
  shape([[-92, -40, 1], [92, -42, 1], [94, -26, 1], [-94, -24, 1]], c, {w: 4.6})
})
const drain = (x, y) => put(x, y, 1, 0, () => {
  shape(oval(0, 0, 62, 30, 12), "#8b867a", {w: 4.4})
  ink(oval(0, -1, 50, 23, 12), 2.4, {closed: 1})
  for (let i = -2; i < 3; i++) for (let j = -1; j < 2; j++) line(3.4, [i * 17 - 5, j * 11], [i * 17 + 6, j * 11 - 1])
})
const sheet = (x, y, r) => put(x, y, 1, r, () => {
  shape([[-26, -16, 1], [22, -20, 1], [28, 14, 1], [-20, 20, 1]], "#e2d7bb", {w: 3})
  line(3, [-18, -9], [16, -12])
  for (let i = 0; i < 3; i++) line(1.6, [-16, i * 6], [18, -3 + i * 6])
})
const spots = (W, H, n, colors, a = 60, b = 26) => {
  for (let i = 0; i < n; i++) blob(oval(R() * W, R() * H, a * (.5 + R() * 1.6), b * (.5 + R() * 1.6)), colors[i % colors.length])
}
const post = (x, y, text) => put(x, y, 1, .05, () => {
  shade(0, 20, 30, 8)
  line(9, [0, 20], [-4, -60], [4, -96])
  shape([[-52, -150, 1], [54, -142, 1], [48, -78, 1], [-54, -84, 1]], "#7d8b72", {w: 5, shade: [[-60, -100], [60, -96], [60, -60], [-60, -60]]})
  text()
})
const wall = (x0, x1, y, h, c, draw) => {
  shape([[x0, y - h, 1], [x1, y - h + J(4), 1], [x1, y, 1], [x0, y + J(3), 1]], c, {w: 5})
  draw?.()
}
const lay = {
  street(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#b8ad97"
    g.fillRect(0, 0, W, H)
    spots(W, H, 90, ["#a99d8850", "#a99d8850", "#c6bba450"], 80, 36)
    shape([[-20, -20, 1], [W + 20, -20, 1], [W + 20, T - 34, 1], [W * .6, T - 28], [W * .3, T - 34], [-20, T - 26, 1]], "#c9bfa8", {w: 4})
    shape([[-20, T - 28, 1], [W * .3, T - 34], [W * .6, T - 28], [W + 20, T - 36, 1], [W + 20, T - 16, 1], [W * .6, T - 8], [W * .3, T - 14], [-20, T - 6, 1]], "#94897a", {w: 3.4})
    shape([[-20, B + 40, 1], [W * .5, B + 34], [W + 20, B + 42, 1], [W + 20, H + 20, 1], [-20, H + 20, 1]], "#c9bfa8", {w: 4})
    shape([[-20, B + 22, 1], [W * .5, B + 16], [W + 20, B + 24, 1], [W + 20, B + 42, 1], [W * .5, B + 34], [-20, B + 40, 1]], "#94897a", {w: 3.4})
    for (let x = 70; x < W; x += 150 + J(12)) {
      line(2, [x, 0], [x + 6, T - 90], [x + 2, T - 34])
      line(2, [x + 40, B + 44], [x + 36, H])
    }
    for (let x = 40; x < W; x += 230) blob([[x, H / 2, 1], [x + 118, H / 2 - 4, 1], [x + 120, H / 2 + 15, 1], [x + 60, H / 2 + 13], [x + 2, H / 2 + 18, 1]], "#ddd0a8b0")
    for (let i = 0; i < 7; i++) blob([[L + 700 + i * 62, T + 70, 1], [L + 738 + i * 62, T + 68, 1], [L + 712 + i * 62, T + 330, 1], [L + 672 + i * 62, T + 332, 1]], "#ddd0a890")
    for (let i = 0; i < 12; i++) crack(R() * W, T + R() * (B - T), 6 + R() * 5, R() * 6)
    dots(W / 2, H / 2, W / 2, H / 2, 620, 1.7, "#6b5e5180")
    drain(W * .64, H * .62)
    drain(W * .22, H * .36)
    for (let i = 0; i < 8; i++) sheet(L + R() * (Q - L), T + R() * (B - T), J(1))
    for (let i = 0; i < 24; i++) weed(R() * W, i % 2 ? T - 10 : B + 30, .8 + R() * .7)
    car("#7f9086", L + 330, T - 62, .95, -.03)
    car(MUSTARD, Q - 420, T - 66, .9, .02, -1)
    post(L + 760, T - 40, () => {
      shape([[-30, -118, 1], [10, -118, 1], [10, -130, 1], [34, -112, 1], [10, -96, 1], [10, -106, 1], [-30, -106, 1]], BONE, {w: 3})
      dots(20, -100, 26, 16, 12, 2, "#6b3a28")
    })
    post(Q - 60, T - 40, () => line(8, [-26, -114], [26, -110]))
    car("#8a5a4a", W * .56, B + 150, .95, .02)
    for (let i = 0; i < 3; i++) put(W * .2 + i * 74, B + 90, .9, 0, () => {
      shade(0, 4, 34, 9)
      shape([[-24, 2, 1], [-8, -62, 1], [8, -62, 1], [24, 2, 1]], "#cf7a35", {w: 5})
      shape([[-17, -22, 1], [-12, -42, 1], [12, -42, 1], [17, -22, 1]], BONE, {w: 3})
      box(-32, -2, 64, 11, "#a85f28", {w: 4})
    })
  },
  metro(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#bdb6a2"
    g.fillRect(0, 0, W, H)
    for (let y = 0; y < H; y += 62) for (let x = 0; x < W; x += 74) if (R() < .24) blob([[x, y, 1], [x + 74, y, 1], [x + 74, y + 62, 1], [x, y + 62, 1]], ["#aaa38f70", "#cbc4ae90", "#9fa99c70"][(x + y) % 3 | 0])
    for (let y = 0; y < H; y += 62) ink([[0, y + J(2)], [W / 2, y + J(3)], [W, y + J(2)]], 1.6, {color: "#8f8873"})
    for (let x = 0; x < W; x += 74) ink([[x + J(2), 0], [x + J(3), H / 2], [x + J(2), H]], 1.6, {color: "#8f8873"})
    spots(W, H, 40, ["#8f887338", "#7c7a6430"], 90, 40)
    wall(-20, W + 20, T - 96, 400, "#8fa39a", () => {
      for (let y = T - 140; y > 0; y -= 40) for (let x = 0; x < W; x += 82) line(1.6, [x + (y / 40 | 0) % 2 * 40, y], [x + (y / 40 | 0) % 2 * 40, y - 40])
      for (let y = T - 140; y > 0; y -= 40) line(1.6, [0, y], [W, y + J(3)])
      for (const [x, c] of [[L + 160, RUST], [W * .5, MUSTARD], [Q - 240, "#6f94a0"]]) {
        shape([[x, T - 300, 1], [x + 150, T - 304, 1], [x + 152, T - 160, 1], [x + 60, T - 150], [x, T - 158, 1]], BONE, {w: 4.4})
        ball(x + 74, T - 238, 38, 34, c, {w: 4})
        line(4, [x + 24, T - 182], [x + 120, T - 184])
      }
    })
    shape([[-20, T - 96, 1], [W + 20, T - 98, 1], [W + 20, T - 32, 1], [-20, T - 30, 1]], "#4b443d", {w: 4})
    for (let x = 10; x < W; x += 58) shape([[x, T - 88, 1], [x + 20, T - 88, 1], [x + 14, T - 38, 1], [x - 8, T - 38, 1]], "#7b6652", {w: 3})
    for (const y of [T - 78, T - 50]) line(8, [-10, y], [W / 2, y + 1], [W + 10, y])
    shape([[-20, T - 32, 1], [W + 20, T - 34, 1], [W + 20, T - 10, 1], [-20, T - 8, 1]], MUSTARD, {w: 4})
    for (let x = 0; x < W; x += 52) pip(x, T - 21, 3, "#8c6b30")
    for (const x of [L + 60, W * .36, W * .66, Q - 60]) put(x, B + 100, 1, 0, () => {
      shade(0, 6, 62, 16)
      shape([[-34, 6, 1], [-30, -150, 1], [30, -150, 1], [34, 6, 1]], "#8fa39a", {w: 5.4, shade: [[8, -160], [50, -160], [50, 10], [6, 10]]})
      for (let i = 0; i < 4; i++) line(2, [-32, -30 - i * 32], [32, -31 - i * 32])
      box(-40, -166, 80, 20, STEEL, {w: 4.6})
    })
    bench(W * .5, B + 88, 1, "#8a5a4a")
    bench(W * .22, B + 92, 1, "#8a5a4a")
    for (let i = 0; i < 8; i++) crack(L + R() * (Q - L), T + R() * (B - T), 5 + R() * 4, R() * 6, "#7a735f")
    for (let i = 0; i < 12; i++) sheet(L + R() * (Q - L), T + R() * (B - T), J(1))
    drain(W * .3, H * .55)
    drain(W * .75, H * .44)
    dots(W / 2, H / 2, W / 2, H / 2, 460, 1.7, "#6b5e5170")
  },
  yard(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#b39a76"
    g.fillRect(0, 0, W, H)
    spots(W, H, 110, ["#a2875f60", "#c4ad8860", "#97805d50"], 90, 34)
    for (let i = 0; i < 9; i++) blob(oval(L + R() * (Q - L), T + R() * (B - T), 40 + R() * 50, 18 + R() * 20), "#5d4b3a48")
    for (const y of [H * .42, H * .47]) for (let x = 0; x < W; x += 30) if (R() < .85) ink([[x, y + J(3)], [x + 13, y - 9]], 4, {color: "#8a714e"})
    dots(W / 2, H / 2, W / 2, H / 2, 900, 2, "#7a624590")
    for (let x = -10; x < W; x += 74) shape([[x, T - 280 + J(10), 1], [x + 76, T - 280 + J(10), 1], [x + 76, T - 60, 1], [x, T - 60, 1]], ["#8b9088", "#7f9086", "#96846a", "#8b9088", "#a07258"][(x / 74 | 0) % 5 < 0 ? 0 : (x / 74 | 0) % 5], {w: 4, hatch: [[x + 34, T - 90, 44, 3, 12]]})
    for (let x = 10; x < W; x += 24) line(1.8, [x, T - 270], [x, T - 66])
    const pile = (x, y) => {
      car("#8a5a4a", x, y, .8, .04)
      car("#7f9086", x + 14, y - 96, .78, -.05, -1)
      car(MUSTARD, x - 10, y - 188, .74, .03)
    }
    pile(L + 260, T - 50)
    pile(Q - 280, T - 50)
    tyres(W * .42, T - 40, 5)
    tyres(W * .42 + 96, T - 34, 3)
    tyres(W * .42 + 190, T - 40, 4)
    tyres(L + 100, B + 100, 3)
    tyres(L + 200, B + 116, 2)
    car("#5f7565", W * .56, B + 146, .92, -.03)
    tyres(Q - 100, B + 100, 4)
    for (let i = 0; i < 9; i++) put(L + R() * (Q - L), T + R() * (B - T), .5, R() * 6, () => {
      shape(Array.from({length: 24}, (_, k) => [Math.cos(k * .262) * (k % 4 < 2 ? 46 : 34), Math.sin(k * .262) * (k % 4 < 2 ? 46 : 34), 1]), "#8b7b5c", {w: 5})
      ball(0, 0, 14, 14, "#7a6245", {w: 4})
    })
    for (let i = 0; i < 10; i++) put(L + R() * (Q - L), T + R() * (B - T), .8, R() * 6, () => (line(6, [-30, 0], [0, -4], [30, 3]), line(3, [10, -2], [18, -16])))
    for (let i = 0; i < 26; i++) weed(R() * W, i % 2 ? T - 6 : B + 20 + R() * 60, .7 + R() * .6, "#8f8149", "#a3935a")
  },
  park(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#dcd9cc"
    g.fillRect(0, 0, W, H)
    spots(W, H, 90, ["#c9cbc170", "#ebe7da90", "#c3c8c260"], 100, 36)
    const path = []
    for (let i = 0; i <= 8; i++) path.push([i / 8 * (W + 60) - 30, H * .56 + Math.sin(i * 1.1) * 90 - 70])
    shape([...path, ...path.slice().reverse().map(([x, y]) => [x, y + 150])], "#c8bea6", {w: 3, off: 0})
    dots(W / 2, H * .56, W / 2, 110, 200, 2.4, "#9d9179a0")
    for (let i = 0; i < 5; i++) {
      let x = L + R() * (Q - L), y = T + R() * (B - T), a = R() * 6
      for (let j = 0; j < 9; j++) {
        a += J(.3)
        x += Math.cos(a) * 34
        y += Math.sin(a) * 26
        const d = j % 2 ? 9 : -9
        shape(oval(x - Math.sin(a) * d, y + Math.cos(a) * d, 11, 6, 7, a), "#b9bcb4", {w: 0, lines: 0})
      }
    }
    for (let i = 0; i < 18; i++) weed(L + R() * (Q - L), T + R() * (B - T), .7, "#a39a72", "#b7ae86")
    for (let i = 0; i < 26; i++) ink([[R() * W, R() * H]].flatMap(([x, y]) => [[x, y], [x + 24, y - 5], [x + 52, y + 2]]), 2, {color: "#a9aea6"})
    for (let x = -10; x < W; x += 60) {
      line(5, [x, T - 40], [x, T - 126])
      shape([[x - 7, T - 124, 1], [x, T - 142, 1], [x + 7, T - 124, 1]], DARK, {w: 2.6})
    }
    line(5, [-10, T - 60], [W / 2, T - 61], [W + 10, T - 60])
    line(5, [-10, T - 108], [W / 2, T - 109], [W + 10, T - 108])
    for (const [x, s] of [[L + 90, 1.1], [L + 480, .9], [W * .55, 1.15], [Q - 330, .95], [Q - 40, 1.1]]) tree(x, T - 46, s, 1)
    bench(L + 300, T - 50, 1)
    bench(Q - 520, T - 48, 1)
    put(W * .5, B + 140, 1, 0, () => {
      shade(20, 6, 180, 18)
      for (const x of [-70, -10]) line(8, [x, 6], [x + 4, -150])
      for (let i = 0; i < 4; i++) line(6, [-70, -20 - i * 32], [-8, -20 - i * 32])
      shape([[-12, -156, 1], [34, -150], [130, -40], [186, -10, 1], [186, 6, 1], [120, -10], [20, -124], [-12, -130, 1]], RUST, {w: 5.4, shade: [[-20, -126], [30, -116], [190, 10], [100, 10]]})
      shape([[-84, -170, 1], [6, -172, 1], [8, -152, 1], [-84, -150, 1]], MUSTARD, {w: 5})
      shape(oval(-38, -172, 40, 8), "#f1ece0", {w: 3})
    })
    tree(L + 60, B + 130, 1.05, 1)
    tree(Q - 60, B + 120, 1.15, 1)
    put(W * .24, B + 110, 1, 0, () => {
      shade(0, 6, 60, 12)
      ball(0, -28, 44, 38, "#f1ece0", {w: 5})
      ball(0, -92, 30, 28, "#f1ece0", {w: 5})
      pip(-10, -98, 4)
      pip(10, -98, 4)
      shape([[0, -92, 1], [30, -86, 1], [2, -82, 1]], "#cf7a35", {w: 3})
      line(5, [-40, -40], [-74, -66], [-84, -60])
      line(5, [40, -40], [70, -70], [84, -66])
      shape([[-30, -70], [0, -62], [30, -70], [32, -58], [0, -50], [-32, -58]], RUST, {w: 4})
    })
  },
  fair(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#c2ad86"
    g.fillRect(0, 0, W, H)
    spots(W, H, 100, ["#ae997260", "#d0bd9860", "#a38d6840"], 90, 34)
    dots(W / 2, H / 2, W / 2, H / 2, 700, 1.9, "#7a624580")
    for (let i = 0; i < 26; i++) put(L + R() * (Q - L), T + R() * (B - T), .5 + R() * .3, R() * 6, () => i % 3 ? shape([[-20, -9, 1], [18, -11, 1], [20, 9, 1], [-18, 11, 1]], [RUST, MUSTARD, "#6f94a0"][i % 3], {w: 3}) : shape(oval(0, 0, 13, 9), BONE, {w: 3}))
    for (const [x, y] of [[W * .34, H * .44], [W * .68, H * .6]]) {
      for (let i = 0; i < 12; i++) blob([[x, y, 1], [x + Math.cos(i * .524) * 190, y + Math.sin(i * .524) * 120, 1], [x + Math.cos(i * .524 + .27) * 190, y + Math.sin(i * .524 + .27) * 120, 1]], "#a4553b30")
      ink(oval(x, y, 190, 120, 18), 3, {closed: 1, color: "#8c6b5080"})
    }
    put(W * .5, T - 130, 1, 0, () => {
      for (const s of [-1, 1]) line(13, [0, -90], [s * 120, 110])
      ink(oval(0, -90, 230, 230, 24), 9, {closed: 1})
      ink(oval(0, -90, 196, 196, 24), 4, {closed: 1})
      for (let i = 0; i < 12; i++) {
        const a = i * .524, x = Math.cos(a) * 230, y = -90 + Math.sin(a) * 230
        line(3.4, [0, -90], [x, y])
        shape([[x - 24, y + 4, 1], [x + 24, y + 4, 1], [x + 18, y + 32], [x - 18, y + 32]], [RUST, MUSTARD, "#6f94a0", GREEN][i % 4], {w: 4})
        shape([[x - 28, y + 4, 1], [x, y - 16, 1], [x + 28, y + 4, 1]], BONE, {w: 3.4})
      }
      ball(0, -90, 24, 24, MUSTARD, {w: 5})
    })
    const tent = (x, y, s, c) => put(x, y, s, 0, () => {
      shade(0, 6, 130, 18)
      box(-104, -96, 208, 100, "#d8c49c", {w: 5})
      for (let i = 0; i < 4; i++) box(-104 + i * 56, -96, 28, 100, c, {w: 3})
      box(-62, -72, 124, 46, "#3f3431", {w: 4.4})
      box(-74, -30, 148, 15, WOOD, {w: 4.4})
      for (let i = 0; i < 8; i++) shape([[-120 + i * 30, -100, 1], [-90 + i * 30, -100, 1], [-90 + i * 30, -80], [-105 + i * 30, -70], [-120 + i * 30, -80]], i % 2 ? BONE : c, {w: 3.4})
      shape([[-120, -100, 1], [-70, -128], [0, -176, 1], [70, -128], [120, -100, 1]], c, {w: 5.6, shade: [[10, -190], [140, -100], [20, -90]]})
      line(4, [0, -176], [0, -204])
      shape([[0, -204, 1], [32, -194, 1], [0, -184, 1]], MUSTARD, {w: 3})
    })
    tent(L + 210, T - 44, 1.1, RUST)
    tent(L + 560, T - 50, .95, "#5d7f8c")
    tent(Q - 200, T - 44, 1.1, "#7f8f62")
    tent(Q - 560, T - 50, .95, RUST)
    for (let x = -40; x < W; x += 260) {
      ink([[x, B + 62], [x + 130, B + 92], [x + 260, B + 62]], 3)
      for (let i = 1; i < 7; i++) shape([[x + i * 37 - 11, B + 64 + Math.sin(i / 7 * 3.14) * 27, 1], [x + i * 37 + 11, B + 64 + Math.sin(i / 7 * 3.14) * 27, 1], [x + i * 37, B + 92 + Math.sin(i / 7 * 3.14) * 27, 1]], [RUST, MUSTARD, "#6f94a0"][i % 3], {w: 2.6})
      line(7, [x, B + 52], [x, B + 150])
    }
    for (const [x, c] of [[W * .3, MUSTARD], [W * .62, RUST]]) put(x, B + 168, .95, 0, () => {
      shade(0, 10, 90, 14)
      shape([[-72, -30], [-30, -52], [40, -50], [84, -20], [74, 8, 1], [-70, 8, 1]], c, {w: 5.4, shade: [[-80, -10], [90, -14], [90, 20], [-80, 20]]})
      shape([[-24, -50, 1], [-14, -84, 1], [-4, -84, 1], [-8, -50, 1]], DARK, {w: 3.6})
      line(4, [10, -52], [22, -72])
      line(5, [-66, -46], [-66, -150])
      for (const q of [-42, 46]) ball(q, 8, 15, 13, DARK, {w: 4})
    })
    bench(W * .46, B + 158, .9, "#5d7f8c")
  },
  roof(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#b3a697"
    g.fillRect(0, 0, W, H)
    g.fillStyle = "#c9c3b0"
    g.fillRect(0, 0, W, T - 60)
    for (let x = -20, i = 0; x < W; i++) {
      const w = 110 + R() * 120, y = T - 150 - R() * 190, c = ["#9b9384", "#a98f78", "#8d9490", "#a5a08c"][i % 4]
      shape([[x, y, 1], [x + w, y + J(5), 1], [x + w, T, 1], [x, T, 1]], c, {w: 4})
      for (let a = y + 22; a < T - 80; a += 40) for (let b = x + 16; b < x + w - 22; b += 34) if (R() < .82) box(b, a, 16, 22, R() < .16 ? "#e0c178" : "#5b5a56", {w: 2})
      if (R() < .5) line(4, [x + w / 2, y], [x + w / 2, y - 46])
      x += w + 6
    }
    spots(W, H - T, 0, ["#0000"])
    for (let i = 0; i < 80; i++) blob(oval(R() * W, T + R() * (H - T), 40 + R() * 90, 16 + R() * 34), ["#a3968660", "#c2b6a660", "#94887a50"][i % 3])
    dots(W / 2, (T + H) / 2, W / 2, (H - T) / 2, 900, 1.8, "#6b5e5190")
    for (let x = L - 60; x < Q + 120; x += 330) ink([[x, T], [x + J(6), H / 2], [x, B]], 3, {color: "#7d7264"})
    for (const y of [H * .4, H * .62]) ink([[0, y], [W / 2, y + J(6)], [W, y]], 3, {color: "#7d7264"})
    for (const [x, y] of [[W * .36, H * .52], [W * .7, H * .42], [W * .55, H * .68]]) shape(oval(x, y, 70 + R() * 40, 26 + R() * 10), "#8fa3a088", {w: 2})
    for (let i = 0; i < 9; i++) crack(L + R() * (Q - L), T + R() * (B - T), 5 + R() * 4, R() * 6)
    for (let i = 0; i < 7; i++) sheet(L + R() * (Q - L), T + R() * (B - T), J(1))
    drain(W * .26, H * .6)
    shape([[-20, T - 70, 1], [W + 20, T - 72, 1], [W + 20, T - 16, 1], [-20, T - 14, 1]], "#8f8374", {w: 5})
    shape([[-20, T - 84, 1], [W + 20, T - 86, 1], [W + 20, T - 66, 1], [-20, T - 64, 1]], "#c4b8a4", {w: 4.4})
    shape([[-20, B + 34, 1], [W + 20, B + 36, 1], [W + 20, B + 60, 1], [-20, B + 58, 1]], "#c4b8a4", {w: 4.4})
    shape([[-20, B + 58, 1], [W + 20, B + 60, 1], [W + 20, H + 20, 1], [-20, H + 20, 1]], "#7f7468", {w: 5})
    for (let x = 0; x < W; x += 92) for (let y = B + 84, k = 0; y < H; y += 26, k++) line(2, [x + k % 2 * 46, y], [x + 40 + k % 2 * 46, y])
    const cooler = (x, y, s) => put(x, y, s, 0, () => {
      shade(0, 8, 92, 14)
      box(-74, -92, 148, 98, "#a9aba0", {w: 5.6, shade: [[20, -100], [90, -100], [90, 20], [0, 20]]})
      ball(-24, -44, 36, 36, "#6f746d", {w: 4.6})
      for (let i = 0; i < 6; i++) line(3, [-24, -44], [-24 + Math.cos(i * 1.047) * 32, -44 + Math.sin(i * 1.047) * 32])
      ball(-24, -44, 8, 8, DARK, {w: 0, lines: 0})
      for (let i = 0; i < 6; i++) line(2.6, [28, -76 + i * 13], [62, -77 + i * 13])
      blob(oval(50, -10, 16, 8), "#a4553b80")
    })
    cooler(L + 190, T - 24, 1)
    cooler(L + 370, T - 28, .9)
    cooler(Q - 210, T - 24, 1)
    put(W * .56, T - 30, 1, 0, () => {
      shade(0, 6, 110, 16)
      for (const x of [-62, 0, 62]) line(9, [x, -60], [x, 6])
      shape([[-86, -190, 1], [86, -192, 1], [82, -58, 1], [-82, -56, 1]], WOOD, {w: 6, shade: [[20, -200], [100, -200], [100, -40], [0, -40]]})
      for (const y of [-160, -120, -82]) line(5, [-85, y], [84, y - 1])
      for (let i = -3; i < 4; i++) line(2, [i * 24, -188], [i * 23, -60])
      shape([[-98, -188, 1], [0, -244, 1], [98, -190, 1]], "#7a5a48", {w: 5.6})
    })
    for (const x of [W * .4, Q - 400]) put(x, T - 60, 1, 0, () => {
      line(6, [0, 10], [0, -150])
      for (const [y, w] of [[-146, 40], [-126, 32], [-106, 24]]) line(4, [-w, y], [w, y - 2])
    })
    put(W * .3, B + 60, 1, 0, () => {
      shade(0, 4, 40, 9)
      shape([[-34, 4, 1], [-30, -52, 1], [30, -52, 1], [34, 4, 1]], "#8a5a4a", {w: 5})
      for (let i = -3; i < 4; i++) line(4, [i * 7, -52], [i * 13, -88 - R() * 14])
    })
    for (const [x, w] of [[W * .52, 300]]) {
      for (const q of [x, x + w]) line(7, [q, B + 60], [q, B - 46 + 10])
      ink([[x, B - 30], [x + w / 2, B - 14], [x + w, B - 30]], 3)
      for (const [q, c] of [[50, RUST], [130, BONE], [212, "#6f94a0"]]) shape([[x + q - 28, B - 24, 1], [x + q + 28, B - 24, 1], [x + q + 25, B + 40, 1], [x + q - 26, B + 42, 1]], c, {w: 4})
    }
    cooler(Q - 160, B + 78, .9)
  },
  beach(W, H, T, B, L, Q) {
    const g = SCRAP.pen.g
    g.fillStyle = "#d8c49a"
    g.fillRect(0, 0, W, H)
    spots(W, H, 110, ["#c8b18660", "#e4d3ae70", "#c2a97c40"], 100, 26)
    dots(W / 2, H / 2, W / 2, H / 2, 1100, 1.8, "#96794f80")
    for (let i = 0; i < 30; i++) ink([[R() * W, T + R() * (H - T)]].flatMap(([x, y]) => [[x, y], [x + 34, y - 7], [x + 72, y], [x + 108, y - 6]]), 2.2, {color: "#b0966a90"})
    const shore = o => Array.from({length: 13}, (_, i) => [i / 12 * (W + 60) - 30, T - 44 + o + Math.sin(i * 1.7) * 16])
    shape([[-30, -30, 1], ...shore(26).map(p => p), [W + 30, -30, 1]], "#c3ad80", {w: 0, lines: 0})
    shape([[-30, -30, 1], ...shore(8), [W + 30, -30, 1]], "#eee6d2", {w: 3})
    shape([[-30, -30, 1], ...shore(-12), [W + 30, -30, 1]], "#8fb0ae", {w: 3})
    shape([[-30, -30, 1], ...shore(-90), [W + 30, -30, 1]], "#779c9f", {w: 0, lines: 0})
    shape([[-30, -30, 1], ...shore(-180), [W + 30, -30, 1]], "#668b91", {w: 0, lines: 0})
    for (let i = 0; i < 34; i++) ink([[R() * W, R() * (T - 90)]].flatMap(([x, y]) => [[x, y], [x + 16, y - 7], [x + 32, y], [x + 48, y - 7], [x + 64, y]]), 2.8, {color: "#dfe6d8"})
    const pier = W * .6
    for (const q of [-70, 70]) for (let y = T - 40; y > 0; y -= 90) line(13, [pier + q, y], [pier + q, y + 40])
    shape([[pier - 88, -30, 1], [pier + 88, -30, 1], [pier + 92, T - 6, 1], [pier - 92, T - 4, 1]], WOOD, {w: 5.6})
    for (let y = 6; y < T - 10; y += 23) line(2.6, [pier - 88, y + J(2)], [pier + 88, y + J(2)])
    const brolly = (x, y, s, c) => put(x, y, s, 0, () => {
      shade(26, 6, 96, 18)
      line(7, [0, 6], [-4, -130])
      shape([[-104, -92, 1], [-70, -140], [-4, -160], [62, -142], [98, -96, 1], [64, -104], [32, -92, 1], [-2, -104], [-36, -91, 1], [-70, -102]], c, {w: 5.6, shade: [[10, -170], [110, -160], [110, -80], [30, -80]]})
      shape([[-36, -91, 1], [-28, -130], [-4, -160, 1], [24, -130], [32, -92, 1], [-2, -104]], BONE, {w: 3.6})
    })
    const towel = (x, y, c, r) => put(x, y, 1, r, () => {
      shape([[-68, -26, 1], [66, -30, 1], [70, 26, 1], [-66, 30, 1]], c, {w: 4})
      for (const q of [-40, -8, 26]) shape([[q, -28, 1], [q + 13, -29, 1], [q + 14, 28, 1], [q + 1, 29, 1]], BONE, {w: 0, lines: 0})
    })
    towel(W * .3, H * .42, RUST, -.2)
    towel(W * .7, H * .62, "#6f94a0", .25)
    towel(W * .46, H * .7, MUSTARD, .1)
    for (let i = 0; i < 16; i++) put(L + R() * (Q - L), T + R() * (B - T), .5 + R() * .3, R() * 6, () => {
      if (i % 3) {
        shape([[-20, 10], [-14, -12], [0, -20], [14, -12], [20, 10], [0, 15]], "#e6cdb0", {w: 3.4})
        for (const x of [-8, 0, 8]) line(1.8, [x * 1.5, 9], [x * .5, -14])
      } else shape(Array.from({length: 10}, (_, k) => [Math.sin(k * .628) * (k % 2 ? 11 : 27), -Math.cos(k * .628) * (k % 2 ? 11 : 27)]), "#c9764a", {w: 3.6})
    })
    for (let i = 0; i < 4; i++) {
      let x = L + R() * (Q - L), y = T + 60 + R() * (B - T - 80), a = R() * 6
      for (let j = 0; j < 9; j++) {
        a += J(.3)
        x += Math.cos(a) * 34
        y += Math.sin(a) * 26
        const d = j % 2 ? 9 : -9
        blob(oval(x - Math.sin(a) * d, y + Math.cos(a) * d, 11, 6, 7, a), "#b89c6cb0")
      }
    }
    brolly(L + 170, T + 6, .95, RUST)
    brolly(Q - 170, T + 8, 1, "#5d7f8c")
    put(L + 470, T + 4, 1, 0, () => {
      shade(10, 6, 80, 14)
      for (const s of [-1, 1]) {
        line(9, [s * 34, -120], [s * 56, 6])
        line(5, [s * 38, -90], [s * -48, -30])
      }
      box(-52, -132, 104, 14, WOOD, {w: 5})
      box(-46, -196, 92, 66, "#c9a672", {w: 5})
      shape([[-66, -196, 1], [0, -226, 1], [66, -198, 1]], RUST, {w: 5})
    })
    put(W * .5, B + 128, 1, -.05, () => {
      shade(0, 20, 210, 24)
      shape([[-196, -52, 1], [-120, -38], [60, -42], [200, -76, 1], [150, 0], [90, 24, 1], [-130, 24, 1], [-176, -8]], "#7f9086", {w: 6, shade: [[-200, -10], [0, -4], [200, -30], [200, 40], [-200, 40]]})
      shape([[-196, -52, 1], [-120, -38], [60, -42], [200, -76, 1], [196, -60], [60, -28], [-120, -24], [-192, -38, 1]], BONE, {w: 4})
      for (const x of [-90, 0, 80]) line(3, [x, -24], [x + 4, 20])
      shape([[-60, 0, 1], [-20, -8, 1], [-6, 12, 1], [-44, 18, 1]], "#3e3835", {w: 4})
    })
    brolly(W * .24, B + 150, .95, MUSTARD)
    for (const [x, s] of [[L + 30, 1], [Q - 90, .9]]) put(x, B + 170, s, 0, () => {
      shade(0, 6, 60, 12)
      ink([[0, 6], [-8, -70], [10, -150], [36, -210]], 24)
      ink([[0, 4], [-8, -70], [10, -150], [36, -206]], 15, {color: "#9c7a50"})
      for (const [a, b, c, d] of [[-20, -250, -70, -214], [-30, -222, -58, -170], [70, -258, 122, -224], [80, -224, 102, -170], [30, -262, 26, -290]]) shape([[36, -210, 1], [a, b], [c, d, 1], [(a + 36) / 2 + 4, (b - 210) / 2 + 18]], "#7f8f62", {w: 4.4})
      for (const q of [28, 46]) ball(q, -200, 10, 10, BROWN, {w: 3.6})
    })
    for (let i = 0; i < 12; i++) weed(R() * W, B + 60 + R() * 80, .8, "#a39a62", "#b9ae74")
  }
}
SCRAP.K = K
SCRAP.ground = (id, near = 0) => {
  const key = "place" + near + id
  let o = SCRAP.cache.get(key)
  if (o) return o
  const c = document.createElement("canvas"), W = (SCRAP.HX + PAD) * 2 * P, H = (SCRAP.HZ + PAD) * 2 * P * K, m = PAD * P, z = near ? 1.8 : 1
  c.width = near ? 1900 * z : W
  c.height = near ? 470 * z : H
  const g = c.getContext("2d", {willReadFrequently: true})
  if (near) g.setTransform(z, 0, 0, z, -m * z, -Math.max(0, m * K - 290) * z)
  const old = SCRAP.pen.to(g, 91 + id.length * 7)
  lay[id](W, H, m * K, H - m * K, m, W - m)
  SCRAP.pen.back(old)
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - .5) * 10
    d[i] += n
    d[i + 1] += n
    d[i + 2] += n - 1
  }
  o = {c: document.createElement("canvas"), P, W: c.width, H: c.height, z}
  o.c.width = c.width
  o.c.height = c.height
  o.c.getContext("2d").putImageData(im, 0, 0)
  SCRAP.cache.set(key, o)
  return o
}
SCRAP.icon = (kind, id, size = 176) => {
  const key = "icon" + kind + id + size
  let c = SCRAP.cache.get(key)
  if (c) return c
  c = document.createElement("canvas")
  c.width = c.height = size
  const g = c.getContext("2d")
  if (kind === "h") SCRAP.stand(g, id, size / 2, size * 1.16, size / 235, 1.2)
  else {
    const o = kind === "w" ? SCRAP.arm(id) : SCRAP.thing(id), r = kind === "w" && !SCRAP.upright.has(id) ? -.62 : 0, w = Math.abs(o.w * Math.cos(r)) + Math.abs(o.h * Math.sin(r)), h = Math.abs(o.w * Math.sin(r)) + Math.abs(o.h * Math.cos(r)), k = Math.min(size * .94 / w, size * .94 / h), x = o.x + o.w / 2, y = o.y + o.h / 2
    SCRAP.stamp(g, o, size / 2 - (x * Math.cos(r) - y * Math.sin(r)) * k, size / 2 - (x * Math.sin(r) + y * Math.cos(r)) * k, k, r)
  }
  SCRAP.cache.set(key, c)
  return c
}
}
