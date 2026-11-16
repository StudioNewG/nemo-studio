// Tourbillon de lumière blanche et bleue derrière le contact.
export const swirlShader = `#version 300 es
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
  uniform vec3 cBlack, cWhite, cBlue, cAura;
  out vec4 o;
  void main(){
    vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
    uv -= (uMouse - .5) * .06;
    float r = length(uv), a = atan(uv.y, uv.x), t = uTime;
    vec3 col = cBlack;
    for (int k = 0; k < 3; k++) {
      float fk = float(k);
      float arms = 3. + fk * 2.;
      float s = sin(a * arms + log(r + .02) * (5. + fk * 1.5) - t * (.25 + fk * .07) + fk * 1.7);
      float streak = pow(.5 + .5 * s, 14. + fk * 10.);
      float fall = smoothstep(1.25, .08, r) * smoothstep(.0, .18, r);
      vec3 tint = fk < .5 ? cWhite : (fk < 1.5 ? cAura : cBlue);
      col += tint * streak * fall * (.32 - fk * .07);
    }
    col += cBlue * exp(-r * 3.5) * .18;
    float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    o = vec4(col + (g - .5) / 255., 1.);
  }`
