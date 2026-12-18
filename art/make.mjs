import fs from "node:fs"
import {fileURLToPath} from "node:url"
const here = fileURLToPath(new URL(".", import.meta.url)), [lib, exe, ...only] = process.argv.slice(2)
const {chromium} = await import(lib)
const b = await chromium.launch({executablePath: exe, headless: true}), p = await b.newPage()
p.on("pageerror", e => console.log("ERR", e.message))
await p.setContent("<canvas></canvas>")
await p.addScriptTag({content: ["press.js", "covers.js", "covers2.js", "covers3.js", "covers4.js", "covers5.js", "covers6.js"].filter(f => fs.existsSync(here + f)).map(f => fs.readFileSync(here + f, "utf8")).join("\n") + "\nwindow.COVERS=COVERS"})
fs.mkdirSync(here + "../assets/c", {recursive: true})
for (const k of only.length ? only : await p.evaluate(() => Object.keys(COVERS))) {
  const [wide, tile] = await p.evaluate(async k => {
    const a = COVERS[k](), t = new OffscreenCanvas(360, 360), c = t.getContext("2d")
    c.imageSmoothingQuality = "high"
    const out = async (x, quality) => {
      const u = new Uint8Array(await (await x.convertToBlob({type: "image/webp", quality})).arrayBuffer())
      let s = ""
      for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192))
      return btoa(s)
    }
    c.drawImage(a, (a.width - a.height) / 2, 0, a.height, a.height, 0, 0, 360, 360)
    if (k === "logo") {
      const d = c.getImageData(0, 0, 360, 360), q = d.data
      for (let i = 0; i < q.length; i += 4) q[i + 3] = Math.min(255, Math.max(0, (q[i] - 40) * 2.4))
      c.putImageData(d, 0, 0)
      return ["", await out(t, .9)]
    }
    return [await out(a, .62), await out(t, .8)]
  }, k)
  if (wide) fs.writeFileSync(`${here}../assets/c/${k}.webp`, Buffer.from(wide, "base64"))
  fs.writeFileSync(`${here}../assets/c/${k}${wide ? "-s" : ""}.webp`, Buffer.from(tile, "base64"))
  console.log(k, wide.length * .75 >> 10, tile.length * .75 >> 10)
}
await b.close()
