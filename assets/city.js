// The home hero's city: a small 3D city seen from the water, inspired by Porto Alegre (the power plant and
// its chimney on the lakefront). Plain WebGL2, no libraries. It follows the page's light or dark theme:
// switching it makes the sun set and the lights come on, or the other way around.
//
// How it is drawn, each frame: (1) shadows, only when the sun moved; (2) the city upside down into a small
// texture, for the lake's reflection; (3) sky, ground, buildings, trees, cars and boat; (4) the lake;
// (5) points of light (cars, street lamps, beacons) and birds.
//
// Without WebGL2 the still picture under the canvas (assets/city/) stays. With reduced motion it draws one
// frame, and one more when the theme changes. It stops while off screen or in a hidden tab, and lowers its
// own resolution on slow devices. ?city=still&t=<seconds> freezes the clock, to film the still pictures.
(() => {
  const canvas = document.querySelector("[data-city]");
  if (!canvas) return;
  const query = new URLSearchParams(location.search);
  const STILL = query.get("city") === "still", STILL_AT = Number(query.get("t")) || 40;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: STILL });
  if (!gl) return;

  /* ---------- small helpers ---------- */
  let rngState = 20261027;
  const rnd = () => { // mulberry32: the same city on every visit
    rngState = (rngState + 0x6D2B79F5) | 0;
    let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const mix = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const pick = list => list[Math.floor(rnd() * list.length)];
  const hex = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
  const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const mul = (a, b) => { // column-major 4x4
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  };
  const lookAt = (e, f, u) => {
    const z = norm([e[0] - f[0], e[1] - f[1], e[2] - f[2]]), x = norm(cross(u, z)), y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  };

  /* ---------- the plan of the city (meters; x to the right, z toward the viewer, the lake at z > 0) ---------- */
  const PX = 36, SX = 9;            // blocks repeat every 36 m across, 9 m of it street
  const PZ = 32, BZ = 24, Z0 = 20;  // rows start 20 m inland and repeat every 32 m, 24 m of it buildings
  const WATER = -2.2;
  const PAINT = ["#f3efe6", "#ece5d8", "#e2ddd3", "#d3d6d9", "#c6ced5", "#e4cdb6", "#d8b79b", "#b98a70", "#f6f3ee", "#cfd9d6"].map(hex);
  const GLASS = ["#8fa6b8", "#7f98ab", "#9db0bd", "#6f8798"].map(hex);
  const CARS = ["#ffffff", "#f2f2f2", "#d9dde0", "#2b2e33", "#4a5058", "#b3322b", "#2f5f9e", "#e0b23c"].map(hex);
  const GREEN = ["#6f9a5b", "#5f8c52", "#83a868", "#4f7d4a"].map(hex);

  // The view changes with the shape of the screen: a phone looks at a narrower, taller slice.
  const view = { T: .63, horizon: .5, cam: [0, 70, 262] };
  function frame(aspect) {
    const tall = clamp((1.35 - aspect) / .85); // 0 on a computer, 1 on a phone held upright
    view.T = mix(.63, .92, tall);
    view.horizon = mix(.5, .655, tall);
    view.cam = [0, mix(70, 78, tall), mix(262, 268, tall)];
    view.half = view.T * aspect / 2;
    view.tall = tall;
  }

  const box = [], blob = [], tube = [], lights = [], lanes = [];
  let boat;
  // One instance: x, y, z, seed, width, height, depth, style, r, g, b, spare
  const put = (list, x, y, z, w, h, d, color, style = 0) => list.push(x, y, z, rnd() * 100, w, h, d, style, ...color, 0);
  const light = (x, y, z, color, size, blink = 0) => lights.push(x, y, z, size, ...color, blink);
  const WARM = [1, .66, .3], RED = [1, .1, .05];

  function tower(x, z, w, d, h) {
    const glass = h > 48 && rnd() < .55, color = glass ? pick(GLASS) : pick(PAINT);
    const style = glass ? 3 : rnd() < .36 ? 2 : 1;
    let top = h, tw = w, td = d;
    if (h > 44) {
      put(box, x, 0, z, w, h * .16, d, color, style);
      tw = w * .84; td = d * .84;
      const shaft = h * (rnd() < .6 ? .84 : 1);
      put(box, x, 0, z, tw, shaft, td, color, style);
      if (shaft < h) { tw *= .66; td *= .66; put(box, x, shaft, z, tw, h - shaft, td, color, style); }
    } else put(box, x, 0, z, w, h, d, color, style);
    // On the roof: machine room, water tank, and on the tall ones a mast with a red beacon.
    const roof = color.map(c => c * .8);
    put(box, x + (rnd() - .5) * tw * .4, top, z + (rnd() - .5) * td * .4, tw * .32, 2.2 + rnd() * 1.6, td * .3, roof);
    if (rnd() < .6) put(box, x + (rnd() - .5) * tw * .6, top, z + (rnd() - .5) * td * .6, 2, 1.6, 2, roof);
    if (h > 74 || (h > 52 && rnd() < .3)) {
      const m = 8 + rnd() * 12;
      put(box, x, top, z, .7, m, .7, hex("#9aa0a6"));
      light(x, top + m, z, RED, 5.5, .5 + rnd() * .5);
    }
  }

  function build() {
    rngState = 20261027;
    for (const l of [box, blob, tube, lights, lanes]) l.length = 0;
    const cz = view.cam[2], reach = z => view.half * (cz - z) + 40;
    const rows = 34, plantX = view.plant = view.tall > .5 ? -18 : -18, plantCol = Math.round((plantX - PX / 2) / PX);
    for (let k = 0; k < rows; k++) {
      const z = -(Z0 + k * PZ + BZ / 2), half = reach(z), cols = Math.ceil(half / PX);
      for (let i = -cols; i < cols; i++) {
        const x = (i + .5) * PX, bw = PX - SX - 2, bd = BZ - 2;
        if (k === 0 && Math.abs(i - plantCol) <= 1) continue; // the power plant's grounds
        const nx = x / (half - 40); // -1 at the left edge of the screen, 1 at the right
        // The skyline climbs from left to right: Adscendo is Latin for "I rise".
        const climb = smooth(-.5, .72, nx) * (1 - .3 * smooth(.85, 1.25, nx));
        let max = mix(17, mix(122, 112, view.tall), climb ** 1.35);
        if (k < 2) max = Math.min(max, mix(20, 50, climb));
        if (k > 13) max *= .8;
        const r = rnd();
        if (r < .055 && k > 0) { // a square with trees
          for (let n = 0; n < 9; n++) tree(x + (rnd() - .5) * bw, z + (rnd() - .5) * bd, 1.1);
          continue;
        }
        if (k > 19) { // far away: plain blocks, mostly haze
          for (const s of [-1, 1]) { const c = pick(PAINT); put(box, x + s * bw / 4, 0, z, bw / 2 - 1.5, Math.max(8, max * (.4 + .8 * rnd() ** 1.6)), bd * (.6 + rnd() * .35), c, 1); }
          continue;
        }
        const h = () => Math.max(7, max * (.34 + .72 * rnd() ** 1.4));
        if (max > 60 && r < .62) tower(x, z, bw * (.62 + rnd() * .2), bd * (.7 + rnd() * .2), h());
        else if (r < .5) for (const s of [-1, 1]) tower(x + s * bw / 4, z, bw / 2 - 1, bd * (.7 + rnd() * .3), h());
        else for (const s of [-1, 1]) for (const q of [-1, 1]) tower(x + s * bw / 4, z + q * bd / 4, bw / 2 - 1.2, bd / 2 - 1.2, h() * .8);
        if (k < 9) for (const s of [-1, 1]) if (rnd() < .55) tree(x + s * (bw / 2 + 1.6), z + (rnd() - .5) * bd, .62);
      }
    }
    // The old power plant by the lake, now a cultural center, and its 117 m chimney (a little shorter here).
    const brick = hex("#d9c3a2"), px = plantX;
    put(box, px - 6, 0, -31, 46, 19, 20, brick, 4);
    put(box, px - 6, 19, -31, 40, 3.2, 14, hex("#cbb491"));
    put(box, px + 24, 0, -32, 15, 27, 18, brick, 4);
    put(tube, px + 39, 0, -31, 6.4, 88, 6.4, hex("#cf9f7c"));
    put(tube, px + 39, 86, -31, 7.1, 2.4, 7.1, hex("#8f5f49"));
    for (const h of [30, 60, 89]) { light(px + 36, h, -28, RED, 5, .55); light(px + 42, h, -28, RED, 5, .55); }

    const byPlant = x => Math.abs(x - (px + 6)) < 48;
    // Lakefront: the wall, a line of trees and lamps along the promenade.
    const front = reach(0) + 60;
    put(box, 0, WATER - 1, .6, front * 2, -WATER + 1.4, 1.2, hex("#cfcac0"));
    for (let x = -front; x < front; x += 9) { if (rnd() < .8) tree(x + rnd() * 3, -2.4, .8); }
    for (let x = -front; x < front; x += 12) light(x, 5.4, -4.4, WARM, 8);
    // Street lamps, on both curbs of the streets that run away from the lake.
    for (let i = -Math.ceil(reach(-420) / PX); i <= Math.ceil(reach(-420) / PX); i++) for (let j = 0; j < 26; j++) {
      const z = -(24 + j * 16);
      if (Math.abs(i * PX) > reach(z) || (byPlant(i * PX) && z > -48)) continue;
      for (const s of [-1, 1]) light(i * PX + s * 5.2, 5, z, WARM, 5.6);
    }

    // Traffic, on the right-hand side. A lane: axis, fixed coordinate, direction, from, to.
    const lane = (axis, at, dir, lo, hi, count, speed) => {
      for (let n = 0; n < count; n++) lanes.push({ axis, at, dir, lo, len: hi - lo, off: (n + rnd() * .7) / count * (hi - lo), v: speed * (.85 + rnd() * .3), color: pick(CARS), long: rnd() < .07 ? 9.5 : 4.4 });
    };
    const w = Math.min(reach(0), 260), full = view.tall > .5 ? .6 : 1;
    for (const [at, dir] of [[-6.2, 1], [-9, 1], [-12, -1], [-14.6, -1]]) lane(0, at, dir, -w - 30, w + 30, Math.round(w / 15), 13);
    for (let i = -Math.ceil(reach(-300) / PX); i <= Math.ceil(reach(-300) / PX); i++) {
      const lo = -620, hi = Math.min(byPlant(i * PX) ? -50 : -14, view.cam[2] - Math.abs(i * PX) / view.half + 30), n = Math.round((hi - lo) / 38 * full);
      if (hi < -80) continue;
      lane(1, i * PX + 2.2, -1, lo, hi, n, 11);
      lane(1, i * PX - 2.2, 1, lo, hi, n, 11);
    }
    for (let k = 0; k < 12; k++) {
      const z = -(Z0 + k * PZ + BZ + 4), r = Math.min(reach(z), 420);
      lane(0, z + 2, 1, -r, r, Math.round(r / 26 * full), 10);
      lane(0, z - 2, -1, -r, r, Math.round(r / 26 * full), 10);
    }
    boat = { span: front * 2 };
  }
  function tree(x, z, s) {
    const h = (6 + rnd() * 3.4) * s, w = (5.2 + rnd() * 2.4) * s;
    put(box, x, 0, z, .5 * s, h * .5, .5 * s, hex("#6b5847"));
    const g = pick(GREEN);
    put(blob, x, h * .34, z, w, h * .72, w, g);
    put(blob, x + w * .3, h * .28, z + w * .1, w * .72, h * .55, w * .72, g.map(c => c * .86));
    if (rnd() < .6) put(blob, x - w * .32, h * .3, z, w * .66, h * .5, w * .66, g.map(c => c * 1.12));
  }

  /* ---------- shaders ---------- */
  const COMMON = `#version 300 es
  precision highp float; precision highp int; precision highp sampler2DShadow;
  uniform float uNight, uTime; uniform vec3 uCam, uSun; uniform vec3 uSunColor; uniform float uPlant;
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a*noise(p); p = p*2.03 + 17.1; a *= .5; } return s; }
  vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
  // How much of "day", "sunset" and "night" the sky holds right now.
  vec3 phase(){ float d = 1. - smoothstep(0., .5, uNight), n = smoothstep(.42, 1., uNight); return vec3(d, 1. - d - n, n); }
  vec3 ramp(vec3 a, vec3 b, vec3 c, float t){ return t < .36 ? mix(a, b, smoothstep(0., 1., t/.36)) : mix(b, c, (t-.36)/.64); }
  vec3 air(float h){ // the sky's color by height, without clouds: also what distance fades into
    float t = clamp(h / .34, 0., 1.); vec3 p = phase();
    return p.x * ramp(lin(vec3(.957,.941,.910)), lin(vec3(.835,.894,.941)), lin(vec3(.640,.785,.918)), t)
         + p.y * ramp(lin(vec3(1.,.690,.450)), lin(vec3(.900,.520,.520)), lin(vec3(.270,.290,.500)), t)
         + p.z * ramp(lin(vec3(.200,.185,.255)), lin(vec3(.066,.078,.150)), lin(vec3(.016,.024,.058)), t);
  }
  vec3 glow(float y){ return vec3(.20,.14,.145) * exp(-max(y, 0.) / 40.) * .15 * smoothstep(.42, 1., uNight); }
  vec3 finish(vec3 c, vec2 px){ c = c / (1. + max(c - .82, 0.)); return pow(max(c, 0.), vec3(1./2.2)) + (hash(px) - .5) / 255.; }
  `;
  const SKY_VS = `#version 300 es
  in vec2 aPos; out vec2 vUv; void main(){ vUv = aPos; gl_Position = vec4(aPos, .9999, 1.); }`;
  const SKY_FS = COMMON + `
  in vec2 vUv; out vec4 o; uniform vec4 uRay; uniform vec3 uRight, uFwd; uniform float uFlip; uniform vec3 uMoon;
  void main(){
    vec3 d = normalize(uFwd + uRight * vUv.x * uRay.x + vec3(0,1,0) * mix(uRay.y, uRay.z, vUv.y*.5+.5));
    if (uFlip > .5) d.y = -d.y;
    vec3 p = phase(); float h = max(d.y, 0.);
    vec3 c = air(h);
    // Clouds drift; they whiten by day, turn pink at sunset and almost vanish at night.
    vec2 q = d.xz / (h + .16);
    float cl = smoothstep(.46, .86, fbm(q * vec2(.9, 1.7) + vec2(uTime * .012, 3.))) * smoothstep(.0, .1, h);
    c = mix(c, p.x * vec3(1.) + p.y * lin(vec3(1.,.72,.66)) + p.z * lin(vec3(.11,.125,.2)), cl * (.72*p.x + .55*p.y + .5*p.z));
    if (p.z > .01) {
      vec2 g = vec2(atan(d.x, -d.z), d.y) * 190.; vec2 id = floor(g), f = fract(g) - .5; float r = hash(id);
      float tw = .6 + .4 * sin(uTime * (1. + 3.*hash(id+7.)) + r*40.);
      c += step(.972, r) * smoothstep(.13, .0, length(f - (vec2(hash(id+3.), hash(id+5.)) - .5)*.6)) * tw * p.z * smoothstep(.04,.2,h) * (1.-cl) * .75;
      float m = length(d.xy / max(-d.z, .1) - uMoon.xy / -uMoon.z);
      vec3 face = vec3(1.,.95,.86) * (.82 + .18 * noise(d.xy * 260.));
      c = mix(c, face, smoothstep(.0166, .0158, m) * smoothstep(.5, .9, uNight));
      c += glow(0.) * exp(-h * 16.);
      c += vec3(.42,.50,.78) * (exp(-m*34.)*.26 + exp(-m*8.)*.045) * p.z;
    }
    // Hills behind the city, with a few houses lit on them.
    float az = d.x / max(-d.z, .1), ridge = .004 + .036*noise(vec2(az*2.6+4.3, 1.)) + .007*noise(vec2(az*12., 5.));
    float hill = smoothstep(ridge + .0012, ridge - .0012, d.y);
    vec3 hc = mix(air(0.) + glow(0.), air(0.) * mix(vec3(.74,.82,.86), vec3(.40,.42,.52), smoothstep(0., 1., uNight)), smoothstep(-.002, .034, d.y));
    vec2 hg = vec2(az*430., d.y*560.); vec2 hj = vec2(hash(floor(hg)+11.), hash(floor(hg)+29.))*.6-.3; float town = smoothstep(.44, .86, noise(vec2(az*14., d.y*50.)));
    hc += vec3(1.,.66,.34) * step(.62, hash(floor(hg))) * town * smoothstep(.34,.08,length(fract(hg)-.5-hj)) * p.z * (.2 + .5*hash(floor(hg)+3.)) * step(d.y, ridge-.004);
    c = mix(c, hc, hill);
    o = vec4(finish(c, gl_FragCoord.xy), 1.);
  }`;

  const CITY_VS = `#version 300 es
  precision highp float; precision highp int;
  layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor;
  layout(location=2) in vec4 iPos; layout(location=3) in vec4 iSize; layout(location=4) in vec4 iColor;
  uniform mat4 uVP; out vec3 vP, vN, vLocal; flat out vec4 vInst; flat out vec3 vColor, vSize;
  void main(){
    vec3 p = aPos * iSize.xyz; vLocal = p; vP = p + iPos.xyz; vN = aNor;
    vInst = vec4(iPos.w, iSize.w, iPos.xz); vColor = iColor.rgb; vSize = iSize.xyz;
    gl_Position = uVP * vec4(vP, 1.);
  }`;
  const SHADOW_FS = `#version 300 es
  precision mediump float; void main(){}`;
  const LIGHTING = `
  uniform sampler2DShadow uShadow; uniform mat4 uLightVP;
  float shade(vec3 P, vec3 N){
    vec4 s = uLightVP * vec4(P + N * .7, 1.); vec3 c = s.xyz * .5 + .5; float v = 0.;
    if (any(lessThan(c, vec3(0.))) || any(greaterThan(c, vec3(1.)))) return 1.;
    for (int i = 0; i < 4; i++) v += texture(uShadow, vec3(c.xy + (vec2(i & 1, i >> 1) - .5) * 1.4 / ${"SHADOW_SIZE"}, c.z - .0009));
    return v * .25;
  }
  float cloudShade(vec3 P){ return 1. - .34 * smoothstep(.48, .74, fbm(P.xz * .0065 + vec2(uTime * .018, 0.))); }
  vec3 light(vec3 albedo, vec3 P, vec3 N, float ao){
    vec3 p = phase(); float ndl = max(dot(N, uSun), 0.);
    float sh = ndl > 0. && p.z < .99 ? shade(P, N) * cloudShade(P) : 0.;
    vec3 amb = mix(vec3(.30,.31,.33), vec3(.38,.45,.55), N.y*.5+.5) * p.x + vec3(.34,.25,.30) * p.y + vec3(.012,.015,.030) * p.z;
    vec3 c = albedo * (amb * ao + uSunColor * ndl * sh);
    // At night the streets light the city from below.
    c += albedo * vec3(1.,.62,.32) * exp(-max(P.y, 0.) / 9.) * .11 * smoothstep(.5, 1., uNight) * (N.y > .5 ? .5 : 1.);
    return c;
  }
  vec3 haze(vec3 c, vec3 P){
    vec3 v = P - uCam; float d = length(v); vec3 p = phase();
    float f = 1. - exp(-pow(d / (1010.*p.x + 900.*p.y + 980.*p.z), 2.2) * 1.2);
    vec3 a = air(max(v.y / d, 0.));
    a += glow(P.y); // light held in the night air
    return mix(c, a, f);
  }`;
  const CITY_FS = COMMON + LIGHTING + `
  in vec3 vP, vN, vLocal; flat in vec4 vInst; flat in vec3 vColor, vSize; out vec4 o;
  float span(float f, float lo, float hi, float w){ return clamp((f-lo)/w+.5,0.,1.) * clamp((hi-f)/w+.5,0.,1.); }
  void main(){
    vec3 N = normalize(vN); float seed = vInst.x, style = vInst.y; vec3 c;
    float ao = mix(.58, 1., smoothstep(0., 14., vP.y));
    if (style < .5) c = light(vColor, vP, N, ao);
    else if (N.y > .5) { // roof, with a lighter parapet around it
      vec2 e = vSize.xz*.5 - abs(vLocal.xz); float rim = 1. - smoothstep(.5, .8, min(e.x, e.y));
      c = light(mix(vColor * .74, vColor, rim), vP, N, 1.);
    } else {
      float side = abs(N.x) > .5 ? 1. : 0.; vec2 uv = vec2(side > .5 ? vLocal.z : vLocal.x, vLocal.y);
      float wide = side > .5 ? vSize.z : vSize.x;
      vec2 cell = style < 1.5 ? vec2(1.95, 2.65) : style < 2.5 ? vec2(2.6, 2.8) : style < 3.5 ? vec2(1.45, 2.7) : vec2(3.3, 6.2);
      cell.x = wide / max(floor(wide / cell.x), 1.); uv.x += wide * .5;
      vec2 g = uv / cell, id = floor(g), f = fract(g), w = max(fwidth(g), vec2(1e-4));
      vec4 r = style < 1.5 ? vec4(.24,.76,.28,.80) : style < 2.5 ? vec4(.03,.97,.34,.84) : style < 3.5 ? vec4(.06,.94,.10,.95) : vec4(.2,.8,.12,.88);
      float far = smoothstep(.45, 1.3, max(w.x, w.y));
      float win = mix(span(f.x, r.x, r.y, w.x) * span(f.y, r.z, r.w, w.y), (r.y-r.x)*(r.w-r.z), far);
      win *= step(uv.y, vSize.y - .9);
      vec2 key = id + vec2(seed * 7.3 + side * 31. + (N.x + N.z) * 13., seed * 3.1);
      float a = hash(key), b = hash(key + 41.7), k = hash(key + 9.1);
      // By day the glass picks up the sky.
      vec3 R = reflect(normalize(vP - uCam), N);
      vec3 glass = mix(lin(vec3(.30,.37,.44)), air(abs(R.y)*.6 + .04), style > 2.5 && style < 3.5 ? .62 : .34) * (.82 + .3*a);
      vec3 p = phase(); float bright = p.x + p.y*.75 + p.z*.035;
      c = light(vColor, vP, N, ao);
      c = mix(c, glass * bright * mix(.72, 1., ao), win);
      // Lights: each window has its own clock, so some room is always switching on or off.
      float ratio = mix(.20, .62, hash(vec2(seed, 2.))) + (style > 3.5 ? .3 : 0.);
      float slot = floor(uTime / (9. + 26.*b) + b*17.);
      float roll = style > 1.5 && style < 2.5 ? mix(hash(vec2(floor(id.x/3.), id.y) + seed + floor(uTime/40. + b*.2)), hash(key + slot*1.7), .35) : hash(key + slot*1.7);
      float on = mix(step(roll, ratio), ratio, far * .8);
      // Dusk: they come on one by one, starting by the lake.
      float when = .34 + .50*k + .10*clamp(-vP.z / 600., 0., 1.);
      on *= smoothstep(when, when + .05, uNight);
      vec3 lamp = a < .66 ? vec3(1.,.56,.20) : a < .90 ? vec3(1.,.74,.42) : vec3(.62,.80,1.);
      float tv = step(.965, b); lamp = mix(lamp, vec3(.45,.65,1.) * (.65 + .5*noise(vec2(uTime*5., a*90.))), tv);
      c += lamp * win * on * (.45 + .75*k) * mix(1.15, .8, far);
      // Shops at street level.
      float shop = (1. - smoothstep(3.4, 3.9, uv.y)) * step(style, 3.5) * step(.35, hash(vec2(seed, floor(uv.x/5.)))) * smoothstep(.5,.8,uNight);
      c += vec3(1.,.74,.42) * shop * .7;
    }
    o = vec4(finish(haze(c, vP), gl_FragCoord.xy), 1.);
  }`;

  const GROUND_VS = `#version 300 es
  precision highp float; layout(location=0) in vec2 aPos; uniform mat4 uVP; uniform vec4 uRect; uniform float uY; out vec3 vP;
  void main(){ vP = vec3(mix(uRect.xy, uRect.zw, aPos*.5+.5), uY).xzy; gl_Position = uVP * vec4(vP, 1.); }`;
  const GROUND_FS = COMMON + LIGHTING + `
  in vec3 vP; out vec4 o;
  void main(){
    float z = -vP.z, gx = mod(vP.x + ${(PX / 2).toFixed(1)}, ${PX}.) - ${(PX / 2).toFixed(1)}, zz = z - ${Z0}., gz = mod(zz, ${PZ}.);
    float w = fwidth(vP.x) + fwidth(vP.z);
    float sx = smoothstep(${(SX / 2).toFixed(1)} + w, ${(SX / 2).toFixed(1)} - w, abs(gx)) * step(4., z);
    float sz = zz > 0. ? smoothstep(${BZ}. - w, ${BZ}. + w, gz) : step(4.6, z) * step(z, 16.4);
    if (abs(vP.x - uPlant - 6.) < 50. && z > 16.4 && z < 44.) sx = sz = 0.;
    float street = max(sx, sz);
    vec3 walk = lin(vec3(.80,.785,.755)), road = lin(vec3(.50,.51,.53));
    vec3 c = mix(walk, road, street);
    if (z < 4.) c = lin(vec3(.86,.82,.75));
    float near = 1. - smoothstep(.2, 1.4, w);
    float dash = zz > 0. ? max(step(abs(gx), .14) * step(.5, fract(z/5.)) * (1.-sz), step(abs(gz-28.), .14) * step(.5, fract(vP.x/5.)) * (1.-sx))
                         : step(abs(z-10.5), .16) + (step(abs(z-7.6), .1) + step(abs(z-13.3), .1)) * step(.5, fract(vP.x/5.));
    c = mix(c, vec3(.86), dash * street * near * .8);
    c = light(c, vP, vec3(0,1,0), .9);
    // Pools of light under the lamps.
    float n = smoothstep(.55, .85, uNight);
    vec2 a = vec2(abs(gx) - 5.2, mod(z, 16.) - 8.), b = vec2(mod(vP.x + 6., 12.) - 6., (z - 4.4));
    c += (road + .05) * vec3(1.,.62,.30) * (exp(-dot(a,a)/16.) * step(${Z0}., z) + exp(-dot(b,b)/22.) + .16*street) * 1.5 * n;
    o = vec4(finish(haze(c, vP), gl_FragCoord.xy), 1.);
  }`;
  const WATER_FS = COMMON + `
  in vec3 vP; out vec4 o; uniform sampler2D uMirror; uniform vec2 uRes;
  void main(){
    vec3 v = vP - uCam; float d = length(v); vec2 uv = gl_FragCoord.xy / uRes; vec3 p = phase();
    vec2 q = vP.xz * vec2(.11, .34);
    float n1 = noise(q + vec2(uTime*.35, uTime*.55)) - .5, n2 = noise(q*2.7 - vec2(uTime*.6, uTime*.3)) - .5;
    float amp = 1.6 / d; vec3 c = vec3(0.);
    // Lights stretch into long streaks, so the reflection is sampled several times down its length.
    for (int i = 0; i < 6; i++) {
      float s = float(i) / 5.;
      vec2 k = uv + vec2((n1 + n2*.6) * amp * 1.4, (n1*1.8 + n2) * amp * 2. + (s - .3) * amp * 5.);
      c += pow(texture(uMirror, clamp(k, .002, .998)).rgb, vec3(2.2));
    }
    c /= 6.;
    float fres = mix(.42, .92, pow(1. - clamp(-v.y/d, 0., 1.), 3.));
    vec3 deep = p.x * lin(vec3(.42,.56,.64)) + p.y * lin(vec3(.36,.28,.40)) + p.z * lin(vec3(.012,.018,.045));
    c = mix(deep, c * mix(1., 1.35, p.z), fres);
    c += (p.x*.12 + p.y*.10 + p.z*.015) * smoothstep(.27, .46, n1 + n2*.5);
    o = vec4(finish(c, gl_FragCoord.xy), 1.);
  }`;
  // Points: lights add up (alpha 0); birds are dark strokes that cover (alpha 1). blink < 0 marks a bird.
  const POINT_VS = `#version 300 es
  precision highp float; layout(location=0) in vec4 aPos; layout(location=1) in vec4 aColor;
  uniform mat4 uVP; uniform float uPx, uTime, uNight; out vec4 vColor; out float vSize;
  void main(){
    gl_Position = uVP * vec4(aPos.xyz, 1.); float bird = step(aColor.w, -.5);
    float size = aPos.w * uPx / gl_Position.w; vSize = max(size, bird > .5 ? 5. : 2.2);
    float dim = min(1., size / 2.2 + .25);
    float on = bird > .5 ? 1. - smoothstep(.15, .4, uNight) : smoothstep(.5, .72, uNight + fract(aPos.x*.137)*.1);
    if (aColor.w > 0.) on *= .12 + .88 * smoothstep(.35, .75, sin(uTime * 6.283 * aColor.w * .6 + aPos.x) * .5 + .5);
    vColor = vec4(aColor.rgb * on * dim, bird > .5 ? on : aColor.w); if (bird > .5) vColor.a = -max(on, .001) - fract(aPos.x * .05) ;
    gl_PointSize = vSize; if (on < .004) gl_Position = vec4(2., 2., 2., 1.);
  }`;
  const POINT_FS = `#version 300 es
  precision highp float; in vec4 vColor; in float vSize; out vec4 o; uniform float uTime;
  void main(){
    vec2 p = gl_PointCoord * 2. - 1.;
    if (vColor.a < 0.) {
      float flap = sin(uTime * 9. + fract(-vColor.a) * 40.) * .45, x = abs(p.x);
      float y = p.y + flap * x - .25 * x * (1. - x), a = smoothstep(2.4/vSize + .1, .4/vSize, abs(y)) * smoothstep(1., .8, x);
      o = vec4(vec3(.05,.06,.08) * a, a) * .8; return;
    }
    float r = length(p), g = exp(-r*r*18.) + .22 * exp(-r*r*3.6) * (1. - smoothstep(.75, 1., r));
    o = vec4(pow(vColor.rgb, vec3(1./1.6)) * g, 0.);
  }`;

  /* ---------- GL setup ---------- */
  const SHADOW = Math.min(2048, gl.getParameter(gl.MAX_TEXTURE_SIZE));
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src.replace("SHADOW_SIZE", SHADOW.toFixed(1)));
    gl.compileShader(s);
    return s;
  };
  const program = (vs, fs) => {
    const p = gl.createProgram(), v = compile(gl.VERTEX_SHADER, vs), f = compile(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    return { p, v, f, u: {} };
  };
  const progs = {
    sky: program(SKY_VS, SKY_FS), city: program(CITY_VS, CITY_FS), shadow: program(CITY_VS, SHADOW_FS),
    ground: program(GROUND_VS, GROUND_FS), water: program(GROUND_VS, WATER_FS), point: program(POINT_VS, POINT_FS),
  };
  const ready = () => { // read the results only once they are needed: compiling happens off the main thread
    for (const [name, g] of Object.entries(progs)) {
      if (!gl.getProgramParameter(g.p, gl.LINK_STATUS)) {
        console.warn("city:", name, gl.getShaderInfoLog(g.v) || gl.getShaderInfoLog(g.f) || gl.getProgramInfoLog(g.p));
        return false;
      }
      const n = gl.getProgramParameter(g.p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(g.p, i).name; g.u[u] = gl.getUniformLocation(g.p, u); }
    }
    return true;
  };

  const buffer = data => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (data) gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
  // Meshes: position and normal, standing on y = 0, 1 unit across and 1 tall.
  function boxMesh() {
    const o = [], face = (n, a, b, c, d) => { for (const v of [a, b, c, a, c, d]) o.push(...v, ...n); };
    const l = -.5, r = .5;
    face([0, 0, 1], [l, 0, r], [r, 0, r], [r, 1, r], [l, 1, r]);
    face([0, 0, -1], [r, 0, l], [l, 0, l], [l, 1, l], [r, 1, l]);
    face([1, 0, 0], [r, 0, r], [r, 0, l], [r, 1, l], [r, 1, r]);
    face([-1, 0, 0], [l, 0, l], [l, 0, r], [l, 1, r], [l, 1, l]);
    face([0, 1, 0], [l, 1, r], [r, 1, r], [r, 1, l], [l, 1, l]);
    return o;
  }
  function roundMesh(rings, sides, radius) { // a lathe: radius(t) for t from bottom to top
    const o = [], at = (i, j) => {
      const t = i / rings, a = j / sides * Math.PI * 2, r = radius(t), dr = (radius(Math.min(1, t + .02)) - radius(Math.max(0, t - .02))) / .04;
      return [Math.cos(a) * r, t, -Math.sin(a) * r, ...norm([Math.cos(a), -dr * .8, -Math.sin(a)])];
    };
    for (let i = 0; i < rings; i++) for (let j = 0; j < sides; j++) { const a = at(i, j), b = at(i, j + 1), c = at(i + 1, j + 1), d = at(i + 1, j); o.push(...a, ...b, ...c, ...a, ...c, ...d); }
    return o;
  }
  const INST = 12;
  const mesh = (verts, usage) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    buffer(new Float32Array(verts));
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    const inst = buffer();
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, INST * 4, i * 16); gl.vertexAttribDivisor(2 + i, 1); }
    return { vao, inst, usage, verts: verts.length / 6, count: 0 };
  };
  const cube = boxMesh();
  const meshes = {
    box: mesh(cube, gl.STATIC_DRAW), move: mesh(cube, gl.DYNAMIC_DRAW),
    blob: mesh(roundMesh(6, 9, t => .5 * Math.sin(Math.PI * clamp(t, .02, .98)) ** .62), gl.STATIC_DRAW),
    tube: mesh(roundMesh(1, 18, t => .5 - .13 * t), gl.STATIC_DRAW),
  };
  const fill = (m, data) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, m.inst);
    gl.bufferData(gl.ARRAY_BUFFER, data instanceof Float32Array ? data : new Float32Array(data), m.usage);
    m.count = data.length / INST;
  };
  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const pointCloud = usage => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = buffer();
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
    return { vao, buf, usage, count: 0 };
  };
  const fixed = pointCloud(gl.STATIC_DRAW), moving = pointCloud(gl.DYNAMIC_DRAW);
  const fillPoints = (c, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, c.buf); gl.bufferData(gl.ARRAY_BUFFER, data instanceof Float32Array ? data : new Float32Array(data), c.usage); c.count = data.length / 8; };

  const texture = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t; };
  const shadowTex = texture();
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW, SHADOW);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
  const shadowFbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadowTex, 0);
  gl.drawBuffers([gl.NONE]);
  const mirrorTex = texture(), mirrorFbo = gl.createFramebuffer(), mirrorDepth = gl.createRenderbuffer(), mirror = { w: 0, h: 0 };
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
  function sizeMirror(w, h) {
    mirror.w = Math.max(2, w >> 1); mirror.h = Math.max(2, h >> 1);
    gl.bindTexture(gl.TEXTURE_2D, mirrorTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, mirror.w, mirror.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindRenderbuffer(gl.RENDERBUFFER, mirrorDepth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, mirror.w, mirror.h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, mirrorFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, mirrorTex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, mirrorDepth);
  }

  /* ---------- theme, clock and size ---------- */
  const root = document.documentElement, sys = matchMedia("(prefers-color-scheme: dark)");
  const wantsNight = () => (root.dataset.theme || (sys.matches ? "dark" : "light")) === "dark" ? 1 : 0;
  let night = wantsNight(), from = night, to = night, since = 0, sunDirty = true;
  const TURN = 2800;
  let quality = 1, W = 0, H = 0, shape = 0;
  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), cap = Math.sqrt(2.9e6 / (r.width * r.height)); // never more than ~2.9 million pixels
    const s = (STILL ? dpr : Math.min(dpr, cap)) * quality, w = Math.round(r.width * s), h = Math.round(r.height * s);
    if (w === W && h === H) return;
    W = canvas.width = w; H = canvas.height = h;
    sizeMirror(W, H);
    const aspect = r.width / r.height;
    if (!shape || Math.abs(aspect / shape - 1) > .04) { // a new shape of screen gets its own city
      shape = aspect;
      frame(aspect);
      build();
      fill(meshes.box, box); fill(meshes.blob, blob); fill(meshes.tube, tube);
      fillPoints(fixed, lights);
      sunDirty = true;
    }
  }

  /* ---------- things that move ---------- */
  let carBoxes = new Float32Array(0), carLights = new Float32Array(0);
  function move(time) {
    const nb = lanes.length + 3, np = lanes.length * 2 + 4 + 9;
    if (carBoxes.length !== nb * INST) { carBoxes = new Float32Array(nb * INST); carLights = new Float32Array(np * 8); }
    let b = 0, p = 0;
    const block = (x, y, z, w, h, d, c, style = 0) => { carBoxes.set([x, y, z, 7, w, h, d, style, c[0], c[1], c[2], 0], b); b += INST; };
    const dotAt = (x, y, z, s, r, g, bl, blink = 0) => { carLights[p] = x; carLights[p + 1] = y; carLights[p + 2] = z; carLights[p + 3] = s; carLights[p + 4] = r; carLights[p + 5] = g; carLights[p + 6] = bl; carLights[p + 7] = blink; p += 8; };
    for (const l of lanes) {
      const s = ((l.off + l.v * time) % l.len + l.len) % l.len, at = l.dir > 0 ? l.lo + s : l.lo + l.len - s, tall = l.long > 5 ? 3 : 1.6, e = l.dir * l.long / 2;
      if (l.axis) {
        block(l.at, 0, at, 2, tall, l.long, l.color);
        // Down a street you see either headlights or tail lights, never both.
        if (l.dir > 0) dotAt(l.at, 1, at + e, 7.5, 1, .9, .7); else dotAt(l.at, 1, at - e, 5.2, 1, .09, .04);
        dotAt(0, -50, 0, 0, 0, 0, 0);
      } else {
        block(at, 0, l.at, l.long, tall, 2, l.color);
        dotAt(at + e, .9, l.at + 1, 6.5, 1, .9, .7); dotAt(at - e, .9, l.at + 1, 4.4, 1, .09, .04);
      }
    }
    // The boat crosses the lake, then a while later comes back around.
    const bx = boat.span * (((time * .0085 + .56) % 1) - .5), bz = view.tall > .5 ? 22 : 26, by = WATER + Math.sin(time * 1.1) * .12;
    block(bx, by, bz, 19, 2, 5, hex("#f4f4f2")); block(bx - 1, by + 2, bz, 13, 2.6, 4, hex("#e9eef2"), 2); block(bx - 2, by + 4.6, bz, 5, 1.6, 3, hex("#d64533"));
    dotAt(bx + 9.5, by + 2.6, bz + 2, 6, .5, 1, .6); dotAt(bx - 9, by + 2.6, bz + 2, 6, 1, .2, .1); dotAt(bx - 1, by + 7.4, bz, 6, 1, .95, .8);
    // A plane far away, and birds over the lake by day.
    const ax = -700 + (time * 21 + 420) % 1500;
    dotAt(ax, 236 + ax * .03, -640, 11, 1, 1, 1, 1.4);
    for (let i = 0; i < 9; i++) {
      const u = (time * 6.5 + 270) % 420 - 200, v = i - 4;
      if (view.tall <= .5 && u - Math.abs(v) * 5 < 62) continue; // on wide screens they stay clear of the headline
      dotAt(u - Math.abs(v) * 5 + Math.sin(time * .7 + i) * 1.5, 92 + v * 1.6 + Math.sin(time * .5 + i * 2.1) * 2 + u * .05, -20 - Math.abs(v) * 6, 3.3, 0, 0, 0, -1);
    }
    fill(meshes.move, carBoxes); fillPoints(moving, carLights);
  }

  /* ---------- drawing ---------- */
  const use = g => { gl.useProgram(g.p); return g.u; };
  const instanced = m => { if (!m.count) return; gl.bindVertexArray(m.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, m.verts, m.count); };
  let sun = [0, 1, 0], sunColor = [1, 1, 1], lightVP = new Float32Array(16);
  function placeSun() { // from high on the left by day, down to the horizon at dusk
    const n = smooth(0, .6, night), a = mix(.72, .07, n);
    sun = norm([-Math.cos(a) * mix(.80, .97, n), Math.sin(a), Math.cos(a) * mix(.50, .2, n)]);
    const k = 1 - smooth(.42, .62, night);
    sunColor = [mix(1.12, 1.25, n) * k, mix(1.03, .56, n) * k, mix(.88, .24, n) * k];
    const c = [view.tall > .5 ? 0 : 20, 0, -230], R = 370, eye = [c[0] + sun[0] * 600, sun[1] * 600, c[2] + sun[2] * 600];
    const ortho = new Float32Array([1 / R, 0, 0, 0, 0, 1 / R, 0, 0, 0, 0, -2 / 1100, 0, 0, 0, -(1100 + 100) / 1100, 1]);
    lightVP = mul(ortho, lookAt(eye, c, [0, 1, 0]));
  }
  function shadows() {
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFbo);
    gl.viewport(0, 0, SHADOW, SHADOW);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
    gl.uniformMatrix4fv(use(progs.shadow).uVP, false, lightVP);
    instanced(meshes.box); instanced(meshes.blob); instanced(meshes.tube);
    gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  function shared(u, time, eye) {
    gl.uniform1f(u.uNight, night); gl.uniform1f(u.uTime, time);
    if (u.uCam) gl.uniform3fv(u.uCam, eye);
    if (u.uSun) gl.uniform3fv(u.uSun, sun);
    if (u.uPlant) gl.uniform1f(u.uPlant, view.plant);
    if (u.uSunColor) gl.uniform3fv(u.uSunColor, sunColor);
    if (u.uShadow) { gl.uniform1i(u.uShadow, 0); gl.uniformMatrix4fv(u.uLightVP, false, lightVP); }
  }
  function scene(time, cam, vp, flip, pxHeight) {
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    let u = use(progs.sky);
    shared(u, time, cam.eye);
    gl.uniform4f(u.uRay, view.half, -view.T * (1 - view.horizon), view.T * view.horizon, 0);
    gl.uniform3fv(u.uRight, cam.right); gl.uniform3fv(u.uFwd, cam.fwd); gl.uniform1f(u.uFlip, flip);
    gl.uniform3fv(u.uMoon, norm(view.tall > .5 ? [-.125, .112, -1] : [.37, .245, -1]));
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    gl.frontFace(flip ? gl.CW : gl.CCW);
    u = use(progs.city);
    shared(u, time, cam.eye); gl.uniformMatrix4fv(u.uVP, false, vp);
    instanced(meshes.box); instanced(meshes.move); instanced(meshes.blob); instanced(meshes.tube);
    if (!flip) {
      gl.disable(gl.CULL_FACE);
      u = use(progs.ground);
      shared(u, time, cam.eye); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniform4f(u.uRect, -9000, -15000, 9000, 0); gl.uniform1f(u.uY, 0);
      gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      u = use(progs.water);
      shared(u, time, cam.eye); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniform4f(u.uRect, -1400, 0, 1400, 240); gl.uniform1f(u.uY, WATER);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, mirrorTex); gl.uniform1i(u.uMirror, 1); gl.uniform2f(u.uRes, W, H); gl.activeTexture(gl.TEXTURE0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.enable(gl.CULL_FACE);
    }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    u = use(progs.point);
    gl.uniform1f(u.uNight, night); gl.uniform1f(u.uTime, time); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniform1f(u.uPx, pxHeight / view.T);
    for (const c of [fixed, moving]) { gl.bindVertexArray(c.vao); gl.drawArrays(gl.POINTS, 0, c.count); }
    gl.depthMask(true); gl.disable(gl.BLEND);
  }

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  function draw(time) {
    if (!W) return;
    pointer.sx += (pointer.x - pointer.sx) * .04; pointer.sy += (pointer.y - pointer.sy) * .04;
    move(time);
    if (sunDirty) { placeSun(); if (sunColor[0] > .001) shadows(); sunDirty = false; }
    // The camera floats a little, and leans toward the pointer. Vertical lines stay vertical: the horizon is
    // placed by shifting the lens, as in a photograph of a building.
    const eye = [view.cam[0] + Math.sin(time * .06) * 9 + pointer.sx * 9, view.cam[1] + Math.sin(time * .045 + 1) * 2.5 - pointer.sy * 4, view.cam[2]];
    const yaw = (view.tall > .5 ? 0 : -.045) + Math.sin(time * .06) * -.018, fwd = [Math.sin(yaw), 0, -Math.cos(yaw)], right = [Math.cos(yaw), 0, Math.sin(yaw)];
    const n = 8, f = 16000, r = view.half, t = view.T * view.horizon, b = -view.T * (1 - view.horizon);
    const proj = new Float32Array([1 / r, 0, 0, 0, 0, 2 / (t - b), 0, 0, 0, (t + b) / (t - b), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0]);
    const vp = mul(proj, lookAt(eye, [eye[0] + fwd[0], eye[1], eye[2] + fwd[2]], [0, 1, 0]));
    const flipped = mul(vp, new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 2 * WATER, 0, 1]));
    const cam = { eye, right, fwd };
    gl.enable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shadowTex);
    gl.bindFramebuffer(gl.FRAMEBUFFER, mirrorFbo); gl.viewport(0, 0, mirror.w, mirror.h); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0);
    scene(time, cam, flipped, 1, mirror.h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.DEPTH_BUFFER_BIT);
    scene(time, cam, vp, 0, H);
  }

  let raf = 0, last = 0, clock = STILL ? STILL_AT : 30 + Math.random() * 60, seen = true, slow = 0, frames = 0, shown = false;
  const turning = () => night !== to;
  function tick(now) {
    raf = 0;
    const dt = last ? now - last : 16;
    last = now;
    if (turning()) {
      if (!since) since = now;
      const t = clamp((now - since) / TURN);
      night = t >= 1 ? to : from + (to - from) * (t * t * (3 - 2 * t));
      sunDirty = true;
    }
    if (!STILL && !calm.matches) clock += Math.min(dt, 100) / 1000;
    draw(clock);
    if (!shown) { shown = true; canvas.classList.add("on"); }
    // Too slow for this device: draw fewer pixels, up to three times.
    if (dt < 200 && !STILL) { slow += dt; if (++frames === 50) { if (slow / frames > 25 && quality > .55) { quality *= .8; resize(); } slow = frames = 0; } }
    if ((!STILL && !calm.matches) || turning()) wake();
  }
  function wake() { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(tick); }
  const rest = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };

  const retheme = () => {
    const next = wantsNight();
    if (next === to) return;
    from = night; to = next; since = 0;
    if (calm.matches || STILL) { night = to; sunDirty = true; }
    wake();
  };
  new MutationObserver(retheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  sys.addEventListener("change", retheme);

  function start() {
    if (!ready()) return;
    gl.enable(gl.DEPTH_TEST);
    resize();
    new ResizeObserver(() => { resize(); wake(); }).observe(canvas);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? wake() : rest(); }).observe(canvas);
    document.addEventListener("visibilitychange", () => document.hidden ? rest() : wake());
    calm.addEventListener("change", wake);
    if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    wake();
  }
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); rest(); seen = false; canvas.classList.remove("on"); });
  requestAnimationFrame(() => setTimeout(start, 0));
})();
