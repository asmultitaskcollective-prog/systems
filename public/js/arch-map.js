// Architecture map on the solutions pages (src/components/ArchitectureMap.astro).
// Served as a file, not inlined, because the site's CSP allows scripts from 'self' only.
// Progressive enhancement: show one layer's card at a time, chosen from the map.
(function () {
  for (const root of document.querySelectorAll("[data-arch]")) {
    const nodes = [...root.querySelectorAll(".arch-node")];
    const cards = [...root.querySelectorAll(".arch-card")];
    const show = (target, focus) => {
      for (const n of nodes) {
        const on = n.dataset.target === target;
        n.classList.toggle("is-active", on);
        if (on) n.setAttribute("aria-current", "true");
        else n.removeAttribute("aria-current");
      }
      for (const c of cards) c.hidden = c.id !== target;
      if (focus) {
        const card = document.getElementById(target);
        if (card) card.focus({ preventScroll: true });
      }
    };
    root.classList.add("arch-live");
    for (const n of nodes) {
      n.addEventListener("click", (e) => {
        e.preventDefault();
        const target = n.dataset.target;
        history.replaceState(null, "", "#" + target);
        show(target, true);
        if (window.matchMedia("(max-width: 860px)").matches) {
          const details = root.querySelector(".arch-details");
          if (details) details.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }
    const fromHash = cards.find((c) => "#" + c.id === location.hash);
    show(fromHash ? fromHash.id : nodes[0] ? nodes[0].dataset.target : "", false);
    window.addEventListener("hashchange", () => {
      const card = cards.find((c) => "#" + c.id === location.hash);
      if (card) show(card.id, true);
    });
  }
})();
