// Rotating problem headlines (src/components/ProblemRotator.astro).
// Pauses on hover, on keyboard focus and with the button; starts paused for reduced motion.
(function () {
  if (window.__asmcRotator) return;
  window.__asmcRotator = true;
  const start = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const root of document.querySelectorAll("[data-rotator]")) {
      const items = [...root.querySelectorAll(".rotator-item")];
      const button = root.querySelector(".rotator-toggle");
      if (items.length < 2 || !button) continue;
      let index = 0;
      let paused = reduce;
      let held = false;
      const label = () => { button.textContent = paused ? "Play examples" : "Pause examples"; };
      button.hidden = false;
      label();
      button.addEventListener("click", () => { paused = !paused; label(); });
      root.addEventListener("mouseenter", () => { held = true; });
      root.addEventListener("mouseleave", () => { held = false; });
      root.addEventListener("focusin", () => { held = true; });
      root.addEventListener("focusout", () => { held = false; });
      setInterval(() => {
        if (paused || held || document.hidden) return;
        items[index].classList.remove("is-on");
        index = (index + 1) % items.length;
        items[index].classList.add("is-on");
      }, 3200);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
