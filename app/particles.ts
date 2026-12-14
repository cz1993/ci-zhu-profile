// The three forms share a grid of particles. The vertex shader interpolates
// positions so a change of form never needs to recreate the canvas or buffers.
const vertex = `#version 300 es
precision highp float;
uniform vec2 grid;
uniform vec2 size;
uniform vec3 pointer;
uniform vec3 weights;
uniform float time;
uniform bool contour;
uniform float pixel;
out vec3 light;
out float glow;
const float TAU = 6.2831853;

float random(float n) {
  return fract(sin(n * 127.1 + 311.7) * 43758.5453);
}

float hill(vec2 d) {
  return exp(-dot(d, d));
}

mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

vec3 terrain(float u, float v, float t) {
  // Several ridges at different depths, with a higher summit on the right.
  float x = (u-.5) * (1.28 + .36*v) + .5;
  float px = x + .022*sin(6.*v + t) + .018*sin(t + 4.*x);
  float z = v + .045*sin(10.*px + .6*t) + .02*sin(19.*px-1.2*t);
  float h = .38*hill((vec2(px,z)-vec2(.71,.31))/vec2(.186,.205))
          + .25*hill((vec2(px,z)-vec2(.397,.4))/vec2(.142,.15))
          + .22*hill((vec2(px,z)-vec2(.97,.51))/vec2(.19,.155))
          + .235*hill((vec2(px,z)-vec2(.615,.77))/vec2(.23,.16))
          + .138*hill((vec2(px,z)-vec2(.28,.83))/vec2(.17,.135));
  h += (.016 + .067*h) * (sin(px*23. + 6.*z + t) + .55*sin(px*38.-z*10.-t)
                          + .38*sin(px*58.+z*19.+t*1.5) + .25*sin(px*81.-z*22.-t));
  float y = .445 + .50*v - h;
  x += .039*pointer.x*(.5-v);
  y += .069*pointer.y*(.5-v);
  return vec3(x,y,h);
}

vec3 sphere(float u, float v, float t) {
  float a = TAU*u+t*.3;
  float b = 3.14159*(v-.5);
  float r = 1.0 + .048*sin(8.*a+t)*cos(6.*b-t)*cos(b);
  vec3 p = vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b))*r;
  p.yz = turn(.42+pointer.y*.36)*p.yz;
  p.xy = turn(-.29+pointer.x*.25)*p.xy;
  return p;
}

vec3 helix(float u, float v, float t) {
  float arm = step(.5,v);
  float a = u*TAU*1.6+t*.77+arm*3.14159;
  float b = v*TAU*2.;
  float r = .57+.192*cos(b+u*TAU*3.);
  vec3 p = vec3((u-.5)*2.55+.11*sin(b),r*sin(a),r*cos(a));
  p.xy = turn(-.39+pointer.x*.22)*p.xy;
  p.yz = turn(pointer.y*.4)*p.yz;
  return p;
}

void main() {
  float id = float(gl_VertexID);
  float i = contour ? floor(id*.5) : id;
  float u = (mod(i,grid.x)+(contour ? mod(id,2.) : 0.))/grid.x;
  float v = floor(i/grid.x)/grid.y * (contour ? 7. : 1.);
  float t = time*.38;
  float seed = contour ? 0.5 : random(id);
  vec3 mountain = terrain(u,v,t);
  vec3 shape = weights.y*sphere(u,v,t) + weights.z*helix(u,v,t);
  float k = min(size.x*.235,size.y*.345);
  vec2 centre = vec2(.65, size.y < 420. ? .41 : .455);
  vec2 xy = weights.x*mountain.xy + (1.-weights.x)*centre + shape.xy*k/size*(1.+.12*shape.z);

  // Lift a small subset off the surface. Their soft halos share the depth
  // and palette of the ridge where they originated.
  float loose = step(.973,seed);
  float flare = step(.9985,seed);
  float lift = random(id+42.);
  xy.y -= loose*lift*lift*(.23+.08*sin(t+id))*weights.x;
  xy.x += loose*.014*cos(t+id);
  // Distance in pixels keeps the moving ripple circular on wide screens.
  vec2 delta = (xy - (.5 + pointer.xy*.5))*size;
  float radius = length(delta);
  float influence = pointer.z * exp(-.000065*radius*radius);
  xy.y -= influence*(12. + 8.*cos(.073*radius-4.*time))/size.y;
  float bright = smoothstep(.015,.32,mountain.z);
  float edge = smoothstep(.035,.35,xy.x)*(1.-smoothstep(.68,1.,v));
  float shade = .35+.65*smoothstep(.0,.6,v);
  float wave = .5+.5*sin(v*TAU*5.+t-xy.x*5.);
  float alpha = weights.x * edge*(.34+.6*bright+.42*wave)*shade +
    (1.-weights.x)*(.65+.48*shape.z)*mix(1.,sin(v*3.14159),weights.y);
  vec3 blue = vec3(.15,.40,1.);
  vec3 mint = vec3(.15,1.,.78);
  vec3 violet = vec3(.64,.34,1.);
  float hue = .5+.5*sin(7.*xy.x-3.4*xy.y+sin(t*.42)*.56-2.42);
  vec3 color = mix(blue,mint,smoothstep(.19,.96,hue));
  color = mix(color,violet,smoothstep(.43,.8,xy.y)*.85);
  color += vec3(.25,.14,.09)*bright;
  float shine = pow(max(0.,sin(v*60.+xy.x*11.-3.*t)),16.);
  float point = (1.65 + .91*v + .50*bright) * (.89+.23*lift);
  point *= 1. - .34*(1.-weights.x);
  glow = flare;
  point += loose*.80 + flare*22.;
  light = (color+.45*influence)*alpha*(.72+.39*seed+.36*shine);
  if (loose > .5) light *= .56 + .44*sin(2.3*t+id);
  if (flare > .5) light = (color+.38)*sqrt(alpha)*1.9;
  if (contour) {
    float pulse = pow(.5+.5*cos(18.*u-2.2*t+v*38.),32.);
    light = color*alpha*(.12+.34*pulse);
  }
  gl_PointSize = max(1.,pixel*point);
  gl_Position = vec4(xy*vec2(2.,-2.) + vec2(-1.,1.),0.,1.);
}`;

const fragment = `#version 300 es
precision mediump float;
uniform bool contour;
in vec3 light;
in float glow;
out vec4 color;
void main(){
  if (contour) { color = vec4(light,1.); return; }
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p,p);
  float point = 1.-smoothstep(.08,1.,r);
  float halo = exp(-r*110.)+.29*exp(-r*5.);
  color = vec4(light*mix(point, halo, glow),1.);
}`;

export function createScene(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [kind, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) return null;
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
  const time = location("time");
  const contour = location("contour");
  const weights = location("weights");
  const pointer = location("pointer");
  let count = 0;
  let lines = 0;

  return {
    resize() {
      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = Math.min(2, window.devicePixelRatio);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      const columns = Math.max(200, Math.min(540, Math.round(width / 2.25)));
      const rows = Math.max(80, Math.min(196, Math.round(height / 3.8)));
      count = columns * rows;
      lines = columns * Math.floor(rows / 7) * 2;
      gl.uniform2f(location("grid"), columns, rows);
      gl.uniform2f(location("size"), width, height);
      gl.uniform1f(location("pixel"), ratio);
    },
    draw(seconds: number, mix: number[], x: number, y: number, influence: number) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, seconds);
      gl.uniform3fv(weights, mix);
      gl.uniform3f(pointer, x, y, influence);
      gl.uniform1i(contour, 0);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.uniform1i(contour, 1);
      gl.drawArrays(gl.LINES, 0, lines);
    },
    dispose() { gl.deleteProgram(program); },
  };
}
