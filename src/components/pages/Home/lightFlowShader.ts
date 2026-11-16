// Traînées de lumière bleue de l'ouverture, réglées par Nico sur la page de réglage du flux.
export const lightFlowShader = `#version 300 es
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform float uGrow; uniform vec2 uMouse;
  uniform vec3 cWhite, cBlue, cCore, cAura;
  uniform float uCount, uLen, uSpread, uAngle, uConverge, uCoreW, uBodyW, uHaloW, uTaper, uFlow, uPulse, uWave, uWaveSpeed, uTurb, uAttract, uIntensity, uDepth, uSeed;
  uniform vec2 uOrigin;
  out vec4 o;
  float hash(float n){ return fract(sin((n + uSeed * 17.31) * 127.1) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    float a = hash(i.x + i.y * 57.), b = hash(i.x + 1. + i.y * 57.), c = hash(i.x + (i.y + 1.) * 57.), d = hash(i.x + 1. + (i.y + 1.) * 57.);
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p){ return .65 * noise(p) + .35 * noise(p * 2.1 + 3.7); }
  // centre de la traînée i, en repère local (x le long de la direction, y en travers)
  float path(float fi, float x, float L, float t, vec2 m){
    float s = clamp(x / L, 0., 1.);
    float fan = s * s * (3. - 2. * s);
    fan = mix(s, fan, uConverge);
    float target = mix(-.55, .85, hash(fi + 1.3)) * uSpread;
    float y = target * fan * (.6 + .4 * s);
    float amp = (.02 + .06 * hash(fi + 4.1)) * s * uWave;
    y += amp * sin(x * (1.6 + 1.6 * hash(fi + 2.2)) - t * (.35 + .35 * hash(fi + 7.7)) * uWaveSpeed + fi * 1.9);
    y += (fbm(vec2(x * 1.4 - t * .25 * uWaveSpeed, fi * 3.1 + t * .05)) - .5) * .09 * s * uTurb;
    float near = exp(-pow((x - m.x) / .35, 2.)) * exp(-abs(m.y - y) / .18);
    y += (m.y - y) * .12 * near * uAttract;
    return y;
  }
  void main(){
    float aspect = uRes.x / uRes.y;
    vec2 q = gl_FragCoord.xy / uRes.y;
    float t = uTime;
    vec2 org = vec2(uOrigin.x * aspect, 1. - uOrigin.y);
    float ca = cos(uAngle), sa = sin(uAngle);
    mat2 toLocal = mat2(ca, -sa, sa, ca);
    vec2 p = toLocal * (q - org);
    vec2 m = toLocal * (vec2(uMouse.x * aspect, uMouse.y) - org);
    float L = max(aspect, 1.1) * uLen;
    float head = mix(-.3, L * 1.15, uGrow);
    float body = 0., core = 0., halo = 0.;
    for (int i = 0; i < 20; i++) {
      float fi = float(i);
      if (fi >= uCount) break;
      float depth = mix(1., hash(fi + 9.3), uDepth);
      float len = L * (.65 + .45 * hash(fi + 5.5));
      float along = p.x;
      if (along < -.12) continue;
      float c = path(fi, p.x, L, t, m);
      float e = .004;
      float slope = (path(fi, p.x + e, L, t, m) - c) / e;
      float d = abs(p.y - c) / sqrt(1. + slope * slope);
      float tip = 1. - smoothstep(len * .55, len, along);
      float taper = (1. - uTaper) + uTaper * tip;
      float wCore = mix(.010, .0022, depth) * taper * uCoreW;
      float wBody = mix(.075, .012, depth) * taper * uBodyW;
      float wHalo = mix(.20, .06, depth) * taper * max(uHaloW, .001);
      float sp = (.18 + .22 * hash(fi + 3.3)) * uFlow;
      float ph = fract(along / len * 1.3 - t * sp + hash(fi));
      float pulse = .55 + .9 * uPulse * exp(-pow((ph - .5) / .09, 2.));
      float reveal = smoothstep(head, head - .45, along);
      float k = tip * reveal * pulse * smoothstep(-.12, .1, along) * uIntensity;
      float gain = mix(.35, 1., depth);
      core += exp(-pow(d / wCore, 2.)) * k * depth;
      body += exp(-pow(d / wBody, 2.)) * k * gain * .7;
      halo += exp(-d / wHalo) * k * gain * .22 * step(.001, uHaloW);
    }
    vec3 col = cWhite;
    col = mix(col, cAura, clamp(halo, 0., .55));
    col = mix(col, mix(cBlue, cCore, clamp(body * .5, 0., 1.)), clamp(body, 0., .92));
    col = mix(col, mix(cWhite, cAura, .35), clamp(core * 1.2, 0., .95));
    float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    o = vec4(col + (g - .5) / 255., 1.);
  }`
