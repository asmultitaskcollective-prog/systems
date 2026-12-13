// Rotating problem headlines (src/components/ProblemRotator.astro).
// Pauses with the button, on hover, and while keyboard focus is inside (except on the
// button itself, so Play works from the keyboard). Starts paused for reduced motion.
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
      let hover = false;
      let focus = false;
      const heading = root.querySelector(".rotator-heading") || root;
      const label = () => { button.textContent = paused ? "Play examples" : "Pause examples"; };
      root.classList.add("is-live");
      label();
      button.addEventListener("click", () => { paused = !paused; label(); });
      // Hovering the heading holds it still; hovering the button does not, so Play works at once.
      heading.addEventListener("mouseenter", () => { hover = true; });
      heading.addEventListener("mouseleave", () => { hover = false; });
      root.addEventListener("focusin", (e) => { focus = e.target !== button; });
      root.addEventListener("focusout", () => { focus = false; });
      setInterval(() => {
        if (paused || hover || focus || document.hidden) return;
        items[index].classList.remove("is-on");
        index = (index + 1) % items.length;
        items[index].classList.add("is-on");
      }, 3200);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
