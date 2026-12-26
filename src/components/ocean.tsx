"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import photo from "@/images/ocean.jpg";

const DROPS = 10;
const VERTEX = "attribute vec2 p;varying vec2 st;void main(){st=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
// Moves only the water: everything below the horizon line, more the closer it is to the viewer.
const FRAGMENT = `precision highp float;
varying vec2 st;uniform sampler2D photo;uniform vec2 part,at;uniform float t;uniform vec3 drops[${DROPS}];
const float HORIZON=.572;
void main(){
  vec2 uv=(1.-part)*at+part*st;
  float d=clamp((uv.y-HORIZON)/(1.-HORIZON),0.,1.);
  if(d<=0.){gl_FragColor=texture2D(photo,uv);return;}
  float z=1./(d+.09);
  float a=sin(z*9.+t*1.1+sin(uv.x*7.*z*.35+t*.35)*1.6);
  float b=sin(z*17.-t*1.5+uv.x*13.);
  float c=sin(uv.x*46.*(1.2-d*.6)+z*6.+t*.9);
  float near=smoothstep(0.,.35,d)*(.35+.65*d);
  vec2 push=vec2(a*.0032+c*.0016,b*.0021+a*.0028)*near;
  float light=(a*b)*.05*near;
  for(int i=0;i<${DROPS};i++){
    float age=t-drops[i].z;
    if(age<0.||age>3.2)continue;
    vec2 v=(uv-drops[i].xy)*vec2(1.5,3.6);
    float r=length(v)+.0001;
    float ring=sin((r-age*.13)*95.)*exp(-pow((r-age*.13)*15.,2.))*(1.-age/3.2);
    push+=v/r*ring*.006*(.25+d);
    light+=ring*.13*(.25+d);
  }
  vec2 q=uv+push;q.y=max(q.y,HORIZON);
  gl_FragColor=vec4(texture2D(photo,clamp(q,0.,1.)).rgb*(1.+light),1.);
}`;

function start(canvas: HTMLCanvasElement, img: HTMLImageElement, box: HTMLElement) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [uPart, uAt, uTime, uDrops] = [at("part"), at("at"), at("t"), at("drops")];

  const drops = new Float32Array(DROPS * 3).fill(-99);
  let part = [1, 1];
  let anchor = [0.5, 0.5];
  let time = 0;
  let last = 0;
  let frame = 0;
  let next = 0;
  let previous = [0, 0];
  let visible = true;
  let paused = false;

  const size = () => {
    const { clientWidth: w, clientHeight: h } = box;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2.2e6 / (w * h)));
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const shape = w / h / (photo.width / photo.height);
    part = [Math.min(1, shape), Math.min(1, 1 / shape)];
    anchor = getComputedStyle(img).objectPosition.split(" ").map((value) => parseFloat(value) / 100);
  };
  const draw = (now: number) => {
    time += Math.min(0.05, (now - last) / 1000);
    last = now;
    gl.uniform2f(uPart, part[0], part[1]);
    gl.uniform2f(uAt, anchor[0], anchor[1]);
    gl.uniform1f(uTime, time);
    gl.uniform3fv(uDrops, drops);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (!visible || paused || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };
  const touch = (event: PointerEvent) => {
    const { left, top, width, height } = box.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    if (Math.hypot(x - previous[0], y - previous[1]) < 0.035) return;
    previous = [x, y];
    drops.set([(1 - part[0]) * anchor[0] + part[0] * x, (1 - part[1]) * anchor[1] + part[1] * y, time], next * 3);
    next = (next + 1) % DROPS;
  };

  const resize = new ResizeObserver(size);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  resize.observe(box);
  seen.observe(box);
  size();
  const area = box.parentElement!;
  area.addEventListener("pointermove", touch);
  area.addEventListener("pointerdown", touch);
  document.addEventListener("visibilitychange", update);
  return {
    pause(value: boolean) {
      paused = value;
      update();
    },
    stop() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      area.removeEventListener("pointermove", touch);
      area.removeEventListener("pointerdown", touch);
      document.removeEventListener("visibilitychange", update);
    },
  };
}

/** The photo is always there. The moving water is laid over it only when the browser and the visitor allow it. */
export function Ocean() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const water = useRef<ReturnType<typeof start>>(null);
  const [state, setState] = useState<"still" | "moving" | "paused">("still");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = box.current!.querySelector("img")!;
    let cancelled = false;
    img
      .decode()
      .then(() => {
        if (cancelled) return;
        water.current = start(canvas.current!, img, box.current!);
        if (water.current) setState("moving");
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      water.current?.stop();
      water.current = null;
    };
  }, []);

  const toggle = () => {
    const pause = state === "moving";
    water.current?.pause(pause);
    setState(pause ? "paused" : "moving");
  };

  return (
    <>
      <div ref={box} className="settle absolute inset-0">
        <Image src={photo} alt="A calm sea under a purple and orange evening sky" fill preload quality={50} sizes="(max-width: 700px) 62vh, 100vw" className="object-cover object-[72%_60%] md:object-[50%_62%]" />
        <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full transition-opacity duration-1000 ${state === "still" ? "opacity-0" : "opacity-100"}`} />
      </div>
      {state !== "still" && (
        <button type="button" onClick={toggle} className="absolute top-2 right-2 z-10 min-h-11 px-3 text-[0.8125rem] text-white md:top-3 md:right-6">
          {state === "moving" ? "Pause water" : "Play water"}
        </button>
      )}
    </>
  );
}
