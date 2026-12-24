import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/** Slow folds of light, drawn on the graphics card at half resolution. */
const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float wide = smoothstep(.7, 1.4, uRes.x / uRes.y);
  vec2 p = (gl_FragCoord.xy - vec2(mix(.6,.74,wide), .52) * uRes) / uRes.y;
  float t = uTime * .11;
  vec2 q = p * mix(1.5, 1.25, wide);
  for (int i = 1; i < 5; i++) {
    float f = float(i);
    q.x += .55 / f * sin(f * 1.6 * q.y + t * 1.2 + f * 1.3);
    q.y += .42 / f * cos(f * 1.4 * q.x - t + f * 2.1);
  }
  float phase = q.x * 2.2 + q.y * 2.7;
  float fold  = pow(.5 + .5 * sin(phase), 3.);
  float silk  = pow(.5 + .5 * sin(phase * 7. + q.x * 3.), 3.);
  float crest = pow(.5 + .5 * sin(phase + .5), 40.);
  float reach = mix(smoothstep(.0, .9, uv.y), smoothstep(.18, .82, uv.x), wide);
  float vert  = smoothstep(0., .34, uv.y) * smoothstep(1.08, .72, uv.y);
  float mask  = reach * vert * mix(.5, 1., wide);
  vec3 ink  = vec3(.0157, .0314, .0863);
  vec3 blue = vec3(.09, .30, 1.);
  vec3 cyan = vec3(.28, .88, 1.);
  vec3 col = ink + blue * fold * mix(.16, .62, silk) * mask + cyan * crest * .34 * mask;
  col += blue * .05 * reach * vert;
  col += (hash(gl_FragCoord.xy) - .5) / 128.;
  gl_FragColor = vec4(col, 1.);
}`;

/** Starts the drawing and returns a function that stops it. */
function startSignal(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    powerPreference: "low-power",
    // Devices without a real graphics card keep the still CSS gradient instead.
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let last = 0;
  let visible = true;

  const draw = (now: number) => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, still.matches ? 14 : 14 + now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.opacity = "1";
  };
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (now - last < 32) return; // 30 frames per second is plenty at this speed
    last = now;
    draw(now);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) {
      if (still.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    }
  };

  const resize = new ResizeObserver(() => {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(last);
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    update();
  });

  resize.observe(canvas);
  observer.observe(canvas);
  document.addEventListener("visibilitychange", update);
  still.addEventListener("change", update);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    still.removeEventListener("change", update);
  };
}

export function SignalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Purely decorative, so it waits until the page is loaded and idle.
    let stop: (() => void) | undefined;
    const start = () => {
      if (canvasRef.current) stop = startSignal(canvasRef.current);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => {
        window.cancelIdleCallback(id);
        stop?.();
      };
    }
    const id = setTimeout(start, 600);
    return () => {
      clearTimeout(id);
      stop?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-[radial-gradient(38%_16%_at_84%_52%,rgb(72_225_255/0.16),transparent),radial-gradient(52%_62%_at_88%_44%,rgb(29_79_232/0.5),transparent_75%),radial-gradient(30%_50%_at_52%_70%,rgb(29_79_232/0.16),transparent)]"
    >
      <canvas ref={canvasRef} className="size-full opacity-0 transition-opacity duration-1000" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink-950 to-transparent" />
    </div>
  );
}
