// Gentle fade-up for sections and cards as they scroll into view, so long pages arrive a
// piece at a time instead of as one wall. Only elements below the first screen are hidden,
// and only once this script runs: without JavaScript, in print, or with reduced motion,
// nothing hides. Once an element has arrived its reveal classes come off, so its own hover
// effects and transitions work as before.
const TARGETS = [
  "main .section-head",
  "main .card", "main .svc", "main .inc", "main .ind", "main .steps > li",
  "main .two-col > *", "main .principles", "main .faq",
  "main .case-facts", "main .pattern-card", ".cta-band .wrap",
].join(",");
const CUT = 0.92; // fraction of the screen height: hide below it, show once above it

function done(el: HTMLElement) {
  el.classList.add("is-in");
  const clear = () => {
    el.classList.remove("reveal", "is-in");
    el.style.removeProperty("--reveal-delay");
  };
  el.addEventListener("transitionend", clear, { once: true });
  setTimeout(clear, 1600); // in case the transition never runs
}

export function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const fold = window.innerHeight * CUT;
  const els = [...document.querySelectorAll<HTMLElement>(TARGETS)]
    // Skip anything inside another target, so nothing fades twice.
    .filter((el, _, all) => !all.some((o) => o !== el && o.contains(el)))
    .filter((el) => el.getBoundingClientRect().top > fold);
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        done(e.target as HTMLElement);
      }
    },
    { rootMargin: `0px 0px -${Math.round((1 - CUT) * 100)}% 0px`, threshold: 0 },
  );
  // Siblings in a grid arrive one after another.
  els.forEach((el) => {
    const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
    el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 70}ms`);
    el.classList.add("reveal");
    io.observe(el);
  });
  const showAll = () => {
    io.disconnect();
    document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)").forEach(done);
  };
  // Printing, or reaching the end of the page, shows everything that is left.
  window.addEventListener("beforeprint", showAll);
  window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) showAll();
  }, { passive: true });
}
