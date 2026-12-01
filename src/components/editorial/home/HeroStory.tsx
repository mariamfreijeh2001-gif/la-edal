"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type Frame = { src: string; label: string };
type Note = { small: string; strong: string; href: string };

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };

/**
 * The hero as a native-scroll stage, the way the best product sites do it:
 * the section is 230 svh tall, the stage sticks for the length of it, and
 * scrolling drives three acts. 01 The gown: the photograph at rest, the
 * title and one button. 02 In the round: the title steps aside and the gown
 * turns on its form (front → profile → back) on a WebGL plane that dissolves
 * one photograph into the next; a drag turns it by hand at any time.
 * 03 The collections: four callouts settle around the gown, each a link.
 * Shopping controls stay available throughout; a pause button stops the
 * idle motion; reduced motion shows the poster and the callouts at once;
 * without WebGL the poster stays and the acts still play in CSS.
 */
export function HeroStory({ frames, portraitFrames, copy, notes, children }: {
  frames: Frame[]; portraitFrames?: string[];
  copy: { eyebrow: string; title: string; body: string; ctaLabel: string; ctaHref: string; secondaryLabel: string; secondaryHref: string };
  notes: Note[]; children: ReactNode;
}) {
  const { locale, dict } = useI18n();
  const story = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [act, setAct] = useState(0);
  const [view, setView] = useState(0);
  const pausedRef = useRef(false);
  const api = useRef<{ go: (i: number) => void } | null>(null);
  pausedRef.current = paused;

  useEffect(() => {
    const sec = story.current, el = stage.current, hostEl = host.current;
    if (!sec || !el || !hostEl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sec.classList.toggle("is-reduced", reduced);
    if (reduced) { el.style.setProperty("--progress", "1"); el.style.setProperty("--title-out", "0"); for (let i = 0; i < 4; i++) el.style.setProperty(`--note-${i}`, "1"); setAct(2); return; }

    let disposed = false, raf = 0, startY = 0, travel = 1, progress = 0, lastProgress = -1, lastAct = -1, lastT = performance.now(), idle = 0;
    let turn: null | { t: number; target: number; drag: null | { x: number; t: number }; draw: () => void; dispose: () => void } = null;
    const prop = (k: string, v: number) => el.style.setProperty(k, v.toFixed(4));

    const measure = () => { startY = sec.getBoundingClientRect().top + window.scrollY; travel = Math.max(1, sec.offsetHeight - el.clientHeight); lastProgress = -1; };
    const paintScroll = () => {
      progress = clamp((window.scrollY - startY) / travel);
      if (Math.abs(progress - lastProgress) < 0.0005) return false;
      lastProgress = progress;
      prop("--progress", progress);
      prop("--title-out", smooth(0.08, 0.34, progress));
      prop("--push", smooth(0.05, 0.85, progress));
      prop("--finale", smooth(0.62, 0.86, progress));
      for (let i = 0; i < 4; i++) prop(`--note-${i}`, smooth(0.58 + i * 0.05, 0.74 + i * 0.05, progress));
      const a = progress > 0.62 ? 2 : progress > 0.12 ? 1 : 0;
      if (a !== lastAct) { lastAct = a; setAct(a); el.dataset.act = String(a); }
      return true;
    };
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
      const moved = paintScroll();
      if (turn) {
        const n = frames.length;
        if (!turn.drag) {
          // Scroll owns the turn across act 02. Each view holds for most of its share of the scroll and
          // changes over a short band, so the stage rests on a photograph, never on a dissolve.
          const u = smooth(0.1, 0.8, progress) * n;
          const k = Math.floor(u), f = u - k;
          const base = Math.min(n, k + smooth(0.3, 0.7, f));
          idle = moved || pausedRef.current ? 0 : idle + dt;
          const diff = base - turn.t;
          if (Math.abs(diff) > 0.0005) { turn.t += diff * Math.min(1, dt * 6); turn.draw(); }
        }
      }
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf && !disposed) { lastT = performance.now(); raf = requestAnimationFrame(tick); } };

    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", String((e.clientX / window.innerWidth) * 2 - 1));
      el.style.setProperty("--my", String((e.clientY / window.innerHeight) * 2 - 1));
      if (turn?.drag) { turn.t = turn.drag.t - ((e.clientX - turn.drag.x) / el.clientWidth) * 1.4 * (document.dir === "rtl" ? -1 : 1); turn.draw(); }
    };
    const onDown = (e: PointerEvent) => { if (!turn || (e.pointerType === "mouse" && e.button !== 0)) return; turn.drag = { x: e.clientX, t: turn.t }; hostEl.setPointerCapture?.(e.pointerId); };
    const onUp = () => { if (turn) turn.drag = null; };
    hostEl.addEventListener("pointerdown", onDown); hostEl.addEventListener("pointermove", onMove); hostEl.addEventListener("pointerup", onUp); hostEl.addEventListener("pointercancel", onUp);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", wake);
    measure(); paintScroll(); wake();

    const loadTurn = async () => {
      try { const c = document.createElement("canvas"); if (!(c.getContext("webgl2") || c.getContext("webgl"))) return; } catch { return; }
      const THREE = await import("three");
      if (disposed) return;
      const phone = !window.matchMedia("(min-width: 768px)").matches;
      const urls = phone && portraitFrames && portraitFrames.length === frames.length ? portraitFrames : frames.map((f) => f.src);
      const loader = new THREE.TextureLoader();
      const textures = await Promise.all(urls.map((u) => new Promise<InstanceType<typeof THREE.Texture>>((res, rej) => loader.load(u, res, undefined, rej))));
      if (disposed) { textures.forEach((t) => t.dispose()); return; }
      for (const t of textures) { t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; }
      const aspect = (tex: InstanceType<typeof THREE.Texture>) => { const im = tex.image as { width: number; height: number }; return im.width / im.height; };
      // A soft value-noise field: lighter areas lead the dissolve, so the cloth seems to swing round before the room does.
      const N = 256, cvs = document.createElement("canvas"); cvs.width = cvs.height = N; const ctx = cvs.getContext("2d")!;
      const img = ctx.createImageData(N, N);
      const grid = (s: number) => Array.from({ length: s * s }, () => Math.random());
      const g1 = grid(5), g2 = grid(13);
      const noise = (g: number[], s: number, x: number, y: number) => {
        const fx = x * s, fy = y * s, x0 = Math.floor(fx) % s, y0 = Math.floor(fy) % s, x1 = (x0 + 1) % s, y1 = (y0 + 1) % s;
        const tx = fx - Math.floor(fx), ty = fy - Math.floor(fy), sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
        return (g[y0 * s + x0] * (1 - sx) + g[y0 * s + x1] * sx) * (1 - sy) + (g[y1 * s + x0] * (1 - sx) + g[y1 * s + x1] * sx) * sy;
      };
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = 0.7 * noise(g1, 5, x / N, y / N) + 0.3 * noise(g2, 13, x / N, y / N); const i = (y * N + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.round(v * 255); img.data[i + 3] = 255; }
      ctx.putImageData(img, 0, 0);
      const disp = new THREE.CanvasTexture(cvs); disp.wrapS = disp.wrapT = THREE.RepeatWrapping;
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(hostEl.clientWidth, hostEl.clientHeight, false);
      renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%";
      hostEl.appendChild(renderer.domElement);
      const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = { tA: { value: textures[0] }, tB: { value: textures[1 % textures.length] }, tDisp: { value: disp }, uP: { value: 0 }, uRes: { value: new THREE.Vector2(hostEl.clientWidth, hostEl.clientHeight) }, uAspA: { value: aspect(textures[0]) }, uAspB: { value: aspect(textures[1 % textures.length]) }, uFocus: { value: phone ? 0.5 : 0.62 } };
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
        fragmentShader: `precision highp float; varying vec2 vUv; uniform sampler2D tA, tB, tDisp; uniform float uP, uAspA, uAspB, uFocus; uniform vec2 uRes;
          vec2 cover(vec2 uv, float asp){ float r = (uRes.x / uRes.y) / asp; vec2 s = r > 1.0 ? vec2(1.0, 1.0 / r) : vec2(r, 1.0); return uv * s + vec2(uFocus, 0.5) * (1.0 - s); }
          void main(){ float d = texture2D(tDisp, vUv * 1.1).r - 0.5; float e = smoothstep(0.2, 0.8, uP);
            vec2 uvA = cover(vUv, uAspA) + vec2(d * 0.07, d * 0.012) * e; vec2 uvB = cover(vUv, uAspB) - vec2(d * 0.07, d * 0.012) * (1.0 - e);
            gl_FragColor = mix(texture2D(tA, uvA), texture2D(tB, uvB), e); }`,
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
      const n = textures.length;
      let shown = -1;
      const draw = () => {
        if (!turn) return;
        const tt = ((turn.t % n) + n) % n, i = Math.floor(tt), p = tt - i;
        uniforms.tA.value = textures[i]; uniforms.tB.value = textures[(i + 1) % n]; uniforms.uAspA.value = aspect(textures[i]); uniforms.uAspB.value = aspect(textures[(i + 1) % n]); uniforms.uP.value = p;
        renderer.render(scene, camera);
        const v = Math.round(tt) % n; if (v !== shown) { shown = v; setView(v); }
      };
      const ro = new ResizeObserver(() => { renderer.setSize(hostEl.clientWidth, hostEl.clientHeight, false); uniforms.uRes.value.set(hostEl.clientWidth, hostEl.clientHeight); draw(); });
      ro.observe(hostEl);
      turn = { t: 0, target: 0, drag: null, draw, dispose: () => { ro.disconnect(); material.dispose(); textures.forEach((x) => x.dispose()); disp.dispose(); renderer.dispose(); renderer.domElement.remove(); } };
      api.current = { go: (i) => { if (!turn) return; const el2 = sec; const target = Math.min(0.78, Math.max(0.12, (i / n) / 1 * 0.7 + 0.1)); window.scrollTo({ top: startY + target * travel, behavior: "smooth" }); void el2; } };
      draw(); setReady(true); el.dataset.renderer = "webgl"; wake();
      renderer.domElement.addEventListener("webglcontextlost", () => { turn?.dispose(); turn = null; setReady(false); el.dataset.renderer = "fallback"; }, { once: true });
    };
    // Act 01 is the still photograph, so the WebGL turn is not needed until the visitor moves: it loads on the
    // first scroll, touch or pointer movement, or after the page has been idle for a while, never during the first paint.
    let begun = false;
    const begin = () => { if (begun || disposed) return; begun = true; loadTurn().catch(() => { el.dataset.renderer = "fallback"; }); };
    const onFirstIntent = () => { begin(); };
    window.addEventListener("scroll", onFirstIntent, { passive: true, once: true });
    window.addEventListener("pointermove", onFirstIntent, { passive: true, once: true });
    window.addEventListener("touchstart", onFirstIntent, { passive: true, once: true });
    const idleTimer = window.setTimeout(() => { const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }; if (w.requestIdleCallback) w.requestIdleCallback(begin, { timeout: 4000 }); else begin(); }, 6000);

    return () => {
      disposed = true; cancelAnimationFrame(raf); turn?.dispose(); window.clearTimeout(idleTimer);
      window.removeEventListener("scroll", onFirstIntent); window.removeEventListener("pointermove", onFirstIntent); window.removeEventListener("touchstart", onFirstIntent);
      hostEl.removeEventListener("pointerdown", onDown); hostEl.removeEventListener("pointermove", onMove); hostEl.removeEventListener("pointerup", onUp); hostEl.removeEventListener("pointercancel", onUp);
      window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", wake); window.removeEventListener("resize", measure); document.removeEventListener("visibilitychange", wake);
    };
  }, [frames, portraitFrames]);

  const stages = dict.home.heroStages;
  const titleWords = copy.title.split(" ");
  return (
    <section ref={story} className="hero-story" aria-labelledby="hero-title">
      <div ref={stage} className="hero-stage bg-green-deep text-ivory" data-act="0">
        {/* 01 · the photograph (server HTML first, WebGL plane on top once ready) */}
        <div className="hero-scene">{children}</div>
        <div ref={host} className={cn("hero-plane absolute inset-0 cursor-grab touch-pan-y select-none transition-opacity duration-700 active:cursor-grabbing", ready ? "opacity-100" : "pointer-events-none opacity-0")} aria-hidden />
        <div className="hero-shade pointer-events-none absolute inset-0" aria-hidden />
        <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden />

        {/* copy: steps aside as the gown begins to turn */}
        <div className="hero-copy container-edel absolute inset-x-0 bottom-0 top-0 flex items-end pb-20 pt-24 md:items-center md:pb-24">
          <div className="max-w-md lg:max-w-lg">
            <p className="caps-sm text-ivory/70">{copy.eyebrow}</p>
            <h1 id="hero-title" className="display-xl mt-5 text-ivory">
              {locale === "ar" ? <span className="hero-word">{copy.title}</span> : titleWords.map((wd, i) => <span key={i} className="hero-word" style={{ "--i": i } as React.CSSProperties}>{wd}{i < titleWords.length - 1 ? " " : ""}</span>)}
            </h1>
            <p className="prose-edel mt-5 hidden max-w-sm text-ivory/85 sm:block">{copy.body}</p>
          </div>
        </div>

        {/* 03 · the collections settle around the gown */}
        <div className="hero-notes pointer-events-none absolute inset-0" role="group" aria-label={stages[2]}>
          {notes.slice(0, 4).map((n, i) => (
            <Link key={n.href} href={href(locale, n.href)} className={cn("hero-note", `hero-note-${i}`)} style={{ "--n": `var(--note-${i})` } as React.CSSProperties} tabIndex={act === 2 ? 0 : -1} aria-hidden={act !== 2}>
              <span className="hero-note-rule" aria-hidden />
              <span className="min-w-0">
                <small className="caps-xs block text-ivory/65">{n.small}</small>
                <strong className="display-sm mt-1 block font-normal text-ivory">{n.strong}</strong>
              </span>
            </Link>
          ))}
          <div className="hero-finale container-edel absolute inset-x-0 top-24 md:top-28">
            <p className="caps-sm text-ivory/65">{dict.home.heroFinaleEyebrow}</p>
            <h2 className="display-lg mt-3 text-ivory">{dict.home.heroFinale}</h2>
          </div>
        </div>

        {/* persistent controls: index, pause, the button and the cue; nothing here moves away */}
        <div className="hero-bottom container-edel absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 pb-6 md:pb-8">
          <div className="flex items-center gap-4">
            <span className="caps-xs flex items-center gap-3 text-ivory/70"><b className="numeral font-normal text-ivory">0{act + 1}</b><i className="block h-px w-8 bg-ivory/40" aria-hidden />{stages[act]}</span>
            <button type="button" aria-pressed={paused} aria-label={paused ? dict.home.heroPlay : dict.home.heroPause} onClick={() => setPaused((p) => !p)} className="flex h-9 w-9 items-center justify-center border border-ivory/30 text-ivory/80 transition-colors duration-150 hover:border-ivory hover:text-ivory">
              {paused ? <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden><path d="m7 4 8 6-8 6Z" /></svg> : <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="1.5" aria-hidden><path d="M7 5v10M13 5v10" /></svg>}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href={href(locale, copy.ctaHref)} data-magnetic className="btn-outline-light">{copy.ctaLabel}</Link>
            <Link href={href(locale, copy.secondaryHref)} className="link-underline caps-sm hidden text-ivory/85 sm:inline-block">{copy.secondaryLabel}</Link>
          </div>
          <div className="hero-views flex items-center gap-4" role="group" aria-label={dict.home.heroViews}>
            <span className="caps-xs hidden text-ivory/50 md:inline">{ready ? dict.home.heroTurn : dict.home.heroScroll}</span>
            {frames.map((f, i) => (
              <button key={f.src} type="button" aria-pressed={i === view} onClick={() => api.current?.go(i)} className={cn("caps-xs border-b pb-1 transition-colors duration-150", i === view ? "border-ivory text-ivory" : "border-transparent text-ivory/55 hover:text-ivory")}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className="hero-progress pointer-events-none absolute inset-x-0 bottom-0 h-px bg-ivory/15" aria-hidden><i className="block h-full origin-left bg-ivory/80 rtl:origin-right" /></div>
      </div>
    </section>
  );
}
