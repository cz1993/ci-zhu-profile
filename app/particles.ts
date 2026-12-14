import { edges } from "./network";

// A bundle represents one relationship. The particles travelling along it
// show its direction. Their speed and count do not encode business metrics.
const vertex = `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec3 start, finish, tint;
uniform float time, lane, pixel, emphasis, samples;
out vec3 light;
out float glow;

float hash(float seed) { return fract(sin(seed * 317.11 + 27.4) * 43758.54); }

void main() {
  float id = float(gl_VertexID);
  float row = floor(id / samples);
  float seed = hash(id + 34. * lane);
  float t = mod(id, samples) / (samples-1.);
  float loose = step(23., row);
  float shine = step(.985, seed) * loose;
  float phase = lane * 2.39996 + .42 * time;
  float s = sin(3.14159*t);
  float a = row * .275 + 5.2*t + phase;

  // Each filament spirals through a bowed tube between two projected points.
  vec2 p = mix(start.xy,finish.xy,vec2(t, t*t*(3.-2.*t)));
  float k = min(size.x,size.y);
  float radius = k * s * (.022 + .024*(.5+.5*cos(5.*t + phase)));
  float spread = 1. + loose * seed * seed * 2.6;
  float angle = a + loose * seed * 20.;
  float z = sin(angle) * radius * spread;
  p.y += s*k*(.055*sin(phase*.2 + lane*1.9) + .025*sin(6.28*t + phase));
  p.y += radius * cos(angle) * spread;
  p.x += .42*z;
  float depth = mix(start.z,finish.z,t) * (1. + z/k);
  float pulse = pow(.5 + .5*cos(8.*t + .16*row - 2.4*time + lane), 9.);
  float alpha = (.42+.56*pulse) * (.48+.52*s) * (.7+.3*sin(a));
  alpha *= mix(1.,.59,loose);
  vec3 hue = mix(tint * tint, tint, .22+.5*pulse);
  float point = mix(1.6,2.25,seed) * mix(.82,1.,smoothstep(300.,600.,k));
  if (shine > 0.) { point = 17.; hue += .34; alpha = .85; }
  glow = shine;
  light = hue * alpha * depth * emphasis;
  gl_Position = vec4(p/size*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  gl_PointSize = max(1.,point * pixel * depth);
}`;

const fragment = `#version 300 es
precision mediump float;
in vec3 light;
in float glow;
out vec4 color;
void main(){
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p,p);
  float point = 1.-smoothstep(.08,1.,r);
  float halo = exp(-r*110.)+.29*exp(-r*5.);
  color = vec4(light, max(light.r, max(light.g, light.b)) * .45)*mix(point, halo, glow);
}`;

export function createScene(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [kind, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) { gl.deleteProgram(program); return null; }
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const location = (name: string) => gl.getUniformLocation(program, name);
  const time = location("time"), lane = location("lane"), tint = location("tint");
  const start = location("start"), finish = location("finish"), emphasis = location("emphasis");
  const colors = edges.map(edge => edge.color.slice(1).match(/../g)!.map(hex => parseInt(hex,16) / 255));
  let width = 0, height = 0, samples = 0;

  return {
    resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(2, window.devicePixelRatio);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      samples = Math.round(Math.min(170, Math.max(75, width / 5)));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(location("size"), width, height);
      gl.uniform1f(location("pixel"), ratio);
      gl.uniform1f(location("samples"), samples);
    },
    draw(seconds: number, points: Record<string, number[]>, focus: string[]) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, seconds);
      edges.forEach((edge, i) => {
        const a = points[edge.from.id], b = points[edge.to.id];
        gl.uniform3f(start, a[0]*width, a[1]*height, a[2]);
        gl.uniform3f(finish, b[0]*width, b[1]*height, b[2]);
        gl.uniform1f(lane, i);
        gl.uniform3fv(tint, colors[i]);
        gl.uniform1f(emphasis, focus.length === 0 ? 1 : focus.includes(edge.path) ? 1.6 : .075);
        gl.drawArrays(gl.POINTS, 0, samples * 29);
      });
    },
    dispose() { gl.deleteProgram(program); },
  };
}
