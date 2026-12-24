// The moving picture behind the page: water you can disturb, and letters that turn to liquid
// where you touch them. The "ü" from the logo has eyes. Plain WebGL 2, no libraries.

const QUAD = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

// r: height of the water, g: its speed, b: how far the face is wiped away here
const WATER = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D last; uniform vec2 px, a, b; uniform float ratio, push, wipe, heal;
void main(){
  vec4 c = texture(last, uv);
  float n = texture(last, uv + vec2(0., px.y)).r, s = texture(last, uv - vec2(0., px.y)).r,
        e = texture(last, uv + vec2(px.x, 0.)).r, w = texture(last, uv - vec2(px.x, 0.)).r;
  c.g = (c.g + ((n + s + e + w) * .25 - c.r) * 1.7) * .982;
  c.r = (c.r + c.g) * .996;
  vec2 k = vec2(ratio, 1.), pa = (uv - a) * k, ba = (b - a) * k;
  float d = length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0., 1.));
  c.r -= push * exp(-d * d * 900.);
  c.b = clamp(max(c.b - heal, wipe * (1. - smoothstep(.05, .15, d))), 0., 1.);
  o = c;
}`;

const FILM = `
// The colours a soap film turns through as it gets thicker: rose, apricot, white, ice, cobalt and back
vec3 film(float d){
  float t = fract(d / 420.) * 6.; vec3 rose = vec3(1., .36, .52), apricot = vec3(1., .72, .47), white = vec3(1., .985, .96), ice = vec3(.66, .87, 1.), cobalt = vec3(.17, .33, 1.);
  #define S(a) smoothstep(0., 1., clamp(t - a, 0., 1.))
  vec3 c = mix(rose, apricot, S(0.)); c = mix(c, white, S(1.)); c = mix(c, ice, S(2.)); c = mix(c, cobalt, S(3.)); c = mix(c, ice, S(4.)); return mix(c, rose, S(5.)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p){ vec2 i = floor(p), f = clamp(p - i, 0., 1.); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float flow(vec2 p){ return noise(p) * .55 + noise(p * 2.03 + 7.) * .28 + noise(p * 4.1 + 3.) * .17; }`;

const PICTURE = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D water, word, glyph; uniform vec2 px, size, pool, look1, look2, level; uniform vec4 wordBox, name, face; uniform vec3 state; uniform float time, dpr;
${FILM}
// The two dots of the "ü". p is in ems from the bottom left of the letter. When the face goes, they float off.
float eyes(vec2 p, vec2 look, float gone, float blink, float soft){
  float all = 0.;
  for (int i = 0; i < 2; i++) {
    float f = float(i), t = smoothstep(0., 1., clamp(gone * 1.25 - f * .25, 0., 1.)), r = .097 * (1. - t * .65);
    vec2 d = p - vec2(.2265 + f * .2585, .690) - vec2(mix(-.12, .20, f), .62) * t; d.y /= mix(1., .10, blink);
    float dot = smoothstep(soft, -soft, length(d) - r) * (1. - smoothstep(-soft, soft, .040 * (1. - t) * (1. - blink) - length(d - look * .043)));
    all = max(all, dot * (1. - smoothstep(.55, 1., t)));
  }
  return all;
}
vec3 letter(vec3 liquid, float d, float touched){
  vec3 c = mix(vec3(0.), liquid, max(smoothstep(.006, -.006, d), touched));
  return c + .55 * smoothstep(.022, 0., abs(d + .012)) * (1. - touched);          // light on the surface
}
void main(){
  vec4 wet = texture(water, uv);
  vec2 g = vec2(texture(water, uv + vec2(px.x, 0.)).r - texture(water, uv - vec2(px.x, 0.)).r,
                texture(water, uv + vec2(0., px.y)).r - texture(water, uv - vec2(0., px.y)).r);
  vec2 at = vec2(uv.x, 1. - uv.y) * size, q = at / min(size.x, 1100.);         // CSS pixels from the top left
  float touched = smoothstep(0., 1., wet.b);
  vec2 bent = at + vec2(-g.x, g.y) * 150., run = vec2(0.);
  if (touched > 0.) run = (vec2(flow(q * 5.31 + vec2(.37, time * .25)), flow(q * 5.31 + vec2(17.4, -time * .2))) - .5) * touched;

  // the name across the opening, and the big letter that follows you down the page
  vec2 a = bent + run * name.z * .34, b = bent + run * face.z * .24;
  vec2 t = (a - wordBox.xy) / wordBox.zw, e1 = vec2(a.x - name.x, name.y - a.y) / name.z, e2 = vec2(b.x - face.x + face.z * .356, face.y + face.z * .33 - b.y) / face.z;
  float letters = 0.; if (all(greaterThan(t, vec2(0.))) && all(lessThan(t, vec2(1.)))) letters = texture(word, t).r;
  if (name.w > 0.) letters = max(letters, eyes(e1, look1, state.x, state.z, .75 / name.z) * name.w);
  float k = clamp(711. / (face.z * dpr), .08, .5), big = smoothstep(.5 - k, .5 + k, texture(glyph, vec2(e2.x, .60 - e2.y) / .72).r);
  big = max(big, eyes(e2, look2, state.y, state.z, .75 / face.z)) * face.w;

  float w1 = 0., w2 = 0.;
  bool near = at.y > pool.x - size.y * .2 && at.y < pool.y + size.y * .2;
  if (near || letters + big > 0.) { w1 = flow(q * 1.6 + time * .02); w2 = flow(q * 1.3 - time * .025 + w1 * 1.6 + g * 3.); }
  // the pool belongs to a section of the page; its edges are waves
  float wave = (flow(vec2(q.x * 2.2, time * .06)) - .5) * .20 - g.y * 1.2;
  float edge = near ? min(at.y - pool.x, pool.y - at.y) / size.y + wave : -1., inPool = smoothstep(0., .012, edge);
  // deep blue water with a soap film stretched over it in long bands
  float bands = w2 * 2.6 + w1 * .5 + g.x * 2.;
  vec3 deep = mix(vec3(.07, .17, .86), vec3(.20, .42, 1.), flow(q * 2.1 + w1 * 1.4 + time * .03)), colours = film(bands * 420.);
  float quiet = 1. - .95 * smoothstep(.95, .50, length(e2 - vec2(.356, .33))) * face.w;                 // plain blue behind the big letter, so it stays readable
  vec3 soap = mix(deep, colours, smoothstep(.50, .86, w2 + (w1 - .5) * .35) * .92 * quiet) * (1. + dot(g, vec2(-3., 4.)));
  soap = mix(soap, vec3(1.), inPool * (1. - smoothstep(0., .05, edge)) * .55);
  vec3 col = mix(vec3(1.), soap, inPool);

  // letters are black ink with the same liquid standing in them; touched ink turns liquid too
  float slosh = (flow(vec2(q.x * 4.5, time * .45)) - .5) * .22 - g.y * 2.2;
  vec3 warm = mix(vec3(1., .30, .50), vec3(1., .62, .34), smoothstep(-.6, .8, sin(bands * 7.)));        // no pale colours here, or the letters lose their edges
  vec3 liquid = mix(deep, warm, smoothstep(.44, .80, w2 + (w1 - .5) * .35 + touched * .22) * .85) * (1. + dot(g, vec2(-3., 4.)));
  float d1 = e1.y - level.x - slosh, d2 = e2.y - level.y - slosh * .8;
  col = mix(col, letter(liquid, d1, touched), letters);
  col = mix(col, mix(letter(liquid, d2, touched), mix(vec3(1.), colours, touched * .55), inPool), big);
  // light catching the ripples, split into colours like a prism
  float slope = length(g), ink = max(letters, big);
  col = mix(col, film(150. + slope * 2200.), min(slope * 7., .75) * (1. - inPool * .5) * (1. - ink));
  col -= max(dot(g, vec2(.6, -.8)), 0.) * .5;
  o = vec4(col, 1.);
}`;

export async function createScene(canvas, { still = false } = {}) {
  // No graphics chip means the processor would draw every pixel, and the page would freeze. Then there's a still picture instead.
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  const chip = gl?.getExtension("WEBGL_debug_renderer_info"); if (chip && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(chip.UNMASKED_RENDERER_WEBGL))) return null;
  if (!gl || !(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) return null;

  const program = (v, f) => {
    const p = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    }
    gl.bindAttribLocation(p, 0, "p");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const at = {};
    for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const u = gl.getActiveUniform(p, i); at[u.name] = [gl.getUniformLocation(p, u.name), u.type]; }
    return { p, at };
  };
  let now = null;
  const use = (prog, values) => {
    if (now !== prog) gl.useProgram((now = prog).p);
    let unit = 0;
    for (const [name, u] of Object.entries(prog.at)) {
      const x = values[name]; if (x === undefined) continue;
      if (u[1] === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[0], unit++); }
      else if (typeof x === "number") gl.uniform1f(u[0], x);
      else gl["uniform" + x.length + "fv"](u[0], x);
    }
  };
  const texture = (w, h, inside, format, type, source = null) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (source) gl.texImage2D(gl.TEXTURE_2D, 0, inside, format, type, source); else gl.texImage2D(gl.TEXTURE_2D, 0, inside, w, h, 0, format, type, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };
  const target = (w, h) => {
    const t = texture(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h, free() { gl.deleteTexture(t); gl.deleteFramebuffer(f); } };
  };

  const water = program(QUAD, WATER), picture = program(QUAD, PICTURE);
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // What the page asks for. Everything eases towards these values.
  const want = { x: innerWidth / 2, y: innerHeight * 2, em: 500, show: 0, gone: 0, nameGone: 0, level: 0, fill: 0, top: 1e5, bottom: 2e5 }, is = { ...want };
  const word = { box: [0, 0, 1, 1], name: [0, 0, 1, 0], tex: texture(1, 1, gl.R8, gl.RED, gl.UNSIGNED_BYTE), glyph: texture(1, 1, gl.R8, gl.RED, gl.UNSIGNED_BYTE) };
  let stopped = false, W = 0, H = 0, dpr = 1, soup = [], last = 0, id = 0, spent = 0, frames = 0, quality = 1, splash = null;
  const mouse = { x: .5, y: .5, lx: .5, ly: .5, push: 0, seen: 0 }, look1 = [0, 0], look2 = [0, 0], api = {};

  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2) * quality;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    soup.forEach(x => x.free());
    const s = 300, w = W > H ? s : Math.round(s * W / H), h = W > H ? Math.round(s * H / W) : s;
    soup = [target(w, h), target(w, h)];
    if (still) requestAnimationFrame(draw);
  }

  function fill(tex, source, small) {
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, source);
    if (small) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  }

  function step(a, b, push, wipe, heal) {
    const [from, to] = soup;
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h);
    use(water, { last: from.t, px: [1 / to.w, 1 / to.h], a, b, ratio: W / H, push, wipe, heal });
    gl.drawArrays(gl.TRIANGLES, 0, 3); soup.reverse();
  }

  // Draw fewer pixels on slower devices, and stop altogether if that isn't enough. Long gaps are ignored: the tab was in the background.
  function pace(gap) {
    if (gap > 3000) return;
    spent += gap; if (++frames < 90 && spent < 2500) return;
    const usual = spent / frames; spent = frames = 0;
    if (usual > 50 && quality <= .5) stop(); else if (usual > 24 && quality > .5) { quality = usual > 90 ? .5 : quality * .75; resize(); }
  }
  function stop() { stopped = true; cancelAnimationFrame(id); api.onstop?.(); }

  // Eyes follow the pointer, or the field you're filling in, and wander when there's neither.
  function follow(look, x, y, time, ease) {
    const [gx, gy] = still ? [x, y] : api.gaze?.() ?? (mouse.seen ? [mouse.x * W, mouse.y * H] : [x + Math.sin(time * .6) * 300, y + Math.cos(time * .43) * 160]);
    const dx = gx - x, dy = y - gy, far = Math.max(1, Math.hypot(dx, dy) / (H * .22)) * H * .22;
    look[0] += (dx / far - look[0]) * ease; look[1] += (dy / far - look[1]) * ease;
  }

  function draw(t) {
    if (!W) return;
    api.onframe?.();
    const gap = t - last, dt = Math.min(gap / 1000, .05) || .016; last = t;
    if (!still) { pace(gap); if (stopped) return; }
    const ease = still ? 1 : 1 - Math.exp(-dt * 6), time = still ? 8 : t / 1000;
    for (const k in want) is[k] += (want[k] - is[k]) * ease;
    if (!still) {
      const speed = Math.hypot((mouse.x - mouse.lx) * W / H, mouse.y - mouse.ly), wiping = mouse.seen && speed > .0005 ? 1 : 0;
      step([mouse.lx, 1 - mouse.ly], [mouse.x, 1 - mouse.y], Math.min(speed * 5, .22) + mouse.push, wiping, dt * .30);
      if (splash) step(splash, splash, .9, 1, 0); else step([0, 0], [0, 0], 0, 0, 0);
      splash = null; mouse.lx = mouse.x; mouse.ly = mouse.y; mouse.push = 0;
    }
    const n = word.name, beat = (time + 2.4) % 4.6, blink = still ? 0 : Math.max(0, 1 - Math.abs(beat - .11) / .11);
    follow(look1, n[0] + n[2] * .356, n[1] - n[2] * .69, time, ease * .8); follow(look2, is.x, is.y - is.em * .36, time, ease * .8);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
    use(picture, { water: soup[0].t, word: word.tex, glyph: word.glyph, px: [1 / soup[0].w, 1 / soup[0].h], size: [W, H], pool: [is.top, is.bottom], look1, look2, level: [is.level, is.fill],
      wordBox: word.box, name: n, face: [is.x, is.y, is.em, is.show], state: [is.nameGone, is.gone, blink], time, dpr });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const loop = t => { draw(t); if (!stopped) id = requestAnimationFrame(loop); };
  const run = () => { cancelAnimationFrame(id); if (!document.hidden && !still && !stopped) id = requestAnimationFrame(loop); };
  resize(); new ResizeObserver(resize).observe(canvas);
  document.addEventListener("visibilitychange", run); run();
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); stop(); });

  return Object.assign(api, {
    want, now: is,
    setInk(name, letter) { fill(word.tex, name); fill(word.glyph, letter, true); },
    setWord(box, name) { word.box = box; word.name = name; },
    move(x, y, jump) { if (jump || !mouse.seen) { mouse.lx = x / W; mouse.ly = y / H; } mouse.x = x / W; mouse.y = y / H; mouse.seen = 1; },
    drop(x, y) { mouse.x = mouse.lx = x / W; mouse.y = mouse.ly = y / H; mouse.push = .5; },
    splash() { splash = [is.x / W, 1 - is.y / H]; },
    redraw() { if (still) { cancelAnimationFrame(id); id = requestAnimationFrame(draw); } },
  });
}
