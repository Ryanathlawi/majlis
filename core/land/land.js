let landGL
function land() {
  if (landGL) return landGL
  const canvas = document.createElement("canvas"), gl = canvas.getContext("webgl2", {antialias: false, alpha: false, depth: false, powerPreference: "high-performance"})
  if (!gl) return null
  gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float")
  gl.getExtension("OES_texture_float_linear")
  canvas.addEventListener("webglcontextlost", e => {
    e.preventDefault()
    landGL = null
  })
  const T2 = gl.TEXTURE_2D, TA = gl.TEXTURE_2D_ARRAY, FB = gl.FRAMEBUFFER, SZ = 2048
  const prog = (vs, fs) => {
    const p = gl.createProgram(), log = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([t, s]) => {
      const x = gl.createShader(t)
      gl.shaderSource(x, s)
      gl.compileShader(x)
      gl.attachShader(p, x)
      return x
    }), u = {}
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(log.map(x => gl.getShaderInfoLog(x)).join("") + gl.getProgramInfoLog(p))
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name
      u[n.replace("[0]", "")] = gl.getUniformLocation(p, n)
    }
    return {p, u}
  }
  const main = prog(LAND_VS, LAND_FS), deep = prog(LAND_VS, LAND_HEAD + "void main(){}"), sky = prog(LAND_QUAD, LAND_SKY), puff = prog(LAND_PV, LAND_PF), ao = prog(LAND_QUAD, LAND_AO), blur = prog(LAND_QUAD, LAND_BOX), ray = prog(LAND_QUAD, LAND_RAY), out = prog(LAND_QUAD, LAND_OUT)
  const none = gl.createVertexArray(), shadow = gl.createTexture(), sfb = gl.createFramebuffer()
  gl.bindTexture(TA, shadow)
  gl.texStorage3D(TA, 1, gl.DEPTH_COMPONENT24, SZ, SZ, 2)
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(TA, k, v)
  const pv = gl.createVertexArray(), pb = gl.createBuffer()
  gl.bindVertexArray(pv)
  gl.bindBuffer(gl.ARRAY_BUFFER, pb)
  for (const i of [0, 1]) {
    gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16)
    gl.vertexAttribDivisor(i, 1)
  }
  const sets = new Map
  let R
  const target = (w, h, depth) => {
    const f = gl.createFramebuffer(), t = [gl.createTexture()]
    if (depth) t.push(gl.createTexture())
    gl.bindFramebuffer(FB, f)
    t.forEach((x, i) => {
      gl.bindTexture(T2, x)
      gl.texStorage2D(T2, 1, i ? gl.DEPTH_COMPONENT24 : gl.RGBA16F, w, h)
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(T2, k, i ? gl.NEAREST : gl.LINEAR)
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(T2, k, gl.CLAMP_TO_EDGE)
      gl.framebufferTexture2D(FB, i ? gl.DEPTH_ATTACHMENT : gl.COLOR_ATTACHMENT0, T2, x, 0)
    })
    return {f, c: t[0], z: t[1], w, h}
  }
  const fit = (w, h) => {
    if (R = sets.get(w + "," + h)) return
    if (sets.size > 3) {
      for (const o of sets.values()) {
        for (const t of o.all) {
          gl.deleteFramebuffer(t.f)
          gl.deleteTexture(t.c)
          if (t.z) gl.deleteTexture(t.z)
        }
        gl.deleteFramebuffer(o.ms)
        o.rb.forEach(x => gl.deleteRenderbuffer(x))
      }
      sets.clear()
    }
    const q = [2, 4, 4, 8, 8, 4, 2].map(k => target(Math.max(1, Math.ceil(w / k)), Math.max(1, Math.ceil(h / k)))), full = target(w, h, 1), ms = gl.createFramebuffer(), rb = [gl.createRenderbuffer(), gl.createRenderbuffer()], n = Math.min(4, (gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) || [0])[0] || 0)
    gl.bindFramebuffer(FB, ms)
    ;[gl.RGBA16F, gl.DEPTH_COMPONENT24].forEach((f, i) => {
      gl.bindRenderbuffer(gl.RENDERBUFFER, rb[i])
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, f, w, h)
      gl.framebufferRenderbuffer(FB, i ? gl.DEPTH_ATTACHMENT : gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb[i])
    })
    sets.set(w + "," + h, R = {w, h, full, ms, rb, ao: q[0], b1: q[1], b2: q[2], c1: q[3], c2: q[4], ray: q[5], ao2: q[6], all: [...q, full]})
  }
  const tex = (i, t, u) => {
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(T2, t)
    gl.uniform1i(u, i)
  }
  const pass = (p, t) => {
    gl.bindFramebuffer(FB, t.f)
    gl.viewport(0, 0, t.w, t.h)
    gl.useProgram(p.p)
  }
  const tri = () => gl.drawArrays(gl.TRIANGLES, 0, 3)
  const batch = (m, list, kind) => {
    if (m.gl !== gl) {
      Object.assign(m, {gl, sets: new Map, vb: gl.createBuffer()})
      gl.bindBuffer(gl.ARRAY_BUFFER, m.vb)
      gl.bufferData(gl.ARRAY_BUFFER, m.data, gl.STATIC_DRAW)
    }
    let s = m.sets.get(kind)
    if (!s) {
      m.sets.set(kind, s = {va: gl.createVertexArray(), ib: gl.createBuffer(), n: 0})
      gl.bindVertexArray(s.va)
      gl.bindBuffer(gl.ARRAY_BUFFER, m.vb)
      for (const [i, k, o] of [[0, 3, 0], [1, 3, 12], [2, 4, 24]]) {
        gl.enableVertexAttribArray(i)
        gl.vertexAttribPointer(i, k, gl.FLOAT, false, 40, o)
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, s.ib)
      for (let i = 0; i < 5; i++) {
        gl.enableVertexAttribArray(3 + i)
        gl.vertexAttribPointer(3 + i, 4, gl.FLOAT, false, 80, i * 16)
        gl.vertexAttribDivisor(3 + i, 1)
      }
    }
    s.n = list.length / 20
    gl.bindBuffer(gl.ARRAY_BUFFER, s.ib)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), kind === "live" ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW)
    return s
  }
  const lens = c => {
    const d = V3.norm(c.at.map((v, i) => v - c.eye[i])), V = M4.look(c.eye, d, c.roll || 0)
    return {VP: M4.mul(M4.persp(c.fov, c.asp, c.near, c.far), V), d, r: [V[0], V[4], V[8]], u: [V[1], V[5], V[9]]}
  }
  const me = {
    gl, canvas, q: 1, slow: .016, count: 0,
    scene() {
      let live = new Map, fixed = new Map, solid = [], stale = true, all = null
      const add = (map, m, x, t = [1, 1, 1], g = 0) => {
        let l = map.get(m)
        if (!l) map.set(m, l = [])
        for (let i = 0; i < 16; i++) l.push(x[i])
        l.push(t[0], t[1], t[2], g)
      }
      const s = {
        mood: MOODS.day, wind: 1, t: 0, spread: [14, 80], ghost: new Set, hide: new Set, dust: [], lights: [],
        fix(m, x, t, g) {
          add(fixed, m, x, t, g)
          stale = true
        },
        put(m, x, t, g) {
          add(live, m, x, t, g)
        },
        puff(x, y, z, r, c, a = 1, light = 0) {
          s.dust.push(x, y, z, r, c[0] * a, c[1] * a, c[2] * a, light ? 0 : a)
        },
        lamp(p, r, c, d, cos) {
          s.lights.push({p, r, c, d, cos})
        },
        clear() {
          live = new Map
          s.dust = []
          s.lights = []
          all = null
        },
        lists() {
          if (stale) {
            solid = [...fixed].map(([m, l]) => [m, batch(m, l, s)])
            stale = false
          }
          all ||= [...live].map(([m, l]) => [m, batch(m, l, "live")])
          return [...solid, ...all].filter(([m]) => !s.hide.has(m))
        },
        drop() {
          for (const m of fixed.keys()) {
            const k = m.sets?.get(s)
            if (!k) continue
            gl.deleteVertexArray(k.va)
            gl.deleteBuffer(k.ib)
            m.sets.delete(s)
            if (m.sets.size) continue
            gl.deleteBuffer(m.vb)
            m.gl = null
          }
          fixed = new Map
          solid = []
        }
      }
      return s
    },
    size(w, h) {
      const g = conf.gfx, cap = [2.6e6, .9e6, 1.6e6, 3.7e6][g] * (g ? 1 : me.q), k = Math.min(1, Math.sqrt(cap / (w * h)))
      return [Math.max(64, Math.round(w * k / 8) * 8), Math.max(64, Math.round(h * k / 8) * 8)]
    },
    pace(dt) {
      if (conf.gfx || !dt) return
      me.slow = me.slow * .97 + dt * .03
      if (++me.count < 90) return
      if (me.slow > .0235 && me.q > .3) [me.q, me.count] = [me.q * .8, 0]
      else if (me.slow < .0175 && me.q < 1 && me.count > 900) [me.q, me.count] = [Math.min(1, me.q * 1.12), 0]
    },
    free(m) {
      if (m.gl !== gl) return
      for (const k of m.sets.values()) {
        gl.deleteVertexArray(k.va)
        gl.deleteBuffer(k.ib)
      }
      gl.deleteBuffer(m.vb)
      m.gl = null
    },
    open(w, h) {
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, {width: w, height: h})
    },
    render(s, view, [X, Y, w, h] = [0, 0, canvas.width, canvas.height]) {
      const k = s.mood, sun = V3.norm(k.sun), c = {fov: .9, near: .1, far: 900, ...view, asp: w / h}, q = lens(c), L = s.lists(), mid = c.focus || c.at, lights = s.lights.map(l => [Math.hypot(...l.p.map((v, i) => v - mid[i])) - l.r, l]).sort((a, b) => a[0] - b[0]).slice(0, 14).map(l => l[1]), SM = new Float32Array(32)
      fit(w, h)
      gl.enable(gl.DEPTH_TEST)
      gl.depthFunc(gl.LEQUAL)
      gl.depthMask(true)
      gl.disable(gl.BLEND)
      gl.bindFramebuffer(FB, sfb)
      gl.viewport(0, 0, SZ, SZ)
      gl.useProgram(deep.p)
      gl.uniform1f(deep.u.T, s.t)
      gl.uniform1f(deep.u.WIND, s.wind)
      gl.enable(gl.POLYGON_OFFSET_FILL)
      gl.polygonOffset(1.4, 3)
      s.spread.forEach((r, i) => {
        const far = r * 2 + 60, V = M4.look([0, 0, 0], sun.map(v => -v)), st = r * 2 / SZ, O = new Float32Array(16), a = [0, 1, 2].map(j => V[j] * mid[0] + V[4 + j] * mid[1] + V[8 + j] * mid[2])
        O[0] = O[5] = 1 / r
        O[10] = -1 / far
        O[15] = 1
        O[12] = -Math.round(a[0] / st) * st / r
        O[13] = -Math.round(a[1] / st) * st / r
        O[14] = a[2] / far
        const m = M4.mul(O, V)
        SM.set(m, i * 16)
        gl.framebufferTextureLayer(FB, gl.DEPTH_ATTACHMENT, shadow, 0, i)
        gl.drawBuffers([gl.NONE])
        gl.clear(gl.DEPTH_BUFFER_BIT)
        gl.uniformMatrix4fv(deep.u.VP, false, m)
        for (const [m, b] of L) if (!s.ghost.has(m)) {
          gl.bindVertexArray(b.va)
          gl.drawArraysInstanced(gl.TRIANGLES, 0, m.n, b.n)
        }
      })
      gl.disable(gl.POLYGON_OFFSET_FILL)
      const common = u => {
        gl.uniform3fv(u.SD, sun)
        gl.uniform3fv(u.SC, k.sc)
        gl.uniform3fv(u.ZN, k.zen)
        gl.uniform3fv(u.HZ, k.hor)
        gl.uniform4f(u.AIR, .9994, k.star, 9, k.glow)
        gl.uniform1f(u.T, s.t)
        gl.uniform3fv(u.E, c.eye)
      }
      gl.bindFramebuffer(FB, R.ms)
      gl.viewport(0, 0, w, h)
      gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)
      gl.useProgram(main.p)
      common(main.u)
      gl.uniformMatrix4fv(main.u.VP, false, q.VP)
      gl.uniform1f(main.u.WIND, s.wind)
      gl.uniform3fv(main.u.AM, k.amb)
      gl.uniform3fv(main.u.GB, k.gnd)
      gl.uniform3fv(main.u.RIM, k.amb)
      gl.uniformMatrix4fv(main.u.SM, false, SM)
      gl.uniform4f(main.u.FOG, ...k.fog, 0)
      gl.uniform1i(main.u.LN, lights.length)
      if (lights.length) {
        gl.uniform4fv(main.u.LP, lights.flatMap(l => [...l.p, l.r]))
        gl.uniform4fv(main.u.LC, lights.flatMap(l => [...l.c, 0]))
        gl.uniform4fv(main.u.LD, lights.flatMap(l => l.d ? [...V3.norm(l.d), l.cos] : [0, 0, 0, 0]))
      }
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(TA, shadow)
      gl.uniform1i(main.u.SH, 0)
      for (const [m, b] of L) {
        gl.bindVertexArray(b.va)
        gl.drawArraysInstanced(gl.TRIANGLES, 0, m.n, b.n)
      }
      gl.bindVertexArray(none)
      gl.useProgram(sky.p)
      common(sky.u)
      gl.uniformMatrix4fv(sky.u.IV, false, M4.inv(q.VP))
      gl.uniform4f(sky.u.CL, ...k.cloud, 0, 4)
      tri()
      if (s.dust.length) {
        gl.useProgram(puff.p)
        gl.uniformMatrix4fv(puff.u.VP, false, q.VP)
        gl.uniform3fv(puff.u.R, q.r)
        gl.uniform3fv(puff.u.U, q.u)
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
        gl.depthMask(false)
        gl.bindVertexArray(pv)
        gl.bindBuffer(gl.ARRAY_BUFFER, pb)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(s.dust), gl.DYNAMIC_DRAW)
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.dust.length / 8)
        gl.depthMask(true)
        gl.disable(gl.BLEND)
        gl.bindVertexArray(none)
      }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, R.ms)
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, R.full.f)
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST)
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.DEPTH_BUFFER_BIT, gl.NEAREST)
      gl.disable(gl.DEPTH_TEST)
      const ty = Math.tan(c.fov / 2), soft = (from, to, dx, dy, cut = 0) => {
        pass(blur, to)
        tex(0, from.c, blur.u.A)
        gl.uniform4f(blur.u.D, dx / from.w, dy / from.h, cut, 0)
        tri()
      }
      pass(ao, R.ao)
      tex(0, R.full.z, ao.u.Z)
      gl.uniform4f(ao.u.J, ty * c.asp, ty, c.near, c.far)
      tri()
      soft(R.ao, R.ao2, 1, 0)
      soft(R.ao2, R.ao, 0, 1)
      soft(R.full, R.b1, 2, 0, 1.25)
      soft(R.b1, R.b2, 0, 1.3)
      soft(R.b2, R.c1, 1.5, 0)
      soft(R.c1, R.c2, 0, 1.6)
      soft(R.c2, R.c1, 2.6, 0)
      soft(R.c1, R.c2, 0, 2.6)
      const a = M4.mul(q.VP, pose(...c.eye.map((v, i) => v + sun[i] * 400))), on = a[15] > 0 ? Math.max(0, V3.dot(q.d, sun)) : 0
      pass(ray, R.ray)
      tex(0, R.full.c, ray.u.A)
      tex(1, R.full.z, ray.u.Z)
      gl.uniform4f(ray.u.S, a[12] / (a[15] || 1) * .5 + .5, a[13] / (a[15] || 1) * .5 + .5, k.ray * on, 0)
      tri()
      gl.bindFramebuffer(FB, null)
      gl.viewport(X, canvas.height - Y - h, w, h)
      gl.useProgram(out.p)
      tex(0, R.full.c, out.u.A)
      tex(1, R.b2.c, out.u.B)
      tex(2, R.c2.c, out.u.B2)
      tex(3, R.ao.c, out.u.O)
      tex(4, R.ray.c, out.u.R)
      gl.uniform4f(out.u.X, k.expo * (.75 + conf.light * .05), k.sat, .28, .75)
      gl.uniform2f(out.u.F, .85, s.fade ?? 1)
      tri()
      return q.VP
    },
    show(c, s, cam, W, H) {
      const k = c.getTransform().a, [w, h] = me.size(W * k, H * k)
      me.open(w, h)
      const VP = me.render(s, cam)
      c.drawImage(canvas, 0, 0, W, H)
      return VP
    }
  }
  return landGL = me
}
