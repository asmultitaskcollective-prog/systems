// Decorative three.js scenes behind the dark hero band and the closing call-to-action band
// (src/components/HeroScene.astro). This loader is tiny: three.js and the scenes
// (src/lib/hero-scene-3d.ts) load only once a scene is on screen and the browser is idle.
// The loop pauses off screen and in background tabs; prefers-reduced-motion gets one still
// frame; no WebGL means no scene, and the band's own gradient stays.
export type Variant = "flow" | "network" | "layers";

function webgl() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) || c.getContext("webgl", { failIfMajorPerformanceCaveat: true })) as WebGLRenderingContext | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function initHeroScenes() {
  if (!webgl()) return;
  const idle = (fn: () => void) => ("requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));
  document.querySelectorAll<HTMLElement>(".scene:not([data-bound])").forEach((el) => {
    el.dataset.bound = "1";
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      idle(() => import("./hero-scene-3d").then((m) => m.mount(el)).catch(() => el.remove()));
    });
    io.observe(el);
  });
}
